// ================================================================ 5 MINI-JEUX DE PLUS (sur un écran de jeu « canvas »)
// Même règle que les autres : la partie (les pintes qui tombent, les gobelets, le vent…) sort d'une graine tirée avec R(),
// donc les deux joueurs ont exactement le même jeu ; chaque téléphone mesure son score et envoie seulement le résultat.

// ---------- le moteur commun : un canvas qui remplit l'écran, une barre de temps, le score en haut
// En salle d'arcade (et seulement là : en partie, tout le monde joue en même temps), un bouton pause : reprendre, recommencer ou quitter.
let MG_PAUSABLE = false;
const MG_QUIT = {quit: 1}, MG_AGAIN = {again: 1};
function runCanvas(head, game, send) {
  const pausable = MG_PAUSABLE;
  return new Promise(res => {
    const el = mgShow(head + `<div class="mg-bar">${pausable ? `<button type="button" class="mg-pause" aria-label="Pause">${ic('pause')}</button>` : ''}<b class="mg-sc"></b><div class="mg-time"><i></i></div></div><div class="mg-zone cv"></div><p class="mg-hint">${game.hint || ''}</p>`, 'play cvplay' + (game.skin ? ' sk-' + game.skin : ''));
    const zone = el.querySelector('.mg-zone'), sc = el.querySelector('.mg-sc'), bar = el.querySelector('.mg-time i');
    const W = zone.clientWidth || 360, H = zone.clientHeight || 480, dpr = Math.min(2, window.devicePixelRatio || 1);
    const cv = document.createElement('canvas'); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.cssText = `width:${W}px;height:${H}px;display:block;touch-action:none;border-radius:22px`; zone.appendChild(cv);
    const g = cv.getContext('2d'); g.scale(dpr, dpr);
    game.init(W, H); mgCur = game;
    let t0 = performance.now(), last = t0, done = false, paused = 0, onVis = null;
    const off = () => { if (mgCur === game) mgCur = null; try { if (game.off) game.off(); } catch (e) { /* rien */ } };   // le jeu s'arrête : sa musique aussi
    const pos = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * W / b.width, (e.clientY - b.top) * H / b.height]; };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* rien */ } if (!done && !paused && game.down) game.down(...pos(e), (performance.now() - t0) / 1000); });
    cv.addEventListener('pointermove', e => { if (!done && !paused && game.move) game.move(...pos(e)); });
    cv.addEventListener('pointerup', e => { if (!done && !paused && game.up) game.up(...pos(e), (performance.now() - t0) / 1000); });
    cv.addEventListener('contextmenu', e => e.preventDefault());
    const audio = on => { try { if (typeof BTA !== 'undefined' && BTA.ctx) { if (on) BTA.ctx.resume(); else BTA.ctx.suspend(); } } catch (e) { /* rien */ } };
    if (pausable) {
      const stop = r => { done = true; cancelAnimationFrame(mgRaf); document.removeEventListener('visibilitychange', onVis); off(); audio(true); res(r); };
      const menu = () => {
        if (done || paused) return; paused = performance.now(); audio(false); SND.tick();
        const ov = document.createElement('div'); ov.className = 'mg-pmenu';
        ov.innerHTML = `<div class="mg-pbox"><b>${ic('pause')} Pause</b><button type="button" class="main" data-r>${ic('play')} Reprendre</button><button type="button" data-a>${ic('arrow-counter-clockwise')} Recommencer</button><button type="button" data-q>${ic('sign-out')} Quitter le jeu</button><small>Si tu quittes, cette partie ne compte pas.</small></div>`;
        zone.appendChild(ov);
        ov.querySelector('[data-r]').addEventListener('click', () => { const now = performance.now(); t0 += now - paused; last = now; paused = 0; ov.remove(); audio(true); SND.tick(); });
        ov.querySelector('[data-a]').addEventListener('click', () => stop(MG_AGAIN));
        ov.querySelector('[data-q]').addEventListener('click', () => stop(MG_QUIT));
      };
      el.querySelector('.mg-pause').addEventListener('click', menu);
      onVis = () => { if (document.hidden) menu(); };                 // on sort de l'appli : la partie se met en pause toute seule
      document.addEventListener('visibilitychange', onVis);
    }
    const finish = t => {
      if (done) return; done = true; cancelAnimationFrame(mgRaf); if (onVis) document.removeEventListener('visibilitychange', onVis); off();
      const v = game.value(t); send(game.live(), true, game.snap && game.snap(t)); vib(40); SND.stamp();
      game.draw(g, t, true);
      g.fillStyle = '#000a'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#ffd34a'; g.font = '400 34px "Titan One"'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('Terminé !', W / 2, H / 2 - 22); g.fillStyle = '#fff'; g.font = '400 26px "Titan One"'; g.fillText(game.endTxt(v), W / 2, H / 2 + 20);
      setTimeout(() => res(v), 1200);
    };
    const tick = now => {
      if (done) return;
      if (paused) { mgRaf = requestAnimationFrame(tick); return; }
      // l'heure de l'image peut tomber un poil AVANT le démarrage (ou la reprise après une pause) : jamais de temps négatif
      const dt = Math.max(0, Math.min(.05, (now - last) / 1000)), t = Math.max(0, (now - t0) / 1000); last = Math.max(last, now);
      try { game.step(dt, t); g.clearRect(0, 0, W, H); game.draw(g, t, false); }
      catch (e) { if (!tick.err) { tick.err = 1; setTimeout(() => { throw e; }); } }   // un dessin raté ne fige plus le jeu (l'erreur part quand même dans les bugs de l'admin)
      { const st = game.scoreTxt(); if (st !== sc._t) { sc._t = st; sc.innerHTML = st; } } bar.style.width = Math.max(0, Math.min(100, game.bar ? game.bar(t) * 100 : 100 - t / game.dur * 100)) + '%';
      send(game.live(), !!game.urgent, game.snap && game.snap(t)); game.urgent = false;   // urgent : un coup à faire suivre tout de suite
      if (t >= game.dur || game.over) { finish(t); return; }
      mgRaf = requestAnimationFrame(tick);
    };
    mgRaf = requestAnimationFrame(tick);
  });
}
// un sticker dessiné sur le canvas (stkImg), centré en x, y, de taille s
const emo = (g, e, x, y, s) => { g.textAlign = 'center'; g.textBaseline = 'middle'; const im = stkImg(e); if (im && im.complete && im.naturalWidth) g.drawImage(im, x - s * .6, y - s * .6, s * 1.2, s * 1.2); };
function rrect(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
let pops = [];                                          // (chaque écran de spectateur a les siens)                                        // « +1 », « −2 » qui s'envolent
function popTxt(x, y, txt, col) { pops.push({x, y, txt, col, t: 0}); }
function drawPops(g, dt) {
  if (window.__thumbClean) return;
  for (let i = pops.length - 1; i >= 0; i--) {
    const p = pops[i]; p.t += dt; if (p.t > .8) { pops.splice(i, 1); continue; }
    g.globalAlpha = p.t > .55 ? (.8 - p.t) / .25 : 1; dsText(g, p.txt, p.x, p.y - p.t * 50, 24 * (p.t < .1 ? .6 + p.t * 4 : 1), p.col, {out: DS.ink, ow: 4, sh: false}); g.globalAlpha = 1;
  }
}
function barBg(g, W, H, top, bot) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; rrect(g, 0, 0, W, H, 22); g.fill(); }

