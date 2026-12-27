// ================================================================ 13. L'ÉGLISE SAINTE-SPÉRIE : « Le vitrail »
// Le vitrail de l'église est en morceaux. D'abord la rosace : tourne ses trois anneaux pour que chaque pétale retrouve sa couleur,
// du centre jusqu'au bord. Puis la grande fenêtre (les tours de Saint-Laurent, les toits, la Bave) : remets chaque carreau droit.
// Les deux sont dessinés comme de vrais vitraux : morceaux de verre teinté, plombs, barlotières, pierre sculptée autour.
const VT_DUR = 45, VT_COLS = 3, VT_ROWS = 4, VT_RINGS = [[.235, .47], [.5, .725], [.755, .985]];
const VT_JEWEL = [[178, 26, 50], [226, 120, 28], [236, 186, 42], [34, 140, 78], [22, 134, 140], [36, 84, 190], [108, 48, 160], [196, 58, 112]];
// (le plan est plus bas, après les sujets : il a besoin de savoir quels carreaux se voient de travers)
// ---- le verrier : regionAt(x, y) donne la couleur de verre (index dans cols) de chaque pixel, 255 = pas de verre.
// Chaque zone de couleur est recoupée en morceaux (un Voronoï grossier), avec du plomb entre les morceaux et sur tous les contours.
function vtGlass(Wp, Hp, regionAt, cols, seed, cell, lead) {
  const r = mulberry(seed), reg = new Uint8Array(Wp * Hp);
  for (let y = 0; y < Hp; y++) for (let x = 0; x < Wp; x++) reg[y * Wp + x] = regionAt(x, y);
  const gx = Math.ceil(Wp / cell) + 2, gy = Math.ceil(Hp / cell) + 2, n = gx * gy, sx = new Float32Array(n), sy = new Float32Array(n), tint = new Float32Array(n);
  for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) { const k = j * gx + i; sx[k] = (i + .12 + r() * .76) * cell; sy[k] = (j + .12 + r() * .76) * cell; tint[k] = .86 + r() * .28; }
  const c = document.createElement('canvas'); c.width = Wp; c.height = Hp;
  const g = c.getContext('2d'), img = g.createImageData(Wp, Hp), d = img.data, L = Math.max(1, Math.round(lead));
  const offs = [[L, 0], [-L, 0], [0, L], [0, -L], [L, L], [-L, -L], [L, -L], [-L, L]];
  for (let y = 0; y < Hp; y++) for (let x = 0; x < Wp; x++) {
    const p = y * Wp + x, rg = reg[p]; if (rg === 255) continue;
    let edge = false;
    for (const [dx, dy] of offs) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= Wp || yy >= Hp || reg[yy * Wp + xx] !== rg) { edge = true; break; } }
    const ci = Math.floor(x / cell), cj = Math.floor(y / cell); let d1 = 1e12, d2 = 1e12, k1 = 0;
    for (let j = cj - 1; j <= cj + 1; j++) { if (j < 0 || j >= gy) continue; for (let i = ci - 1; i <= ci + 1; i++) { if (i < 0 || i >= gx) continue; const k = j * gx + i, ex = sx[k] - x, ey = sy[k] - y, dd = ex * ex + ey * ey; if (dd < d1) { d2 = d1; d1 = dd; k1 = k; } else if (dd < d2) d2 = dd; } }
    const e = Math.sqrt(d2) - Math.sqrt(d1), q = p * 4;
    if (edge || e < lead * 1.25) { const hi = edge ? 0 : Math.max(0, 1 - e / (lead * 1.25)) * 10; d[q] = 40 + hi; d[q + 1] = 38 + hi; d[q + 2] = 44 + hi; d[q + 3] = 255; continue; }
    const base = cols[rg], h = ((x * 73856093) ^ (y * 19349663)) >>> 0, noise = 1 + ((h & 31) - 16) / 260;
    const f = tint[k1] * (1.14 - .32 * Math.min(1, Math.sqrt(d1) / cell)) * noise;
    d[q] = Math.min(255, base[0] * f); d[q + 1] = Math.min(255, base[1] * f); d[q + 2] = Math.min(255, base[2] * f); d[q + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}
const vtMix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
// ---- les grands vitraux : un lieu de Saint-Céré (ou d'à côté) tiré au hasard à chaque partie.
// Chaque sujet dit, pour un point (u, v) de la fenêtre (u : 0 à gauche → 1 à droite ; v : 0 en haut de l'ogive → 1 en bas),
// quelle couleur de verre il y a. L'ogive (v < .27) ne tourne pas ; dessous, 4 rangées de 3 carreaux.
const VT_AR = .5 + VT_ROWS / VT_COLS;                    // hauteur / largeur de la fenêtre
const VT_PAL = [[176, 26, 48], [234, 182, 46], [34, 76, 180], [250, 226, 140], [228, 132, 32], [140, 196, 236], [86, 150, 214], [40, 86, 170], [236, 240, 246], [214, 178, 122],
  [170, 132, 84], [40, 34, 46], [74, 150, 66], [46, 116, 56], [190, 58, 36], [222, 112, 40], [240, 226, 196], [32, 104, 170], [120, 186, 226], [30, 84, 44],
  [24, 30, 84], [108, 48, 160], [196, 58, 112], [74, 80, 100], [236, 160, 30], [250, 244, 224], [122, 72, 36], [70, 42, 24], [214, 40, 40], [248, 248, 244],
  [30, 50, 140], [150, 146, 140], [226, 200, 140], [60, 170, 220], [150, 200, 70], [30, 26, 34]];
