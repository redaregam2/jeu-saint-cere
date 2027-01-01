#!/usr/bin/env node
// Serveur en ligne de « Tous chez Maury ! » : sert la page (table 3D, cartes, galerie) et relaie les choix des joueurs.
// Aucune dépendance : il faut seulement Node 18 ou plus.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), zlib = require('zlib');

const PORT = +process.env.PORT || 3077;
const PUB = path.join(__dirname, 'public');
const DATA = process.env.DATA_DIR || path.join(__dirname, 'data');
const NAMES = ['Quentin', 'Lucas V.', 'Nathan', 'Reda', 'Flo', 'Paul', 'Momo', 'Lucas M.', 'Lilian', 'Kilian', 'Isma'];   // = l'ordre du tour
const CLASSIC = ['Quentin', 'Lucas V.', 'Nathan', 'Reda'], MAXP = 8;
// deux versions : « classique » (le jeu de plateau, les 4 potes) et « ultra » (mini-jeux, événements, 11 persos)
const modeOf = r => r.mode === 'classique' || r.mode === 'tournoi' ? r.mode : 'ultra';   // + « tournoi » : que des mini-jeux
const poolOf = r => modeOf(r) === 'classique' ? CLASSIC : NAMES;
const maxOf = r => modeOf(r) === 'classique' ? CLASSIC.length : MAXP;
const rosterOf = r => { if (!Array.isArray(r.roster)) return CLASSIC.slice(); const ro = poolOf(r).filter(n => r.roster.includes(n)); return ro.length >= 2 ? ro : CLASSIC.slice(); };
const KEEP_DAYS = 30;
fs.mkdirSync(DATA, {recursive: true});

// ---------- les salles (gardées sur disque : une partie reprend après un redémarrage)
const rooms = new Map();
for (const f of fs.readdirSync(DATA)) {
  if (!/^[A-Z0-9]{5}\.json$/.test(f)) continue;
  try { const r = JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8')); r.clients = new Set(); rooms.set(r.code, r); } catch (e) { console.error('salle illisible', f, e.message); }
}
function persist(r) {
  r.touched = Date.now();
  clearTimeout(r.timer);
  r.timer = setTimeout(() => {
    const {clients, timer, emoAt, liveAt, ...d} = r;
    fs.writeFile(path.join(DATA, r.code + '.json.tmp'), JSON.stringify(d), e => {
      if (!e) fs.rename(path.join(DATA, r.code + '.json.tmp'), path.join(DATA, r.code + '.json'), () => {});
    });
  }, 250);
}
function prune() {
  const old = Date.now() - KEEP_DAYS * 864e5;
  for (const [code, r] of rooms) if ((r.touched || r.created) < old && !r.clients.size) { rooms.delete(code); fs.unlink(path.join(DATA, code + '.json'), () => {}); }
}
prune(); setInterval(prune, 6 * 3600e3).unref();

const ALPH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const newCode = () => { for (;;) { const c = Array.from(crypto.randomBytes(5), b => ALPH[b % ALPH.length]).join(''); if (!rooms.has(c)) return c; } };
const online = (r, tok) => !!tok && [...r.clients].some(c => c.tok === tok);
// le chef de la salle : celui qui l'a créée (il règle tout et lance la partie). S'il n'est plus là (ou si c'est une télé),
// c'est le premier arrivé parmi les joueurs assis et connectés : la salle n'est jamais bloquée.
function chefOf(r) {
  if (!r.tv && online(r, r.host)) return r.host;
  const at = r.seatAt || {}, seated = NAMES.map(n => r.seats[n]).filter(t => t && online(r, t));
  seated.sort((a, b) => (at[a] || 0) - (at[b] || 0));
  return seated[0] || r.host;
}
const isChef = (r, tok) => !!tok && (tok === chefOf(r) || (!!r.tv && tok === r.tv));   // la télé peut toujours lancer
const chefName = r => { const t = chefOf(r); return NAMES.find(n => r.seats[n] && r.seats[n] === t) || null; };
const notChef = (res, r, what) => send(res, 403, {error: `C’est ${chefName(r) || 'le chef de la salle'} qui ${what}`});
const cleanOpts = o => ({potes: !!(o && o.potes === true), tn: o && [5, 8, 12, 25].includes(o.tn) ? o.tn : 8,
  pool: o && Array.isArray(o.pool) ? o.pool.filter(x => typeof x === 'string' && /^[a-z0-9]{2,16}$/.test(x)).slice(0, 40) : null});
const view = (r, tok) => ({
  code: r.code, status: r.status, host: r.host === tok, chef: isChef(r, tok), chefN: chefName(r), opts: r.opts || null, roster: rosterOf(r), mode: modeOf(r), tv: !!r.tv && online(r, r.tv), tvMe: !!r.tv && r.tv === tok,
  seats: Object.fromEntries(NAMES.map(n => [n, r.seats[n] ? (r.seats[n] === tok ? 'me' : 'taken') : null])),
  online: Object.fromEntries(NAMES.map(n => [n, !!r.seats[n] && online(r, r.seats[n])])),
  game: r.game, inputs: r.inputs,
  who: Object.fromEntries(Object.entries(r.acc || {}).map(([n, id]) => [n, (ACC.list.find(a => a.id === id) || {}).name]).filter(x => x[1] && r.seats[x[0]])),
});
const sse = (res, ev, data) => { try { res.write(`event: ${ev}\ndata: ${JSON.stringify(data)}\n\n`); } catch (e) {} };
const pushState = r => { for (const c of r.clients) sse(c.res, 'state', view(r, c.tok)); };

// ---------- l'album photo des soirées (photos souvenirs de fin de partie, visibles par tous)
const ALB = path.join(DATA, 'album'); fs.mkdirSync(ALB, {recursive: true});
const ALB_MAX = 600;
let album = [];
for (const f of fs.readdirSync(ALB)) {
  if (!/^[a-z0-9]{8,30}\.json$/.test(f)) continue;
  const id = f.slice(0, -5);
  if (!fs.existsSync(path.join(ALB, id + '.jpg'))) continue;       // photo supprimée à la main : elle disparaît de l'album
  try { album.push(JSON.parse(fs.readFileSync(path.join(ALB, f), 'utf8'))); } catch (e) { /* fiche abîmée : ignorée */ }
}
album.sort((a, b) => b.at - a.at);
const albRate = new Map();
function jpeg(dataUrl, max) {
  if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/jpeg;base64,')) return null;
  const b = Buffer.from(dataUrl.slice(23), 'base64');
  return b.length > 2000 && b.length <= max && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff ? b : null;
}
const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, '').slice(0, n);
function albumPost(b, ip) {
  const now = Date.now(), hits = (albRate.get(ip) || []).filter(t => now - t < 3600e3);
  if (hits.length >= 8) return [429, {error: 'trop de photos d’un coup, réessaie plus tard'}];
  const img = jpeg(b.img, 2600 * 1024), th = jpeg(b.thumb, 220 * 1024);
  if (!img || !th) return [400, {error: 'photo invalide'}];
  const m = b.meta || {};
  const players = (Array.isArray(m.players) ? m.players : []).slice(0, 8).filter(p => p && NAMES.includes(p.n))
    .map(p => ({n: p.n, tot: Math.max(0, Math.min(999, Math.round(+p.tot) || 0)), rank: Math.max(1, Math.min(8, Math.round(+p.rank) || 8))}));
  if (!players.length) return [400, {error: 'photo invalide'}];
  const titles = (Array.isArray(m.titles) ? m.titles : []).slice(0, 4).filter(t => t && NAMES.includes(t.n)).map(t => ({n: t.n, t: clean(t.t, 40), d: clean(t.d, 60)}));
  const key = clean(m.key, 40);
  if (key) { const dup = album.find(a => a.key === key && now - a.at < 12 * 3600e3); if (dup) return [200, {id: dup.id, dup: true}]; }
  const id = now.toString(36) + crypto.randomBytes(4).toString('hex');
  const meta = {id, at: now, key, players, titles, online: !!m.online};
  fs.writeFileSync(path.join(ALB, id + '.jpg'), img); fs.writeFileSync(path.join(ALB, id + '_t.jpg'), th);
  fs.writeFileSync(path.join(ALB, id + '.json'), JSON.stringify(meta));
  album.unshift(meta); hits.push(now); albRate.set(ip, hits);
  while (album.length > ALB_MAX) { const o = album.pop(); for (const x of ['.jpg', '_t.jpg', '.json']) fs.unlink(path.join(ALB, o.id + x), () => {}); }
  return [200, {id}];
}
setInterval(() => {                                  // une photo effacée à la main sur le serveur disparaît aussi de la liste
  album = album.filter(a => fs.existsSync(path.join(ALB, a.id + '.jpg')));
  const now = Date.now(); for (const [k, v] of albRate) if (!v.some(t => now - t < 3600e3)) albRate.delete(k);
}, 600e3).unref();

