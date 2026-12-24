// ---------------------------------------------------------------- le vol de l'intro : du café Maury (dernière case) au collège (case 0)
// Calcul pur (sans three.js) : testable dans node. Le chemin jaune est suivi à l'envers, lissé, et le drone ralentit devant
// chaque lieu modélisé. Tout est précalculé sur une grille de temps, puis lissé dans le temps : pas d'à-coups dans les épingles.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const catmull = (p0, p1, p2, p3, t) => { const t2 = t * t, t3 = t2 * t; return .5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); };
export const smooth01 = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
export const angNear = (a, ref) => a + Math.round((ref - a) / (Math.PI * 2)) * Math.PI * 2;

function gauss(arr, sigma) {                              // flou gaussien d'un tableau (bords tenus)
  if (sigma < .5) return arr.slice();
  const r = Math.ceil(sigma * 3), w = []; for (let k = -r; k <= r; k++) w.push(Math.exp(-(k * k) / (2 * sigma * sigma)));
  const n = arr.length, out = new Array(n);
  for (let i = 0; i < n; i++) { let s = 0, ws = 0; for (let k = -r; k <= r; k++) { const j = clamp(i + k, 0, n - 1); s += arr[j] * w[k + r]; ws += w[k + r]; } out[i] = s / ws; }
  return out;
}

// pts : les cases en coordonnées monde [x, z], de l'arrivée vers le départ ; spots : les lieux [x, z]
export function buildIntroPath(pts0, spots, o = {}) {
  const H = o.step || .04;
  const dense = [];
  for (let i = 0; i < pts0.length - 1; i++) {
    const a = pts0[Math.max(0, i - 1)], b = pts0[i], c = pts0[i + 1], d = pts0[Math.min(pts0.length - 1, i + 2)];
    const n = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / (H / 3)));
    for (let k = 0; k < n; k++) dense.push([catmull(a[0], b[0], c[0], d[0], k / n), catmull(a[1], b[1], c[1], d[1], k / n)]);
  }
  dense.push(pts0[pts0.length - 1]);
  let pts = [dense[0]], acc = 0;                          // à pas constant le long du chemin
  for (let i = 1; i < dense.length; i++) {
    const p = dense[i - 1], q = dense[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    let t = H - acc;
    while (t <= L) { pts.push([p[0] + (q[0] - p[0]) * t / L, p[1] + (q[1] - p[1]) * t / L]); t += H; }
    acc = L - (t - H);
  }
  pts.push(pts0[pts0.length - 1]);
  // le drone ne suit pas chaque zigzag du chemin : la visée glisse sur un chemin lissé (les cases restent dans le champ)
  const sw = (o.smooth || .9) / H;
  const xs = gauss(pts.map(p => p[0]), sw), zs = gauss(pts.map(p => p[1]), sw);
  pts = xs.map((x, i) => [x, zs[i]]);
  const N = pts.length;
  const len = [0]; for (let i = 1; i < N; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const cost = [0];                                       // devant un lieu, le drone ralentit
  for (let j = 1; j < N; j++) {
    let g = 0; for (const sp of spots) { const d = Math.hypot(pts[j][0] - sp[0], pts[j][1] - sp[1]); g = Math.max(g, Math.exp(-(d * d) / (o.near || .6))); }
    cost.push(cost[j - 1] + (len[j] - len[j - 1]) * (1 + (o.slow || .9) * g));
  }
  return {pts, cost, N, len: len[N - 1]};
}

// la grille de temps du vol : fu de 0 à 1 → visée et cap, lissés dans le temps (secondes)
export function introTimeline(P, flightSec, o = {}) {
  const M = 600, tx = [], tz = [], hd = [];
  const at = want => {
    let lo = 0, hi = P.N - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (P.cost[m] < want) lo = m; else hi = m; }
    const f = P.cost[hi] > P.cost[lo] ? clamp((want - P.cost[lo]) / (P.cost[hi] - P.cost[lo]), 0, 1) : 0;
    return [lo + f, P.pts[lo][0] + (P.pts[hi][0] - P.pts[lo][0]) * f, P.pts[lo][1] + (P.pts[hi][1] - P.pts[lo][1]) * f];
  };
  const look = Math.round((o.look || 1.1) / ((P.len / (P.N - 1)) || .04));   // le cap : là où sera le chemin un peu plus loin
  for (let i = 0; i <= M; i++) {
    const fu = i / M, q = fu + (smooth01(fu) - fu) * (o.ease == null ? .7 : o.ease);
    const [j, x, z] = at(q * P.cost[P.N - 1]);
    tx.push(x); tz.push(z);
    const a = P.pts[clamp(Math.round(j) - look, 0, P.N - 1)], b = P.pts[clamp(Math.round(j) + look, 0, P.N - 1)];
    hd.push([b[0] - a[0], b[1] - a[1]]);
  }
  const perSec = M / flightSec;
  // le cap lissé comme un vecteur (pas d'angle qui saute d'un tour), puis la caméra derrière, un peu sur le côté
  const hx = gauss(hd.map(h => h[0]), (o.turn || .9) * perSec), hz = gauss(hd.map(h => h[1]), (o.turn || .9) * perSec);
  const az = []; let prev = null;
  for (let i = 0; i <= M; i++) {
    let v = Math.atan2(-hx[i], -hz[i]) + (o.side == null ? .35 : o.side);
    if (prev != null) v = angNear(v, prev);
    az.push(v); prev = v;
  }
  const az0 = az.slice();
  const maxRate = (o.maxTurn || 70) * Math.PI / 180 / perSec;   // plafond de rotation (°/s)
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 1; i <= M; i++) az[i] = az[i - 1] + clamp(az[i] - az[i - 1], -maxRate, maxRate);
    for (let i = M - 1; i >= 0; i--) az[i] = az[i + 1] + clamp(az[i] - az[i + 1], -maxRate, maxRate);
  }
  const azs = gauss(az, .35 * perSec);
  return {tx: gauss(tx, .12 * perSec), tz: gauss(tz, .12 * perSec), az: azs, az0, M};
}
export function introSample(TL, fu) {
  const x = clamp(fu, 0, 1) * TL.M, i = Math.min(TL.M - 1, Math.floor(x)), f = x - i;
  const L = a => a[i] + (a[i + 1] - a[i]) * f;
  return {tx: L(TL.tx), tz: L(TL.tz), az: L(TL.az)};
}
