// © 2026 Marios S. Kyriakou. All rights reserved.
// Places of the village after photographs of 24 December 2026: the big clay jars, the garden with the green telephone box, the council building, the chapel of Panagia,
// the chapel by the new church, the community centre that is being built, the recycling yard; and the Christmas decorations, from 1 December until 10 January.
// Data metres: x to the east, y to the north; a bearing is where the front of a thing looks.
const CLAY = [.40, .19, .105], WHITE = [.76, .75, .71], CREAM = [.66, .58, .44], WOOD = [.24, .11, .055], IRON = [.04, .04, .045], STEEL = [.42, .43, .44], GREEN = [.02, .16, .08], RED = [.50, .025, .02], TILE = [.47, .20, .10], CONC = [.44, .43, .40], STONE = [.56, .49, .38], GOLD = [.75, .48, .10], SKIN = [.60, .38, .25];
const PLAIN = 0, CUT = 1, TILES = 2, PAVE = 3, GLOW = 4, TEXT = 5, NET = 6, TINSEL = 7, GABION = 8, PEBBLE = 9, SHELL = 10, MESH = 11;
// the garden with the telephone box, on the corner beyond Florida: metres along the kerb from the corner, and in from its stones
const garden = (s, w = 0) => [377.6 + .785 * s + .619 * (2.9 + w), -155.3 - .619 * s + .785 * (2.9 + w)], ROAD = 218.2;
const rad = a => a * Math.PI / 180;

export const feast = (now = new Date()) => { const [m, d] = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Nicosia', month: 'numeric', day: 'numeric' }).format(now).split('/').map(Number); return m === 12 || m === 1 && d <= 10; };

class Maker {
  constructor(land, sheet) { this.land = land; this.sheet = sheet; this.P = []; this.N = []; this.C = []; this.T = []; this.solids = []; }
  // what follows stands at x, y and looks to the bearing; up: metres over the ground there
  at(x, y, bearing = 180, up = 0, level = null) { const s = Math.sin(rad(bearing)), c = Math.cos(rad(bearing)); this.F = { o: [x, (level ?? this.land(x, -y)) + up, -y], a: [-c, 0, -s], b: [0, 1, 0], c: [s, 0, -c] }; return this; }
  // the same frame moved, and leaned forward by an angle
  lean(p, angle) { const F = this.F, c = Math.cos(rad(angle)), s = Math.sin(rad(angle)); return { o: this.p(p), a: F.a, b: F.b.map((v, i) => v * c + F.c[i] * s), c: F.c.map((v, i) => v * c - F.b[i] * s) }; }
  with(F, f) { const old = this.F; this.F = F; f(); this.F = old; }
  p([x, y, z]) { const { o, a, b, c } = this.F; return [0, 1, 2].map(i => o[i] + a[i] * x + b[i] * y + c[i] * z); }
  quad(a, b, c, d, col, how = 0, inner = null, uv = null) {
    const q = [a, b, c, d].map(v => this.p(v)), m = inner && this.p(inner), s = [0, 1, 2].map(i => q[2][i] - q[0][i]), t = [0, 1, 2].map(i => q[3][i] - q[1][i]);
    let n = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]]; const l = Math.hypot(...n); if (l < 1e-7) return; n = n.map(v => v / l);
    if (m ? [0, 1, 2].reduce((v, i) => v + (q[0][i] + q[2][i] - 2 * m[i]) * n[i], 0) < 0 : n[1] < 0) n = n.map(v => -v);
    const h = Math.hypot(n[0], n[2]), e = h > .05 ? [-n[2] / h, 0, n[0] / h] : [1, 0, 0], g = [e[1] * n[2] - e[2] * n[1], e[2] * n[0] - e[0] * n[2], e[0] * n[1] - e[1] * n[0]], dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    if (how !== GLOW && how !== TEXT) { const g = (col[0] * .3 + col[1] * .6 + col[2] * .1) * .26; col = col.map(v => (v * .74 + g) * .92); } // paint in the sun is never so pure
    for (const k of [0, 1, 2, 0, 2, 3]) { this.P.push(...q[k]); this.N.push(...n); this.C.push(...col, how); this.T.push(...(uv ? uv[k] : [dot(q[k], e) % 1000, dot(q[k], g) % 1000])); }
  }
  box(x0, x1, y0, y1, z0, z1, col, how = 0, lid = col) {
    const m = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], q = (a, b, c, d, k = col) => this.quad(a, b, c, d, k, how, m);
    q([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]); q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
    q([x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]); q([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], lid); q([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
  }
  bar(a, b, w, col, how = 0) { // a thin round thing between two points
    const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d) || 1, u = Math.abs(d[1]) > .9 * l ? [1, 0, 0] : [0, 1, 0]; let s = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]]; const L = Math.hypot(...s); s = s.map(v => v / L * w / 2);
    const t = [(d[1] * s[2] - d[2] * s[1]) / l, (d[2] * s[0] - d[0] * s[2]) / l, (d[0] * s[1] - d[1] * s[0]) / l], m = a.map((v, i) => (v + b[i]) / 2), e = (p, i, j) => p.map((v, k) => v + s[k] * i + t[k] * j);
    for (const [i, j, k, h] of [[1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1], [-1, 1, 1, 1]]) this.quad(e(a, i, j), e(b, i, j), e(b, k, h), e(a, k, h), col, how, m);
  }
  // a turned shape: [radius, height] from the bottom up
  turn(x, z, line, col, how = 0, n = 16, from = 0, to = 2 * Math.PI) {
    let s = 0; for (let i = 1; i < line.length; i++) { const [r0, y0] = line[i - 1], [r1, y1] = line[i], S = s + Math.hypot(r1 - r0, y1 - y0), R = Math.max(r0, r1), up = Math.abs(y1 - y0) < 1e-6 ? Math.sign(r0 - r1) : 0;
      for (let j = 0; j < n; j++) { const f = from + (to - from) * j / n, g = from + (to - from) * (j + 1) / n, q = (a, r, y) => [x + Math.cos(a) * r, y, z + Math.sin(a) * r], slope = (r0 - r1) / (Math.abs(y1 - y0) + 1e-6) * Math.sign(y1 - y0 || 1);
        this.quad(q(f, r0, y0), q(g, r0, y0), q(g, r1, y1), q(f, r1, y1), col, how, [x, (y0 + y1) / 2 - (up || Math.max(-9, Math.min(9, slope)) * R * .9), z], [[f * R, s], [g * R, s], [g * R, S], [f * R, S]]); }
      s = S; }
  }
  // words or a drawing on a board, [w, h] metres, its middle at p, in the plane of the front
  board(p, w, h, draw, back = STEEL, glow = 0) {
    const [u0, v0, u1, v1] = this.sheet.put(w, h, draw), [x, y, z] = p, q = z => [[x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z]];
    this.quad(...q(z), [glow, 0, 0], TEXT, [x, y, z - 1], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]); if (back) this.quad(...q(z - .025), back, 0, [x, y, z + 1]);
  }
  solid(r, x = 0, z = 0) { const q = this.p([x, 0, z]); this.solids.push([q[0], q[2], r]); }
  post(x, z, h, r = .035, col = STEEL) { this.turn(x, z, [[r, -.3], [r, h], [0, h]], col, 0, 7); }
}
const words = (lines, bg, fg, font = 'bold', edge = null) => (c, w, h) => {
  c.fillStyle = bg; c.fillRect(0, 0, w, h); if (edge) { c.strokeStyle = edge; c.lineWidth = Math.min(w, h) * .05; c.strokeRect(c.lineWidth, c.lineWidth, w - 2 * c.lineWidth, h - 2 * c.lineWidth); }
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; const n = lines.length; lines.forEach((t, i) => { let s = h / n * .72; do c.font = `${font} ${s *= .95}px Arial,sans-serif`; while (c.measureText(t).width > w * .92); c.fillText(t, w / 2, h * (i + .5) / n); });
};
const flag = kind => (c, w, h) => {
  if (kind === 'gr') { for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#fff' : '#1657a8'; c.fillRect(0, i * h / 9, w, h / 9 + 1); } c.fillStyle = '#1657a8'; c.fillRect(0, 0, w * .37, h * 5 / 9); c.fillStyle = '#fff'; c.fillRect(w * .15, 0, w * .07, h * 5 / 9); c.fillRect(0, h * 2 / 9, w * .37, h / 9); }
  if (kind === 'cy') { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#d47600'; c.beginPath(); c.ellipse(w * .47, h * .45, w * .2, h * .13, -.25, 0, 7); c.fill(); c.lineWidth = h * .05; c.strokeStyle = '#d47600'; c.beginPath(); c.moveTo(w * .6, h * .4); c.lineTo(w * .74, h * .27); c.stroke(); c.strokeStyle = '#4e5b31'; c.beginPath(); c.arc(w * .48, h * .52, h * .27, .35, 2.8); c.stroke(); }
  if (kind === 'eu') { c.fillStyle = '#123a96'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffcc00'; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(w / 2 + Math.cos(i * .5236) * h * .32, h / 2 + Math.sin(i * .5236) * h * .32, h * .045, 0, 7); c.fill(); } }
};

// ---- things that stand in more than one place
const things = {
  // a big jar on its side, with the mouth to the bearing
  jar(m, x, y, size, bearing, lean = 66) {
    m.at(x, y, bearing); m.solid(size * .55); const s = size;
    m.with(m.lean([0, s * .47, -s * .1], lean), () => { m.turn(0, 0, [[0, -.5], [.16, -.5], [.33, -.38], [.46, -.17], [.5, .03], [.46, .22], [.36, .36], [.28, .42], [.33, .47], [.33, .51], [.27, .51], [.25, .43]].map(q => q.map(v => v * s)), CLAY, SHELL, 24); m.turn(0, 0, [[.27 * s, .43 * s], [0, .4 * s]], [.05, .02, .012], 0, 16); });
    m.turn(0, 0, [[.55 * s, -.25], [.4 * s, .05 * s], [0, .07 * s]], [.33, .27, .19], PEBBLE, 14);
  },
  wheelie(m, x, z, col, lid = col) { m.box(x - .62, x + .62, .14, 1.05, z - .45, z + .45, col); m.box(x - .67, x + .67, 1.05, 1.17, z - .5, z + .5, lid); m.box(x - .5, x + .5, .98, 1.02, z + .45, z + .52, col); for (const a of [-1, 1]) for (const b of [-1, 1]) m.box(x + a * .52 - .06, x + a * .52 + .06, 0, .14, z + b * .36 - .04, z + b * .36 + .04, IRON); },
  bin(m) { m.post(0, 0, .5); m.turn(0, 0, [[.17, .35], [.21, .95], [.17, .95]], [.26, .12, .07], 0, 10); m.turn(0, 0, [[.17, .9], [0, .88]], IRON, 0, 8); },
  // cones of lights and of tinsel, with a star on top
  star(m, y, s, col = [1, .95, .8]) { for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4 + Math.PI / 8 * 0, r = s * (k % 2 ? .6 : 1); m.bar([Math.cos(a) * r, y + Math.sin(a) * r, 0], [-Math.cos(a) * r, y - Math.sin(a) * r, 0], .035, col, GLOW); } },
  lights(m, x, y, h, r) { m.at(x, y); m.solid(r); m.turn(0, 0, [[r, .05], [.06, h]], [.92, .92, .88], NET, 20); for (const k of [0, .25, .5, .75]) { const q = r * (1 - k) + .06 * k; m.turn(0, 0, [[q, .05 + h * k], [q, .09 + h * k]], WHITE, 0, 20); } for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; m.bar([Math.cos(a) * r, 0, Math.sin(a) * r], [Math.cos(a) * .05, h, Math.sin(a) * .05], .025, WHITE); } things.star(m, h + .4, .42); },
  tinsel(m, x, y, h, r) { m.at(x, y); m.solid(r); m.turn(0, 0, [[r, .02], [.03, h]], [.02, .13, .075], TINSEL, 16); things.star(m, h + .16, .2, [1, .8, .3]); },
  candle(m, x, y) { m.at(x, y); m.solid(.42); m.turn(0, 0, [[.36, 0], [.34, 1.02]], RED, TINSEL, 16); m.turn(0, 0, [[.36, 1.0], [.37, 1.14], [.33, 1.22], [0, 1.2]], WHITE, 0, 16); m.turn(0, 0, [[0, 1.2], [.13, 1.36], [.1, 1.55], [0, 1.82]], [1, .62, .08], GLOW, 10); },
  person(m, x, z, h, robe, veil, turn = 0, arms = true) { m.turn(x, z, [[.21, 0], [.19, h * .3], [.2, h * .62], [.13, h * .78], [0, h * .82]].map(([a, b]) => [a * h / 1.1, b]), robe, 0, 10); m.turn(x, z, [[0, h * .78], [.075, h * .86], [.07, h * .94], [0, h]], SKIN, 0, 10); m.turn(x, z - .02, [[.15, h * .62], [.11, h * .84], [.095, h * .97], [0, h * 1.04]], veil, 0, 10, Math.PI * .92, Math.PI * 2.08); if (arms) for (const s of [-1, 1]) m.bar([x + s * .17, h * .68, z], [x + s * .04, h * .56, z + .2], .07, robe); },
  // a string of lights from one point to another with ornaments under it; ends: [x, y, metres over the ground]
  string(m, a, b, sag, marks = [], col = [1, .85, .55]) {
    m.at(0, 0, 180, 0, 0); const A = [a[0], m.land(a[0], -a[1]) + a[2], a[1]], B = [b[0], m.land(b[0], -b[1]) + b[2], b[1]], M = m.F; M.o = [0, 0, 0]; M.a = [1, 0, 0]; M.c = [0, 0, -1];
    const q = t => [0, 1, 2].map(i => A[i] + (B[i] - A[i]) * t - (i === 1 ? sag * 4 * t * (1 - t) : 0)), n = Math.max(6, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / .8));
    for (let i = 0; i < n; i++) { const p = q(i / n), r = q((i + 1) / n), c = q((i + .5) / n); m.bar(p, r, .018, IRON); m.bar([c[0], c[1] - .02, c[2]], [c[0], c[1] - .11, c[2]], .06, col, GLOW); }
    const bearing = Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI + 90;
    marks.forEach(([t, kind]) => { const p = q(t); m.at(p[0], p[2], bearing, 0, p[1]); things[kind](m); });
  },
  // hung under a string
  sterling(m) { m.bar([0, 0, 0], [0, -.15, 0], .02, IRON); for (let k = 0; k < 5; k++) { const p = i => { const a = i * 4 * Math.PI / 5 + Math.PI / 2; return [Math.cos(a) * .3, -.45 + Math.sin(a) * .3, 0]; }; m.bar(p(k), p(k + 1), .035, [.35, .6, 1], GLOW); } },
  bell(m) { m.turn(0, 0, [[.2, -.5], [.15, -.4], [.12, -.2], [0, -.1]], [1, .6, .1], GLOW, 10); m.turn(0, 0, [[0, -.58], [.05, -.53], [0, -.48]], RED, 0, 6); },
  snowman(m) { for (const [y, r] of [[-.75, .2], [-.45, .15]]) m.turn(0, 0, [[0, y - r], [r * .7, y - r * .7], [r, y], [r * .7, y + r * .7], [0, y + r]], [.95, .97, 1], GLOW, 10); m.turn(0, 0, [[.17, -.32], [.17, -.29], [.1, -.29], [.1, -.12], [0, -.12]], RED, 0, 10); },
  cane(m) { let p = [0, -.85, 0]; for (let k = 0; k < 9; k++) { const q = k < 5 ? [0, -.85 + (k + 1) * .11, 0] : [.12 - Math.cos((k - 4) / 4 * Math.PI) * .12, -.3 + Math.sin((k - 4) / 4 * Math.PI) * .12, 0]; m.bar(p, q, .07, k % 2 ? [1, .1, .05] : [1, 1, 1], GLOW); p = q; } },
  angel(m) { const c = [1, .85, .5]; m.bar([0, -.2, 0], [-.3, -.95, 0], .035, c, GLOW); m.bar([0, -.2, 0], [.3, -.95, 0], .035, c, GLOW); m.bar([-.3, -.95, 0], [.3, -.95, 0], .035, c, GLOW); for (const s of [-1, 1]) { m.bar([0, -.35, 0], [s * .45, -.12, 0], .03, c, GLOW); m.bar([s * .45, -.12, 0], [s * .1, -.55, 0], .03, c, GLOW); } m.turn(0, 0, [[0, -.24], [.08, -.15], [0, -.06]], c, GLOW, 8); },
};