// ---------- les questions quiz proposées par les visiteurs (à valider par l'admin avant d'entrer dans le jeu)
const QF = path.join(DATA, 'questions.json'), QP = path.join(DATA, 'qphotos'); fs.mkdirSync(QP, {recursive: true});
let QS = {pending: [], approved: []};
try { QS = JSON.parse(fs.readFileSync(QF, 'utf8')); } catch (e) { /* pas encore de questions */ }
const saveQ = () => { const t = QF + '.tmp'; fs.writeFileSync(t, JSON.stringify(QS)); fs.renameSync(t, QF); };
const qRate = new Map();
const ADMIN = process.env.ADMIN_KEY || '';
const isAdminKey = req => { const k = String(req.headers['x-admin-key'] || ''); return ADMIN.length >= 8 && k.length === ADMIN.length && crypto.timingSafeEqual(Buffer.from(k), Buffer.from(ADMIN)); };
// l'admin, c'est la clé du serveur… ou le compte du propriétaire (Redacraft), connecté : son jeton de compte suffit
const isAdmin = req => isAdminKey(req) || accIsAdmin(accByTok(String(req.headers['x-acc-tok'] || '')));
function cleanQ(b) {                                 // vérifie et nettoie une question ; renvoie [question] ou [null, erreur]
  const T = ['qcm', 'vf', 'open', 'est'];
  if (!b || !T.includes(b.type)) return [null, 'type de question inconnu'];
  const text = clean(b.text, 240).trim(); if (text.length < 8) return [null, 'la question est trop courte'];
  const q = {type: b.type, text, choices: null, good: null, ans: clean(b.ans, 220).trim(), pts: Math.max(1, Math.min(5, Math.round(+b.pts) || 3)), aud: b.aud === 'P' ? 'P' : 'T', author: clean(b.author, 30).trim()};
  if (b.type === 'qcm') {
    const ch = (Array.isArray(b.choices) ? b.choices : []).map(c => clean(c, 90).trim()).filter(Boolean).slice(0, 4);
    const g = Math.round(+b.good);
    if (ch.length < 2) return [null, 'il faut au moins 2 réponses'];
    if (!(g >= 0 && g < ch.length)) return [null, 'indique la bonne réponse'];
    q.choices = ch; q.good = g; if (!q.ans) q.ans = ch[g];
  } else if (b.type === 'vf') {
    q.choices = ['Vrai', 'Faux']; q.good = +b.good === 1 ? 1 : 0; if (!q.ans) q.ans = q.choices[q.good];
  } else if (b.type === 'est') {
    const g = +String(b.good).replace(',', '.'); if (!isFinite(g)) return [null, 'la réponse doit être un nombre'];
    q.good = g; if (!q.ans) q.ans = String(g).replace('.', ',');
  } else { q.choices = []; if (!q.ans) return [null, 'donne la réponse']; }
  return [q];
}
const pubQ = q => ({id: q.id, type: q.type, text: q.text, choices: q.choices, good: q.good, ans: q.ans, pts: q.pts, aud: q.aud, author: q.author, photo: !!q.photo});
function questionsPost(b, ip) {
  const now = Date.now(), hits = (qRate.get(ip) || []).filter(t => now - t < 3600e3);
  if (hits.length >= 12) return [429, {error: 'beaucoup de questions d’un coup : réessaie dans un moment'}];
  if (QS.pending.length >= 400) return [503, {error: 'trop de questions en attente de validation, réessaie plus tard'}];
  const [q, err] = cleanQ(b); if (!q) return [400, {error: err}];
  let photo = null;
  if (b.photo) { photo = jpeg(b.photo, 900 * 1024); if (!photo) return [400, {error: 'photo invalide ou trop lourde'}]; }
  q.id = now.toString(36) + crypto.randomBytes(3).toString('hex'); q.at = now; q.photo = !!photo;
  if (photo) fs.writeFileSync(path.join(QP, q.id + '.jpg'), photo);
  QS.pending.push(q); saveQ(); hits.push(now); qRate.set(ip, hits);
  return [200, {ok: true}];
}
function questionsAdmin(b) {
  const find = id => { for (const k of ['pending', 'approved']) { const i = QS[k].findIndex(q => q.id === id); if (i >= 0) return [k, i]; } return [null, -1]; };
  const [k, i] = find(String(b.id || '')); if (!k) return [404, {error: 'question introuvable'}];
  const q = QS[k][i];
  if (b.action === 'save' || b.action === 'approve') {
    if (b.q) { const [c, err] = cleanQ({...q, ...b.q}); if (!c) return [400, {error: err}]; Object.assign(q, c); }
    if (b.action === 'approve' && k === 'pending') { QS.pending.splice(i, 1); q.ok = Date.now(); QS.approved.push(q); }
  } else if (b.action === 'reject' || b.action === 'remove') {
    QS[k].splice(i, 1); if (q.photo) fs.unlink(path.join(QP, q.id + '.jpg'), () => {});
  } else return [400, {error: 'action inconnue'}];
  saveQ(); return [200, {ok: true}];
}

// ---------- http
const TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg'};
const cacheFor = f => f.endsWith('.html') ? 'no-cache' : /[\\/](img|fonts|audio)[\\/]/.test(f) ? 'public, max-age=604800' : 'public, max-age=3600';