// ---------- 1. Attrape-pintes : un plateau, des pintes qui tombent, et du lait à éviter
function attrapePat(seed) {
  const r = mulberry(seed), out = [];
  for (let t = .35; t < 11.2; t += .28 + r() * .32) { const x = r(), a = r(), b = r(); out.push({t, x: .08 + x * .84, k: a < .08 ? 'g' : b < .3 ? 'm' : 'p', v: .42 + .38 * t / 12 + r() * .08}); }
  return out;
}
const ATTR = {p: ['pinte', 1], g: ['pintes', 3], m: ['lait', -2]};
function playAttrape(cfg, send, head) { return runCanvas(head, attrapeScene(cfg), send); }
// une « scène » : jouée au doigt, ou rejouée chez les spectateurs (mode 'tv' : l'état arrive du téléphone du joueur ; 'ai' : un bot)
function attrapeScene(cfg) {
  let W, H, tray, trayGo, score = 0, items, plan = null;
  return {
    dur: 12, hint: 'Glisse le doigt pour bouger ton plateau',
    init(w, h) { W = w; H = h; tray = trayGo = W / 2; items = attrapePat(cfg.seed).map(o => ({...o, y: -40, done: false})); pops.length = 0; },
    down(x) { tray = Math.max(W * .12, Math.min(W * .88, x)); }, move(x) { tray = Math.max(W * .12, Math.min(W * .88, x)); },
    step(dt, t) {
      const ty = H - 62, tw = W * .26;
      if (this.mode) return this.tvStep(dt, t, ty);
      for (const it of items) {
        if (it.done || t < it.t) continue;
        it.y = (t - it.t) * it.v * H - 30;
        if (it.y >= ty - 10 && it.y <= ty + 16 && Math.abs(it.x * W - tray) < tw / 2 + 10) {
          it.done = true; const d = ATTR[it.k][1]; score += d; popTxt(it.x * W, ty - 20, (d > 0 ? '+' : '−') + Math.abs(d), d > 0 ? '#7cf08a' : '#ff6a55'); vib(d > 0 ? 10 : 60); d > 0 ? SND.pop() : SND.lose(-1);
        } else if (it.y > H + 40) it.done = true;
      }
    },
    draw(g, t) {
      barBg(g, W, H, '#3b2412', '#170b05');
      g.fillStyle = '#ffffff10'; for (let i = 0; i < 6; i++) g.fillRect(i * W / 6, 0, 1, H);
      for (const it of items) if (!it.done && t >= it.t) emo(g, ATTR[it.k][0], it.x * W, it.y, it.k === 'g' ? 54 : it.k === 'p' ? 56 : 48);
      const ty = H - 62, tw = W * .26;
      g.fillStyle = '#8b5a2b'; rrect(g, tray - tw / 2, ty, tw, 16, 8); g.fill(); g.fillStyle = '#c98a4a'; rrect(g, tray - tw / 2 + 4, ty + 2, tw - 8, 6, 3); g.fill();
      g.fillStyle = '#ffffff22'; g.fillRect(tray - 1, ty + 16, 2, 30);
      drawPops(g, 1 / 60);
    },
    value: () => Math.max(0, score), live: () => Math.max(0, score), scoreTxt: () => `${stk('pinte', 's-in')} ${Math.max(0, score)}`, endTxt: v => `${v} point${v > 1 ? 's' : ''}`,
    snap: t => [t, tray / W, score, ...items.map((it, i) => it.caught ? i : -1).filter(i => i >= 0)],
    apply(a) {
      trayGo = a[1] * W; score = a[2];
      for (const i of a.slice(3)) { const it = items[i]; if (it && !it.caught) { it.caught = it.done = true; const d = ATTR[it.k][1]; popTxt(it.x * W, H - 82, (d > 0 ? '+' : '−') + Math.abs(d), d > 0 ? '#7cf08a' : '#ff6a55'); } }
    },
    ai(v, salt = 1) {                                   // un bot : il vise d'avance les pintes qui font son score (chacun les siennes)
      plan = new Set(); let sum = 0; const r = mulberry((cfg.seed ^ salt * 0x9e3779b1) >>> 0);
      items.map((it, i) => [it, i, r()]).filter(([it]) => it.k !== 'm').sort((a, b) => ATTR[b[0].k][1] - ATTR[a[0].k][1] || a[2] - b[2])
        .forEach(([it, i]) => { const d = ATTR[it.k][1]; if (sum + d <= v) { plan.add(i); sum += d; } });
    },
    tvStep(dt, t, ty) {
      for (const it of items) {
        if (it.done || t < it.t) continue;
        it.y = (t - it.t) * it.v * H - 30;
        if (plan && plan.has(items.indexOf(it)) && it.y >= ty - 10) { it.caught = it.done = true; const d = ATTR[it.k][1]; score += d; popTxt(it.x * W, ty - 20, '+' + d, '#7cf08a'); }
        else if (it.y > H + 40) it.done = true;
      }
      if (plan) { const nx = items.find((it, i) => plan.has(i) && !it.done && t >= it.t - .8); if (nx) trayGo = nx.x * W; }
      const sp = W * (plan ? 2.2 : 9) * dt; tray += Math.max(-sp, Math.min(sp, trayGo - tray));
    },
  };
}