// ---- what is always there
function always(m) {
  // the big jars by the roads
  things.jar(m, 766.5, -611, 1.9, 235, 58); things.jar(m, 639, -493.5, 1.8, 40, 62); things.jar(m, 542.6, -264.6, 1.8, 250, 62); things.jar(m, 340.2, -128, 1.9, 75, 64); things.jar(m, ...garden(7.4, 1.6), 1.9, 243, 70);
  m.at(637.2, -494.4, 40); things.bin(m);

  // the garden with the telephone box: gabions along the pavement, white pebbles, old poles
  m.at(0, 0); const flat = (pts, col, how, up) => { m.F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, -1] }; const [a, b, c, d] = pts, n = 10; for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const q = (u, v) => { const x = (a[0] * (1 - u) + b[0] * u) * (1 - v) + (d[0] * (1 - u) + c[0] * u) * v, y = (a[1] * (1 - u) + b[1] * u) * (1 - v) + (d[1] * (1 - u) + c[1] * u) * v; return [x, m.land(x, -y) + up, y]; }; m.quad(q(i / n, j / 4), q((i + 1) / n, j / 4), q((i + 1) / n, (j + 1) / 4), q(i / n, (j + 1) / 4), col, how); } };
  flat([garden(2.9), garden(26.2), garden(26.2, 5.6), garden(2.9, 5.6)], [.62, .60, .54], PEBBLE, .12);
  const gabion = (a, b, h) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / 2), dir = Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI; for (let i = 0; i < n; i++) { const t = (i + .5) / n; m.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, dir + 90); m.box(-l / n / 2 - .01, l / n / 2 + .01, -.4, h, -.22, .22, [.43, .42, .40], GABION); if (i % 2) m.solid(.5); } };
  gabion(garden(2.9), garden(26.2), .55); gabion(garden(2.9), garden(2.9, 3), .5);
  for (const x of [12.2, 14.8, 20.6]) { m.at(...garden(x), ROAD); m.box(-1.2, 1.2, .55, .61, -.24, .24, [.36, .14, .07]); } // seats on the stones
  for (const x of [5.6, 9, 17.6, 23.4]) { m.at(...garden(x, -.21), ROAD, .3); m.with(m.lean([0, 0, 0], 90), () => { m.turn(0, 0, [[.13, 0], [.17, .1], [.13, .1], [.1, .02], [0, .01]], CLAY, 0, 12); }); }
  for (let x = 3.4; x <= 26.3; x += 1.9) { m.at(...garden(x, 5.5), ROAD); m.box(-.05, .05, -.2, .85, -.05, .05, WHITE); if (x < 24.3) { m.bar([0, .75, 0], [.95, .55, 0], .02, WHITE); m.bar([.95, .55, 0], [1.9, .75, 0], .02, WHITE); } }
  for (const x of [10, 16.8, 23.3]) { m.at(...garden(x, 1), ROAD); m.turn(0, 0, [[.17, -.3], [.11, 6.2], [0, 6.2]], CONC, 0, 4); m.box(-.95, .95, 5.72, 5.84, .1, .2, [.28, .25, .22]); for (const s of [-.85, -.45, .45, .85]) m.turn(s, .15, [[.05, 5.84], [.07, 5.92], [.05, 6.02], [0, 6.04]], [.85, .85, .82], 0, 8); m.solid(.4); }
  for (const x of [[9.2, 3.4], [15.2, 3.6], [21.4, 1.6], [25, 2.6]]) { m.at(...garden(...x), ROAD); m.turn(0, 0, [[.05, -.1], [.04, .9]], [.2, .13, .08], 0, 6); m.turn(0, 0, [[0, .8], [.5, 1.05], [.62, 1.4], [.42, 1.8], [0, 1.95]], [.09, .19, .04], TINSEL, 10); for (let k = 0; k < 9; k++) { const a = k * 2.4, h = 1.05 + (k % 4) * .18; m.box(Math.cos(a) * .55 - .045, Math.cos(a) * .55 + .045, h, h + .09, Math.sin(a) * .55 - .045, Math.sin(a) * .55 + .045, [.85, .35, .02]); } }
  m.at(...garden(9.5, -.42), ROAD); things.bin(m); m.at(...garden(8.9, 1.9), ROAD); m.post(0, 0, 2.6, .05, WHITE); m.turn(0, 0, [[.08, 2.6], [.2, 2.75], [.2, 3.05], [.05, 3.15], [0, 3.2]], [.9, .88, .8], 0, 10); // a white lamp
  m.at(...garden(4.5, 1.8), ROAD + 8); m.solid(.7); m.box(-.5, .5, 0, .16, -.5, .5, CONC); for (const x of [-.44, .44]) for (const z of [-.44, .44]) m.box(x - .06, x + .06, .16, 2.35, z - .06, z + .06, GREEN); m.box(-.52, .52, 2.3, 2.62, -.52, .52, GREEN); m.box(-.42, .42, 2.62, 2.74, -.42, .42, GREEN);
  for (const y of [.55, 1.0, 1.45, 1.9]) for (const s of [-1, 1]) { m.box(-.44, .44, y - .025, y + .025, s * .47 - .02, s * .47 + .02, GREEN); m.box(s * .47 - .02, s * .47 + .02, y - .025, y + .025, -.44, .44, GREEN); } for (const z of [-.46, .46]) { m.box(-.44, .44, .16, .5, z - .02, z + .02, GREEN); m.box(z - .02, z + .02, .16, .5, -.44, .44, GREEN); }
  m.board([0, 2.46, .535], .92, .24, (c, w, h) => { words(['I ♥ Kornos'], '#f4f1e6', '#0c4a2a')(c, w, h); }, null, .5);

  // the garden of the restaurant Florida
  gabion([337.6, -114.8], [346.9, -134.2], .5); m.at(336.6, -117.6, 65); m.post(-1.1, 0, 2.2); m.post(1.1, 0, 2.2); m.board([0, 1.75, .06], 2.5, 1.0, (c, w, h) => { words(['ΚΑΦΕΣΤΙΑΤΟΡΙΟ', 'ΠΙΤΣΑΡΙΑ', 'ΦΛΩΡΙΔΑ'], '#3a1c12', '#f7e8c8')(c, w, h); c.fillStyle = '#c8102e'; c.fillRect(0, h * .94, w, h * .06); });
  m.at(334, -111.6, 65); m.post(-.9, 0, 2.2); m.post(.9, 0, 2.2); m.board([0, 1.75, .06], 2.1, .9, words(['ΠΙΤΣΑΡΙΑ', 'ΦΛΩΡΙΔΑ'], '#1d6b35', '#fff'));
  m.at(345.3, -128.9, 15); m.solid(.2); m.post(0, 0, 2.7); m.board([0, 2.4, .05], .5, .62, (c, w, h) => { c.fillStyle = '#0d5fb0'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.fillRect(w * .2, h * .2, w * .6, h * .5); c.fillStyle = '#0d5fb0'; c.fillRect(w * .27, h * .27, w * .46, h * .2); c.fillStyle = '#fff'; for (const x of [.28, .6]) c.fillRect(w * x, h * .7, w * .12, h * .08); });
  for (const [x, y] of [[338, -119], [340.4, -123.6], [343.6, -131], [338.8, -121.4], [345, -134.4]]) { m.at(x, y); for (let k = 0; k < 15; k++) { const a = k * 2.4, r = .25 + (k % 4) * .13; m.bar([Math.cos(a) * .06, 0, Math.sin(a) * .06], [Math.cos(a) * r, .85 + (k % 3) * .2, Math.sin(a) * r], .035, [.27, .27, .09]); } }

  council(m); panagia(m); chapel(m); centre(m); recycling(m); gate(m);

  // the post with the directions at the square, and the letter boxes by the road
  m.at(304.2, -4.7, 139); m.solid(.2); m.post(0, .1, 3.6, .045); const arrow = (y, t, bg) => m.board([.02, y, .16], 1.25, .24, words([t], bg, '#fff', 'bold', '#fff'));
  [['➜ Σημείο Ανακύκλωσης', '#14784a'], ['➜ Εκδρομικός χώρος', '#14784a'], ['➜ Κοινοτικό Γήπεδο', '#1560ac'], ['➜ Νέο Κοιμητήριο', '#7a4320'], ['➜ Αμφιθέατρο - ΣΚΕ', '#7a4320'], ['➜ Ναός Τιμίου Προδρόμου', '#7a4320'], ['Αγγειοπλαστείο', '#7a4320'], ['Κοινοτικό Συμβούλιο', '#1560ac']].forEach(([t, bg], i) => arrow(3.45 - i * .26, t, bg));
  m.at(300, -8.95, 139); m.board([0, 2.3, 1.6 - 1.55], 1.0, .24, words(['Οδός Δημοκρατίας'], '#1560ac', '#fff', 'bold', '#fff'));
  m.at(337.4, -33.4, 250); m.solid(.7); for (const x of [-.55, .55]) m.post(x, 0, .8); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { m.box(-.74 + i * .3, -.46 + i * .3, .8 + j * .24, 1.02 + j * .24, -.16, .16, [.03, .30, .30]); m.box(-.68 + i * .3, -.52 + i * .3, .95 + j * .24, .965 + j * .24, .16, .165, IRON); }
}