const VT_SUBJ = (() => {
  const RUBY = 0, GOLD = 1, PALE = 3, ORANGE = 4, SKY1 = 5, SKY2 = 6, SKY3 = 7, CLOUD = 8, STONE = 9, STONE2 = 10, DARK = 11, GRASS = 12, GRASS2 = 13, TILE = 14, TILE2 = 15,
    CREAM = 16, WATER = 17, WATER2 = 18, TREE = 19, NIGHT = 20, PURPLE = 21, ROSE = 22, SLATE = 23, AMBER = 24, FOAM = 25, WOOD = 26, TIMBER = 27, RED = 28, WHITE = 29, NAVY = 30,
    GREY = 31, SAND = 32, POOL = 33, LIME = 34, BLACK = 35, COBALT = 2;
  const D = (u, v, cx, cy) => Math.hypot(u - cx, (v - cy) * VT_AR);              // distance, en largeurs de fenêtre
  const box = (u, v, x0, y0, x1, y1) => u >= x0 && u <= x1 && v >= y0 && v <= y1;
  const hsh = (a, b) => { const h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return h - Math.floor(h); };
  const sky = v => v < .36 ? SKY3 : v < .46 ? SKY2 : SKY1;
  const ang = (u, v, cx, cy) => Math.atan2((v - cy) * VT_AR, u - cx);
  const sun = (u, v, cx, cy, r) => { const d = D(u, v, cx, cy); if (d < r) return PALE; if (d < r * 1.75) return Math.floor((ang(u, v, cx, cy) + Math.PI) / (Math.PI / 8)) % 2 ? ORANGE : GOLD; return -1; };
  const clouds = (u, v, list) => list.some(([cx, cy, cr]) => D(u, v, cx, cy) < cr);
  const roof = (u, v, cx, top, half, base) => v >= top + Math.abs(u - cx) / half * (base - top) && v <= base;   // un toit en pointe
  const stars = (u, v, list) => list.some(([cx, cy, r]) => D(u, v, cx, cy) < r);
  const STARS = [[.22, .12, .016], [.36, .06, .012], [.75, .1, .014], [.62, .19, .011], [.3, .21, .01], [.84, .2, .012]];
  // lettres en petits carrés (5 × 7) pour l'enseigne
  const GLY = {M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'], A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'], U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
    R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'], Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100']};
  const word = (u, v, txt, x0, y0, cw) => { const col = Math.floor((u - x0) / cw), row = Math.floor((v - y0) * VT_AR / cw); if (row < 0 || row > 6 || col < 0) return false; const li = Math.floor(col / 6), ci = col % 6; if (li >= txt.length || ci > 4) return false; return GLY[txt[li]][row][ci] === '1'; };
  const S = [];
  // 1. les tours de Saint-Laurent sur leur colline, Saint-Céré en bas, la Bave
  S.push({id: 'tours', name: 'Les tours de Saint-Laurent', f(u, v) {
    const s = sun(u, v, .5, .278, .1); if (s >= 0) return s;
    const hill = x => .6 - .13 * x + .025 * Math.sin(x * 7);
    for (const [x0, x1, top, shadow] of [[.24, .4, .29, .35], [.56, .69, .34, .65]]) {
      if (u >= x0 && u <= x1 && v >= top && v <= hill((x0 + x1) / 2) + .02) {
        if (v < top + .028) { const m = ((u - x0) / ((x1 - x0) / 5)) % 1; if (m > .5) return v < top + .012 ? SKY2 : STONE; }
        const wx = (u - x0) / (x1 - x0), wy = (v - top) / .06;
        if (Math.abs(wx - .5) < .1 && wy % 1 > .45 && wy % 1 < .85 && v < hill(.5) - .03) return DARK;
        return u > shadow ? STONE2 : STONE;
      }
    }
    if (v < hill(u)) { if (clouds(u, v, [[.24, .33, .07], [.3, .31, .06], [.36, .335, .05], [.78, .4, .055], [.84, .385, .045]])) return CLOUD; return sky(v); }
    if (v < .755) {
      if (Math.abs(v - (hill(u) + .035 + .09 * (1 - u))) < .011 && u > .12) return STONE;
      for (const [tx, ty] of [[.14, .66], [.82, .6], [.9, .68], [.48, .7]]) if (D(u, v, tx, ty) < .045) return TREE;
      return Math.sin(u * 23 + v * 40) > .35 ? GRASS2 : GRASS;
    }
    if (v < .855) {
      const hw = 1 / 4.5, xs = u + (v > .8 ? hw / 2 : 0), xi = ((xs % hw) + hw) % hw, ry = .757 + Math.abs(xi - hw / 2) / hw * .05;
      if (v < ry) return GRASS;
      if (v < ry + .035) return Math.floor(xs / hw) % 2 ? TILE : TILE2;
      return Math.abs(xi - hw * .3) < hw * .08 && v > ry + .05 ? DARK : CREAM;
    }
    if (v < .87) return TREE;
    return Math.sin(u * 30 + Math.floor(v * 40) * 1.7) > .6 ? WATER2 : WATER;
  }});
  // 2. le Café Maury, un soir : l'enseigne, les volets, le store rayé, la pinte sur la table de la terrasse
  S.push({id: 'cafe', name: 'Le Café Maury', f(u, v) {
    if (v < .27) { if (D(u, v, .68, .13) < .07 && D(u, v, .71, .12) > .062) return PALE; if (stars(u, v, STARS)) return GOLD; return NIGHT; }
    if (box(u, v, .1, .29, .9, .425)) { if (!box(u, v, .125, .3, .875, .415)) return TIMBER; return word(u, v, 'MAURY', .155, .312, .0245) ? GOLD : BLACK; }
    if (v < .29) return NIGHT;
    if (v < .565) {                                       // l'étage : trois fenêtres à volets verts
      if (v < .43) return NIGHT;
      for (const cx of [.25, .5, .75]) { if (box(u, v, cx - .055, .455, cx + .055, .54)) return Math.abs(u - cx) < .006 || Math.abs(v - .497) < .004 ? TIMBER : AMBER; if (box(u, v, cx - .1, .455, cx - .058, .54) || box(u, v, cx + .058, .455, cx + .1, .54)) return GRASS2; }
      return CREAM;
    }
    if (v < .625 - .012 * Math.abs(Math.sin(u * Math.PI * 10))) return Math.floor(u * 10) % 2 ? WHITE : RED;   // le store
    if (v < .8) {                                         // le bar : deux grandes vitres allumées, la porte
      if (box(u, v, .43, .645, .57, .8)) return v < .7 ? AMBER : WOOD;
      if (box(u, v, .09, .66, .37, .78) || box(u, v, .63, .66, .91, .78)) return Math.abs(u - .23) < .005 || Math.abs(u - .77) < .005 ? TIMBER : AMBER;
      return CREAM;
    }
    if (box(u, v, .44, .82, .56, .875)) return v < .835 ? FOAM : AMBER;               // la pinte
    if (box(u, v, .3, .875, .7, .89)) return TIMBER;                                    // la table
    if (box(u, v, .48, .89, .52, .97)) return TIMBER;
    for (const cx of [.18, .82]) { if (box(u, v, cx - .06, .86, cx + .06, .875) || box(u, v, cx - .06, .875, cx - .045, .96) || box(u, v, cx + .045, .875, cx + .06, .96) || box(u, v, (cx < .5 ? cx - .06 : cx + .045), .8, (cx < .5 ? cx - .045 : cx + .06), .86)) return RED; }
    return (Math.floor(u * 8) + Math.floor(v * 30)) % 2 ? GREY : STONE;               // les pavés
  }});
  // 3. l'église Sainte-Spérie : le clocher, l'horloge, la nef, le parvis
  S.push({id: 'eglise', name: 'L’église Sainte-Spérie', f(u, v) {
    if (v < .27) { const d = D(u, v, .5, .27); if (d < .07) return PALE; return Math.floor((ang(u, v, .5, .27) + Math.PI) / (Math.PI / 10)) % 2 ? GOLD : ORANGE; }
    if (box(u, v, .494, .27, .506, .31) || box(u, v, .48, .282, .52, .29)) return GOLD;          // la croix
    if (roof(u, v, .5, .3, .11, .38)) return u > .5 ? SLATE : GREY;                             // la flèche
    if (box(u, v, .4, .38, .6, .82)) {                                                          // le clocher
      if (box(u, v, .455, .41, .545, .48)) return D(u, v, .5, .455) < .03 ? GOLD : DARK;      // l'abat-son et la cloche
      const dc = D(u, v, .5, .55); if (dc < .055) { if ((Math.abs(u - .5) < .006 && v > .515 && v < .552) || (Math.abs(v - .55) < .004 && u > .5 && u < .535)) return BLACK; return dc < .045 ? WHITE : GOLD; }
      if (box(u, v, .475, .64, .525, .74)) return D(u, v, .5, .64) < .026 || v > .64 ? DARK : STONE;
      return u > .53 ? STONE2 : STONE;
    }
    if (v < .62) return clouds(u, v, [[.18, .42, .06], [.25, .4, .05], [.8, .47, .055]]) ? CLOUD : sky(v);
    if (v < .67 + Math.abs(u - .5) * 0 && (roof(u, v, .2, .6, .22, .67) || roof(u, v, .8, .6, .22, .67))) return TILE;
    if (box(u, v, 0, .67, 1, .85)) { for (const cx of [.18, .82]) if (box(u, v, cx - .035, .71, cx + .035, .81)) return D(u, v, cx, .71) < .035 || v > .71 ? (v < .76 ? ROSE : COBALT) : STONE; return u > .5 ? STONE2 : STONE; }
    if (v < .67) return sky(v);
    if (Math.abs(u - .5) < .06 + (v - .85) * .8) return SAND;                                     // l'allée
    for (const cx of [.12, .88]) if (D(u, v, cx, .9) < .07) return TREE;
    return Math.sin(u * 30 + v * 60) > .3 ? GRASS2 : GRASS;
  }});
  // 4. le pont sur la Bave : les maisons, les trois arches de pierre, la rivière
  S.push({id: 'bave', name: 'Le pont sur la Bave', f(u, v) {
    const s = sun(u, v, .7, .2, .07); if (s >= 0) return s;
    if (v < .5) return clouds(u, v, [[.2, .35, .07], [.28, .33, .06], [.6, .42, .05]]) ? CLOUD : sky(v);
    if (v < .56) return Math.sin(u * 9) * .02 + .53 > v ? sky(v) : GRASS2;
    if (v < .66) { const hw = 1 / 5, xi = ((u % hw) + hw) % hw, ry = .56 + Math.abs(xi - hw / 2) / hw * .06; if (v < ry) return GRASS2; if (v < ry + .03) return Math.floor(u / hw) % 2 ? TILE : TILE2; return Math.abs(xi - hw * .5) < hw * .12 && v > ry + .045 ? DARK : CREAM; }
    if (v < .7) return v < .675 ? STONE2 : STONE;                                                 // le parapet
    if (v < .83) { for (const cx of [.17, .5, .83]) if (D(u, v, cx, .83) < .13) return v > .79 ? WATER2 : WATER; return u % .1 < .005 ? STONE2 : STONE; }
    return Math.sin(u * 26 + Math.floor(v * 36) * 1.9) > .55 ? WATER2 : WATER;
  }});
  // 5. le château de Montal : le corps de logis Renaissance, les deux tours rondes à toits pointus, la pelouse
  S.push({id: 'montal', name: 'Le château de Montal', f(u, v) {
    const s = sun(u, v, .5, .2, .06); if (s >= 0) return s;
    for (const cx of [.2, .8]) { if (roof(u, v, cx, .3, .1, .43)) return u > cx ? SLATE : GREY; if (box(u, v, cx - .1, .43, cx + .1, .82)) { if (box(u, v, cx - .02, .5, cx + .02, .56) || box(u, v, cx - .02, .63, cx + .02, .69)) return DARK; return u > cx + .03 ? STONE2 : STONE; } }
    if (box(u, v, .3, .4, .7, .47) && v > .4 + Math.abs(u - .5) * 0) return v < .41 ? GREY : SLATE;
    for (const cx of [.4, .6]) if (roof(u, v, cx, .36, .04, .41)) return SLATE;
    if (box(u, v, .3, .47, .7, .82)) {
      for (const cx of [.38, .5, .62]) for (const y0 of [.5, .64]) if (box(u, v, cx - .035, y0, cx + .035, y0 + .09)) return Math.abs(u - cx) < .004 || Math.abs(v - y0 - .04) < .004 ? STONE : SKY2;
      if (box(u, v, .46, .75, .54, .82)) return WOOD;
      return CREAM;
    }
    if (v < .82) return clouds(u, v, [[.5, .33, .05], [.42, .35, .04]]) ? CLOUD : sky(v);
    if (Math.abs(u - .5) < .04 + (v - .82) * .5) return SAND;
    if (v < .86 && (u < .25 || u > .75)) return TREE;
    return Math.floor((v - .82) * 40) % 2 ? GRASS : GRASS2;
  }});
  // 6. le Saut-Grand : la cascade entre les rochers, le bassin
  S.push({id: 'saut', name: 'La cascade du Saut-Grand', f(u, v) {
    const s = sun(u, v, .25, .2, .06); if (s >= 0) return s;
    const edgeL = .34 - .05 * Math.sin(v * 12), edgeR = .66 + .05 * Math.sin(v * 11 + 1);
    if (v < .4) { if (v > .33 && (u < edgeL + .02 || u > edgeR - .02) && Math.sin(u * 40) > -.6) return TREE; return clouds(u, v, [[.7, .32, .05], [.77, .3, .05]]) ? CLOUD : sky(v); }
    if (v < .86 && (u < edgeL || u > edgeR)) return (Math.floor(v * 18 + (u < .5 ? u : 1 - u) * 6) % 3 === 0) ? STONE2 : GREY;
    if (v < .84) { const k = Math.floor((u - .3) * 26 + Math.sin(v * 9) * .8); return k % 3 === 0 ? WHITE : k % 3 === 1 ? WATER2 : WATER; }
    if (D(u, v, .5, .86) < .2) return Math.sin(u * 50 + v * 40) > 0 ? WHITE : FOAM;
    return Math.sin(u * 22 + Math.floor(v * 34) * 2) > .5 ? WATER2 : WATER;
  }});
  // 7. la piscine municipale : le plongeoir, les lignes d'eau, un nageur
  S.push({id: 'piscine', name: 'La piscine municipale', f(u, v) {
    const s = sun(u, v, .5, .22, .08); if (s >= 0) return s;
    if (v < .46) { if (box(u, v, .08, .3, .12, .5) || box(u, v, .08, .37, .3, .39)) return WHITE; return sky(v); }   // le plongeoir
    if (v < .5) return Math.floor(u * 12) % 2 ? WHITE : COBALT;                                // les cabines
    if (v < .56) return SAND;
    if (D(u, v, .65, .7) < .035) return ORANGE;                                                // le nageur (bonnet)
    if (box(u, v, .56, .69, .74, .71) && Math.abs(u - .65) > .03) return PALE;
    for (const lx of [.25, .5, .75]) if (Math.abs(u - lx) < .012) return Math.floor(v * 40) % 2 ? RED : WHITE;
    if (v > .93) return SAND;
    return Math.sin(u * 40 + v * 30) > .7 ? WATER2 : v > .78 ? WATER : POOL;
  }});
  // 8. le stade : les poteaux en H, le ballon qui monte, la tribune
  S.push({id: 'stade', name: 'Le stade municipal', f(u, v) {
    const s = sun(u, v, .78, .2, .06); if (s >= 0) return s;
    if (((u - .5) / .075) ** 2 + ((v - .39) * VT_AR / .048) ** 2 < 1) return Math.abs(u - .5) < .005 || Math.abs((v - .39) * VT_AR) < .004 ? WHITE : WOOD;   // le ballon ovale, qui passe entre les poteaux
    for (const px of [.36, .64]) if (Math.abs(u - px) < .014 && v > .3 && v < .86) return WHITE;
    if (Math.abs(v - .7) < .008 && u > .36 && u < .64) return WHITE;
    if (v < .45) return sky(v);
    if (v < .56) { if (v < .47) return SLATE; return hsh(Math.floor(u * 30), Math.floor(v * 60)) < .3 ? [RED, GOLD, COBALT, WHITE][Math.floor(hsh(u * 9, v * 7) * 4)] : GREY; }   // la tribune et le public
    if (Math.abs(v - .94) < .006) return WHITE;
    return Math.floor((v - .56) * 16) % 2 ? GRASS : GRASS2;
  }});
  // 9. le marché sous la halle : le grand toit, les piliers, les étals et les cagettes
  S.push({id: 'halle', name: 'Le marché sous la halle', f(u, v) {
    const s = sun(u, v, .3, .2, .06); if (s >= 0) return s;
    if (v < .36) return sky(v);
    if (v < .5 && v > .36 + Math.abs(u - .5) * .25) return Math.floor(v * 50) % 2 ? TILE : TILE2;   // le toit
    if (v < .5) return sky(v);
    for (const px of [.08, .36, .64, .92]) if (Math.abs(u - px) < .03 && v < .82) return u > px ? STONE2 : STONE;
    if (box(u, v, 0, .6, 1, .65)) { const k = Math.floor(u * 3.6); return Math.floor(u * 20) % 2 ? WHITE : [RED, COBALT, LIME, ORANGE][k % 4]; }   // les auvents
    if (v < .76) return DARK;
    if (v < .82) return TIMBER;                                                                 // les tables
    if (v < .97) { const cw = 1 / 6, ci = Math.floor(u / cw), cx = (ci + .5) * cw; if (v > .945) return WOOD; const k = Math.floor((v - .82) / .042); const fx = cx + (k % 2 ? .04 : -.04) * 0; if (D(u, v, Math.round((u - cx) / .045) * .045 + cx, .84 + k * .042) < .022) return [RUBY, ORANGE, LIME, PURPLE, GOLD, GRASS2][ci % 6]; return WOOD; }
    return GREY;
  }});
  // 10. le soleil de Jean Lurçat (l'atelier-musée est à Saint-Céré) : un grand soleil sur la nuit, les étoiles, la terre
  S.push({id: 'lurcat', name: 'Le soleil de Jean Lurçat', f(u, v) {
    if (v < .27) { if (D(u, v, .3, .14) < .06 && D(u, v, .33, .13) > .05) return PALE; return stars(u, v, STARS) ? GOLD : NAVY; }
    const d = D(u, v, .5, .5);
    if (d < .13) { if (D(u, v, .45, .47) < .018 || D(u, v, .55, .47) < .018) return TIMBER; if (Math.abs(D(u, v, .5, .5) - .07) < .012 && v > .51) return TIMBER; return GOLD; }
    if (d < .26) { const a = (ang(u, v, .5, .5) + Math.PI) / (Math.PI / 8), fr = a % 1; if (Math.abs(fr - .5) < .5 * (1 - (d - .13) / .13)) return Math.floor(a) % 2 ? ORANGE : RUBY; }
    if (v > .8 + .03 * Math.sin(u * 9)) return Math.sin(u * 30 - v * 20) > 0 ? GRASS : LIME;
    if (v > .74 + .03 * Math.sin(u * 7 + 1)) return GRASS2;
    if (stars(u, v, [[.15, .35, .02], [.85, .38, .018], [.1, .62, .015], [.9, .65, .02], [.2, .72, .012], [.8, .3, .012]])) return GOLD;
    return v < .55 ? NIGHT : NAVY;
  }});
  // 11. la place du Mercadial : les maisons à colombages, les arcades, les pavés
  S.push({id: 'mercadial', name: 'La place du Mercadial', f(u, v) {
    const s = sun(u, v, .7, .19, .06); if (s >= 0) return s;
    const hs = [[0, .36, .34], [.36, .68, .38], [.68, 1, .33]];
    for (const [x0, x1, top] of hs) {
      const cx = (x0 + x1) / 2, half = (x1 - x0) / 2;
      if (roof(u, v, cx, top, half, top + .1) && u >= x0 && u <= x1) return u > cx ? TILE2 : TILE;
      if (u >= x0 && u <= x1 && v >= top + .1 && v < .8) {
        const lx = (u - x0) / (x1 - x0), ly = v - top - .1;
        if (Math.abs(lx - .5) < .18 && ly % .14 > .03 && ly % .14 < .1 && v < .74) return ly % .14 < .065 ? SKY2 : SKY1;   // les fenêtres
        if (lx < .04 || lx > .96 || ly % .14 < .015 || Math.abs(lx - .25) < .02 || Math.abs(lx - .75) < .02) return TIMBER;   // les poutres
        if (Math.abs(((lx * 4) % 1) - ((ly / .14) % 1)) < .07 && (lx < .25 || lx > .75)) return TIMBER;                       // les croix de Saint-André
        return CREAM;
      }
    }
    if (v < .8) return sky(v);
    if (v < .9) { const ax = (u * 4) % 1; return v > .82 && Math.abs(ax - .5) < .3 && D((ax - .5) * .25, v, 0, .85) < .08 ? DARK : STONE; }   // les arcades
    return (Math.floor(u * 10) + Math.floor(v * 50)) % 2 ? GREY : STONE2;
  }});
  // 12. le château de Castelnau, tout rouge sur sa colline, la Dordogne en bas
  S.push({id: 'castelnau', name: 'Le château de Castelnau', f(u, v) {
    const s = sun(u, v, .25, .2, .06); if (s >= 0) return s;
    const hill = .66 + .5 * (u - .5) ** 2;
    if (box(u, v, .43, .33, .61, .52)) { if (v < .35 && (u * 18) % 1 > .5) return sky(v); if (box(u, v, .505, .39, .535, .45)) return DARK; return u > .55 ? TILE : TILE2; }   // le donjon
    for (const cx of [.18, .82]) if (box(u, v, cx - .065, .42, cx + .065, hill)) { if (v < .44 && (u * 20) % 1 > .5) return sky(v); if (box(u, v, cx - .01, .48, cx + .01, .53)) return DARK; return u > cx ? TILE : TILE2; }
    if (box(u, v, .12, .5, .88, hill)) { if (v < .52 && (u * 24) % 1 > .5) return sky(v); if (Math.abs(v - .58) < .02 && (u * 10) % 1 < .12) return DARK; return u > .6 ? TILE : TILE2; }
    if (v < hill) return clouds(u, v, [[.7, .32, .05], [.76, .3, .05], [.35, .42, .04]]) ? CLOUD : sky(v);
    if (v < .86) return (Math.sin(u * 40 + v * 10) > .2 ? GRASS : GRASS2);
    if (v < .88) return TREE;
    return Math.sin(u * 24 + Math.floor(v * 36) * 2.3) > .55 ? WATER2 : WATER;
  }});
  // 13. la mairie : le fronton, l'horloge, le drapeau, les platanes
  S.push({id: 'mairie', name: 'La mairie', f(u, v) {
    if (box(u, v, .495, .27, .505, .37)) return BLACK;                                          // le mât
    if (box(u, v, .505, .28, .64, .34)) return u < .55 ? COBALT : u < .595 ? WHITE : RED;          // le drapeau
    const s = sun(u, v, .22, .2, .05); if (s >= 0) return s;
    if (roof(u, v, .5, .36, .42, .46)) { const dc = D(u, v, .5, .42); if (dc < .03) return dc < .024 ? WHITE : GOLD; return STONE; }
    if (box(u, v, .08, .46, .92, .85)) {
      for (const cx of [.22, .5, .78]) for (const y0 of [.5, .66]) if (box(u, v, cx - .05, y0, cx + .05, y0 + .1)) { if (cx === .5 && y0 === .66) return WOOD; return D(u, v, cx, y0 + .02) < .05 || v > y0 + .02 ? (Math.abs(u - cx) < .004 ? STONE : SKY2) : CREAM; }
      return Math.abs(((u - .08) / .84 * 6) % 1 - .5) > .44 ? STONE : CREAM;
    }
    if (v < .85) return sky(v);
    for (const cx of [.08, .92]) if (D(u, v, cx, .82) < .1) return TREE;
    if (v < .9) return Math.floor(v * 120) % 2 ? GREY : STONE;                                 // les marches
    return SAND;
  }});
  // 14. le quad de Garo dans les collines, la poussière
  S.push({id: 'quad', name: 'Le quad de Garo', f(u, v) {
    const s = sun(u, v, .7, .2, .07); if (s >= 0) return s;
    for (const cx of [.4, .62]) { const d = D(u, v, cx, .76); if (d < .055) return d < .02 ? GREY : BLACK; }   // les roues
    if (box(u, v, .36, .66, .66, .73)) return v < .675 ? BLACK : RED;                          // la carrosserie et la selle
    if (box(u, v, .58, .6, .6, .66) || box(u, v, .55, .6, .64, .615)) return BLACK;           // le guidon
    if (D(u, v, .47, .6) < .035) return ORANGE;                                                  // le casque de Garo
    if (box(u, v, .44, .63, .5, .67)) return COBALT;
    for (const [cx, cy, r] of [[.25, .7, .05], [.18, .67, .04], [.12, .72, .035]]) if (D(u, v, cx, cy) < r) return SAND;   // la poussière
    if (v < .5 + .04 * Math.sin(u * 5)) return clouds(u, v, [[.3, .35, .05], [.37, .33, .05]]) ? CLOUD : sky(v);
    if (v < .6 + .03 * Math.sin(u * 7 + 2)) return GRASS2;
    if (Math.abs(v - (.8 + .08 * Math.sin(u * 4))) < .04) return WOOD;                        // la piste
    return Math.sin(u * 35 + v * 25) > .4 ? GRASS : LIME;
  }});
  return S;
})();