// ---------- fichiers du jeu : compressés une fois (brotli / gzip) et gardés en mémoire, revalidation par ETag ; les fichiers versionnés (?v=) sont gardés un an
const ZIP = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.bin', '.webmanifest']);
const statCache = new Map();
function packed(f, st, cb) {
  const c = statCache.get(f);
  if (c && c.m === st.mtimeMs && c.size === st.size) return cb(null, c);
  fs.readFile(f, (e, d) => {
    if (e) return cb(e);
    const o = {m: st.mtimeMs, size: st.size, raw: d, etag: 'W/"' + st.size.toString(36) + '-' + Math.round(st.mtimeMs).toString(36) + '"'};
    if (!ZIP.has(path.extname(f)) || d.length < 1024) { if (ZIP.has(path.extname(f))) statCache.set(f, o); return cb(null, o); }   // les images ne restent pas en mémoire
    zlib.brotliCompress(d, {params: {[zlib.constants.BROTLI_PARAM_QUALITY]: 9, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: d.length}}, (e1, br) => {
      zlib.gzip(d, {level: 9}, (e2, gz) => {
        if (!e1 && br.length < d.length) o.br = br; if (!e2 && gz.length < d.length) o.gz = gz;
        statCache.set(f, o); cb(null, o);
      });
    });
  });
}
// musiques : lues par morceaux (les iPhone exigent les requêtes « Range » pour l'audio), sans tout charger en mémoire
function serveMedia(req, res, f, st) {
  const etag = 'W/"' + st.size.toString(36) + '-' + Math.round(st.mtimeMs).toString(36) + '"';
  const h = {'Content-Type': TYPES[path.extname(f)], 'Cache-Control': cacheFor(f), 'Accept-Ranges': 'bytes', 'ETag': etag, 'X-Content-Type-Options': 'nosniff'};
  if (String(req.headers['if-none-match'] || '') === etag && !req.headers.range) { res.writeHead(304, h); return res.end(); }
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range || '').trim());
  let a = 0, b = st.size - 1, code = 200;
  if (m && (m[1] || m[2])) {
    if (m[1]) { a = +m[1]; if (m[2]) b = Math.min(+m[2], st.size - 1); } else { a = Math.max(0, st.size - +m[2]); }
    if (a > b || a >= st.size) { res.writeHead(416, {'Content-Range': `bytes */${st.size}`}); return res.end(); }
    code = 206; h['Content-Range'] = `bytes ${a}-${b}/${st.size}`;
  }
  h['Content-Length'] = b - a + 1; res.writeHead(code, h);
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(f, {start: a, end: b}).on('error', () => res.destroy()).pipe(res);
}
function serveStatic(req, res, f, versioned) {
  fs.stat(f, (e, st) => {
    if (e || !st.isFile()) return send(res, 404, {error: 'introuvable'});
    if (path.extname(f) === '.mp3') return serveMedia(req, res, f, st);
    packed(f, st, (e2, o) => {
      if (e2) return send(res, 404, {error: 'introuvable'});
      const h = {'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': versioned && !f.endsWith('.html') ? 'public, max-age=31536000, immutable' : cacheFor(f),
        'X-Content-Type-Options': 'nosniff', 'ETag': o.etag, 'Vary': 'Accept-Encoding'};
      if (String(req.headers['if-none-match'] || '') === o.etag) { res.writeHead(304, h); return res.end(); }
      const ae = String(req.headers['accept-encoding'] || ''); let body = o.raw;
      if (o.br && /\bbr\b/.test(ae)) { body = o.br; h['Content-Encoding'] = 'br'; } else if (o.gz && /\bgzip\b/.test(ae)) { body = o.gz; h['Content-Encoding'] = 'gzip'; }
      h['Content-Length'] = body.length;
      res.writeHead(200, h); res.end(req.method === 'HEAD' ? undefined : body);
    });
  });
}
const send = (res, code, obj) => { res.writeHead(code, {'Content-Type': 'application/json', 'Cache-Control': 'no-store'}); res.end(JSON.stringify(obj)); };
function body(req, max = 8192) {
  return new Promise((ok, ko) => {
    let s = '', big = false;
    req.on('data', c => { if (big) return; s += c; if (s.length > max) { big = true; s = ''; } });   // trop gros : on lit jusqu'au bout sans garder, puis on répond poliment
    req.on('end', () => { if (big) return ko(Object.assign(new Error('photo trop lourde'), {code: 413})); try { ok(JSON.parse(s || '{}')); } catch (e) { ko(new Error('JSON invalide')); } });
    req.on('error', ko);
  });
}
const okTok = t => typeof t === 'string' && /^[A-Za-z0-9_-]{8,64}$/.test(t);
const okVal = v => v === null || typeof v === 'boolean' || (typeof v === 'number' && isFinite(v)) || (typeof v === 'string' && v.length <= 40)
  || (Array.isArray(v) && v.length <= 4 && v.every(x => typeof x === 'string' && x.length <= 40));