// the Community Council: a low modern building with a deep porch
function council(m) {
  const Y = Math.max(m.land(249.3, 105), m.land(239.3, 100)) + .15, beige = [.55, .50, .42], dim = [.13, .12, .11]; m.at(244.3, -102.5, 26.6, 0, Y); const w = 5.6, d = 17.2;
  // the long wing behind the porch, and the wing to the east
  m.box(-w, w, -1.6, 3.2, -d, -2.6, beige); m.box(-17 + w + .4, -w, -1.6, 3.2, -d, -8.1, beige); m.box(-w, w, -1.6, 0, -2.6, .4, CONC, PAVE); m.box(-w, w, -1.2, -.15, .4, 1.0, CONC, PAVE);
  m.box(-w - .15, w + .15, 3.2, 4.75, -d - .1, .25, beige); m.box(-17 + w + .3, -w, 3.2, 4.4, -d - .1, -8, beige);
  for (let i = 0; i < 7; i++) { const x = -4.9 + i * 1.63; m.quad([x - .11, 0, -.15], [x + .11, 0, -.15], [x + .11, 3.2, .1], [x - .11, 3.2, .1], CREAM, 0, [x, 1.5, -.5]); m.quad([x - .11, 0, -.55], [x + .11, 0, -.55], [x + .11, 3.2, -.3], [x - .11, 3.2, -.3], CREAM, 0, [x, 1.5, 1]); for (const s of [-.11, .11]) m.quad([x + s, 0, -.15], [x + s, 0, -.55], [x + s, 3.2, -.3], [x + s, 3.2, .1], CREAM, 0, [x, 1.6, -.2]); }
  m.box(-4.9, 4.9, .1, 2.7, -2.62, -2.55, [.07, .10, .12]); for (let i = 0; i <= 8; i++) m.box(-4.95 + i * 1.22, -4.88 + i * 1.22, .1, 2.7, -2.58, -2.5, WHITE); m.box(-4.9, 4.9, 2.1, 2.18, -2.58, -2.5, WHITE);
  for (let i = 0; i < 5; i++) { const z = -5 - i * 2.5; m.box(w - .02, w + .03, 1, 2.3, z - .8, z + .8, dim); m.box(w, w + .06, 1.62, 1.68, z - .8, z + .8, WHITE); } for (let i = 0; i < 3; i++) m.box(-8 - i * 2.6, -6.5 - i * 2.6, 1, 2.3, -8.12, -8.05, dim);
  m.board([-1, 3.9, .27], 8.6, .8, (c, w, h) => { words(['ΚΟΙΝΟΤΙΚΟ ΣΥΜΒΟΥΛΙΟ ΚΟΡΝΟΥ'], '#bcb6a9', '#39332c')(c, w, h); }, null);
  m.board([4.6, 3.95, .28], 1.15, 1.15, (c, w, h) => { c.fillStyle = '#bcb6a9'; c.fillRect(0, 0, w, h); c.fillStyle = '#f5f2ea'; c.beginPath(); c.arc(w / 2, h / 2, w * .46, 0, 7); c.fill(); c.strokeStyle = '#4a433a'; c.lineWidth = w * .025; c.stroke(); c.fillStyle = '#a5532c'; c.beginPath(); c.ellipse(w / 2, h * .52, w * .16, h * .19, 0, 0, 7); c.fill(); c.fillRect(w * .43, h * .24, w * .14, h * .14); c.fillStyle = '#4a433a'; c.font = `bold ${h * .11}px Arial`; c.textAlign = 'center'; c.fillText('1953', w / 2, h * .85); }, null);
  // flags, the hedge along the road
  ['cy', 'gr', 'eu', 'cy'].forEach((k, i) => { const x = 3 + i * .95, z = 2.4; m.post(x, z, 6.8, .04, WHITE); m.board([x + .52, 6.2, z], .95, .62, flag(k), null); m.solid(.15, x, z); });
  m.box(5.9, 6.2, -1.6, .55, -15, 1.8, WHITE); m.box(6.25, 7.0, -1.2, 1.7, -14.8, 1.6, [.05, .11, .03], TINSEL);
}