// ---------- 2. Beer pong : 6 gobelets, 6 balles, un coup de doigt vers le haut pour lancer (attention au vent)
function pongPat(seed) { const r = mulberry(seed); return [0, 1, 2, 3, 4, 5].map(() => Math.round((r() * 2 - 1) * 10) / 10); }
function pongCups(W, H) { const cx = W / 2, cy = H * .24, d = W * .155, out = []; [[0, 3], [1, 2], [2, 1]].forEach(([row, n]) => { for (let i = 0; i < n; i++) out.push({x: cx + (i - (n - 1) / 2) * d, y: cy + row * d * .86, on: true}); }); return out; }
function playPong(cfg, send, head) { return runCanvas(head, pongScene(cfg), send); }
function pongScene(cfg) {
  let W, H, cups, balls = 0, hits = 0, fly = null, start = null, wind, tEnd = 0, plan = null;
  const N = 6;
  return {
    dur: 16, hint: 'Pose le doigt, puis glisse vers le haut et lâche',
    init(w, h) { W = w; H = h; cups = pongCups(W, H); wind = pongPat(cfg.seed); pops.length = 0; },
    down(x, y) { if (!fly && balls < N) start = [x, y]; },
    up(x, y, t) {
      if (!start || fly || balls >= N) return;
      const dx = x - start[0], dy = y - start[1]; start = null;
      if (dy > -30) return;
      const w = wind[balls] || 0, bx = W / 2, by = H * .86;
      const tx = bx + dx * 1.1 + w * W * .07, ty = by + dy * 1.35;
      fly = {t0: t, tx, ty, w}; balls++; SND.whoosh();
    },
    step(dt, t) {
      if (this.mode === 'ai') return this.apply(this.botAt(t));
      if (this.mode) return;
      if (fly && t - fly.t0 >= .55) {
        const c = cups.find(c => c.on && Math.hypot(c.x - fly.tx, c.y - fly.ty) < W * .062);
        if (c) { c.on = false; hits++; popTxt(c.x, c.y - 20, 'Dedans !', '#7cf08a'); SND.bar(); vib(30); }
        else { popTxt(fly.tx, fly.ty, 'Raté', '#ff6a55'); SND.diceHit(.6); }
        fly = null;
        if (balls >= N || hits === 6) { this.over = true; tEnd = t; }
      }
    },
    draw(g, t) {
      barBg(g, W, H, '#1f5a3a', '#0e2a1c');
      g.fillStyle = '#ffffff14'; g.beginPath(); g.moveTo(W * .2, H * .08); g.lineTo(W * .8, H * .08); g.lineTo(W * .98, H * .98); g.lineTo(W * .02, H * .98); g.closePath(); g.fill();
      g.strokeStyle = '#ffffff40'; g.lineWidth = 2; g.beginPath(); g.moveTo(W / 2, H * .08); g.lineTo(W / 2, H * .98); g.stroke();
      for (const c of cups) {
        const r = W * .062;
        if (!c.on) { g.fillStyle = '#00000040'; g.beginPath(); g.ellipse(c.x, c.y, r, r * .55, 0, 0, Math.PI * 2); g.fill(); continue; }
        g.fillStyle = '#c8102e'; g.beginPath(); g.ellipse(c.x, c.y + 6, r, r * .6, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#e8384f'; g.beginPath(); g.ellipse(c.x, c.y, r, r * .55, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#f2b01e'; g.beginPath(); g.ellipse(c.x, c.y, r * .78, r * .4, 0, 0, Math.PI * 2); g.fill();
      }
      const w = wind[Math.min(balls, N - 1)] || 0;
      if (balls < N) { g.fillStyle = '#fff'; g.font = '600 15px Fredoka'; g.textAlign = 'center'; const calm = Math.abs(w) < .15, nw = Math.ceil(Math.abs(w) * 3), txt = calm ? 'Pas de vent' : `Vent ${w > 0 ? '→' : '←'}`, tw = g.measureText(txt).width, x0 = W / 2 - (tw + (calm ? 0 : 6 + nw * 24)) / 2;
        g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(txt, x0, H * .55); if (!calm) for (let i = 0; i < nw; i++) emo(g, 'vent', x0 + tw + 18 + i * 24, H * .55 - 5, 20); }
      if (fly) {
        const k = Math.min(1, (t - fly.t0) / .55), bx = W / 2, by = H * .86;
        const x = bx + (fly.tx - bx) * k, y = by + (fly.ty - by) * k - Math.sin(Math.PI * k) * H * .16, s = 1 - .45 * k;
        g.fillStyle = '#00000044'; g.beginPath(); g.ellipse(bx + (fly.tx - bx) * k, by + (fly.ty - by) * k, 10 * s, 5 * s, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 13 * s, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#0003'; g.stroke();
      } else if (balls < N) { g.fillStyle = '#fff'; g.beginPath(); g.arc(W / 2, H * .86, 13, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#fff'; g.font = '600 14px Fredoka'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText('Balles :', 12, H - 14); { const bw = g.measureText('Balles :').width; for (let i = 0; i < N - balls; i++) emo(g, 'balle', 12 + bw + 14 + i * 20, H - 19, 15); }
      drawPops(g, 1 / 60);
    },
    value(t) { const ms = Math.round((tEnd || t) * 1000); return hits * 100000 + Math.max(0, 99999 - ms); },
    live: () => hits, scoreTxt: () => `${stk('gobelet', 's-in')} ${hits}/6`, endTxt: v => `${Math.floor(v / 100000)} gobelet${Math.floor(v / 100000) > 1 ? 's' : ''}`,
    snap: t => [t, balls, hits, cups.reduce((m, c, i) => m | (c.on ? 0 : 1 << i), 0), fly ? fly.t0 : -1, fly ? fly.tx / W : 0, fly ? fly.ty / H : 0],
    apply(a) {
      const [, b, h, mask, ft0, fx, fy] = a, was = fly;
      cups.forEach((c, i) => { const on = !(mask >> i & 1); if (c.on && !on) popTxt(c.x, c.y - 20, 'Dedans !', '#7cf08a'); c.on = on; });
      if (was && (ft0 < 0 || ft0 !== was.t0) && h === hits) popTxt(was.tx, was.ty, 'Raté', '#ff6a55');
      balls = b; hits = h; fly = ft0 >= 0 ? {t0: ft0, tx: fx * W, ty: fy * H} : null;
    },
    ai(v, salt = 1) {                                   // un bot : 6 lancers répartis sur son temps, dont « h » dans un gobelet
      const h = Math.floor(v / 100000), end = (99999 - v % 100000) / 1000, r = mulberry((cfg.seed ^ 0x5bd1e995 ^ salt * 0x9e3779b1) >>> 0);
      const order = [0, 1, 2, 3, 4, 5].sort(() => r() - .5), aim = [0, 1, 2, 3, 4, 5].sort(() => r() - .5);
      plan = {h, end, hit: new Set(order.slice(0, h)), aim, miss: order.map(() => [(r() < .5 ? -1 : 1) * (.09 + r() * .14), (r() - .5) * .2])};
    },
    botAt(t) {
      const gap = plan.end / 6; let b = 0, h = 0, mask = 0, f = null, k = 0;
      for (let i = 0; i < N; i++) {
        const t0 = i * gap + gap * .3; if (t < t0) break; b = i + 1;
        let tx, ty;
        if (plan.hit.has(i)) { const c = cups[plan.aim[k++ % 6]]; tx = c.x / W; ty = c.y / H; if (t >= t0 + .55) { mask |= 1 << cups.indexOf(c); h++; } }
        else { tx = .5 + plan.miss[i][0]; ty = .32 + plan.miss[i][1]; }
        if (t < t0 + .55) f = [t0, tx, ty];
      }
      return [t, b, h, mask, f ? f[0] : -1, f ? f[1] : 0, f ? f[2] : 0];
    },
  };
}

// ---------- 3. Tape-pinte : des pintes sortent des fenêtres du Café Maury… mais pas touche aux flics
function tapePat(seed) {
  const r = mulberry(seed), out = [];
  for (let t = .3; t < 11.3; t += .3 + r() * .28) { const k = r() < .07 ? 'g' : r() < .26 ? 'f' : 'p'; out.push({t, h: Math.floor(r() * 9), k, life: Math.max(.55, 1.05 - t * .035)}); }
  return out;
}
const TAPE = {p: ['pinte', 1], g: ['pintes', 3], f: ['flic', -2]};
function playTape(cfg, send, head) { return runCanvas(head, tapeScene(cfg), send); }
function tapeScene(cfg) {
  let W, H, pat, score = 0, cells, plan = null;
  return {
    dur: 12, hint: 'Tape les pintes, jamais les flics !',
    init(w, h) { W = w; H = h; pat = tapePat(cfg.seed).map(o => ({...o, hit: false})); pops.length = 0; const cw = W / 3, ch = Math.min(H / 3, cw * 1.1); cells = [...Array(9)].map((_, i) => ({x: (i % 3) * cw + cw / 2, y: (H - ch * 3) / 2 + Math.floor(i / 3) * ch + ch / 2, w: cw * .82, h: ch * .82})); },
    down(x, y, t) {
      const i = cells.findIndex(c => Math.abs(x - c.x) < c.w / 2 && Math.abs(y - c.y) < c.h / 2); if (i < 0) return;
      const p = pat.find(o => o.h === i && !o.hit && t >= o.t && t < o.t + o.life); if (!p) return;
      p.hit = true; const d = TAPE[p.k][1]; score += d; popTxt(cells[i].x, cells[i].y - 20, (d > 0 ? '+' : '−') + Math.abs(d), d > 0 ? '#7cf08a' : '#ff6a55'); vib(d > 0 ? 12 : 80); d > 0 ? SND.pop() : SND.quizKo();
    },
    step(dt, t) {
      if (this.mode !== 'ai') return;
      pat.forEach((p, i) => { const at = plan.get(i); if (at !== undefined && !p.hit && t >= at) { p.hit = true; const d = TAPE[p.k][1]; score += d; popTxt(cells[p.h].x, cells[p.h].y - 20, '+' + d, '#7cf08a'); } });
    },
    draw(g, t) {
      barBg(g, W, H, '#5a2a1a', '#2a120a');
      for (let i = 0; i < 9; i++) {
        const c = cells[i];
        g.fillStyle = '#1b0f08'; rrect(g, c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, 14); g.fill();
        g.fillStyle = '#f2b01e22'; rrect(g, c.x - c.w / 2 + 5, c.y - c.h / 2 + 5, c.w - 10, c.h - 10, 10); g.fill();
        const p = pat.find(o => o.h === i && !o.hit && t >= o.t && t < o.t + o.life);
        if (p) { const k = (t - p.t) / p.life, up = Math.min(1, k * 5, (1 - k) * 5); g.save(); rrect(g, c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, 14); g.clip(); emo(g, TAPE[p.k][0], c.x, c.y + c.h * .5 * (1 - up), Math.min(c.w, c.h) * .6); g.restore(); }
        g.strokeStyle = '#c98a4a'; g.lineWidth = 4; rrect(g, c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, 14); g.stroke();
      }
      drawPops(g, 1 / 60);
    },
    value: () => Math.max(0, score), live: () => Math.max(0, score), scoreTxt: () => `${stk('pinte', 's-in')} ${Math.max(0, score)}`, endTxt: v => `${v} point${v > 1 ? 's' : ''}`,
    snap: t => [t, score, ...pat.map((p, i) => p.hit ? i : -1).filter(i => i >= 0)],
    apply(a) {
      score = a[1];
      for (const i of a.slice(2)) { const p = pat[i]; if (p && !p.hit) { p.hit = true; const d = TAPE[p.k][1]; popTxt(cells[p.h].x, cells[p.h].y - 20, (d > 0 ? '+' : '−') + Math.abs(d), d > 0 ? '#7cf08a' : '#ff6a55'); } }
    },
    ai(v, salt = 1) {                                   // un bot : il tape une partie des pintes, avec un temps de réaction
      const r = mulberry((cfg.seed ^ 0x27d4eb2d ^ salt * 0x9e3779b1) >>> 0); plan = new Map(); let sum = 0;
      pat.map((p, i) => [p, i]).filter(([p]) => p.k !== 'f').sort(() => r() - .5).forEach(([p, i]) => { const d = TAPE[p.k][1]; if (sum + d <= v) { sum += d; plan.set(i, p.t + Math.min(p.life * .8, .22 + r() * .3)); } });
    },
  };
}

// ---------- 4. La pyramide : on empile les pintes ; ce qui dépasse tombe
function playPyramide(cfg, send, head) { return runCanvas(head, pyramideScene(cfg), send); }
function pyramideScene(cfg) {
  let W, H, stack, cur, dir, floors = 0, cam = 0, fall = [], plan = null;
  const BH = 34, MAXF = 12;
  return {
    dur: 22, hint: 'Touche pour lâcher la pinte pile sur la pile',
    init(w, h) { W = w; H = h; const bw = W * .55; stack = [{x: (W - bw) / 2, w: bw}]; cur = {x: cfg.left ? 0 : W - bw, w: bw}; dir = cfg.left ? 1 : -1; pops.length = 0; },
    down() {
      if (this.over) return;
      const top = stack[stack.length - 1], a = Math.max(cur.x, top.x), b = Math.min(cur.x + cur.w, top.x + top.w);
      if (b - a <= 2) { this.over = true; fall.push({x: cur.x, w: cur.w, y: 0, vy: 0}); SND.crash(); vib(120); return; }
      if (Math.abs(cur.x - top.x) < 5) { cur.x = top.x; popTxt(W / 2, H * .3, 'Parfait !', '#ffd34a'); SND.quizOk(); }
      else { const cut = cur.x < top.x ? {x: cur.x, w: top.x - cur.x} : {x: top.x + top.w, w: cur.x + cur.w - top.x - top.w}; fall.push({...cut, y: 0, vy: 0, lv: stack.length}); cur = {x: a, w: b - a}; SND.stamp(); }
      stack.push({x: cur.x, w: cur.w}); floors++; vib(20);
      if (floors >= MAXF) { this.over = true; return; }
      cur = {x: dir > 0 ? W - cur.w : 0, w: cur.w}; dir = -dir;
    },
    step(dt, t) {
      if (this.mode === 'ai' && !this.over && floors < plan.f && t > .5 + floors * 1.1) {   // un bot : il lâche quand la pinte passe à l'endroit prévu
        const top = stack[stack.length - 1], want = Math.min(cur.w, plan.w[floors] * W);
        const tx = Math.max(0, Math.min(W - cur.w, dir > 0 ? top.x - (cur.w - want) : top.x + top.w - want));
        if (Math.abs(cur.x - tx) <= W * (.5 + .085 * floors) * dt * 1.2 + 1) { cur.x = tx; this.down(); }
      }
      const sp = W * (.5 + .085 * floors);
      cur.x += dir * sp * dt; if (cur.x < 0) { cur.x = 0; dir = 1; } if (cur.x + cur.w > W) { cur.x = W - cur.w; dir = -1; }
      cam += (Math.max(0, stack.length - 7) * BH - cam) * Math.min(1, dt * 6);
      for (const f of fall) { f.vy += 1400 * dt; f.y += f.vy * dt; }
    },
    draw(g) {
      barBg(g, W, H, '#2a1a3a', '#120a18');
      const base = H - 30 + cam, glass = (x, y, w, i) => {
        const gr = g.createLinearGradient(0, y, 0, y + BH); gr.addColorStop(0, '#ffcf3a'); gr.addColorStop(1, '#d98a00');
        g.fillStyle = gr; rrect(g, x, y + 5, w, BH - 6, 6); g.fill(); g.fillStyle = '#fff8e6'; rrect(g, x - 1, y, w + 2, 9, 5); g.fill();
        g.strokeStyle = '#7a4c00'; g.lineWidth = 2; rrect(g, x, y + 5, w, BH - 6, 6); g.stroke();
      };
      stack.forEach((b, i) => glass(b.x, base - (i + 1) * BH, b.w, i));
      for (const f of fall) glass(f.x, base - ((f.lv || stack.length) + 1) * BH + f.y, f.w, 0);
      if (!this.over) glass(cur.x, base - (stack.length + 1) * BH, cur.w, 0);
      g.fillStyle = '#fff'; g.font = '400 18px "Titan One"'; g.textAlign = 'right'; g.fillText(`${floors}/${MAXF}`, W - 12, 26);
      drawPops(g, 1 / 60);
    },
    value: () => floors * 1000 + Math.round(Math.min(1, (stack[stack.length - 1].w) / (W * .55)) * 999),
    live: () => floors, scoreTxt: () => `${stk('pintes', 's-in')} ${floors} étage${floors > 1 ? 's' : ''}`, endTxt: v => `${Math.floor(v / 1000)} étage${Math.floor(v / 1000) > 1 ? 's' : ''}`,
    snap(t) { return [t, floors, this.over ? 1 : 0, cur.x / W, cur.w / W, dir, ...stack.flatMap(b => [b.x / W, b.w / W])]; },
    apply(a) {
      const [, f, ov, cx, cw, d] = a, st = [];
      for (let i = 6; i + 1 < a.length; i += 2) st.push({x: a[i] * W, w: a[i + 1] * W});
      if (f > floors && st.length) {                     // un étage de plus : ce qui dépassait tombe
        const top = st[st.length - 1], c = cur;
        if (c.x < top.x - 1) fall.push({x: c.x, w: top.x - c.x, y: 0, vy: 0, lv: st.length - 1});
        if (c.x + c.w > top.x + top.w + 1) fall.push({x: top.x + top.w, w: c.x + c.w - top.x - top.w, y: 0, vy: 0, lv: st.length - 1});
        if (Math.abs(c.w - top.w) < 3) popTxt(W / 2, H * .3, 'Parfait !', '#ffd34a');
      }
      if (ov && !this.over) { fall.push({x: cur.x, w: cur.w, y: 0, vy: 0}); }
      floors = f; this.over = !!ov; cur = {x: cx * W, w: cw * W}; dir = d; if (st.length) stack = st;
    },
    ai(v) {                                             // un bot : « f » étages, des pintes de plus en plus étroites jusqu'à sa largeur finale
      const f = Math.floor(v / 1000), wEnd = Math.max(.08, (v % 1000) / 999) * .55;
      plan = {f, w: [...Array(MAXF + 1)].map((_, i) => .55 * Math.pow(wEnd / .55, Math.min(1, (i + 1) / Math.max(1, f))))};
    },
    aiDone() { return floors >= plan.f; },
  };
}

// ---------- les fiches des 5 nouveaux mini-jeux
const lanePts = (ico, s, max) => { const n = s.fin !== undefined ? s.fin : s.v || 0; return `<span class="mv-trk"><i style="left:${Math.min(88, n / max * 88).toFixed(1)}%">${ico}</i></span><span class="mv-txt">${s.wait ? '…' : n}</span>`; };
const progSim = (end, dur) => (v, c, t) => t >= dur ? {fin: v} : {v: Math.max(0, Math.round(end(v) * Math.max(0, t) / dur))};
Object.assign(MINI, {
  attrape: {
    name: 'Attrape-pintes', ico: '🧺', rule: 'Des pintes tombent du ciel : glisse ton plateau pour les attraper. Évite le lait !', leg: `${stk('pinte')}<b>+1</b>${stk('pintes')}<b>+3</b>${stk('lait')}<b class="bad">−2</b>`,
    cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 200, 0)), key: v => v,
    fmt: v => v + ' pt' + (v > 1 ? 's' : ''), sub: () => 'pintes attrapées',
    bot: c => { let s = 0; for (const it of attrapePat(c.seed)) { if (it.k === 'p' && R() < .74) s += 1; else if (it.k === 'g' && R() < .6) s += 3; else if (it.k === 'm' && R() < .17) s -= 2; } return Math.max(0, s); },
    sim: progSim(v => v, 12000), dur: () => 12000, viz: s => lanePts(stk('panier'), s, 30), play: playAttrape,
  },
  pong: {
    name: 'Beer pong', ico: '🏓', rule: '6 balles pour 6 gobelets : pose le doigt, glisse vers le haut et lâche. Plus tu glisses loin, plus la balle va loin. Attention au vent !',
    cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 699999, 0)), key: v => v,
    fmt: v => Math.floor(v / 100000) + '/6', sub: v => 'en ' + mgSec(99999 - v % 100000) + ' s',
    bot: () => { let h = 0; for (let i = 0; i < 6; i++) if (R() < .42) h++; const ms = Math.round(6 * (1300 + R() * 500)); return h * 100000 + Math.max(0, 99999 - ms); },
    sim: (v, c, t) => { const h = Math.floor(v / 100000), end = 99999 - v % 100000; return t >= end ? {fin: v} : {v: Math.floor(h * t / end)}; },
    dur: v => 99999 - v % 100000 + 200,
    viz: s => { const n = s.fin !== undefined ? Math.floor(s.fin / 100000) : s.v || 0; return `<span class="mv-dots">${[0, 1, 2, 3, 4, 5].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`; },
    play: playPong,
  },
  tape: {
    name: 'Tape-pinte', ico: '🔨', rule: 'Des pintes sortent des fenêtres du Café Maury : tape-les vite. Mais ne tape pas les flics !', leg: `${stk('pinte')}<b>+1</b>${stk('pintes')}<b>+3</b>${stk('flic')}<b class="bad">−2</b>`,
    cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 200, 0)), key: v => v,
    fmt: v => v + ' pt' + (v > 1 ? 's' : ''), sub: () => 'pintes tapées',
    bot: c => { let s = 0; for (const it of tapePat(c.seed)) { if (it.k === 'p' && R() < .7) s += 1; else if (it.k === 'g' && R() < .6) s += 3; else if (it.k === 'f' && R() < .12) s -= 2; } return Math.max(0, s); },
    sim: progSim(v => v, 12000), dur: () => 12000, viz: s => lanePts(stk('maillet'), s, 30), play: playTape,
  },
  pyramide: {
    name: 'La pyramide', ico: '🍻', rule: 'Une pinte glisse au-dessus de la pile : touche pour la lâcher. Ce qui dépasse tombe, et la pinte suivante est plus petite. Monte le plus haut possible (12 étages max) !',
    cfg: () => ({left: R() < .5}), ok: v => Math.round(mgNum(v, 0, 12999, 0)), key: v => v,
    fmt: v => Math.floor(v / 1000) + ' étage' + (Math.floor(v / 1000) > 1 ? 's' : ''), sub: v => 'dernière pinte : ' + Math.round(v % 1000 / 10) + ' %',
    bot: () => { let f = 0, w = 1; while (f < 12 && R() < .93 - .035 * f) { f++; w *= .82 + R() * .17; } return f * 1000 + Math.round(w * 999); },
    sim: (v, c, t) => { const f = Math.floor(v / 1000), end = 800 + f * 1100; return t >= end ? {fin: v} : {v: Math.floor(f * t / end)}; },
    dur: v => 1000 + Math.floor(v / 1000) * 1100,
    viz: s => { const n = s.fin !== undefined ? Math.floor(s.fin / 1000) : s.v || 0; return `<span class="mv-txt">${stk('pintes', 's-in')} ${n} étage${n > 1 ? 's' : ''}</span>`; },
    play: playPyramide,
  },
});
for (const k of ['attrape', 'pong', 'tape', 'pyramide']) if (!MINI_IDS.includes(k)) MINI_IDS.push(k);
// les icônes des mini-jeux : des badges dessinés (ui.js), plus d'emojis
for (const k of Object.keys(MINI)) MINI[k].ico = mgIco(k);