// ---------- comptes joueurs (pseudo + avatar + code à 4 chiffres) : statistiques, championnat du mois, records d'arcade
const ACC_F = path.join(DATA, 'accounts.json');
let ACC = {list: [], recent: []};
try { ACC = JSON.parse(fs.readFileSync(ACC_F, 'utf8')); ACC.list = ACC.list || []; ACC.recent = ACC.recent || []; } catch (e) { /* pas encore de comptes */ }
// le chrono du lycée est passé à 3 manches : on efface une fois ses anciens records (ils ne se comparent plus)
if (!ACC.reset_chrono3) { ACC.list.forEach(a => { if (a.ar) delete a.ar.chrono; }); ACC.reset_chrono3 = 1; try { fs.writeFileSync(ACC_F, JSON.stringify(ACC)); } catch (e) { /* pas de fichier encore */ } }
if (!ACC.reset_cpt_a) { ACC.list.forEach(a => { if (a.ar) for (const g of ['tireuse', 'quad', 'degaine']) delete a.ar[g]; }); ACC.reset_cpt_a = 1; try { fs.writeFileSync(ACC_F, JSON.stringify(ACC)); } catch (e) { /* pas de fichier encore */ } }   // tireuse, quad, dégaine refaits
if (!ACC.reset_cpt_b) { ACC.list.forEach(a => { if (a.ar) for (const g of ['commande', 'attrape', 'pong', 'tape', 'pyramide']) delete a.ar[g]; }); ACC.reset_cpt_b = 1; try { fs.writeFileSync(ACC_F, JSON.stringify(ACC)); } catch (e) { /* pas de fichier encore */ } }   // les 5 autres jeux du comptoir refaits
if (!ACC.reset_radeaux2) { ACC.list.forEach(a => { if (a.ar) delete a.ar.radeaux; }); ACC.reset_radeaux2 = 1; try { fs.writeFileSync(ACC_F, JSON.stringify(ACC)); } catch (e) { /* pas de fichier encore */ } }   // les radeaux comptent maintenant en points
let accTimer = 0;
const saveAcc = () => { clearTimeout(accTimer); accTimer = setTimeout(() => fs.writeFile(ACC_F + '.tmp', JSON.stringify(ACC), e => { if (!e) fs.rename(ACC_F + '.tmp', ACC_F, () => {}); }), 300); };
const AVS = [...NAMES, '🍺', '🎮', '🔥', '😎', '🤠', '👑', '🐐', '🦁', '🦊', '🐸', '🍕', '⚽'];
const ARC = ['chrono', 'tireuse', 'quad', 'degaine', 'commande', 'attrape', 'pong', 'tape', 'pyramide', 'chaises', 'moussette', 'tennis', 'courses', 'basket', 'salto', 'transfo', 'tampon', 'balance', 'prisonnier', 'controle', 'guetteur', 'vitrail', 'corde', 'sac', 'flechettes', 'maire', 'radeaux', 'capsules', 'petard', 'descente', 'glissade', 'cave', 'banda', 'peche', 'memo', 'golf', 'couvent', 'nuit', 'cache', 'blindtest', 'babyfoot', 'pintes', 'chamboule', 'petanque'];   // tous les jeux d'arcade (pas le chifoumi)
const normName = s => String(s || '').normalize('NFC').trim().replace(/\s+/g, ' ');
const keyName = s => normName(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const okName = s => /^[\p{L}\p{N} ._'’-]{2,16}$/u.test(s);
const pinHash = (pin, salt) => crypto.scryptSync(String(pin), salt, 32).toString('hex');
const tokHash = t => crypto.createHash('sha256').update(String(t)).digest('hex');
const ADMIN_ACCS = String(process.env.ADMIN_USERS || 'Redacraft').split(',').map(x => keyName(x)).filter(Boolean);   // les comptes qui ont l'interface admin
const accIsAdmin = a => !!a && ADMIN_ACCS.includes(a.nk);
const admFails = new Map();                                // un compte admin : 5 codes faux en 1 h (toutes adresses confondues) et il se bloque 1 h
const accByTok = t => typeof t === 'string' && /^[a-f0-9]{48}$/.test(t) ? ACC.list.find(a => (a.toks || []).includes(tokHash(t))) : null;
const monthKey = (d = new Date()) => d.toISOString().slice(0, 7);
const blankSt = () => ({g: 0, w: 0, pod: 0, pts: 0, best: 0, perso: {}, solo: {g: 0, w: 0}});
const pubAcc = (a, full) => ({id: a.id, name: a.name, av: a.av, created: a.created, st: a.st, mo: a.mo || {}, ar: a.ar || {}, qn: Object.values(a.qz || {}).filter(v => v === 1).length, ...(full ? {games: (a.games || []).slice(0, 25)} : {})});
const meAcc = a => ({...pubAcc(a, true), qz: a.qz || {}, ...(accIsAdmin(a) ? {adm: true} : {})});   // son propre compte : avec ses cartes quiz réussies (1) / ratées (0)
function newTok(a) { const t = crypto.randomBytes(24).toString('hex'); a.toks = [tokHash(t), ...(a.toks || [])].slice(0, 8); return t; }
const tries = new Map();
function accApi(route, b, ip) {
  if (route === 'new') {
    const name = normName(b.name);
    if (!okName(name)) return [400, {error: 'Pseudo : 2 à 16 lettres ou chiffres.'}];
    if (!/^\d{4}$/.test(String(b.pin || ''))) return [400, {error: 'Le code fait 4 chiffres.'}];
    if (!AVS.includes(b.av)) return [400, {error: 'Choisis un avatar.'}];
    if (ACC.list.some(a => a.nk === keyName(name))) return [409, {error: 'Ce pseudo est déjà pris.'}];
    if (ACC.list.length >= 500) return [503, {error: 'Trop de comptes.'}];
    const salt = crypto.randomBytes(12).toString('hex');
    const a = {id: crypto.randomBytes(6).toString('hex'), name, nk: keyName(name), av: b.av, salt, pin: pinHash(b.pin, salt), toks: [], created: Date.now(), st: blankSt(), mo: {}, ar: {}, games: []};
    const tok = newTok(a); ACC.list.push(a); saveAcc();
    return [200, {tok, me: meAcc(a)}];
  }
  if (route === 'login') {
    const nk = keyName(b.name), k = ip + '|' + nk, now = Date.now(), tr = tries.get(k) || {n: 0, t: now};
    if (now - tr.t > 10 * 60e3) { tr.n = 0; tr.t = now; }
    if (tr.n >= 6) return [429, {error: 'Trop d’essais : réessaie dans 10 minutes.'}];
    const a = ACC.list.find(x => x.nk === nk), af = a && accIsAdmin(a) ? admFails.get(a.nk) || {n: 0, t: now} : null;
    if (af && now - af.t > 60 * 60e3) { af.n = 0; af.t = now; }
    if (af && af.n >= 5) return [429, {error: 'Trop d’essais sur ce compte : réessaie dans une heure.'}];
    const ok = a && /^\d{4}$/.test(String(b.pin || '')) && crypto.timingSafeEqual(Buffer.from(pinHash(b.pin, a.salt), 'hex'), Buffer.from(a.pin, 'hex'));
    if (!ok) { tr.n++; tries.set(k, tr); if (af) { af.n++; admFails.set(a.nk, af); } return [401, {error: 'Pseudo ou code incorrect.'}]; }
    tries.delete(k); if (af) admFails.delete(a.nk); const tok = newTok(a); saveAcc();
    return [200, {tok, me: meAcc(a)}];
  }
  const a = accByTok(b.atok);
  if (!a) return [401, {error: 'compte introuvable'}];
  if (route === 'me') return [200, {me: meAcc(a)}];
  if (route === 'quiz') {                                   // résultats de cartes quiz : [[ref, 1 réussie | 0 ratée], …] ; une carte réussie le reste
    const items = Array.isArray(b.items) ? b.items.slice(0, 400) : [];
    a.qz = a.qz || {};
    for (const it of items) {
      const ref = Array.isArray(it) ? String(it[0] || '') : '', ok = Array.isArray(it) && (it[1] === 1 || it[1] === true);
      if (!/^Q\d{1,4}[a-z]?$/.test(ref)) continue;
      if (ok) a.qz[ref] = 1; else if (!(ref in a.qz) && Object.keys(a.qz).length < 3000) a.qz[ref] = 0;
    }
    saveAcc(); return [200, {qz: a.qz}];
  }
  if (route === 'logout') { a.toks = (a.toks || []).filter(h => h !== tokHash(b.atok)); saveAcc(); return [200, {ok: true}]; }
  if (route === 'edit') { if (!AVS.includes(b.av)) return [400, {error: 'avatar'}]; a.av = b.av; saveAcc(); return [200, {me: meAcc(a)}]; }
  if (route === 'arcade') {
    if (!ARC.includes(b.game) || typeof b.k !== 'number' || !isFinite(b.k) || typeof b.txt !== 'string' || b.txt.length > 60) return [400, {error: 'record invalide'}];
    a.ar = a.ar || {}; const old = a.ar[b.game], best = !old || b.k > old.k;
    if (best) { a.ar[b.game] = {k: b.k, txt: b.txt, at: Date.now()}; saveAcc(); }
    return [200, {best, rec: a.ar[b.game]}];
  }
  if (route === 'solo') {                                   // partie contre des bots : à part, hors classement
    if (now() - (a.soloAt || 0) < 30e3) return [429, {error: 'doucement'}];
    const r = cleanRes(b.res, null); if (!r || !NAMES.includes(b.me)) return [400, {error: 'résultat invalide'}];
    a.soloAt = now(); a.st.solo = a.st.solo || {g: 0, w: 0}; a.st.solo.g++; if (r[0].n === b.me) a.st.solo.w++;
    a.games = [{at: now(), solo: true, me: b.me, rank: r.findIndex(x => x.n === b.me) + 1, res: r.map(x => [x.n, x.tot])}, ...(a.games || [])].slice(0, 30);
    saveAcc(); return [200, {ok: true}];
  }
  return [404, {error: 'introuvable'}];
}
const now = () => Date.now();
function cleanRes(res, roster) {
  if (!Array.isArray(res) || res.length < 2 || res.length > 8) return null;
  const out = res.map(x => ({n: String(x && x.n), tot: Math.round(+x.tot), pintes: Math.round(+x.pintes), troph: Math.round(+x.troph || 0)}));
  if (out.some(x => !NAMES.includes(x.n) || !isFinite(x.tot) || Math.abs(x.tot) > 2000)) return null;
  if (roster && (out.length !== roster.length || out.some(x => !roster.includes(x.n)))) return null;
  return out;
}
function recordGame(r, res) {                               // une partie en ligne terminée : on la compte pour chaque compte assis
  const acc = r.acc || {}, at = now(), mk = monthKey(), hum = Object.entries(acc).map(([n, id]) => [n, ACC.list.find(a => a.id === id)]).filter(([n, a]) => a && r.game.humans.includes(n));
  const sum = {at, gid: r.game.gid, mode: modeOf(r), res: res.map(x => [x.n, x.tot]), who: Object.fromEntries(hum.map(([n, a]) => [n, a.name]))};
  for (const [n, a] of hum) {
    const i = res.findIndex(x => x.n === n), me = res[i];
    a.st = a.st || blankSt(); a.st.g++; if (i === 0) a.st.w++; if (i < 3) a.st.pod++;
    a.st.pts += me.tot; a.st.best = Math.max(a.st.best || 0, me.tot); a.st.perso[n] = (a.st.perso[n] || 0) + 1;
    a.mo = a.mo || {}; const m = a.mo[mk] = a.mo[mk] || {g: 0, w: 0, p: 0}; m.g++; if (i === 0) m.w++; m.p += [3, 2, 1][i] || 0;
    a.games = [{...sum, me: n, rank: i + 1}, ...(a.games || [])].slice(0, 30);
  }
  if (hum.length) { ACC.recent = [sum, ...(ACC.recent || [])].slice(0, 30); saveAcc(); }
  return hum.length;
}
function board() {
  const mk = monthKey(), pl = ACC.list.map(a => pubAcc(a));
  // à score égal, la place revient à celui qui l'a fait en premier (la couronne ne change pas de tête sur une égalité)
  const arcade = Object.fromEntries(ARC.map(g => [g, ACC.list.filter(a => a.ar && a.ar[g]).map(a => ({id: a.id, name: a.name, av: a.av, k: a.ar[g].k, txt: a.ar[g].txt, at: a.ar[g].at || 0})).sort((x, y) => y.k - x.k || x.at - y.at).slice(0, 10)]));
  return {month: mk, players: pl, arcade, recent: (ACC.recent || []).slice(0, 20)};
}

// ---------- le journal des mini-jeux (onglet « Mini-jeux » de l'admin) : chaque mini-jeu terminé, en arcade, en défi ou pendant une partie,
// avec ou sans compte (sans compte : un petit numéro d'appareil tiré au hasard, rien d'autre). Les 4 000 derniers sont gardés.
const MGL_F = path.join(DATA, 'minijeux.json');
let MGL = [];
try { MGL = JSON.parse(fs.readFileSync(MGL_F, 'utf8')); if (!Array.isArray(MGL)) MGL = []; } catch (e) { /* pas encore de journal */ }
let mglTimer = 0;
const saveMgl = () => { clearTimeout(mglTimer); mglTimer = setTimeout(() => fs.writeFile(MGL_F + '.tmp', JSON.stringify(MGL), e => { if (!e) fs.rename(MGL_F + '.tmp', MGL_F, () => {}); }), 1500); };
const mglRate = new Map();          // par appareil : un mini-jeu toutes les 2 s au plus (il en dure 30) et 800 par jour
function mgLog(b, ip) {
  const g = String(b.game || ''), m = ['arcade', 'defi', 'partie'].includes(b.m) ? b.m : '';
  if (!ARC.includes(g) || !m || typeof b.k !== 'number' || !isFinite(b.k) || Math.abs(b.k) > 1e9 || typeof b.txt !== 'string' || b.txt.length > 80) return [400, {error: 'mini-jeu invalide'}];
  const a = accByTok(b.atok), dv = typeof b.dv === 'string' && /^[a-f0-9]{6}$/.test(b.dv) ? b.dv : '';
  const t = now(), rk = ip + '|' + (a ? a.id : dv), q = mglRate.get(rk) || {t: 0, d: t, n: 0};
  if (t - q.d > 86400e3) { q.d = t; q.n = 0; }
  if (t - q.t < 2000 || q.n >= 800) return [429, {error: 'doucement'}];
  q.t = t; q.n++; mglRate.set(rk, q);
  if (mglRate.size > 5000) for (const [k, v] of mglRate) if (t - v.t > 86400e3) mglRate.delete(k);
  const e = {at: t, g, m, k: Math.round(b.k * 1000) / 1000, txt: b.txt.slice(0, 80)};
  if (a) { e.id = a.id; a.mgn = (a.mgn || 0) + 1; a.mgAt = t; saveAcc(); } else if (dv) e.dv = dv;
  if (NAMES.includes(b.pn)) e.pn = b.pn;                    // le perso joué
  if (b.best === true) e.best = 1;                          // record perso battu (arcade)
  if (m === 'defi') { if (NAMES.includes(b.vs)) e.vs = b.vs; e.win = b.win ? 1 : 0; }
  if (m === 'partie') {
    if (['classique', 'ultra', 'tournoi'].includes(b.mode)) e.mode = b.mode;
    if (b.net) e.net = 1;
    if (Number.isInteger(b.of) && b.of >= 1 && b.of <= 8 && Number.isInteger(b.rank) && b.rank >= 1 && b.rank <= b.of) { e.rank = b.rank; e.of = b.of; }
  }
  MGL.unshift(e); if (MGL.length > 4000) MGL.length = 4000; saveMgl();
  return [200, {ok: true}];
}
// pour l'admin : le nom et l'avatar du compte (lus au moment de l'affichage : un pseudo changé ou un compte supprimé se voient)
function mgView(e) { if (!e.id) return e; const a = ACC.list.find(x => x.id === e.id); return a ? {...e, name: a.name, av: a.av} : {...e, gone: 1}; }
function mgStats() {
  const t = now(), day = MGL.filter(e => t - e.at < 86400e3), week = MGL.filter(e => t - e.at < 7 * 86400e3), by = {};
  for (const e of week) by[e.g] = (by[e.g] || 0) + 1;
  return {day: day.length, week: week.length, total: MGL.length, who: new Set(day.map(e => e.id || 'dv' + (e.dv || '?'))).size,
    top: Object.entries(by).sort((x, y) => y[1] - x[1]).slice(0, 8)};
}



// ---------- journal des bugs (erreurs JavaScript des joueurs + bouton « Signaler un bug ») et tableau de bord admin
const BUG_F = path.join(DATA, 'bugs.json');
let BUGS = []; try { BUGS = JSON.parse(fs.readFileSync(BUG_F, 'utf8')); } catch (e) { /* pas encore de journal */ }
let bugTimer = 0;
const saveBugs = () => { clearTimeout(bugTimer); bugTimer = setTimeout(() => fs.writeFile(BUG_F + '.tmp', JSON.stringify(BUGS), e => { if (!e) fs.rename(BUG_F + '.tmp', BUG_F, () => {}); }), 400); };
const cleanML = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0009\u000b-\u001f<>]/g, '').slice(0, n);
const bugRate = new Map();
function bugPost(b, ip) {
  const now = Date.now(), hits = (bugRate.get(ip) || []).filter(t => now - t < 3600e3);
  if (hits.length >= 40) return [429, {error: 'trop de signalements, réessaie plus tard'}];
  const kind = b.kind === 'report' ? 'report' : 'error';
  const msg = cleanML(b.msg, kind === 'report' ? 1500 : 400).trim(); if (!msg) return [400, {error: 'message vide'}];
  const e = {kind, msg, stack: cleanML(b.stack, 1600), where: clean(b.where, 200), build: clean(b.build, 60), ua: clean(b.ua, 180), who: clean(b.who, 24), room: clean(b.room, 8), screen: clean(b.screen, 40)};
  hits.push(now); bugRate.set(ip, hits);
  if (kind === 'error') {
    const sig = e.msg + '|' + e.where, d = BUGS.find(x => x.sig === sig && !x.done);
    if (d) { d.n++; d.last = now; d.build = e.build || d.build; saveBugs(); return [200, {ok: true}]; }
    e.sig = sig;
  }
  BUGS.unshift({id: now.toString(36) + crypto.randomBytes(3).toString('hex'), at: now, last: now, n: 1, done: false, ...e});
  if (BUGS.length > 400) BUGS.length = 400;
  saveBugs(); return [200, {ok: true}];
}
setInterval(() => { const now = Date.now(); for (const [k, v] of bugRate) if (!v.some(t => now - t < 3600e3)) bugRate.delete(k); }, 600e3).unref();
const T0 = Date.now();
let BUILD_ID = '?'; try { BUILD_ID = (fs.readFileSync(path.join(PUB, 'index.html'), 'utf8').match(/const BUILD = '([^']+)'/) || [])[1] || '?'; } catch (e) { /* rien */ }
// ---------- mises à jour automatiques et sauvegardes : état écrit par les scripts du VPS dans <dossier du jeu>/etat
function readEtat() {
  const rd = f => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'etat', f), 'utf8')); } catch (e) { return null; } };
  return {maj: rd('maj.json'), sauvegarde: rd('sauvegarde.json'), cles: rd('cles.json')};
}
function adminView() {
  const rs = [...rooms.values()].sort((a, b) => (b.touched || b.created) - (a.touched || a.created)).slice(0, 80).map(r => ({
    code: r.code, status: r.status, created: r.created, touched: r.touched || r.created, online: r.clients.size, roster: rosterOf(r), mode: modeOf(r),
    seated: NAMES.filter(n => r.seats && r.seats[n]), who: Object.fromEntries(Object.entries(r.acc || {}).map(([n, id]) => [n, (ACC.list.find(a => a.id === id) || {}).name]).filter(x => x[1])),
    moves: Object.keys(r.inputs || {}).length, result: r.result ? r.result.slice(0, 8).map(x => ({n: x.n, tot: x.tot})) : null}));
  const accs = ACC.list.map(a => ({id: a.id, name: a.name, av: a.av, created: a.created, g: (a.st && a.st.g) || 0, w: (a.st && a.st.w) || 0, solo: (a.st && a.st.solo && a.st.solo.g) || 0, mg: a.mgn || 0, last: Math.max(((a.games || [])[0] || {}).at || a.created, a.mgAt || 0)}))
    .sort((a, b) => b.last - a.last);
  return {build: BUILD_ID, up: Date.now() - T0, mem: Math.round(process.memoryUsage().rss / 1048576),
    stats: {rooms: rooms.size, playing: rs.filter(r => r.status === 'play').length, online: [...rooms.values()].reduce((s, r) => s + r.clients.size, 0), accounts: ACC.list.length, album: album.length, pending: QS.pending.length, approved: QS.approved.length, bugs: BUGS.filter(b => !b.done).length, mg: mgStats()},
    rooms: rs, bugs: BUGS.slice(0, 250), accounts: accs, album: album.slice(0, 150).map(({key, ...a}) => a), mg: MGL.slice(0, 300).map(mgView), serveur: readEtat()};
}
function adminAction(b) {
  const id = String(b.id || '');
  // « Sauvegarder maintenant » : le script du VPS voit ce fichier (dans le volume de données) et lance la sauvegarde dans la minute
  if (b.action === 'sauvegarde') { try { fs.writeFileSync(path.join(DATA, '.sauvegarde-demandee'), String(Date.now())); return [200, {ok: true}]; } catch (e) { return [500, {error: 'impossible de demander la sauvegarde'}]; } }
  switch (b.action) {
    case 'bug-done': { const x = BUGS.find(q => q.id === id); if (!x) return [404, {error: 'introuvable'}]; x.done = !x.done; saveBugs(); return [200, {ok: true}]; }
    case 'bug-del': BUGS = BUGS.filter(q => q.id !== id); saveBugs(); return [200, {ok: true}];
    case 'bug-clear': BUGS = BUGS.filter(q => !q.done); saveBugs(); return [200, {ok: true}];
    case 'acc-pin': {
      const a = ACC.list.find(q => q.id === id); if (!a) return [404, {error: 'compte introuvable'}];
      if (!/^\d{4}$/.test(String(b.pin || ''))) return [400, {error: 'Le code fait 4 chiffres.'}];
      a.salt = crypto.randomBytes(12).toString('hex'); a.pin = pinHash(b.pin, a.salt); a.toks = []; saveAcc(); return [200, {ok: true}];
    }
    case 'acc-del': { const n = ACC.list.length; ACC.list = ACC.list.filter(q => q.id !== id); if (ACC.list.length === n) return [404, {error: 'compte introuvable'}]; saveAcc(); return [200, {ok: true}]; }
    case 'album-del': {
      const a = album.find(q => q.id === id); if (!a) return [404, {error: 'photo introuvable'}];
      album = album.filter(q => q.id !== id); for (const x of ['.jpg', '_t.jpg', '.json']) fs.unlink(path.join(ALB, id + x), () => {}); return [200, {ok: true}];
    }
    case 'room-del': {
      const r = rooms.get(id); if (!r) return [404, {error: 'salle introuvable'}];
      for (const c of r.clients) { sse(c.res, 'closed', {}); try { c.res.end(); } catch (e) { /* rien */ } }
      rooms.delete(id); clearTimeout(r.timer); fs.unlink(path.join(DATA, id + '.json'), () => {}); return [200, {ok: true}];
    }
  }
  return [400, {error: 'action inconnue'}];
}
// ---------- le blind test du Casino : les extraits de 30 s de Deezer (leurs liens expirent : on les redemande à chaque partie)
const DZ = new Map();                                              // id → {at, v} (gardé 8 minutes)
function dzFetch(id) {
  return new Promise(ok => {
    const rq = require('https').get('https://api.deezer.com/track/' + id, {timeout: 6000}, r => {
      let b = ''; r.setEncoding('utf8'); r.on('data', d => { b += d; if (b.length > 2e5) rq.destroy(); });
      r.on('end', () => { let v = null; try { const d = JSON.parse(b); if (d && typeof d.preview === 'string' && /^https:\/\/[a-z0-9.-]+\.dzcdn\.net\//.test(d.preview)) v = {p: d.preview}; } catch (e) { /* rien */ } if (v) DZ.set(id, {at: Date.now(), v}); if (DZ.size > 500) DZ.delete(DZ.keys().next().value); ok(v); });
    });
    rq.on('timeout', () => rq.destroy()); rq.on('error', () => ok(null));
  });
}
// plusieurs téléphones demandent les mêmes extraits en même temps : une seule question à Deezer par morceau, et un deuxième essai
// si Deezer a refusé (il limite à 50 questions en 5 secondes)
const DZP = new Map();
function dzTrack(id) {
  const c = DZ.get(id); if (c && Date.now() - c.at < 8 * 60e3) return Promise.resolve(c.v);
  if (DZP.has(id)) return DZP.get(id);
  const pr = dzFetch(id).then(v => v || new Promise(r => setTimeout(r, 1300)).then(() => dzFetch(id))).finally(() => DZP.delete(id));
  DZP.set(id, pr); return pr;
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;
  try {
    if (p === '/api/ping') return send(res, 200, {ok: true});
    if (p === '/tv' || p === '/tele' || p === '/télé') { res.writeHead(302, {Location: '/#tele'}); return res.end(); }   // l'adresse courte à taper sur la télé
    if (p === '/api/board' && req.method === 'GET') return send(res, 200, board());
    if (p === '/api/dz' && req.method === 'GET') {                 // ?ids=1,2,3 (8 au plus) → {id: {p: l'extrait}}
      const ids = String(url.searchParams.get('ids') || '').split(',').filter(x => /^[0-9]{1,12}$/.test(x)).slice(0, 12);
      const out = {}; await Promise.all(ids.map(async id => { const v = await dzTrack(id); if (v) out[id] = v; }));
      return send(res, 200, out);
    }
    if (p === '/api/acc/view' && req.method === 'GET') { const a = ACC.list.find(x => x.id === url.searchParams.get('id')); return a ? send(res, 200, {acc: pubAcc(a, true)}) : send(res, 404, {error: 'introuvable'}); }
    if (p === '/api/mg' && req.method === 'POST') {          // un mini-jeu terminé (pour le journal de l'admin)
      const b = await body(req, 2048), xf = String(req.headers['x-forwarded-for'] || '').split(',').map(x => x.trim()).filter(Boolean);
      const [code, out] = mgLog(b, xf[xf.length - 1] || req.socket.remoteAddress || '?'); return send(res, code, out);
    }
    const acm = p.match(/^\/api\/acc\/(new|login|me|logout|edit|arcade|solo|quiz)$/);
    if (acm && req.method === 'POST') {
      const b = await body(req);
      const xf = String(req.headers['x-forwarded-for'] || '').split(',').map(x => x.trim()).filter(Boolean);
      const [code, out] = accApi(acm[1], b, xf[xf.length - 1] || req.socket.remoteAddress || '?');
      return send(res, code, out);
    }
    if (p === '/api/album' && req.method === 'GET') {
      const before = +url.searchParams.get('before') || Infinity, lim = Math.max(1, Math.min(60, +url.searchParams.get('limit') || 30));
      const list = album.filter(a => a.at < before).slice(0, lim);
      return send(res, 200, {items: list.map(({key, ...a}) => a), more: album.filter(a => a.at < before).length > lim, total: album.length});
    }
    if (p === '/api/album' && req.method === 'POST') {
      const b = await body(req, 4000 * 1024);
      const xf = String(req.headers['x-forwarded-for'] || '').split(',').map(x => x.trim()).filter(Boolean);
      const [code, out] = albumPost(b, xf[xf.length - 1] || req.socket.remoteAddress || '?');
      return send(res, code, out);
    }
    if (p === '/api/questions' && req.method === 'GET') return send(res, 200, {items: QS.approved.map(pubQ)});
    if (p === '/api/questions' && req.method === 'POST') {
      const b = await body(req, 1300 * 1024);
      const xf = String(req.headers['x-forwarded-for'] || '').split(',').map(x => x.trim()).filter(Boolean);
      const [code, out] = questionsPost(b, xf[xf.length - 1] || req.socket.remoteAddress || '?');
      return send(res, code, out);
    }
    if (p === '/api/bug' && req.method === 'POST') {
      const b = await body(req, 16384);
      const xf = String(req.headers['x-forwarded-for'] || '').split(',').map(x => x.trim()).filter(Boolean);
      const [code, out] = bugPost(b, xf[xf.length - 1] || req.socket.remoteAddress || '?');
      return send(res, code, out);
    }
    if (p === '/api/admin') {
      if (!isAdmin(req)) return send(res, 403, {error: ADMIN ? 'clé admin incorrecte' : 'la clé admin n’est pas configurée sur le serveur'});
      if (req.method === 'GET' && url.searchParams.has('mgb')) { const t = +url.searchParams.get('mgb') || 0; return send(res, 200, {mg: MGL.filter(e => e.at < t).slice(0, 300).map(mgView)}); }   // « Voir plus »
      if (req.method === 'GET') return send(res, 200, adminView());
      const [code, out] = adminAction(await body(req, 4096)); return send(res, code, out);
    }
    if (p === '/api/questions/admin') {
      if (!isAdmin(req)) return send(res, 403, {error: ADMIN ? 'clé admin incorrecte' : 'la clé admin n’est pas configurée sur le serveur'});
      if (req.method === 'GET') return send(res, 200, {pending: QS.pending.map(q => ({...pubQ(q), at: q.at})), approved: QS.approved.map(q => ({...pubQ(q), at: q.at}))});
      const [code, out] = questionsAdmin(await body(req, 16384)); return send(res, code, out);
    }
    const qm = p.match(/^\/qphoto\/([a-z0-9]{8,30})\.jpg$/);
    if (qm) {
      return fs.readFile(path.join(QP, qm[1] + '.jpg'), (e, d) => {
        if (e) return send(res, 404, {error: 'introuvable'});
        res.writeHead(200, {'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400', 'X-Content-Type-Options': 'nosniff'}); res.end(d);
      });
    }
    const am = p.match(/^\/album\/([a-z0-9]{8,30})(_t)?\.jpg$/);
    if (am) {
      return fs.readFile(path.join(ALB, am[1] + (am[2] || '') + '.jpg'), (e, d) => {
        if (e) return send(res, 404, {error: 'introuvable'});
        res.writeHead(200, {'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=2592000, immutable', 'X-Content-Type-Options': 'nosniff'}); res.end(d);
      });
    }
    if (req.method === 'POST' && p === '/api/room') {
      const b = await body(req); if (!okTok(b.token)) return send(res, 400, {error: 'jeton manquant'});
      const r = {code: newCode(), created: Date.now(), host: b.token, status: 'lobby', mode: b.mode === 'classique' || b.mode === 'tournoi' ? b.mode : 'ultra', seats: Object.fromEntries(NAMES.map(n => [n, null])), roster: CLASSIC.slice(), game: null, inputs: {}, clients: new Set()};
      if (b.tv === true) r.tv = b.token;                     // le mode télé : la télé crée la salle et la regarde
      rooms.set(r.code, r); persist(r);
      return send(res, 200, {code: r.code});
    }
    const m = p.match(/^\/api\/room\/([A-Z0-9]{5})\/(events|seat|start|input|lobby|emote|live|roster|result|mode|opts)$/);
    if (m) {
      const r = rooms.get(m[1]);
      if (m[2] === 'events') {
        const tok = url.searchParams.get('token');
        res.writeHead(200, {'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', 'Connection': 'keep-alive', 'X-Accel-Buffering': 'no'});
        res.write('retry: 2000\n\n');
        if (!r) { sse(res, 'gone', {}); return res.end(); }
        const c = {res, tok: okTok(tok) ? tok : null};
        r.clients.add(c);
        sse(res, 'state', view(r, c.tok)); pushState(r);
        const ping = setInterval(() => { try { res.write(': ping\n\n'); } catch (e) {} }, 20000);
        req.on('close', () => { clearInterval(ping); r.clients.delete(c); pushState(r); });
        return;
      }
      if (req.method !== 'POST') return send(res, 405, {error: 'méthode'});
      if (!r) return send(res, 404, {error: 'salle introuvable'});
      const b = await body(req); const tok = b.token;
      if (!okTok(tok)) return send(res, 400, {error: 'jeton manquant'});
      const seated = Object.values(r.seats).includes(tok);
      if (m[2] === 'seat') {
        if (r.status !== 'lobby') return send(res, 409, {error: 'la partie a commencé'});
        if (!NAMES.includes(b.n)) return send(res, 400, {error: 'perso inconnu'});
        if (b.free === true) {                        // le chef libère la place d'un autre (mauvais perso, pote parti…)
          if (!isChef(r, tok)) return notChef(res, r, 'gère les places');
          const t = r.seats[b.n]; if (t && t !== tok) { r.seats[b.n] = null; if (r.acc) delete r.acc[b.n]; if (r.seatAt) delete r.seatAt[t]; }
          persist(r); pushState(r); return send(res, 200, {ok: true});
        }
        if (b.take && !poolOf(r).includes(b.n)) return send(res, 409, {error: b.n + ' n’est pas dans la version Classique'});
        if (b.take) {
          if (r.seats[b.n] && r.seats[b.n] !== tok) return send(res, 409, {error: 'place déjà prise'});
          const ro = rosterOf(r);
          if (!ro.includes(b.n)) { if (ro.length >= maxOf(r)) return send(res, 409, {error: maxOf(r) + ' joueurs maximum'}); r.roster = NAMES.filter(n => ro.includes(n) || n === b.n); }
          r.seatAt = r.seatAt || {}; if (!seated || !r.seatAt[tok]) r.seatAt[tok] = Date.now();   // l'ordre d'arrivée (pour passer chef)
          for (const n of NAMES) if (r.seats[n] === tok) r.seats[n] = null;
          r.seats[b.n] = tok;
          r.acc = r.acc || {}; for (const n of Object.keys(r.acc)) if (!r.seats[n]) delete r.acc[n];
          const a = accByTok(b.atok); if (a) r.acc[b.n] = a.id; else delete r.acc[b.n];
        } else if (r.seats[b.n] === tok) { r.seats[b.n] = null; if (r.acc) delete r.acc[b.n]; if (r.seatAt) delete r.seatAt[tok]; }
        persist(r); pushState(r); return send(res, 200, {ok: true});
      }
      if (m[2] === 'result') {                      // fin de partie : le premier téléphone qui l'envoie la fait compter (une seule fois)
        if (!r.game || b.gid !== r.game.gid) return send(res, 409, {error: 'pas cette partie'});
        if (!r.game.humans.includes(NAMES.find(n => r.seats[n] === tok))) return send(res, 403, {error: 'réservé aux joueurs'});
        if (r.game.rep) return send(res, 200, {ok: true, already: true});
        const rr = cleanRes(b.res, r.game.roster || CLASSIC); if (!rr) return send(res, 400, {error: 'résultat invalide'});
        r.game.rep = true; r.result = rr.map(x => ({n: x.n, tot: x.tot})); const n = recordGame(r, rr); persist(r);
        return send(res, 200, {ok: true, counted: n});
      }
      if (m[2] === 'roster') {                      // qui joue : on ajoute ou on retire un perso (2 à 8) ; le chef seulement
        if (r.status !== 'lobby') return send(res, 409, {error: 'la partie a commencé'});
        if (!isChef(r, tok)) return notChef(res, r, 'choisit qui joue');
        if (!NAMES.includes(b.n)) return send(res, 400, {error: 'perso inconnu'});
        const ro = rosterOf(r);
        if (b.on && !poolOf(r).includes(b.n)) return send(res, 409, {error: b.n + ' n’est pas dans la version Classique'});
        if (b.on) { if (!ro.includes(b.n)) { if (ro.length >= maxOf(r)) return send(res, 409, {error: maxOf(r) + ' joueurs maximum'}); r.roster = NAMES.filter(n => ro.includes(n) || n === b.n); } }
        else if (ro.includes(b.n)) {
          if (r.seats[b.n]) return send(res, 409, {error: 'quelqu’un joue ce perso'});
          if (ro.length <= 2) return send(res, 409, {error: 'il faut au moins 2 joueurs'});
          r.roster = ro.filter(n => n !== b.n);
        }
        persist(r); pushState(r); return send(res, 200, {ok: true});
      }
      if (m[2] === 'mode') {                        // la version (au salon) : en Classique, on repart des 4 potes du plateau
        if (r.status !== 'lobby') return send(res, 409, {error: 'la partie a commencé'});
        if (!isChef(r, tok)) return notChef(res, r, 'choisit la version');
        const md = b.mode === 'classique' || b.mode === 'ultra' || b.mode === 'tournoi' ? b.mode : null;
        if (!md) return send(res, 400, {error: 'version inconnue'});
        if (md !== modeOf(r)) {
          r.mode = md;
          if (md === 'classique') {
            for (const n of NAMES) if (!CLASSIC.includes(n) && r.seats[n]) { r.seats[n] = null; if (r.acc) delete r.acc[n]; }
            r.roster = CLASSIC.slice();
          }
          persist(r); pushState(r);
        }
        return send(res, 200, {ok: true});
      }
      if (m[2] === 'start') {
        if (r.status !== 'lobby') return send(res, 409, {error: 'déjà lancée'});
        if (!isChef(r, tok)) return notChef(res, r, 'lance la partie');
        if (typeof b.ver !== 'string' || b.ver.length > 40) return send(res, 400, {error: 'version'});
        r.status = 'play'; r.inputs = {};
        const ro = rosterOf(r);
        r.game = {gid: crypto.randomBytes(6).toString('hex'), seed: crypto.randomBytes(4).readUInt32LE(0), roster: ro, humans: ro.filter(n => r.seats[n]), ver: b.ver, at: Date.now(), mode: modeOf(r), opts: cleanOpts(r.opts || b.opts), cq: modeOf(r) === 'classique' ? [] : QS.approved.map(pubQ)};   // les questions des visiteurs validées, figées pour toute la partie
        persist(r); pushState(r); return send(res, 200, {ok: true});
      }
      if (m[2] === 'opts') {                        // les réglages de la partie (tournoi, questions entre potes) : le chef seulement
        if (r.status !== 'lobby') return send(res, 409, {error: 'la partie a commencé'});
        if (!isChef(r, tok)) return notChef(res, r, 'règle la partie');
        r.opts = cleanOpts(b.opts); persist(r); pushState(r); return send(res, 200, {ok: true});
      }
      if (m[2] === 'lobby') {
        if (!isChef(r, tok)) return notChef(res, r, 'ramène tout le monde au salon');
        r.status = 'lobby'; r.game = null; r.inputs = {};
        persist(r); pushState(r); return send(res, 200, {ok: true});
      }
      if (m[2] === 'emote') {                       // réactions (emojis) : juste relayées, rien n'est gardé
        const EMOS = ['🍻', '😂', '😱', '😤', '🔥', '👏', '🤡', '💀'];
        const me = NAMES.find(n => r.seats[n] === tok);
        if (!me || !EMOS.includes(b.e)) return send(res, 400, {error: 'réaction invalide'});
        r.emoAt = r.emoAt || {}; const t = Date.now();
        if (t - (r.emoAt[tok] || 0) < 600) return send(res, 429, {error: 'doucement'});
        r.emoAt[tok] = t;
        for (const c of r.clients) sse(c.res, 'emote', {n: me, e: b.e});
        return send(res, 200, {ok: true});
      }
      if (m[2] === 'live') {                        // mini-jeux : la progression en direct, juste relayée (rien n'est gardé)
        if (r.status !== 'play' || !r.game || b.gid !== r.game.gid) return send(res, 409, {error: 'pas de partie en cours'});
        const me = NAMES.find(n => r.seats[n] === tok);
        if (!me || !Number.isInteger(b.k) || b.k < 0 || b.k > 200000 || typeof b.v !== 'number' || !isFinite(b.v) || Math.abs(b.v) > 1e6) return send(res, 400, {error: 'invalide'});
        r.liveAt = r.liveAt || {}; const t = Date.now();
        if (t - (r.liveAt[tok] || 0) < 60) return send(res, 429, {error: 'doucement'});
        r.liveAt[tok] = t;
        const s = typeof b.s === 'string' && b.s.length <= 900 && /^[-0-9.,e]*$/.test(b.s) ? b.s : undefined;      // l'état de la partie (mini-jeux dessinés)
        for (const c of r.clients) sse(c.res, 'live', {gid: r.game.gid, n: me, k: b.k, v: b.v, s});
        return send(res, 200, {ok: true});
      }
      if (m[2] === 'input') {
        if (r.status !== 'play' || !r.game || b.gid !== r.game.gid) return send(res, 409, {error: 'pas de partie en cours'});
        const me = NAMES.find(n => r.seats[n] === tok);
        if (!me || !r.game.humans.includes(me)) return send(res, 403, {error: 'tu ne joues pas dans cette partie'});
        const k = b.k;
        if (!Number.isInteger(k) || k < 0 || k > 200000 || !okVal(b.v)) return send(res, 400, {error: 'choix invalide'});
        if (!(k in r.inputs)) {
          r.inputs[k] = b.v; persist(r);
          for (const c of r.clients) sse(c.res, 'input', {gid: r.game.gid, k, v: b.v});
        }
        return send(res, 200, {ok: true});
      }
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, {error: 'méthode'});
    const f = path.normalize(path.join(PUB, p === '/' ? 'index.html' : decodeURIComponent(p)));
    if (!f.startsWith(PUB + path.sep)) return send(res, 403, {error: 'interdit'});
    return serveStatic(req, res, f, url.searchParams.has('v'));
  } catch (e) {
    if (e.code !== 413) console.error('requête', req.method, p, e.message);
    send(res, e.code === 413 ? 413 : 400, {error: e.message || 'erreur'});
  }
});
server.listen(PORT, process.env.HOST || '127.0.0.1', () => console.log(`Jeu de Saint-Céré en ligne sur http://127.0.0.1:${PORT}`));