// Panagia (Zoodochos Pigi): white, a tiled roof between two curved gables, the bell at the south-east, the apse under tiles of its own; after a photograph, a film and the satellite picture
function panagia(m) {
  const Y = 350.34, w = 2.55, d = 11.2, E = 3.35, R = 4.75, N = 14, ROOF = [.42, .17, .095]; m.at(-34, 539.9, 252.5, 0, Y); m.solids.push([-24, -543.5, 2.6]);
  m.box(-w - .3, w + 1.0, -1.2, 0, -d + .3, 1.5, [.60, .58, .53], 0, [.52, .50, .45]); const top = x => E + .12 + (R - E) * (1 - Math.pow(Math.abs(x) / w, 1.6)), mid = [0, 1.5, -d / 2];
  for (const s of [-1, 1]) {
    m.quad([s * w, 0, 0], [s * w, 0, -d], [s * w, E, -d], [s * w, E, 0], WHITE, 0, mid); m.box(s > 0 ? w - .02 : -w - .13, s > 0 ? w + .13 : -w + .02, E - .5, E, -d, 0, WHITE); for (const z of [-.2, -3.9, -7.4, -d + .2]) m.box(s > 0 ? w : -w - .13, s > 0 ? w + .13 : -w, 0, E - .4, z - .2, z + .2, WHITE);
    m.quad([s * (w + .28), E - .02, -.3], [s * (w + .28), E - .02, -d + .3], [0, R - .12, -d + .3], [0, R - .12, -.3], ROOF, TILES, [0, 0, -d / 2]);
  }
  m.bar([0, R - .1, -.3], [0, R - .1, -d + .3], .16, ROOF);
  for (const [z0, z1] of [[-.32, 0], [-d, -d + .32]]) for (let i = 0; i < N; i++) { const a = -w - .1 + 2 * (w + .1) * i / N, b = -w - .1 + 2 * (w + .1) * (i + 1) / N, q = x => top(Math.max(-w, Math.min(w, x))) + .06; for (const z of [z0, z1]) m.quad([a, 0, z], [b, 0, z], [b, q(b), z], [a, q(a), z], WHITE, 0, [0, 1.5, (z0 + z1) / 2]); m.quad([a, q(a), z0 - .04], [b, q(b), z0 - .04], [b, q(b), z1 + .04], [a, q(a), z1 + .04], WHITE, 0, mid); }
  // the apse, its windows, the hole over it
  m.turn(0, -d, [[1.95, -1], [1.95, 2.55], [2.12, 2.6], [2.12, 2.72]], WHITE, 0, 10, Math.PI, 2 * Math.PI); m.turn(0, -d, [[2.2, 2.66], [1.85, 3.25], [1.15, 3.85], [.12, 4.15], [0, 4.17]], [.30, .115, .07], TILES, 10, Math.PI, 2 * Math.PI); m.turn(0, -d - .1, [[.22, 4.32], [.22, 4.34], [0, 4.34]], IRON, 0, 8); m.turn(0, -d, [[.09, 4.1], [.03, 4.45], [0, 4.45]], ROOF, 0, 6);
  for (const a of [-2.25, -1.57, -.75]) { const x = Math.cos(a) * 1.93, z = -d + Math.sin(a) * 1.93, X = -Math.sin(a) * .3, Z = Math.cos(a) * .3; m.quad([x - X, 1.2, z - Z], [x + X, 1.2, z + Z], [x + X, 2.2, z + Z], [x - X, 2.2, z - Z], IRON, 0, [0, 1.5, -d]); }
  m.with({ ...m.F }, () => { for (let k = 0; k < 8; k++) { const p = i => [Math.cos(i * .785) * .16, 4.2 + Math.sin(i * .785) * .2, -d - .02]; m.quad([0, 4.2, -d - .02], p(k), p(k + 1), [0, 4.2, -d - .02], IRON, 0, mid); } });
  const door = (x, z, side) => { if (side) { m.box(x, x + .05, 0, 2.15, z - .6, z + .6, WOOD); for (let k = -4; k < 5; k++) m.box(x + .05, x + .07, .1, 2.05, z + k * .12 - .012, z + k * .12 + .012, [.42, .22, .1]); } else { m.box(x - .55, x + .55, 0, 2.15, z, z + .05, WOOD); for (let k = -4; k < 5; k++) m.box(x + k * .11 - .012, x + k * .11 + .012, .1, 2.05, z + .05, z + .07, [.42, .22, .1]); } };
  door(-.35, 0, false); door(w, -5.65, true); m.box(w + .02, w + .06, 1.1, 2.15, -2.55, -1.65, [.30, .06, .04]); m.box(w + .05, w + .07, 1.2, 2.05, -2.45, -1.75, IRON); for (let k = 0; k < 4; k++) m.box(w + .07, w + .09, 1.15, 2.1, -2.4 + k * .19, -2.38 + k * .19, [.45, .2, .12]); m.board([1.15, 1.35, .02], .34, .34, (c, a, b) => { c.fillStyle = '#d8d0bc'; c.fillRect(0, 0, a, b); c.fillStyle = '#8c7f64'; c.fillRect(a * .46, b * .15, a * .08, b * .7); c.fillRect(a * .28, b * .32, a * .44, b * .08); }, null);
  m.bar([.0, 3.9, .1], [.0, 3.9, .45], .04, IRON); m.box(-.13, .13, 3.45, 3.85, .32, .58, IRON); m.box(-.09, .09, 3.5, 3.8, .36, .59, [1, .85, .55], GLOW); m.box(w + .13, w + .25, 2.5, 2.62, -5.75, -5.55, IRON);
  // the bell in its white tower, with a cross
  const x = w + .42, z = -d + .75, h = 5.0; m.box(x - .55, x + .55, -1, h, z - .62, z + .62, WHITE); for (const s of [-1, 1]) { m.box(x - .55, x + .55, h, h + .95, z + s * .5 - .12, z + s * .5 + .12, WHITE); m.box(x - .55, x + .55, h, h + .45, z + s * .62 - .09, z + s * .62 + .09, WHITE); }
  for (let i = 0; i < 8; i++) { const q = (k, r, a) => [a, h + .95 + Math.sin(k / 8 * Math.PI) * r, z + Math.cos(k / 8 * Math.PI) * r]; for (const a of [x - .55, x + .55]) m.quad(q(i, .38, a), q(i + 1, .38, a), q(i + 1, .62, a), q(i, .62, a), WHITE, 0, [x, h + .95, z]); m.quad(q(i, .62, x - .55), q(i + 1, .62, x - .55), q(i + 1, .62, x + .55), q(i, .62, x + .55), WHITE, 0, [x, h, z]); m.quad(q(i, .38, x - .55), q(i + 1, .38, x - .55), q(i + 1, .38, x + .55), q(i, .38, x + .55), WHITE, 0, [x, h + 3, z]); }
  m.turn(x, z, [[.26, h + .25], [.19, h + .4], [.15, h + .7], [0, h + .82]], [.10, .08, .05], 0, 12); m.bar([x, h + .9, z - .4], [x, h + .9, z + .4], .06, IRON); m.box(x - .03, x + .03, h + 1.55, h + 2.2, z - .03, z + .03, WHITE); m.box(x - .03, x + .03, h + 1.9, h + 1.97, z - .2, z + .2, WHITE); for (const s of [-.1, .12]) m.bar([x + .57, h + .2, z + s], [x + .59, 1.2, z + s * 1.4], .015, [.5, .45, .38]);
  // the bougainvillea before the apse, pots along the wall
  for (const [a, b, r, H, c] of [[1.9, -d - 1.9, 1.35, 1.2, [.60, .02, .22]], [1.2, -d - 2.7, 1.05, 1.0, [.55, .02, .24]], [2.5, -d - 1.2, .8, .9, [.62, .03, .2]], [1.6, -d - 2.4, .8, .55, [.06, .16, .04]]]) m.turn(a, b, [[.1, H * .35], [r * .75, H * .7], [r, H + r * .35], [r * .8, H + r * .8], [r * .35, H + r * 1.1], [0, H + r * 1.15]], c, TINSEL, 12); m.bar([1.7, -.3, -d - 2.1], [1.8, 1.2, -d - 2], .12, WOOD);
  for (const b of [-3.3, -4.5, -7.9]) { m.turn(w + .5, b, [[.13, 0], [.2, .32], [.17, .32]], CLAY, 0, 10); m.turn(w + .5, b, [[.1, .3], [.3, .55], [.22, .85], [0, .95]], [.06, .15, .04], TINSEL, 8); }

  // the long white building at the west of the yard, with its small porch
  m.at(-59.3, 541.4, 164, 0, 350.2); m.box(-6.4, 6.4, -1.5, 2.75, -2.1, 2.1, WHITE); m.box(-6.65, 6.65, 2.75, 2.9, -2.35, 2.35, [.62, .61, .58]); for (const a of [-5, -2.9, 1.4, 3.4, 5.3]) { m.box(a - .5, a + .5, 1.05, 2.05, 2.08, 2.13, IRON); m.box(a - .02, a + .02, 1.05, 2.05, 2.13, 2.15, WHITE); } m.box(-1.2, -.2, 0, 2.1, 2.08, 2.14, [.30, .32, .33]); m.box(-1.9, .5, 2.35, 2.45, 2.1, 3.7, [.62, .61, .58]); for (const a of [-1.8, .4]) m.bar([a, -.5, 3.6], [a, 2.35, 3.6], .07, WHITE); m.box(-1.9, .5, -.6, .06, 2.1, 3.8, CONC);
  // the marks of the car park below, and the sign on the way up
  { const px = (a, b) => [-28 + (a - 985) / 12.3, 542 - (b - 542) / 12.3], F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, -1] }, line = (p, q) => { const n = 5, l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = -(q[1] - p[1]) / l * .05, v = (q[0] - p[0]) / l * .05; for (let i = 0; i < n; i++) { const e = (k, s) => { const x = p[0] + (q[0] - p[0]) * k / n + u * s, y = p[1] + (q[1] - p[1]) * k / n + v * s; return [x, m.land(x, -y) + .13, y]; }; m.F = F; m.quad(e(i, -1), e(i + 1, -1), e(i + 1, 1), e(i, 1), [.8, .8, .78]); } }; line(px(1500, 778), px(1552, 960)); for (let i = 0; i < 7; i++) { const t = i / 6; line(px(1446 + t * 45, 795 + t * 165), px(1503 + t * 49, 784 + t * 176)); } }
  m.at(32.5, 508.8, 100); m.solid(.9); for (const s of [-1, 1]) m.box(s * .85 - .05, s * .85 + .05, -.4, 2.5, -.05, .05, WOOD); for (const y of [.55, 1.45, 2.35]) m.box(-.85, .85, y, y + .08, -.04, .04, WOOD);
  m.board([0, 1.94, .05], 1.6, .8, (c, a, b) => { words(['ΕΞΩΚΚΛΗΣΙ', 'ΠΑΝΑΓΙΑΣ ΖΩΟΔΟΧΟΥ', 'ΠΗΓΗΣ', '←'], '#6b4632', '#f1e6cf')(c, a, b); }, WOOD);
  m.board([0, 1.04, .05], 1.6, .8, (c, a, b) => { c.fillStyle = '#d99a2b'; c.fillRect(0, 0, a, b); c.fillStyle = '#e7cdbb'; c.fillRect(a * .3, 0, a * .4, b); m.sheet.photo(c, a * .3, 0, a * .4, b); }, WOOD);
  for (let k = 0; k < 14; k++) { const a = k * 2.4; m.bar([-1.5 + Math.cos(a) * .08, 0, .3 + Math.sin(a) * .08], [-1.5 + Math.cos(a) * .55, .45 + (k % 4) * .16, .3 + Math.sin(a) * .55], .09, [.24, .30, .20]); } // an agave
}