// la fenêtre entière : la bordure (rouge, or, bleu) autour, le sujet dedans ; 255 = pas de verre
function vtRegion(si) {
  const f = VT_SUBJ[si].f, bw = .065;
  return (u, v) => {
    const X = u, Y = v * VT_AR; let inner;
    if (Y < .5) { const dd = Math.hypot(X - .5, Y - .5); if (dd > .5) return 255; inner = .5 - dd; } else { if (X < 0 || X > 1 || Y > VT_AR) return 255; inner = Math.min(X, 1 - X, VT_AR - Y); }
    if (inner < bw) { const idx = Y < .5 ? Math.floor((Math.atan2(Y - .5, X - .5) + Math.PI) / (Math.PI / 9)) : Math.floor((Y - .5) / (bw * 1.7)) + (X > .5 ? 1 : 0); return inner < bw * .32 ? 1 : [0, 2, 0, 1][((idx % 4) + 4) % 4] === 1 ? 2 : [0, 2][((idx % 2) + 2) % 2]; }
    return f(u, v);
  };
}
// pour chaque carreau : à quel point il change quand on le tourne d'un quart, d'un demi, de trois quarts de tour
// (un carreau tout bleu, ou symétrique, ne se voit pas de travers : on ne le mélange pas, et on accepte ce qui ne se voit pas)
const VT_DIFF = {};
function vtDiffs(si) {
  if (VT_DIFF[si]) return VT_DIFF[si];
  const reg = vtRegion(si), N = 14, out = [];
  for (let i = 0; i < VT_COLS * VT_ROWS; i++) {
    const c = i % VT_COLS, r = Math.floor(i / VT_COLS), b = [];
    for (let j = 0; j < N; j++) for (let q = 0; q < N; q++) b.push(reg((c + (q + .5) / N) / VT_COLS, (.5 + (r + (j + .5) / N) / VT_COLS) / VT_AR));
    out.push([0, 1, 2, 3].map(rot => { let n = 0; for (let j = 0; j < N; j++) for (let q = 0; q < N; q++) { let x = q, y = j; for (let k = 0; k < rot; k++) [x, y] = [N - 1 - y, x]; if (b[j * N + q] !== b[y * N + x]) n++; } return n / (N * N); }));
  }
  return VT_DIFF[si] = out;
}
function vitrailPlan(seed) {
  const r = mulberry(seed), rings = VT_RINGS.map(() => 1 + Math.floor(r() * 7));
  const subj = Math.floor(r() * VT_SUBJ.length), perm = [...Array(8).keys()];
  for (let i = 7; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  const bg = Math.floor(r() * 3), dif = vtDiffs(subj), eq = dif.map(d => d.reduce((m, x, k) => x < .05 ? m | 1 << k : m, 0)), can = dif.map(d => [1, 2, 3].filter(k => d[k] > .12));
  const need = Math.min(8, can.filter(c => c.length).length); let tiles, n = 0;
  do { tiles = can.map(c => !c.length || r() < .25 ? 0 : c[Math.floor(r() * c.length)]); } while (tiles.filter(x => x).length < need && ++n < 60);
  return {rings, tiles, subj, perm, bg, eq};
}
const vtOk = (P, i, k) => (P.eq[i] >> (((k % 4) + 4) % 4)) & 1;          // ce carreau, tourné de k quarts, a-t-il l'air droit ?
// la rosace : un disque de rayon R ; anneau ri = -1 pour le médaillon du centre, 0…2 pour les anneaux qui tournent
const VT_BG = [[[18, 34, 96], [30, 58, 140]], [[46, 16, 72], [80, 34, 126]], [[10, 58, 52], [20, 98, 86]]];
function vtRose(R, k, ri, seed, jw = VT_JEWEL, bg = 0) {
  const DB = 24, MB = 25, GO = 26, PA = 27, [r0, r1] = ri < 0 ? [0, .215] : VT_RINGS[ri], Rh = R * Math.min(1, r1 + .01), S = Math.ceil(2 * Rh * k), cols = [...jw, ...jw.map(c => vtMix(c, [255, 255, 255], .32)), ...jw.map(c => vtMix(c, [0, 0, 0], .22)), ...VT_BG[bg], [232, 182, 56], [242, 232, 196]];
  return vtGlass(S, S, (x, y) => {
    const X = x / k - Rh, Y = y / k - Rh, rr = Math.hypot(X, Y) / R;
    if (rr < r0 || rr > r1) return 255;
    let th = Math.atan2(X, -Y); if (th < 0) th += Math.PI * 2;
    const s = Math.floor(th / (Math.PI / 4)) % 8, phi = th - (s + .5) * Math.PI / 4, qq = Math.abs(phi) / (Math.PI / 8);
    if (ri < 0) {                                         // le centre : une étoile dorée, et huit repères de couleur (ils ne tournent pas)
      if (rr < .06) return GO;
      if (rr < .06 + .085 * (1 - qq)) return PA;
      if (rr > .145) return qq < .58 ? s : DB;
      return DB;
    }
    const rn = (rr - r0) / (r1 - r0);
    if (ri === 0) { if (qq < .22 + .58 * rn) return s; if (rn > .35 && rn < .7 && qq > .82) return GO; return DB; }
    if (ri === 1) { if (qq < .72 - .18 * rn) return s + 8; if (qq > .76 && Math.abs(rn - .5) < .32) return GO; return MB; }
    if (qq < .62 && rn < .74) return s + 16; if (qq < .32 && rn < .96) return s + 8; if (qq > .8 && rn > .28 && rn < .8) return PA; return DB;
  }, cols, seed + ri * 17, 13 * k, 1.1 * k);
}
// la grande fenêtre : largeur ww, une ogive en haut (rayon ww/2), puis VT_ROWS rangées de carreaux carrés ; le sujet si
function vtLancet(ww, k, seed, si) {
  const a = ww / 2, ts = ww / VT_COLS, wh = a + VT_ROWS * ts, Wp = Math.ceil(ww * k), Hp = Math.ceil(wh * k), reg = vtRegion(si);
  return {ww, wh, a, ts, k, img: vtGlass(Wp, Hp, (x, y) => reg(x / k / ww, y / k / wh), VT_PAL, seed, 15 * k, 1.1 * k)};
}
function vitrailScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null, IMG = null, drag = null; const L = mkLoud(), BG = {};
  const RC = () => [W / 2, H * .47], RR = () => Math.min(W * .44, H * .29);
  const LW = () => Math.min(W * .66, H * .7 / (.5 + VT_ROWS / VT_COLS)), LX = () => (W - LW()) / 2, LY = () => H * .15;
  const ringAt = (x, y) => { const [cx, cy] = RC(), rr = Math.hypot(x - cx, y - cy) / RR(); for (let i = 0; i < 3; i++) if (rr >= VT_RINGS[i][0] - .02 && rr <= VT_RINGS[i][1] + .02) return i; return -1; };
  const angAt = (x, y) => { const [cx, cy] = RC(); return Math.atan2(x - cx, -(y - cy)); };
  const tileAt = (x, y) => { const ww = LW(), ts = ww / VT_COLS, x0 = LX(), y0 = LY() + ww / 2; const c = Math.floor((x - x0) / ts), r = Math.floor((y - y0) / ts); return c >= 0 && c < VT_COLS && r >= 0 && r < VT_ROWS ? r * VT_COLS + c : -1; };
  const ringsOk = () => S.rk.every(v => ((v % 8) + 8) % 8 === 0), tileOk = i => vtOk(P, i, S.tk[i]), tilesOk = () => S.tk.every((v, i) => tileOk(i)), nTiles = () => S.tk.filter((v, i) => tileOk(i)).length;
  function build(g) {                                     // les verres, taillés une fois (à la bonne finesse pour l'écran)
    const k = Math.min(1.6, Math.max(1, (g.getTransform ? g.getTransform().a : 1) * .8)), R = RR();
    const jw = P.perm.map(i => VT_JEWEL[i]);
    IMG = {k, center: vtRose(R, k, -1, cfg.seed, jw, P.bg), rings: [0, 1, 2].map(i => vtRose(R, k, i, cfg.seed, jw, P.bg)), lancet: null};
  }
  function check(t) {
    if (S.round === 0 && !drag && ringsOk() && !S.done1) { S.done1 = t; ban.show('La rosace s’illumine !', DS.gold, 'au tour du grand vitrail', 1.5); L.snd('fanfare'); L.vib([30, 40, 30]); const [cx, cy] = RC(); fx.burst(cx, cy, 34, {cols: [DS.gold, '#ffffff', '#7cc4ff', '#ff6a8a'], sp: 260, life: 1, grav: 0}); fx.burst(cx, cy, 10, {kind: 'star', cols: [DS.gold, '#fff'], sp: 200, life: .9, grav: 0}); }
    if (S.round === 1 && tilesOk() && !S.done2) { S.done2 = t; ban.show('Le vitrail est complet !', DS.gold, `en ${nf(t, 1)} s`, 2); L.snd('fanfare'); L.snd('cheer'); L.vib([40, 60, 40]); fx.burst(W / 2, H * .45, 40, {cols: [DS.gold, '#ffffff', '#7cc4ff', '#ff6a8a', '#7cf08a'], sp: 300, life: 1.2, grav: 0}); fx.burst(W / 2, H * .45, 12, {kind: 'star', cols: [DS.gold, '#fff'], sp: 220, life: 1, grav: 0}); }
  }
  function turnRing(i, t, steps) { const was = ((S.rk[i] % 8) + 8) % 8 === 0; S.rk[i] += steps; const now = ((S.rk[i] % 8) + 8) % 8 === 0; L.snd('tok', 1 + i * .15); if (now && !was) { L.snd('ding'); S.glow = {i, t}; } check(t); }
  function turnTile(i, t) { S.tk[i]++; L.snd('tok', 1.2); if (tileOk(i)) L.snd('pop'); check(t); }
  // une pierre sculptée (dégradé, biseau)
  const stone = (g, path, c1, c2) => { path(); const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fill(); };
  function drawRose(g, t) {
    const [cx, cy] = RC(), R = RR(), k = IMG.k, lit = S.done1 ? clamp01((t - S.done1) / .6) : 0;
    circ(g, cx, cy + R * .03, R * 1.15 + 3, 'rgba(10,8,20,.45)'); circ(g, cx, cy, R * 1.14 + 3, DS.ink);
    stone(g, () => { g.beginPath(); g.arc(cx, cy, R * 1.14, 0, Math.PI * 2); }, '#e2cc9c', '#a48b62');
    g.beginPath(); g.arc(cx, cy, R * 1.1, Math.PI * 1.05, Math.PI * 1.75); g.strokeStyle = 'rgba(255,246,220,.55)'; g.lineWidth = R * .02; g.stroke();
    for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, bx = cx + Math.cos(a) * R * 1.07, by = cy + Math.sin(a) * R * 1.07; circ(g, bx, by, R * .03 + 1.5, DS.ink); circ(g, bx, by, R * .03, i % 2 ? '#c9ad7a' : '#d9bf8c'); circ(g, bx - R * .008, by - R * .008, R * .011, 'rgba(255,250,230,.7)'); }
    circ(g, cx, cy, R * 1.0 + 2.5, DS.ink); circ(g, cx, cy, R * 1.0, '#1a1622');
    const draw1 = (img, ang) => { const w = img.width / k; g.save(); g.translate(cx, cy); g.rotate(ang); g.drawImage(img, -w / 2, -w / 2, w, w); g.restore(); };
    draw1(IMG.center, 0);
    for (let i = 0; i < 3; i++) draw1(IMG.rings[i], S.va[i]);
    // la pierre entre les anneaux (fixe) et les rayons de pierre du centre
    for (const rr of [.225, .4875, .74]) { g.beginPath(); g.arc(cx, cy, R * rr, 0, Math.PI * 2); g.strokeStyle = DS.ink; g.lineWidth = R * .03 + 4; g.stroke(); g.beginPath(); g.arc(cx, cy, R * rr, 0, Math.PI * 2); g.strokeStyle = '#d2b98a'; g.lineWidth = R * .03; g.stroke(); g.beginPath(); g.arc(cx, cy, R * rr - R * .008, 0, Math.PI * 2); g.strokeStyle = 'rgba(255,240,210,.35)'; g.lineWidth = 1.2; g.stroke(); }
    g.beginPath(); g.arc(cx, cy, R * .995, 0, Math.PI * 2); g.strokeStyle = '#d2b98a'; g.lineWidth = R * .03; g.stroke(); g.beginPath(); g.arc(cx, cy, R * .995 - R * .015, 0, Math.PI * 2); g.strokeStyle = DS.ink; g.lineWidth = 2; g.stroke();
    if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .28 * lit * (.8 + .2 * Math.sin(t * 3)); draw1(IMG.center, 0); for (let i = 0; i < 3; i++) draw1(IMG.rings[i], S.va[i]); g.restore(); }
    // l'anneau remis en place brille un instant ; celui qu'on tient s'éclaire
    if (S.glow && t - S.glow.t < .6) { const [a0, a1] = VT_RINGS[S.glow.i], k2 = (t - S.glow.t) / .6; g.beginPath(); g.arc(cx, cy, R * (a0 + a1) / 2, 0, Math.PI * 2); g.strokeStyle = `rgba(255,236,170,${.5 * (1 - k2)})`; g.lineWidth = R * (a1 - a0) * (1 + k2 * .3); g.stroke(); }
    if (drag && drag.ring >= 0) { const [a0, a1] = VT_RINGS[drag.ring]; g.beginPath(); g.arc(cx, cy, R * (a0 + a1) / 2, 0, Math.PI * 2); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = R * (a1 - a0); g.stroke(); }
  }
  function drawLancet(g, t) {
    if (!IMG.lancet) IMG.lancet = vtLancet(LW(), IMG.k, cfg.seed, P.subj);   // taillée seulement quand on y arrive
    const Lc = IMG.lancet, ww = LW(), x0 = LX(), y0 = LY(), a = ww / 2, ts = ww / VT_COLS, k = Lc.k, lit = S.done2 ? clamp01((t - S.done2) / .6) : 0;
    const arch = (pad) => { g.beginPath(); g.moveTo(x0 - pad, y0 + a + VT_ROWS * ts + pad); g.lineTo(x0 - pad, y0 + a); g.arc(x0 + a, y0 + a, a + pad, Math.PI, 0); g.lineTo(x0 + ww + pad, y0 + a + VT_ROWS * ts + pad); g.closePath(); };
    arch(W * .07 + 3); g.fillStyle = DS.ink; g.fill();
    stone(g, () => arch(W * .07), '#e2cc9c', '#a08760'); arch(W * .035 + 2); g.fillStyle = DS.ink; g.fill(); stone(g, () => arch(W * .035), '#cdb486', '#ad946a');
    arch(0); g.fillStyle = '#1a1622'; g.fill();
    // l'ogive (fixe) puis les carreaux, chacun tourné
    g.save(); g.beginPath(); g.rect(x0 - 2, y0 - 2, ww + 4, a + 2); g.clip(); g.drawImage(Lc.img, x0, y0, Lc.img.width / k, Lc.img.height / k); g.restore();
    for (let i = 0; i < VT_COLS * VT_ROWS; i++) {
      const c = i % VT_COLS, r = Math.floor(i / VT_COLS), tx0 = x0 + c * ts, ty0 = y0 + a + r * ts;
      g.save(); g.beginPath(); g.rect(tx0, ty0, ts, ts); g.clip(); g.translate(tx0 + ts / 2, ty0 + ts / 2); g.rotate(S.tv[i]);
      g.drawImage(Lc.img, c * ts * k, (a + r * ts) * k, ts * k, ts * k, -ts / 2, -ts / 2, ts, ts); g.restore();
    }
    if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .3 * lit * (.8 + .2 * Math.sin(t * 3)); g.drawImage(Lc.img, x0, y0, Lc.img.width / k, Lc.img.height / k); g.restore(); }
    // les barlotières (barres de fer) entre les carreaux, et le meneau de pierre autour
    g.strokeStyle = '#26232b'; g.lineWidth = 4; for (let r = 0; r <= VT_ROWS; r++) { g.beginPath(); g.moveTo(x0, y0 + a + r * ts); g.lineTo(x0 + ww, y0 + a + r * ts); g.stroke(); }
    for (let c = 1; c < VT_COLS; c++) { g.beginPath(); g.moveTo(x0 + c * ts, y0 + a); g.lineTo(x0 + c * ts, y0 + a + VT_ROWS * ts); g.stroke(); }
    arch(0); g.strokeStyle = '#d2b98a'; g.lineWidth = 4; g.stroke(); arch(-2); g.strokeStyle = DS.ink; g.lineWidth = 2; g.stroke();
  }
  return {
    skin: 'ds', dur: VT_DUR, hint: 'Remets le vitrail en ordre, le plus vite possible',
    init(w, h) { W = w; H = h; P = vitrailPlan(cfg.seed); S = {round: 0, rk: P.rings.slice(), va: P.rings.map(v => v * Math.PI / 4), tk: P.tiles.slice(), tv: P.tiles.map(v => v * Math.PI / 2), done1: 0, done2: 0, r2: 0}; IMG = null; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down(x, y, t) {
      if (this.mode || S.done2) return;
      if (S.round === 0) { const i = ringAt(x, y); if (i >= 0 && !S.done1) drag = {ring: i, a0: angAt(x, y), base: S.va[i], moved: false}; }
      else { const i = tileAt(x, y); if (i >= 0) turnTile(i, t); }
    },
    move(x, y, t) {
      if (this.mode || !drag) return;
      let d = angAt(x, y) - drag.a0; d = ((d + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
      if (Math.abs(d) > .1) drag.moved = true;
      if (drag.moved) S.va[drag.ring] = drag.base + d;
    },
    up(x, y, t) {
      if (this.mode || !drag) return;
      const i = drag.ring, dd = drag; drag = null;
      if (!dd.moved) return turnRing(i, t, 1);
      const steps = Math.round(S.va[i] / (Math.PI / 4)) - S.rk[i];
      if (steps) turnRing(i, t, steps); else check(t);
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      // les anneaux et les carreaux tournent jusqu'à leur place (sauf l'anneau qu'on tient)
      for (let i = 0; i < 3; i++) if (!drag || drag.ring !== i || !drag.moved) S.va[i] += (S.rk[i] * Math.PI / 4 - S.va[i]) * (1 - Math.exp(-dt / .07));
      for (let i = 0; i < S.tk.length; i++) S.tv[i] += (S.tk[i] * Math.PI / 2 - S.tv[i]) * (1 - Math.exp(-dt / .06));
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan) for (const a of plan) if (!a.done && t >= a.t && a.round === S.round) { a.done = 1; if (a.ring !== undefined) { const m = ((S.rk[a.ring] % 8) + 8) % 8; if (m) turnRing(a.ring, a.t, m <= 4 ? -m : 8 - m); } else turnTile(a.tile, a.t); }   // à l'instant prévu : son temps tombe pile
      if (S.round === 0 && S.done1 && t - S.done1 > 1.7) { S.round = 1; S.r2 = t; }
      if (S.done2 && t - S.done2 > 2.2) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60;
      if (!IMG) build(g);
      bgLayer(g, W, H, BG, 'nef2' + (dsFonts() ? 'f' : ''), g => {    // (refonte) la nef dans la pénombre : calcaire, deux piliers cernés, chapiteaux, dallage en perspective
        const ink = DS.ink;
        g.fillStyle = vgrad(g, 0, H, ['#2b2440', '#3d3248', '#241f30']); g.fillRect(0, 0, W, H);
        for (let y = 0, j = 0; y < H * .86; y += H * .045, j++) for (let x = (j % 2) * W * .09 - W * .09; x < W; x += W * .18) { rr(g, x + 1.5, y + 1.5, W * .18 - 3, H * .045 - 3, 3, `rgba(${170 + (x * 7 + y * 3) % 30},${140 + (x * 5) % 24},${120 + (y * 3) % 20},.13)`, 'rgba(10,8,24,.35)', 1); }
        const halo = g.createRadialGradient(W / 2, H * .45, W * .1, W / 2, H * .45, W * .7); halo.addColorStop(0, 'rgba(120,150,255,.16)'); halo.addColorStop(1, 'rgba(120,150,255,0)'); g.fillStyle = halo; g.fillRect(0, 0, W, H);
        for (const x of [.045, .955]) { const cx = W * x, pw = W * .1; rr(g, cx - pw / 2, -4, pw, H * .865, 0, vgrad(g, 0, H, ['#7a6a5e', '#4c4048']), ink, 2.5); for (let i = 1; i < 4; i++) line(g, cx - pw / 2 + pw * i / 4, 0, cx - pw / 2 + pw * i / 4, H * .86, 'rgba(10,8,24,.3)', 2); line(g, cx - pw * .38, 0, cx - pw * .38, H * .86, 'rgba(255,240,220,.15)', 2);
          rr(g, cx - pw * .66, H * .125, pw * 1.32, H * .03, 4, '#8f7d6c', ink, 2); rr(g, cx - pw * .56, H * .155, pw * 1.12, H * .014, 3, '#6e5f54', ink, 1.6); rr(g, cx - pw * .66, H * .835, pw * 1.32, H * .028, 4, '#8f7d6c', ink, 2); }
        g.fillStyle = vgrad(g, H * .86, H, ['#4e4352', '#2a2430']); g.fillRect(0, H * .86, W, H * .14); line(g, 0, H * .86, W, H * .86, ink, 3);
        for (let i = 0; i < 9; i++) line(g, W * (i / 8), H * .86, W * (-.5 + i * .25), H, 'rgba(10,8,24,.35)', 1.5); for (const y of [.9, .95]) line(g, 0, H * y, W, H * y, 'rgba(10,8,24,.3)', 1.5);
        // le présentoir à cierges en fer forgé
        rr(g, W * .3, H * .93, W * .4, H * .014, 3, '#2a2730', ink, 2); for (const x of [.32, .68]) { line(g, W * x, H * .93, W * x, H * .995, ink, 5); line(g, W * x, H * .93, W * x, H * .995, '#3a3640', 2.5); }
        dsGrain(g, W, H, .04);
      });
      // la lumière colorée qui tombe sur les dalles quand un vitrail est complet
      const lit = S.round === 0 ? (S.done1 ? clamp01((t - S.done1) / .8) : 0) : (S.done2 ? clamp01((t - S.done2) / .8) : 0);
      if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; VT_JEWEL.forEach((c, i) => { const x = W * (.15 + i * .1), gr = g.createLinearGradient(0, H * .3, 0, H); gr.addColorStop(0, `rgba(${c},0)`); gr.addColorStop(1, `rgba(${c},${.16 * lit})`); g.fillStyle = gr; g.beginPath(); g.moveTo(W / 2 + (x - W / 2) * .3, H * .3); g.lineTo(W / 2 + (x - W / 2) * .3 + W * .03, H * .3); g.lineTo(x + W * .07, H); g.lineTo(x - W * .02, H); g.closePath(); g.fill(); }); g.restore(); }
      if (S.round === 0) drawRose(g, t); else drawLancet(g, t);
      // les cierges (flammes qui dansent)
      for (let i = 0; i < 7; i++) { const x = W * (.34 + i * .053), y = H * .93, hh = H * (.025 + (i % 3) * .008); rr(g, x - 4.5, y - hh, 9, hh, 2, '#f6f1e4', DS.ink, 1.6); const fl = 1 + Math.sin(t * 9 + i * 2) * .15; g.beginPath(); g.ellipse(x, y - hh - 6 * fl, 3.2, 7 * fl, 0, 0, Math.PI * 2); g.fillStyle = '#ffd36a'; g.fill(); g.beginPath(); g.ellipse(x, y - hh - 5 * fl, 1.6, 4 * fl, 0, 0, Math.PI * 2); g.fillStyle = '#fff6d0'; g.fill(); const gl = g.createRadialGradient(x, y - hh - 6, 1, x, y - hh - 6, 22); gl.addColorStop(0, 'rgba(255,200,90,.35)'); gl.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = gl; g.fillRect(x - 22, y - hh - 28, 44, 44); }
      // la plaque : l'étape et la consigne
      if (!window.__thumbClean) {
        dsPanel(g, W * .05, H * .015, W * .9, H * .1, {fill: '#2e2742', r: 16, lip: 4});
        dsText(g, S.round === 0 ? 'La rosace' : VT_SUBJ[P.subj].name, W / 2, H * .045, W * .058, DS.gold, {out: DS.ink, ow: 3, mw: W * .7});
        dsText(g, S.round === 0 ? 'Tourne les anneaux : chaque pétale d’une seule couleur' : 'Touche les carreaux pour les remettre droits', W / 2, H * .088, W * .034, '#efe6d2', {f: DS.body, w: 800, sh: false, mw: W * .84});
        for (let i = 0; i < 2; i++) { const dx = W * (.11 + i * .05), on = i === 0 ? S.done1 : S.done2; circ(g, dx, H * .045, 7, DS.ink); circ(g, dx, H * .045, 5, on ? DS.gold : i === S.round ? '#fff' : 'rgba(255,255,255,.25)'); }
      }
      fx.draw(g); ban.draw(g, W, H * .5, dt, W * .085); drawPops(g, dt);
    },
    value: t => {
      if (S.done2) return 100000 + Math.round((VT_DUR - S.done2) * 100);
      const ok = S.round === 0 ? S.rk.filter(v => ((v % 8) + 8) % 8 === 0).length : 3 + nTiles();
      return ok * 100;
    },
    live: () => S.round === 0 ? S.rk.filter(v => ((v % 8) + 8) % 8 === 0).length : 3 + nTiles(),
    scoreTxt: () => S.done2 ? `${ic('church')} ${nf(S.done2, 1)} s` : `${ic('church')} ${S.round === 0 ? S.rk.filter(v => ((v % 8) + 8) % 8 === 0).length : 3 + nTiles()}/15`,
    endTxt: v => v >= 100000 ? `vitrail complet en ${nf(VT_DUR - (v - 100000) / 100, 1)} s` : `${Math.floor(v / 100)}/15 pièces en place`,
    snap: t => [t, S.round, S.done1, S.done2, ...S.rk, ...S.tk],
    apply(a) {
      const [, round, d1, d2, r0, r1, r2, ...tk] = a;
      if (d1 && !S.done1) { S.done1 = d1; ban.show('La rosace s’illumine !', DS.gold, null, 1.3); }
      if (d2 && !S.done2) { S.done2 = d2; ban.show('Le vitrail est complet !', DS.gold, null, 1.6); }
      S.round = round; S.rk = [r0, r1, r2]; S.tk = tk.slice(0, VT_COLS * VT_ROWS);
    },
    ai(v, salt = 1) {                                          // un bot : il remet les anneaux, puis les carreaux, pour finir à son temps (ou s'arrêter à son nombre de pièces)
      const r = seedR(cfg, 271 + salt), done = v >= 100000, T = done ? VT_DUR - (v - 100000) / 100 : VT_DUR - .5, want = done ? 99 : Math.floor(v / 100);
      plan = [];
      const nr = Math.min(3, want), T1 = Math.max(3, (T - 1.8) * .38);
      for (let i = 0; i < nr; i++) plan.push({round: 0, t: 1 + (i + .5) * (T1 - 1) / nr + r() * .3, ring: i});
      if (want >= 3) {
        const wrong = P.tiles.map((x, i) => [x, i]).filter(([x, i]) => !vtOk(P, i, x)), z = P.tiles.length - wrong.length;
        const fix = done ? wrong : wrong.slice(0, Math.max(0, Math.min(wrong.length - 1, want - 3 - z)));
        const taps = []; fix.sort(() => r() - .5).forEach(([x, i]) => { let n = 1; while (n < 4 && !vtOk(P, i, x + n)) n++; for (let m = 0; m < n; m++) taps.push(i); });
        const t0 = T1 + 1.9, gap = taps.length ? Math.max(.12, (T - t0) / taps.length) : 1;
        taps.forEach((i, n) => plan.push({round: 1, t: t0 + (n + 1) * gap, tile: i}));
      }
    },
  };
}
PLACE_GAMES.vitrail = {
  name: 'Le vitrail', rule: 'Le vitrail de l’église Sainte-Spérie est en morceaux ! D’abord la rosace : tourne ses trois anneaux (fais-les glisser du doigt, ou touche-les) pour que chaque pétale ait une seule couleur, du centre jusqu’au bord. Puis le grand vitrail, tiré au hasard parmi quatorze lieux du coin (le Café Maury, les tours de Saint-Laurent, Montal, Castelnau, la halle, la piscine…) : touche les carreaux pour les remettre droits. Le plus vite possible !',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 999999, 0)), key: v => v,
  fmt: v => v >= 100000 ? nf(VT_DUR - (v - 100000) / 100, 1) + ' s' : Math.floor(v / 100) + '/15', sub: v => v >= 100000 ? 'vitrail complet' : 'pièces en place',
  bot: () => { const T = 15 + R() * 33; return T <= VT_DUR - 1 ? 100000 + Math.round((VT_DUR - T) * 100) : (7 + Math.floor(R() * 7)) * 100; },
  sim: (v, c, t) => { const end = v >= 100000 ? (VT_DUR - (v - 100000) / 100) * 1000 : VT_DUR * 1000; return t >= end ? {fin: v} : {v: Math.floor(Math.max(0, t) / end * 15)}; },
  dur: v => (v >= 100000 ? (VT_DUR - (v - 100000) / 100) : VT_DUR) * 1000 + 2400,
  viz: s => s.fin !== undefined ? `<span class="mv-tag">${ic('church')} ${s.fin >= 100000 ? nf(VT_DUR - (s.fin - 100000) / 100, 1) + ' s' : Math.floor(s.fin / 100) + '/15'}</span>` : `<span class="mv-txt">${ic('church')} ${s.v || 0}/15</span>`,
  scene: vitrailScene,
};