// the small chapel on the road by the new church: a vault with tiles, an arched door, a red window over it
function chapel(m) {
  const Y = m.land(881.3, 528.2) + .3, w = 2.75, d = 6.9, E = 2.7, N = 16, grey = [.50, .47, .41]; m.at(881.35, -528.25, 230.6, 0, Y); m.box(-w, w, -2, 0, -d, .5, CONC); m.box(w, w + 4.2, -1.6, .35, -d + .6, -.6, WHITE);
  const q = (i, r, z) => { const a = Math.PI * i / N; return [-Math.cos(a) * r, E + Math.sin(a) * r * .98, z]; }, mid = [0, 1.5, -d / 2];
  for (const z of [0, -d]) { m.quad([-w, 0, z], [w, 0, z], [w, E, z], [-w, E, z], grey, 0, mid); for (let i = 0; i < N; i++) m.quad([0, E, z], q(i, w, z), q(i + 1, w, z), [0, E, z], grey, 0, mid); }
  for (const s of [-1, 1]) { m.quad([s * w, 0, 0], [s * w, 0, -d], [s * w, E, -d], [s * w, E, 0], CREAM, 0, mid); m.box(s > 0 ? w : -w - .04, s > 0 ? w + .04 : -w, 1.2, 2.3, -d / 2 - .3, -d / 2 + .3, IRON); }
  for (let i = 0; i < N; i++) { m.quad(q(i, w + .12, .22), q(i + 1, w + .12, .22), q(i + 1, w + .12, -d - .12), q(i, w + .12, -d - .12), TILE, TILES, [0, E - 1, -d / 2]); m.quad(q(i, w + .13, .23), q(i + 1, w + .13, .23), q(i + 1, w - .12, .23), q(i, w - .12, .23), TILE.map(v => v * 1.25), 0, mid); }
  const arched = (x, y, a, h, z, col) => { m.box(x - a, x + a, y, y + h, z - .06, z, col); for (let i = 0; i < 8; i++) { const p = k => [x + Math.cos(k / 8 * Math.PI) * a, y + h + Math.sin(k / 8 * Math.PI) * a, z]; m.quad([x, y + h, z], p(i), p(i + 1), [x, y + h, z], col, 0, mid); } };
  arched(0, 0, .82, 1.95, .03, STONE); arched(0, 0, .66, 1.95, .06, [.33, .15, .06]); m.box(-.02, .02, .05, 2.5, .06, .075, IRON); arched(0, 3.25, .62, .55, .03, STONE); arched(0, 3.32, .5, .48, .06, [.42, .02, .025]); m.box(-.5, .5, 3.7, 3.74, .06, .08, WHITE); m.box(-.02, .02, 3.32, 4.3, .06, .08, WHITE);
  m.box(-.05, .05, E + w, E + w + 1.0, -.1, 0, IRON); m.box(-.3, .3, E + w + .55, E + w + .65, -.1, 0, IRON);
  for (const s of [-1, 1]) m.box(-2.35 + s * .33 - .1, -2.35 + s * .33 + .1, E + .8, E + 2.35, -1.0, -.6, CREAM); m.box(-2.85, -1.85, E + 2.35, E + 2.5, -1.1, -.5, TILE); m.turn(-2.35, -.8, [[.18, E + 1.5], [.12, E + 1.8], [0, E + 1.95]], IRON, 0, 10);
}

// the community centre while it is being built: concrete, scaffolding, a hoarding along the road
function centre(m) {
  const Y = 330.6; m.at(754.75, -577.25, 222.5, 0, Y); const w = 15.6, d = 19.4, dark = [.16, .15, .14], pole = [.50, .50, .48];
  m.box(-w, w, -1.5, .1, -d, 0, CONC); m.box(-w, w, 3.3, 3.65, -d, .4, CONC); m.box(-6, w, 6.4, 6.7, -d + 3, -1, CONC); m.quad([-6.4, 7.1, -.4], [w + .6, 7.1, -.4], [w + .6, 6.6, -d + 2.4], [-6.4, 6.6, -d + 2.4], [.40, .36, .32], 0, [4, 0, -9]);
  for (let i = 0; i <= 6; i++) for (const z of [-.4, -d / 2, -d + .4]) { const x = -w + .3 + i * (2 * w - .6) / 6; m.box(x - .2, x + .2, .1, 3.3, z - .2, z + .2, CONC); if (x > -6.2) m.box(x - .18, x + .18, 3.6, 6.4, Math.max(z, -d + 3.4) - (z > -1 ? 1 : 0) - .18, Math.max(z, -d + 3.4) - (z > -1 ? 1 : 0) + .18, CONC); }
  m.box(-w + .3, w - .3, .1, 3.3, -d + 1.2, -4.5, dark); m.box(-5.6, w - .4, 3.65, 6.4, -d + 4, -3, [.36, .35, .33]); m.box(-10, -4, .1, 3.3, -.5, -.3, [.40, .24, .17]); m.box(4, 9, .1, 3.3, -.5, -.3, [.42, .41, .38]);
  for (let i = 0; i <= 13; i++) { const x = -w + i * (2 * w / 13); for (const z of [.7, 1.6]) m.bar([x, -1, z], [x, i > 3 ? 7.4 : 4.4, z], .05, pole); for (const y of [2, 4.1]) m.bar([x, y, .7], [x, y, 1.6], .05, pole); if (i % 3 === 1) m.bar([x, .2, 1.6], [x + 2.4, 4.1, 1.6], .04, pole); }
  for (const [y, a] of [[2, -w], [4.1, -w], [6.2, -w + 9.6]]) { for (const z of [.7, 1.6]) m.bar([a, y, z], [w, y, z], .05, pole); m.box(a, w, y, y + .05, .72, 1.58, [.36, .25, .14]); m.bar([a, y + 1, 1.6], [w, y + 1, 1.6], .04, pole); }
  // the hoarding, the board of the works
  for (const [A, B, n] of [[[764.4, -602.5], [759.6, -588], 6], [[759.6, -588], [747.4, -573.8], 8]]) for (let i = 0; i < n; i++) { const t = (i + .5) / n; m.at(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, Math.atan2(B[0] - A[0], B[1] - A[1]) * 180 / Math.PI - 90); m.box(-1.28, 1.28, -.4, 2, -.03, .03, [.12, .065, .045]); m.solid(.7); if (i % 5 === 1) m.board([0, 1.35, .05], 1.3, .8, words(['ΕΡΓΟΤΑΞΙΟ'], '#111', '#f2f2f2'), null); }
  m.at(764.6, -605.4, 235); m.solid(.8); for (const s of [-1, 1]) m.post(s * 1.1, 0, 4.1, .05, WHITE); m.board([0, 2.7, .06], 2.3, 2.9, (c, w, h) => { c.fillStyle = '#f4f4f1'; c.fillRect(0, 0, w, h); words(['ΚΕΝΤΡΟ', 'ΚΟΙΝΟΤΗΤΑΣ', 'ΚΟΡΝΟΥ'], '#f4f4f1', '#26323c')(c, w, h * .5); c.fillStyle = '#9aa0a4'; for (let i = 0; i < 6; i++) c.fillRect(w * .08, h * (.54 + i * .06), w * .84, h * .012); c.fillStyle = '#f2c21a'; c.fillRect(w * .06, h * .92, w * .2, h * .05); c.fillStyle = '#2458a6'; c.fillRect(w * .6, h * .92, w * .34, h * .05); }, WHITE);
}

// the recycling yard by the new church
function recycling(m) {
  m.F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, -1] }; for (let x = 855; x < 880; x += 2.5) for (let y = -372; y < -351; y += 2.1) { const q = (a, b) => [a, m.land(a, -b) + .07, b]; m.quad(q(x, y), q(x + 2.5, y), q(x + 2.5, y + 2.1), q(x, y + 2.1), [.42, .37, .29], PEBBLE); }
  const put = (x, y, b, f, r = .75) => { m.at(x, y, b); m.solid(r); f(); }, big = (col, t = '') => () => { m.box(-.75, .75, 0, 1.75, -.6, .6, col); m.box(-.45, .45, 1.2, 1.5, .58, .64, IRON); if (t) m.board([0, .75, .62], 1.1, .32, words([t], '#f3f3f0', '#333'), null); };
  const P = [.17, .05, .24], B = [.03, .10, .36], V = [.02, .16, .08], M = [.33, .04, .12], Y = [.62, .55, .04];
  [[P, 'ΡΟΥΧΑ'], [P, 'ΡΟΥΧΑ'], [B, ''], [V, ''], [V, '']].forEach(([c, t], i) => put(863 + i * 1.75, -353.4 - i * .1, 188, big(c, t), .85));
  [Y, Y, B, B, B].forEach((c, i) => put(877.4, -357.2 - i * 1.75, 270, () => things.wheelie(m, 0, 0, c), .8));
  put(864.6, -367.6, 340, big(M, 'ΡΟΥΧΑ - ΠΑΠΟΥΤΣΙΑ'), .85); put(866.4, -368.2, 340, big(M, ''), .85); put(868.4, -368.8, 340, big(V, 'ΠΑΣΥΚΑΦ'), .85); put(863.2, -365.8, 340, () => things.wheelie(m, 0, 0, [.22, .10, .05]));
  for (const x of [871.4, 873.6]) put(x, -369.2, 340, () => { m.turn(0, 0, [[.78, 0], [.8, 1.0], [.62, 1.5], [.25, 1.75], [0, 1.78]], V, 0, 14); m.turn(0, 0, [[.13, 1.3], [.13, 1.31]], IRON); });
  const F = [[861, -351.6], [879.6, -353], [878.4, -371.6], [861, -371.4]]; for (let i = 0; i < 3; i++) { const a = F[i], b = F[i + 1], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.6), dir = Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI + 90, l = Math.hypot(b[0] - a[0], b[1] - a[1]) / n; for (let k = 0; k < n; k++) { const t = (k + .5) / n; m.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, dir); m.post(-l / 2, 0, 1.9, .03, GREEN); m.quad([-l / 2, .05, 0], [l / 2, .05, 0], [l / 2, 1.8, 0], [-l / 2, 1.8, 0], [.03, .2, .1], MESH, [0, 0, -1]); m.solid(.6); } }
}

// the gate of the old church: two pillars with crosses, iron leaves
function gate(m) {
  const A = [328.3, -20.2], B = [329.9, -25], l = Math.hypot(B[0] - A[0], B[1] - A[1]); m.at((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 251.6);
  for (const s of [-1, 1]) { const x = s * l / 2; m.box(x - .33, x + .33, -.5, 2.75, -.33, .33, CREAM, CUT); m.box(x - .42, x + .42, 2.75, 2.93, -.42, .42, CREAM); m.box(x - .07, x + .07, 2.93, 3.65, -.06, .06, CREAM); m.box(x - .24, x + .24, 3.28, 3.42, -.06, .06, CREAM); m.solid(.45, x); }
  for (let i = 0; i < 25; i++) { const x = -l / 2 + .45 + i * (l - .9) / 24, h = 2.0 + .35 * (1 - Math.abs(x) / (l / 2)); m.box(x - .014, x + .014, .08, h, -.014, .014, IRON); m.box(x - .03, x + .03, h, h + .07, -.02, .02, IRON); } for (const y of [.15, 1.05, 1.85]) m.box(-l / 2 + .33, l / 2 - .33, y, y + .05, -.02, .02, IRON); m.box(-.04, .04, 0, 2.6, -.04, .04, IRON); m.box(-.16, .16, 2.42, 2.47, -.02, .02, IRON);
  for (const x of [-1.6, -.8, 0, .8, 1.6]) m.solid(.45, x);
}

// ---- Christmas
function christmas(m) {
  // the square: before the house with the balcony
  const f = t => [297.5 + .755 * t + .656 * 1.7, -9.2 + .656 * t - .755 * 1.7];
  things.candle(m, ...f(.2)); things.lights(m, ...f(3), 3.7, .85); things.lights(m, ...f(9.3), 3.7, .85); things.candle(m, ...f(12)); things.tinsel(m, ...f(14), 2.3, .5);
  m.at(...f(6.15), 139); m.solid(1.2); m.box(-1.25, 1.25, 0, .14, -.6, .7, [.4, .3, .14]); m.box(-1.25, 1.25, .1, 1.5, -.62, -.56, WOOD); for (const s of [-1, 1]) { m.box(s * 1.22 - .07, s * 1.22 + .07, 0, 1.5, -.6, .7, [.02, .13, .075], TINSEL); m.quad([-1.45, 1.42, s * .8], [1.45, 1.42, s * .8], [1.45, 1.85, 0], [-1.45, 1.85, 0], TILE, TILES, [0, 0, 0]); } m.bar([-1.4, 1.42, .82], [1.4, 1.42, .82], .13, [.02, .13, .075], TINSEL);
  for (const [x, z, h, c, v] of [[-.95, 0, 1.05, [.35, .12, .3], [.6, .42, .1]], [-.55, -.1, 1.0, [.12, .22, .5], [.7, .72, .75]], [.2, -.1, 1.1, [.32, .2, .1], [.45, .33, .2]], [.62, 0, 1.0, [.75, .74, .7], [.6, .6, .58]], [.98, .1, 1.0, [.62, .16, .33], [.7, .5, .12]]]) things.person(m, x, z, h, c, v);
  m.box(-.42, .08, .14, .34, .15, .45, [.55, .40, .14], TINSEL); m.box(-.32, -.02, .34, .42, .22, .38, WHITE); m.turn(-.3, .3, [[0, .36], [.06, .42], [0, .49]], SKIN, 0, 8); for (let i = 0; i < 9; i++) m.box(-1.1 + i * .27, -1.05 + i * .27, 1.36, 1.41, .72, .77, [1, .75, .3], GLOW);
  m.at(302.6, -4.77, 139, 3.55); m.board([0, .35, 1.32], 3.1, .5, words(['MERRY CHRISTMAS'], '#f3efe2', '#b3121f'), null, .3); // on the balcony
  things.tinsel(m, 322.4, -4, 2.3, .5); things.tinsel(m, 323.7, -9.8, 2.3, .5);
  // the strings over the square
  things.string(m, [308, -.2, 5.6], [323.4, -7, 5.2], .6, [[.2, 'sterling'], [.4, 'cane'], [.6, 'bell'], [.8, 'sterling']]); things.string(m, [297.6, -9.5, 5.6], [323.4, -7, 5.2], .8, [[.15, 'snowman'], [.3, 'sterling'], [.45, 'cane'], [.6, 'bell'], [.78, 'sterling']]); things.string(m, [297.6, -9.5, 5.6], [303.5, -22.5, 5.2], .5, [[.3, 'bell'], [.65, 'sterling']]);
  // the gate of the church
  things.tinsel(m, 327.2, -19.4, 2.3, .55); things.tinsel(m, 329.2, -26, 2.3, .55); m.at(329.1, -22.6, 251.6); m.bar([-2.4, 2.9, 0], [-2.4, 4.6, 0], .04, IRON); m.bar([2.4, 2.9, 0], [2.4, 4.6, 0], .04, IRON); m.bar([-2.4, 4.1, 0], [2.4, 4.1, 0], .02, IRON); m.bar([-2.4, 4.6, 0], [2.4, 4.6, 0], .02, IRON);
  letters(m, 'ΧΡΟΝΙΑ ΠΟΛΛΑ', 4.7, 4.1, .5, .02, [1, .3, .12]);
  // icicles over the road
  things.string(m, [327.4, -42, 5.2], [334.6, -44.2, 5.4], .3); for (let i = 1; i < 18; i++) { const t = i / 18; m.at(327.4 + 7.2 * t, -42 - 2.2 * t, 17, 5.25 - .3 * 4 * t * (1 - t)); m.bar([0, 0, 0], [0, -.35 - (i * 7 % 5) * .12, 0], .03, [.75, .88, 1], GLOW); }
  // before Florida, and the tree at the crossing with its angels
  things.tinsel(m, 344.2, -132.4, 2.4, .5); things.tinsel(m, 338.6, -119.2, 2.4, .5); things.tinsel(m, 777.4, -645.6, 3.4, .75); things.string(m, [774.3, -656.8, 6], [764.5, -668, 6], .5, [[.2, 'angel'], [.4, 'bell'], [.6, 'angel'], [.8, 'bell']]);

  // the garden with the telephone box
  things.lights(m, ...garden(19.8, 2.6), 4.6, 1.15);
  m.at(...garden(12.7, 3.3), ROAD); m.solid(1.6); { const R = 1.65, c = 1.7; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; let p = null; for (let k = 0; k <= 12; k++) { const b = -Math.PI / 2 + .02 + k / 12 * (Math.PI - .04), q = [Math.cos(a) * Math.cos(b) * R, c + Math.sin(b) * R, Math.sin(a) * Math.cos(b) * R]; if (p && !(Math.sin(a) > .8 && k < 8)) m.bar(p, q, .035, k % 2 ? WHITE : [1, 1, .95], k % 2 ? 0 : GLOW); p = q; } } for (const b of [-.9, -.45, 0, .45, .9]) { let p = null; for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, q = [Math.cos(a) * Math.cos(b) * R, c + Math.sin(b) * R, Math.sin(a) * Math.cos(b) * R]; if (p && !(b < .3 && Math.sin(a - .13) > .8)) m.bar(p, q, .035, i % 2 ? WHITE : [1, 1, .95], i % 2 ? 0 : GLOW); p = q; } } m.turn(0, 0, [[.25, c + R - .03], [.25, c + R + .3], [0, c + R + .32]], WHITE, 0, 10); m.bar([-.12, c + R + .3, 0], [0, c + R + .62, 0], .04, WHITE); m.bar([.12, c + R + .3, 0], [0, c + R + .62, 0], .04, WHITE); }
  // the sleigh, three deer, Santa in the box
  m.at(...garden(11.9, 1.1), ROAD); m.solid(.8); for (const z of [-.3, .3]) { m.bar([-.8, .08, z], [.75, .08, z], .05, GOLD); m.bar([.75, .08, z], [.95, .35, z], .05, GOLD); for (const x of [-.45, .4]) m.bar([x, .08, z], [x, .35, z], .04, GOLD); } m.box(-.8, .6, .35, .5, -.38, .38, [.55, .14, .02]); m.box(-.8, .6, .5, .85, -.4, -.34, [.6, .17, .02]); m.box(-.8, .6, .5, .85, .34, .4, [.6, .17, .02]); m.box(-.86, -.78, .5, 1.3, -.4, .4, [.6, .17, .02]); m.box(.56, .64, .5, .95, -.4, .4, [.6, .17, .02]);
  for (const [x, b] of [[14.4, 208], [16, 228], [17.9, 213]]) { m.at(...garden(x, 1.7), b); m.solid(.4); m.box(-.42, .42, .55, .85, -.14, .14, GOLD, TINSEL); for (const a of [-.35, .35]) for (const z of [-.09, .09]) m.bar([a, 0, z], [a, .6, z], .06, GOLD); m.bar([.38, .75, 0], [.58, 1.15, 0], .15, GOLD, TINSEL); m.bar([.52, 1.18, 0], [.82, 1.1, 0], .13, GOLD); m.bar([.4, .95, 0], [.6, .95, 0], .22, RED); for (const s of [-1, 1]) { m.bar([.55, 1.22, s * .04], [.5, 1.62, s * .2], .03, [.4, .24, .08]); m.bar([.52, 1.42, s * .12], [.68, 1.6, s * .18], .025, [.4, .24, .08]); } }
  m.at(...garden(4.5, 1.8), ROAD + 8, .16); m.turn(0, 0, [[.26, 0], [.3, .5], [.22, 1.05], [0, 1.15]], RED, 0, 12); m.turn(0, 0, [[.31, .48], [.31, .56]], IRON, 0, 12); m.turn(0, 0, [[0, 1.05], [.13, 1.18], [.13, 1.32], [0, 1.42]], SKIN, 0, 10); m.turn(0, .06, [[0, .92], [.12, 1.05], [.13, 1.2], [0, 1.22]], WHITE, 0, 10); m.turn(0, 0, [[.15, 1.33], [.15, 1.39], [.1, 1.42], [0, 1.68]], RED, 0, 10);
  for (const x of [10, 16.8, 23.3]) { m.at(...garden(x, 1), ROAD); let p = null; for (let k = 0; k <= 60; k++) { const a = k * .7, q = [Math.cos(a) * .2, .3 + k * .09, Math.sin(a) * .2]; if (p) m.bar(p, q, .03, [1, .85, .5], k % 2 ? GLOW : 0); p = q; } }
  things.string(m, [...garden(10, 1), 5.6], [...garden(16.8, 1), 5.6], .35); things.string(m, [...garden(16.8, 1), 5.6], [...garden(23.3, 1), 5.6], .35);
  m.at(...garden(15, 1), ROAD, 4.5); { const c = [1, .95, .85]; const L = (a, b, k = c) => m.bar(a, b, .035, k, GLOW); L([-.8, 0, 0], [.6, .1, 0]); L([-.8, 0, 0], [-.9, .4, 0]); L([.6, .1, 0], [.6, .4, 0]); L([.6, .4, 0], [-.8, .15, 0]); L([-.3, .75, 0], [.5, .75, 0], [1, .2, .1]); L([-.3, -.1, 0], [.5, -.1, 0], [1, .2, .1]); L([-.1, .75, 0], [-.1, -.1, 0]); L([.35, .75, 0], [.35, -.1, 0]); L([.7, .6, 0], [.7, -.1, 0], [.4, .7, 1]); m.turn(-.0, 0, [[0, .35], [.16, .5], [0, .68]], [1, 1, 1], GLOW, 8); }
}
// letters of light, strokes on a grid 2 wide and 2 high
const STROKES = { Χ: [[0, 0, 2, 2], [0, 2, 2, 0]], Ρ: [[0, 0, 0, 2], [0, 2, 2, 2], [2, 2, 2, 1], [2, 1, 0, 1]], Ο: [[0, 0, 0, 2], [0, 2, 2, 2], [2, 2, 2, 0], [2, 0, 0, 0]], Ν: [[0, 0, 0, 2], [0, 2, 2, 0], [2, 0, 2, 2]], Ι: [[1, 0, 1, 2]], Α: [[0, 0, 1, 2], [1, 2, 2, 0], [.5, 1, 1.5, 1]], Π: [[0, 0, 0, 2], [0, 2, 2, 2], [2, 2, 2, 0]], Λ: [[0, 0, 1, 2], [1, 2, 2, 0]] };
function letters(m, text, width, y, h, z, col) { const s = width / text.length; [...text].forEach((t, i) => { for (const [a, b, c, d] of STROKES[t] ?? []) m.bar([-width / 2 + (i + .16 + a * .34) * s, y + b * h / 2, z], [-width / 2 + (i + .16 + c * .34) * s, y + d * h / 2, z], .045, col, GLOW); }); }

// one picture for all the words
class Sheet {
  constructor() { this.c = document.createElement('canvas'); this.c.width = this.c.height = 2048; this.g = this.c.getContext('2d'); this.x = this.y = this.row = 0; }
  // a place that waits for the icon of the Panagia
  photo(c, x, y, w, h) { this.wait = [this.now[0] + x, this.now[1] + y, w, h]; }
  put(w, h, draw) {
    const k = Math.min(230, 900 / w), W = Math.ceil(w * k), H = Math.ceil(h * k), g = this.g; if (this.x + W > 2046) { this.x = 0; this.y += this.row + 4; this.row = 0; } const { x, y } = this; this.x += W + 4; this.row = Math.max(this.row, H);
    this.now = [x, y];
    g.save(); g.beginPath(); g.rect(x, y, W, H); g.clip(); g.translate(x, y); draw(g, W, H); g.restore(); return [(x + 1) / 2048, 1 - (y + H - 1) / 2048, (x + W - 1) / 2048, 1 - (y + 1) / 2048];
  }
}

export class Local {
  constructor(o) { Object.assign(this, o); this.start(); } // en, U, md, pd, Mesh, Geo, Attr, Mat, Tex, srgb
  start() {
    const { en } = this, land = (x, z) => en.city.land(x, z), sheet = new Sheet(), a = new Maker(land, sheet), b = new Maker(land, sheet); always(a); christmas(b);
    const t = new this.Tex(sheet.c); t.colorSpace = this.srgb; t.anisotropy = 8; t.generateMipmaps = true; t.needsUpdate = true; this.sheet = t;
    if (sheet.wait) { const img = new Image(); img.onload = () => { sheet.g.drawImage(img, 105, 180, 130, 265, ...sheet.wait); t.needsUpdate = true; }; img.src = './city/panagia.jpg?v=' + en.city.version; }
    const still = this.mesh(a), feasts = this.mesh(b); this.near = a.solids; this.feasts = b.solids; let due = 0, on = null;
    en.onFrame.push(() => {
      const now = Date.now(); if (now > due) { due = now + 30000; const is = feast(); if (is !== on) { on = is; en.sDirty = true; } }
      const p = en.rig.cam.position, d = Math.hypot(p.x - 500, p.z - 100, p.y - 330); still.visible = d < 6000; feasts.visible = on && d < 4500; this.on = on;
    });
  }
  // nobody walks through them
  walls(walk) { const hit = walk.hit, cells = new Map(), put = (list, k) => { for (const [x, z, r] of list) for (let i = Math.floor((x - r) / 4); i <= Math.floor((x + r) / 4); i++) for (let j = Math.floor((z - r) / 4); j <= Math.floor((z + r) / 4); j++) { const c = i + ',' + j; cells.has(c) || cells.set(c, []); cells.get(c).push([x, z, r + .15, k]); } }; put(this.near, 0); put(this.feasts, 1);
    walk.hit = (x, z, n = 0) => hit.call(walk, x, z, n) || !n && !!cells.get(Math.floor(x / 4) + ',' + Math.floor(z / 4))?.some(([a, b, r, k]) => (!k || this.on) && (a - x) ** 2 + (b - z) ** 2 < r * r); }
  mesh(m) {
    const { Geo, Attr, Mat, Mesh, md, pd, U, en } = this, g = new Geo(); for (const [k, v, n] of [['position', m.P, 3], ['normal', m.N, 3], ['aC', m.C, 4], ['aT', m.T, 2]]) g.setAttribute(k, new Attr(new Float32Array(v), n)); m.P = m.N = m.C = m.T = null;
    const vertexShader = md + 'attribute vec4 aC; attribute vec2 aT; varying vec3 vW,vN; varying vec4 vC; varying vec2 vT; void main(){ vW=position; vN=normal; vC=aC; vT=aT; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', head = 'varying vec3 vW,vN; varying vec4 vC; varying vec2 vT;\n';
    // what is a net has holes; far away it is a thin veil of dots
    const holes = `float net(int k,vec2 p,float px){ if(k==6){ vec2 g=vec2(p.x*5.,p.y*5.); vec2 f=abs(fract(vec2(g.x+g.y*.5,g.x-g.y*.5))-.5); float l=.5-max(f.x,f.y); return step(l,.045+px*2.5)*step(h21(floor(gl_FragCoord.xy)),max(.55,1.-px*4.)); } if(k==11){ vec2 f=abs(fract(p/.1)-.5); return px>.04?step(h21(floor(gl_FragCoord.xy)),.4):step(.5-max(f.x,f.y),.09+px*4.); } return 1.; }\n`;
    const uniforms = { ...U, tSheet: { value: this.sheet } };
    const mesh = new Mesh(g, new Mat({ uniforms, side: 2, vertexShader, fragmentShader: pd + 'uniform sampler2D tSheet;\n' + head + holes + `void main(){ vec3 c=vC.rgb; vec2 p=vT; float px=max(length(dFdx(p)),length(dFdy(p))), near=smoothstep(.09,.02,px), glow=0.; int k=int(vC.a+.5); vec3 n=normalize(vN);
      if(net(k,p,px)<.5) discard;
      if(k==1){ float r=floor(p.y/.3), w=.5+.2*h21(vec2(r,7.)); float x=p.x/w+h21(vec2(r,3.)); vec2 f=vec2(fract(x)*w,fract(p.y/.3)*.3), q=min(f,vec2(w,.3)-f); c*=mix(1.,.86+.24*h21(vec2(floor(x),r)),near); c*=mix(1.,.7,(1.-smoothstep(.006,.018,min(q.x,q.y)))*near); }
      if(k==2){ float s=abs(fract(p.x/.24)-.5)*2.; c*=mix(1.,.55+.62*sqrt(1.-s*s*.85),smoothstep(.16,.04,px)); c*=.86+.28*h21(floor(vec2(p.x/.24,p.y/.38))); }
      if(k==3||k==8||k==9){ float z=k==3?.7:k==8?.13:.07; vec2 q=k==8?p:vW.xz; vec2 g=q/z, i=floor(g); float e=max(length(dFdx(g)),length(dFdy(g))), a=9., b=9., id=0.; if(e<.8){ for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ vec2 o=i+vec2(x,y); float d=length(o+.15+.7*vec2(h21(o),h21(o+31.))-g); if(d<a){ b=a; a=d; id=h21(o+5.); } else b=min(b,d); } float s=k==8?.75:k==9?.35:.25; vec3 u=c*(1.-s*.5+s*id)*mix(k==8?.22:.6,1.,smoothstep(.03,.2,b-a)); c=mix(u,c*.88,smoothstep(.4,.8,e)); } else c*=.88; c*=.9+.2*noise(q*.3); if(k==8){ vec2 f=abs(fract(p/.08)-.5); c=mix(c,vec3(.4),step(.46,max(f.x,f.y))*near*.7); } }
      if(k==7){ vec2 q=p*14.; q.x+=.5*mod(floor(q.y),2.); float r=h21(floor(q)); c*=mix(1.,.45+1.2*r,smoothstep(.5,.1,px*14.)); n=normalize(n+.7*(vec3(h21(floor(q)+3.),h21(floor(q)+9.),h21(floor(q)+17.))-.5)); }
      if(k==10){ c*=.82+.3*noise(p*.6+vW.xz*.2)+.12*noise(p*5.); c*=1.-.12*smoothstep(.4,.5,abs(fract(p.y/.16)-.5))*near; }
      if(k==5){ vec4 t=texture2D(tSheet,p); c=t.rgb; glow=vC.r; }
      if(!gl_FrontFacing&&dot(n,cameraPosition-vW)<0.) n=-n; if(k==11&&dot(n,cameraPosition-vW)<0.) n=-n;
      float dusk=max(uNight,uLamps*.6); vec3 o; vec3 base=c;
      if(k==4){ float tw=.72+.28*sin(uTime*2.2+40.*h21(floor(vW.xz*3.)+floor(vW.y*3.))); o=mix(lit(c*.75,n,vW,1.)+c*.12,c*tw*2.6,dusk); }
      else if(k==6){ float on=step(.62,h21(floor(vec2(p.x*5.,p.y*5.))+3.)); float tw=.6+.4*sin(uTime*1.7+60.*h21(floor(p*5.))); o=lit(c,n,vW,1.)+vec3(1.,.93,.78)*dusk*(.35+1.8*on*tw); }
      else o=lit(c,n,vW,1.)+base*glow*dusk;
      gl_FragColor=vec4(fog(o,vW,cameraPosition),1.); }` }));
    mesh.frustumCulled = false; mesh.renderOrder = 7; mesh.matrixAutoUpdate = false;
    mesh.userData.depth = new Mat({ uniforms, side: 2, vertexShader, fragmentShader: pd + head + holes + 'void main(){ if(net(int(vC.a+.5),vT,.01)<.5) discard; gl_FragColor=vec4(1.); }', colorWrite: false });
    en.scene.add(mesh); en.casters.push(mesh); en.sDirty = true; return mesh;
  }
}
