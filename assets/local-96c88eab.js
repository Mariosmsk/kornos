// © 2026 Marios S. Kyriakou. All rights reserved.
// Places of the village after photographs of 24 December 2026: the big clay jars, the garden with the green telephone box, the council building, the chapel of Panagia,
// the chapel by the new church, the community centre that is being built, the recycling yard, the olive block below Lithari with its park; and the Christmas decorations, from 1 December until 10 January.
// Data metres: x to the east, y to the north; a bearing is where the front of a thing looks.
const CLAY = [.40, .19, .105], WHITE = [.76, .75, .71], CREAM = [.66, .58, .44], WOOD = [.24, .11, .055], IRON = [.04, .04, .045], STEEL = [.42, .43, .44], GREEN = [.02, .16, .08], RED = [.50, .025, .02], TILE = [.47, .20, .10], CONC = [.44, .43, .40], STONE = [.56, .49, .38], GOLD = [.75, .48, .10], SKIN = [.60, .38, .25];
const PLAIN = 0, CUT = 1, TILES = 2, PAVE = 3, GLOW = 4, TEXT = 5, NET = 6, TINSEL = 7, GABION = 8, PEBBLE = 9, SHELL = 10, MESH = 11, TURF = 12;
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

  council(m); panagia(m); chapel(m); centre(m); recycling(m); gate(m); block(m);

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

// ---- the olive block below Lithari and the small park by it
const dice = seed => () => (seed = Math.imul(seed ^ seed >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0, ((seed ^ seed >>> 13) >>> 0) / 4294967296);
// a crown of single leaves: at(r) gives a place, its middle is c
function leaves(m, n, size, cols, c, at, r, thin = 1) { for (let i = 0; i < n; i++) { const p = at(r), a = r() * 6.28, b = r() * 2 - 1, s = size * (.7 + r() * .6), u = [Math.cos(a) * s, b * s * .6, Math.sin(a) * s], v = [-Math.sin(a) * s * b, s, Math.cos(a) * s * b], k = cols[Math.floor(r() * cols.length)], f = .75 + r() * .5, q = (i, j) => p.map((w, d) => w + (u[d] * i * thin + v[d] * j) / 2); m.quad(q(-1, 0), q(0, -1), q(1, 0), q(0, 1), k.map(w => w * f), 0, c); } }
function branch(m, r, p, d, l, w, deep, col, tip) { const q = p.map((v, i) => v + d[i] * l); m.bar(p, q, w, col); if (!deep) { tip?.(q); return; } for (let i = 0, n = deep > 1 ? 3 : 2; i < n; i++) { const e = d.map((v, k) => v * .8 + (r() - .5) * 1.25 + (k === 1 ? .16 : 0)), L = Math.hypot(...e); branch(m, r, q, e.map(v => v / L), l * (.62 + r() * .25), w * .66, deep - 1, col, tip); } }
// a way of paving along points
function way(m, pts, w, col, how = CUT, up = .1, ring = false) {
  m.F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, -1] }; const n = pts.length, P = [], g = i => ring ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < (ring ? n : n - 1); i++) { const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], k = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / .8); for (let j = 0; j < k; j++) { const t = j / k; P.push([0, 1].map(e => .5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t * t * t))); } } P.push(ring ? P[0] : pts[n - 1]);
  const side = P.map((p, i) => { const a = P[i ? i - 1 : ring ? P.length - 2 : 0], b = P[i < P.length - 1 ? i + 1 : ring ? 1 : i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), at = (i, s, h) => { const x = P[i][0] + side[i][0] * s, y = P[i][1] + side[i][1] * s; return [x, m.land(x, -y) + h, y]; };
  let L = 0; for (let i = 0; i < P.length - 1; i++) { const M = L + Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); for (let k = 0; k < 3; k++) { const s = -w / 2 + k * w / 3, e = s + w / 3; m.quad(at(i, s, up), at(i + 1, s, up), at(i + 1, e, up), at(i, e, up), col, how, null, [[s, L], [s, M], [e, M], [e, L]].map(([a, b]) => [a + 50, b + 50])); } for (const s of [-1, 1]) { const a = s * w / 2, b = s * (w / 2 + .12); m.quad(at(i, a, up + .03), at(i + 1, a, up + .03), at(i + 1, b, up + .03), at(i, b, up + .03), CONC); m.quad(at(i, b, up + .03), at(i + 1, b, up + .03), at(i + 1, b, -.1), at(i, b, -.1), CONC, 0, at(i, 0, up)); } L = M; }
}
// a low wall of concrete along points, with a wire fence over it or not
function low(m, pts, h, fence = 0, col = [.46, .45, .42], how = 0) { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / 2.5), dir = Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI + 90; for (let k = 0; k < n; k++) { const t = (k + .5) / n, s = l / n / 2; m.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, dir); m.box(-s - .02, s + .02, -.4, h, -.1, .1, col, how); for (const x of [-s / 2, s / 2]) m.solid(s / 2 + .1, x); if (fence) { m.post(-s, 0, h + fence, .025); m.quad([-s, h, 0], [s, h, 0], [s, h + fence, 0], [-s, h + fence, 0], [.40, .41, .41], MESH, [0, 0, -1]); } } } }
function bench(m, x, y, b, legs = STEEL) { m.at(x, y, b, .08); m.solid(.55); for (const s of [-.65, .65]) { m.bar([s, 0, -.15], [s, .42, -.15], .05, legs); m.bar([s, 0, .2], [s, .42, .2], .05, legs); m.bar([s, .42, -.18], [s, .85, -.3], .05, legs); } for (const z of [-.12, .04, .2]) m.box(-.85, .85, .42, .46, z - .065, z + .065, [.09, .05, .035]); for (const h of [.6, .78]) m.box(-.85, .85, h, h + .12, -.29, -.25, [.09, .05, .035]); }
function streetlamp(m, x, y, b, h = 5) { m.at(x, y, b, .05); m.solid(.15); m.post(0, 0, h, .06); m.bar([0, h - .4, 0], [0, h - .2, .9], .05, STEEL); m.box(-.12, .12, h - .24, h - .16, .7, 1.25, STEEL); m.box(-.09, .09, h - .26, h - .24, .75, 1.2, [1, .92, .75], GLOW); }

function block(m) {
  const month = +new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Nicosia', month: 'numeric' }).format(new Date()), r = dice(77), bark = [.30, .26, .21];
  // the ground under the olives: green from the first rains until April
  for (const K of [[[-189.4, -437.9], [-188.0, -440.8], [-182.1, -446.8], [-176.8, -455.9], [-172.6, -465.3], [-171.2, -470.0], [-172.5, -474.3], [-176.5, -477.7], [-185.7, -482.3], [-218.7, -497.2], [-230.9, -501.0], [-238.4, -501.0], [-244.4, -497.4], [-248.3, -492.2], [-250.3, -486.9], [-250.3, -478.7], [-249.0, -468.7], [-249.0, -454.4], [-243.8, -453.1], [-232.3, -450.9], [-218.7, -448.9], [-204.7, -444.6], [-192.7, -439.4]],
    [[-252.6, -521.5], [-231, -513.4], [-214.6, -508.5], [-204, -503.7], [-199.4, -512.8], [-205.5, -521], [-196, -540], [-225, -566], [-262, -552], [-266, -538]],
    [[-166.4, -450.3], [-151, -468.6], [-132, -486], [-120, -472], [-133, -452], [-153, -444]],
    [[-263, -421.4], [-226, -421.4], [-224, -409], [-234, -402], [-263, -399.5]]]) { const green = month > 10 || month < 5 ? [.165, .195, .055] : [.42, .35, .19], row = y => { const x = []; K.forEach(([a, b], i) => { const [c, d] = K[(i + 1) % K.length]; if ((b <= y) !== (d <= y)) x.push(a + (c - a) * (y - b) / (d - b)); }); return [Math.min(...x), Math.max(...x)]; }, ys = K.map(p => p[1]), lo = Math.min(...ys) + .01, hi = Math.max(...ys) - .01, n = Math.ceil((hi - lo) / 1.25);
    m.F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, -1] }; for (let i = 0; i < n; i++) { const y0 = lo + (hi - lo) * i / n, y1 = lo + (hi - lo) * (i + 1) / n, A = row(y0), B = row(y1), k = Math.ceil(Math.max(A[1] - A[0], B[1] - B[0]) / 1.6), q = (R, y, j) => { const x = R[0] + (R[1] - R[0]) * j / k; return [x, m.land(x, -y) + .06, y]; }; for (let j = 0; j < k; j++) m.quad(q(A, y0, j), q(A, y0, j + 1), q(B, y1, j + 1), q(B, y1, j), green, TURF); } }
  // the plane tree: gold in November and December, bare branches after that, green from April
  { const gold = month > 10, bare = month < 4, H = 9.6; m.at(-209, -481.5, 160); m.solid(.4); m.bar([0, -.3, 0], [.1, H * .45, 0], .32, bark); m.bar([.1, H * .45, 0], [0, H * .92, 0], .15, bark); const c = [0, H * .5, 0];
    for (let i = 0; i < 26; i++) { const y = 1.2 + i * .24, a = i * 2.4, w = 2.9 * Math.sqrt(Math.max(.05, 1 - ((y - 3.4) / 6.2) ** 2)); m.bar([.05, y, 0], [Math.cos(a) * w * .85, y + w * .3, Math.sin(a) * w * .85], .07, bark); }
    if (!bare) leaves(m, 7600, .24, gold ? [[.62, .24, .035], [.55, .17, .03], [.68, .36, .05], [.58, .42, .07], [.42, .13, .03]] : [[.10, .20, .04], [.14, .25, .05], [.08, .16, .03]], c, r => { const t = r() ** .8, y = .7 + t * (H - .7), w = (t < .3 ? 1.7 + t * 5 : 3.2 * Math.sqrt(Math.max(0, 1 - ((t - .3) / .7) ** 1.7)) + .1) * Math.sqrt(.25 + .75 * r()), a = r() * 6.283, b = 1 + .16 * Math.sin(a * 3 + y * 2); return [Math.cos(a) * w * b, y, Math.sin(a) * w * b]; }, r);
    if (gold) { m.F = { o: m.F.o, a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, 1] }; for (let i = 0; i < 420; i++) { const a = r() * 6.283, w = Math.sqrt(r()) * 3.8, x = Math.cos(a) * w, z = Math.sin(a) * w, y = m.land(-209 + x, 481.5 + z) - m.F.o[1] + .07, s = .1 + r() * .06; m.quad([x - s, y, z], [x, y + .02, z - s], [x + s, y, z], [x, y + .02, z + s], [.40, .17, .05]); } } }
  // the fig tree: many stems, without leaves in winter
  { const tips = [], grey = [.36, .34, .29], c = [0, 1.8, 0]; m.at(-185.2, -473.6, 170); m.solid(.6); for (let i = 0; i < 9; i++) { const a = i * .7 + r() * .3, k = .45 + r() * .45, L = Math.hypot(1, k); branch(m, r, [Math.cos(a) * .15, -.1, Math.sin(a) * .15], [Math.cos(a) * k / L, 1 / L, Math.sin(a) * k / L], 1.15 + r() * .4, .13, 3, grey, q => tips.push(q)); } if (month > 3 && month < 12) leaves(m, 1500, .3, [[.09, .19, .04], [.12, .24, .05]], c, r => tips[Math.floor(r() * tips.length)].map(v => v + (r() - .5) * .8), r); }
  // a young pine by the pavement
  m.at(-224.5, -496.8, 160); m.solid(.6); m.bar([0, -.2, 0], [0, 2.7, 0], .08, bark); leaves(m, 2600, .26, [[.13, .19, .06], [.17, .22, .07], [.09, .14, .05]], [0, 1, 0], r => { const t = r(), y = .15 + t * 2.9, w = (1.15 * (1 - t) + .12) * Math.sqrt(r()), a = r() * 6.283; return [Math.cos(a) * w, y, Math.sin(a) * w]; }, r, .25);
  // the bigger pine on the other side of the road, and the white house with its porch in ochre behind a low wall
  m.at(-224.5, -512.6, 330); m.solid(.6); m.bar([0, -.2, 0], [0, 4.9, 0], .13, bark); leaves(m, 6000, .32, [[.11, .17, .06], [.15, .20, .07], [.08, .13, .045]], [0, 2, 0], r => { const t = r() ** .8, y = .35 + t * 5, k = .75 + .25 * Math.sin(y * 5.5), w = (1.75 * (1 - t) ** .8 + .1) * k * Math.sqrt(.2 + .8 * r()), a = r() * 6.283; return [Math.cos(a) * w, y, Math.sin(a) * w]; }, r, .25);
  { const ochre = [.40, .255, .10]; m.at(-192.65, -507.6, 236.6); m.box(-4.1, 4.1, 2.65, 3.2, 0, 4.6, ochre); for (const x of [-3.8, 3.8]) { m.box(x - .28, x + .28, -.4, 2.65, 4.0, 4.55, ochre); m.solid(.4, x, 4.3); } 
    // its white walls: two parts, the windows, tanks and panels on the roof
    const white = [.80, .79, .76], dark = [.08, .10, .12], H = 6.5; m.at(-184, -497.1, 326.6); m.box(.5, 12.95, -1, H, -8.1, 0, white, 0, CONC); m.box(-12.95, .5, -1, H - .35, -8.1, -.5, white, 0, CONC);
    const win = (x, y, w, h, z = .01) => { m.box(x - w / 2, x + w / 2, y, y + h, z - .03, z + .02, dark); m.box(x - w / 2 - .06, x + w / 2 + .06, y - .07, y, z - .02, z + .06, WHITE); m.box(x - .02, x + .02, y, y + h, z + .02, z + .04, IRON); };
    for (const [x, w, h] of [[11.2, 1, 1.4], [8.2, 1.2, .7], [4.6, 1.2, 1.4]]) win(x, 4 + (1.4 - h) / 2, w, h); for (const [x, w, h] of [[-1.6, 1.2, 1.4], [-5.2, 1.2, .7], [-9, 1.4, 1.4]]) win(x, 3.8 + (1.4 - h) / 2, w, h, -.49); win(10.6, .9, 1.1, 1); win(-9.4, .9, 1.3, 1.1, -.49); for (const [x, z] of [[4.7, 0], [-1.4, -.5]]) { m.box(x - .55, x + .55, 0, 2.2, z, z + .05, WOOD); }
    for (const x of [-10, -6, 3, 7, 11]) { m.box(x - .7, x + .7, 1, 2.2, -8.13, -8.08, dark); m.box(x - .6, x + .6, 3.9, 5.1, -8.13, -8.08, dark); }
    for (const [x, y] of [[9.5, H], [-3, H - .35]]) { m.turn(x, -2.6, [[.75, y], [.8, y + .3], [.8, y + 1], [.45, y + 1.35], [.2, y + 1.45], [0, y + 1.45]], WHITE, 0, 14); for (const a of [-1.6, 1.6]) for (const z of [-6.8, -4.2]) m.bar([x + a, y, z], [x + a, y + 1.1 + (z < -5 ? .7 : 0), z], .06, STEEL); m.quad([x - 1.9, y + 1.1, -3.9], [x + 1.9, y + 1.1, -3.9], [x + 1.9, y + 1.85, -7.1], [x - 1.9, y + 1.85, -7.1], [.03, .04, .07]); }
    m.at(-192.65, -507.6, 236.6); m.box(-.3, .3, 4, 5.6, 0, .03, dark); m.at(-188.3, -499.9, 326.6); for (const x of [-2.4, 3.6]) m.box(x - 1.7, x + 1.7, 2.6, 3.0, 0, 1.1, ochre); low(m, [[-199.4, -512], [-203.4, -503.1], [-181.5, -493.3]], .95); }
  // the white twin house over the junction, with grey bands and a porch for the cars at each side, and the one beside it that is being built
  { const white = [.80, .79, .76], band = [.27, .27, .28], dark = [.05, .06, .08], Y = Math.max(m.land(-195, 417), m.land(-190, 409)) + .12; m.at(-195, -417, 160.4, 0, Y); m.F.a = m.F.a.map(v => -v); const win = (x, y, w, h) => { m.box(x - w / 2, x + w / 2, y, y + h, -.02, .03, dark); m.box(x - w / 2, x + w / 2, y - .06, y, 0, .07, WHITE); };
    m.box(-8.6, 8.6, -1.5, 6.3, -8.4, 0, white); m.box(-8.75, 8.75, 6.3, 6.85, -8.55, .25, band); m.box(-.2, .2, -1, 6.3, 0, .12, band); m.box(-12.4, 14.4, -1.5, 0, -7, 3.8, CONC); for (const [x, y, w, h] of [[-4.2, 3.7, .9, 1.7], [-1.2, 3.9, .9, 1.2], [1, 3.8, .8, 1.3], [6, 3.4, 1.1, 1.4], [-4, .1, .9, 2.2], [-1.3, .4, .9, 1.7], [1, .4, .8, 1.6]]) win(-x, y, w, h);
    m.box(4.9, 7.8, 0, 2.5, 0, .05, [.12, .06, .035]); m.box(-5, -3.7, 0, 2.5, 0, .05, [.05, .035, .03]); for (const [a, b, c] of [[4.4, 14.4, WHITE], [-12.4, -3.2, band]]) m.box(a, b, 2.7, 3.2, -6.4, 2.6, c); m.box(14.1, 14.4, 0, 2.7, -6.4, 2.6, WHITE); m.box(-12.4, -12.1, 0, 2.7, -6.4, 2.6, WHITE); for (const x of [8.2, -5.6]) { m.turn(x, 2.1, [[.2, 0], [.2, 2.7]], WHITE, 0, 12); m.solid(.3, x, 2.1); }
    for (const x of [-12.2, 14.2]) for (const z of [-5, -3, -1, 1]) m.solid(1.1, x, z); m.box(-2.6, 3.8, -.6, .95, 3.5, 3.7, WHITE); for (const x of [-2, -.6, .8, 2.2, 3.4]) m.solid(.75, x, 3.6);
    for (const s of [-.35, .35]) m.bar([8.75, 2.8, s - 5], [8.75, 8.2, s - 5], .05, IRON); for (let y = 3.2; y < 8.2; y += .4) m.bar([8.75, y, -5.35], [8.75, y, -4.65], .03, IRON); for (const x of [3.5, -3.5]) { m.box(x - .8, x + .8, 7.2, 7.9, -5, -4.3, WHITE); m.quad([x - 1, 6.9, -2.4], [x + 1, 6.9, -2.4], [x + 1, 7.8, -4.1], [x - 1, 7.8, -4.1], [.03, .04, .08]); } for (const x of [9.6, 10.8, 12]) m.box(x - .4, x + .4, 3.25, 3.85, -.4, 0, [.70, .70, .68]);
    // to its left a frame of concrete on props, with boards, a tin sheet and signs in front
    m.at(-217, -430, 160, 0, Math.max(m.land(-217, 430), m.land(-211, 428)) + .15); const rust = [.30, .17, .09], plank = [.42, .31, .18]; m.box(-6.2, 6.2, -1.5, .05, -9, 0, CONC); m.box(-6.4, 6.4, 3, 3.4, -9.2, .3, CONC); m.box(-6.4, -2.4, 3.4, 3.75, -.1, .3, CONC);
    for (const x of [-5.9, -2.2, 1.8, 5.9]) for (const z of [-.3, -4.5, -8.7]) m.box(x - .28, x + .28, 0, 3, z - .15, z + .15, CONC);
    for (let i = 0; i < 22; i++) { const x = -5.4 + (i % 11) * 1.08, z = i < 11 ? -1.2 : -3; m.bar([x, 0, z], [x + (i % 3 - 1) * .15, 3, z], .06, rust); } for (const z of [-1.2, -3]) m.box(-6, 6, 2.86, 3, z - .06, z + .06, plank);
    m.box(-4.6, -2.2, 3.75, 4.2, -2.6, -1.4, [.45, .21, .12]); m.bar([3.4, 3.4, -.4], [3.3, 5.6, -.4], .06, rust); for (let i = 0; i < 12; i++) m.bar([-1 + i * .5, 3.4, -.1], [-1 + i * .5, 3.85, -.1], .025, rust);
    m.box(4.5, 6.2, 0, 2.1, .9, .96, [.38, .42, .45]); m.box(2.6, 4.4, .9, 2, .9, .95, [.72, .71, .66]); m.box(2.65, 4.35, .95, 1.25, .95, .97, [.22, .28, .10]); m.box(.9, 2.4, 1.2, 1.8, .9, .95, [.52, .36, .20]); m.box(-.2, .7, .6, 1.9, .9, .95, [.75, .74, .70]); m.box(-.2, .7, 1.6, 1.9, .95, .97, [.80, .36, .05]); m.box(-.1, .6, .8, 1.5, .95, .97, [.05, .15, .42]);
    for (const x of [-.1, .6, 1, 2.3, 2.7, 4.3]) m.bar([x, 0, .88], [x, 1.9, .88], .05, plank); for (let i = 0; i < 9; i++) m.box(-5.8 + i * .32, -5.62 + i * .32, 0, .95, 1, 1.05, plank); m.box(-5.9, -2.9, .5, .6, .96, 1, plank); for (const x of [-5.4, -4, 0, 1.6, 3.4, 5.2]) m.solid(.7, x, .95);
    // to its right a house of bare brick, with red plaster on the columns, and an orange skip
    m.at(-179, -406.6, 150, 0, Math.max(m.land(-179, 406.6), m.land(-175, 404.3), m.land(-183, 409)) + .3); const brick = [.40, .20, .115], red = [.33, .07, .05]; m.box(-4.6, 4.6, -1.5, .05, -9, 0, CONC); m.box(-4.4, 2, 0, 2.9, -8.8, -.2, brick, CUT, CONC); m.box(2, 4.4, 0, 2.9, -8.8, -4, brick, CUT, CONC); m.box(-4.9, 5, 2.9, 3.4, -9.2, .35, CONC); m.box(-4.7, 1.2, 3.4, 3.65, -.1, .3, CONC);
    for (const [x, z] of [[-4.3, -.2], [-1, -.2], [1.9, -.2], [4.5, -.2], [4.4, -4], [4.4, -8.7], [-4.4, -4.5], [-4.4, -8.7]]) m.box(x - .3, x + .3, 0, 2.9, z - .2, z + .1, red);
    for (const [x, y, w, h] of [[-2.7, .95, 1.5, 1.4], [.5, .3, .8, 2.1]]) { m.box(x - w / 2 - .12, x + w / 2 + .12, y - .12, y + h + .12, -.2, -.15, CONC); m.box(x - w / 2, x + w / 2, y, y + h, -.17, -.12, dark); } m.box(2.7, 3.6, 0, 2.2, -4, -3.95, dark); for (const z of [-2.6, -6.6]) m.box(-4.46, -4.4, 1, 2.3, z - .7, z + .7, dark);
    m.at(-179, -406.6, 150); { const o = [.66, .27, .03], a = [[1.6, .2, .9], [4, .2, .9], [4, .2, 2.1], [1.6, .2, 2.1]], b = [[.9, 1.25, .7], [4.7, 1.25, .7], [4.7, 1.25, 2.3], [.9, 1.25, 2.3]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; m.quad(a[i], a[j], b[j], b[i], o); m.quad(a[j], a[i], b[i], b[j], o); m.bar(b[i], b[j], .08, o); } m.quad([1.1, 1, .8], [1.1, 1, 2.2], [4.5, 1, 2.2], [4.5, 1, .8], [.24, .20, .16]); for (const x of [1.8, 2.8, 3.8]) m.solid(1, x, 1.5); } }
  // the two white houses with tiled roofs under Lithari, and the cream one behind the wall of stone
  { const white = [.80, .79, .76], dark = [.06, .07, .09], glass = [.45, .56, .56], roof = (x0, x1, z0, z1, y, h) => { const e = Math.min(x1 - x0, z1 - z0) / 2, along = x1 - x0 > z1 - z0, A = along ? [x0 + e, y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, y + h, z0 + e], B = along ? [x1 - e, y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, y + h, z1 - e], o = [(x0 + x1) / 2, y - 3, (z0 + z1) / 2], P = [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
      if (along) { m.quad(P[0], P[1], B, A, TILE, TILES, o); m.quad(P[3], P[2], B, A, TILE, TILES, o); m.quad(P[0], P[3], A, A, TILE, TILES, o); m.quad(P[1], P[2], B, B, TILE, TILES, o); } else { m.quad(P[0], P[3], B, A, TILE, TILES, o); m.quad(P[1], P[2], B, A, TILE, TILES, o); m.quad(P[0], P[1], A, A, TILE, TILES, o); m.quad(P[3], P[2], B, B, TILE, TILES, o); } };
    const win = (x, y, w, h, z = 0) => { m.box(x - w / 2, x + w / 2, y, y + h, z - .02, z + .03, dark); m.box(x - w / 2 - .06, x + w / 2 + .06, y - .07, y, z, z + .08, WHITE); }, side = (x, z, y, w, h) => m.box(x - .03, x + .03, y, y + h, z - w / 2, z + w / 2, dark);
    const wall2 = [.27, .28, .30], shut = [.36, .37, .39], put = (X, Y) => m.at(X, Y, 229, 0, Math.max(m.land(X, -Y), m.land(X + 4, -Y - 4), m.land(X - 3, -Y + 4)) + .15), eaves = (x0, x1, z0, z1, y, h) => { m.box(x0 - .8, x1 + .8, y, y + .25, z0 - .8, z1 + .8, white); roof(x0 - .85, x1 + .85, z0 - .85, z1 + .85, y + .25, h); }, panels = (w, d) => { for (let i = 0; i < 4; i++) { const x = -3 + i * 1.6, f = z => 6.35 + (.85 - z) * 1.5 / (Math.min(w * 2 + 1.7, d + 1.7) / 2) + .1; m.quad([x, f(-.6), -.6], [x + 1.5, f(-.6), -.6], [x + 1.5, f(-3), -3], [x, f(-3), -3], [.03, .035, .06]); } };
    const face = w => { m.box(-w + 4.2, w, -2, 6.1, -8, 0, white); m.box(-w, -w + 4.2, -2, 6.1, -8, -2.4, white); m.box(-w, -w + 4.2, -2, 3.2, -2.4, 0, white); m.box(-w, -w + .3, 3.2, 6.1, -.3, 0, white); m.box(-w + .7, -w + 3.6, 3.25, 5.5, -2.42, -2.36, dark); m.box(-w + .3, -w + 4.2, 3.3, 4.2, -.08, -.04, glass); m.box(-w + .7, -w + 3.4, .1, 2.4, -.02, .03, dark); win(w - 3.4, 3.9, 1.3, 1.5); win(w - 2.6, .7, 1.2, 1.5); };
    const slats = (x0, x1, z, h) => { for (let i = 0; i < 6; i++) m.box(x0, x1, .12 + i * h / 6, .12 + i * h / 6 + h / 9, z - .03, z + .03, [.34, .35, .37]); };
    // the far one: the porch of stone, windows to the upper road
    put(-176.85, -389.1); { const w = 6.7, d = 13; face(w); m.box(-w, w, -2, 6.1, -d, -7.9, white); eaves(-w, w, -d, 0, 6.1, 1.5); panels(w, d); m.box(1.5, 4.5, 6.4, 8.6, -9, -5.5, white); for (const z of [-4, -9]) { side(w, z, 3.9, 1, 1.4); side(-w, z, 3.9, 1.2, 1.4); side(-w, z, .8, 1.2, 1.4); }
      win(2.6, 3.8, 1.7, 1.5, -d - .06); win(-3.6, 3.8, 1.2, 1.4, -d - .06); win(2.4, .6, 1.7, 1.9, -d - .06); m.box(-6.4, -.6, 2.75, 3.15, -d - 1.7, -d, white); m.box(-5.8, -1.4, 0, 2.75, -d - .1, -d, STONE, CUT); for (const x of [-3, -4.2]) m.box(x - .25, x + .25, .6, 2.5, -d - .14, -d - .08, shut); }
    // the near one: the round grey tower in the corner, the door under a grey slab, three shutters, a roof for the cars toward the other house
    put(-165.5, -402.2); { const w = 5.65, q = 9.5, d = 13.8; face(w); m.box(-w, w, -2, 6.1, -q, -7.9, white); m.box(-5, -.2, -2, 6.1, -d, -q, white); eaves(-w, w, -q, 0, 6.1, 1.5); eaves(-5, -.2, -d, -6, 6.12, 1.1); panels(w, q);
      m.turn(2.5, -9.1, [[3.3, -2], [3.3, 8.2], [3.1, 8.2], [0, 8.1]], wall2, 0, 40); m.solid(3.1, 2.5, -9.1); for (const [y, h] of [[.9, 1.6], [4, 1.5]]) { const F = m.F; m.at(-165.5 + .656 * 4.83 + .755 * 11.43, -402.2 - .755 * 4.83 + .656 * 11.43, 84, 0, F.o[1]); m.box(-.7, .7, y, y + h, -.12, .06, y > 3 ? [.62, .62, .60] : dark); m.box(-.8, .8, y - .08, y, -.1, .12, WHITE); m.F = F; }
      for (const z of [-2.6, -3.7, -4.8]) { side(w, z, .8, .62, 1.7); m.box(w, w + .05, .84, 2.46, z - .26, z + .26, shut); } side(w, -4.6, 4.1, .7, 1.1); side(w, -6.7, .25, 1.1, 2.25); m.box(w, w + 2.2, 2.75, 3.2, -8, -5.8, wall2); m.box(w, w + 1.9, -1, .2, -7.8, -5.9, white); m.box(w + 1.9, w + 2.3, -1, .05, -7.8, -5.9, [.2, .2, .21]); m.box(w, w + 1.2, .2, 2.75, -7.6, -7.35, white);
      win(-1, 3.4, .6, 2.1, -d - .06); win(-3.6, 4, .7, .9, -d - .06); win(-1, .7, .6, .7, -d - .06); win(-3.6, .5, 1.5, 1.6, -d - .06); m.box(-10.4, -5, 2.75, 3.2, -d - .4, -7, white); m.box(-7.8, -7.55, -1, 2.75, -d, -7, white); m.box(-10.4, -5, -1, .05, -d - .2, -7, CONC); }
    // the white wall along the pavement, with grey gates
    low(m, [[-164.6, -408.9], [-161.6, -409.1]], .9, 0, WHITE); low(m, [[-157.6, -407.2], [-152.6, -404.5]], 1.05, 0, WHITE); low(m, [[-151, -403.6], [-147.9, -401.7], [-146.7, -400.6], [-146.3, -399.3], [-146.8, -397.9], [-150.4, -393.3], [-156.4, -385.6]], 1.15, 0, WHITE); low(m, [[-159.2, -382], [-161, -379.7]], 1, 0, WHITE);
    for (const [x, y, X, Y] of [[-161.6, -409.1, -157.6, -407.2], [-152.6, -404.5, -151, -403.6], [-156.4, -385.6, -159.2, -382], [-161, -379.7, -164, -375.9]]) { const l = Math.hypot(X - x, Y - y); m.at((x + X) / 2, (y + Y) / 2, Math.atan2(X - x, Y - y) * 180 / Math.PI + 90); slats(-l / 2, l / 2, 0, 1); for (let k = -l / 2 + .4; k < l / 2; k += .8) m.solid(.45, k, 0); }
    // lamps and the blue plate on the poles
    for (const [x, y, b] of [[-164.6, -421.6, 335], [-141, -411.4, 335], [-154.5, -386.1, 52], [-176.9, -436.9, 240]]) { m.at(x, y, b); m.bar([0, 5.2, 0], [0, 5.5, 1], .05, STEEL); m.box(-.12, .12, 5.46, 5.54, .9, 1.5, STEEL); m.box(-.09, .09, 5.44, 5.46, .95, 1.45, [1, .92, .75], GLOW); } m.at(-141, -411.4, 300); m.box(-.24, .24, 2.1, 2.4, .14, .17, [.03, .12, .42]);
    // across the road: dry grass, a bench, a frame of iron without its sign, a pink post
    { const T = Array.from({ length: 170 }, () => { const u = r(), o = .8 + r() * r() * 11; return [-151 + u * 23 + o * .81, -370 - u * 31 + o * .59, .25 + r() * .5]; }); m.F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, 1] }; leaves(m, 9000, .85, [[.50, .40, .24], [.58, .47, .30], [.42, .34, .19], [.30, .33, .12]], [-138, 200, 385], r => { const q = T[Math.floor(r() * 170)], a = r() * 6.283, w = Math.sqrt(r()) * q[2], x = q[0] + Math.cos(a) * w, y = q[1] + Math.sin(a) * w; return [x, m.land(x, -y) + .3, -y]; }, r, .035); }
    bench(m, -131.6, -388.6, 235, IRON); m.at(-142.4, -379.8, 322); m.solid(.5); for (const x of [-.45, .45]) m.bar([x, -.2, 0], [x, 4.4, 0], .07, STEEL); for (const y of [.7, 2, 4.4]) m.bar([-.45, y, 0], [.45, y, 0], .06, STEEL); m.bar([-.45, 1.9, 0], [-.5, 0, -1.5], .05, STEEL); m.at(-126.6, -402.4); m.solid(.15); m.bar([0, -.1, 0], [.08, 1.1, 0], .09, [.72, .42, .42]); m.at(-140.2, -410.6); m.box(-.14, .14, -.2, 1, -.14, .14, CONC);
    // the hut at the end of the asphalt: a roof of tin, white tanks on a frame, a green sheet, a ladder
    m.at(-176, -364.1, 58, .02); { const tin = [.40, .36, .33], rust = [.26, .15, .09]; for (const x of [-2.6, 2.6]) for (const z of [-1.8, 1.8]) m.bar([x, -.2, z], [x, 2.5 + (z > 0 ? .3 : 0), z], .08, rust); m.quad([-3, 2.5, -2.2], [3, 2.5, -2.2], [3, 2.9, 2.3], [-3, 2.9, 2.3], tin); m.box(-2.6, 2.6, 0, 1.7, -1.85, -1.8, [.34, .24, .20]); m.box(-2.6, -2.55, 0, 1.6, -1.8, 1.8, [.46, .42, .38]); m.box(.2, 2.6, 0, 1.5, 1.8, 1.84, [.02, .17, .11]); m.box(-2.4, -.4, 0, 1.6, 1.8, 1.84, [.50, .46, .42]);
      for (const [y, z] of [[2, .5], [2.5, -.6]]) for (let k = 0; k < 14; k++) { const p = (i, x) => [x, y + .5 + Math.sin(i * .4488) * .45, z + Math.cos(i * .4488) * .45]; m.quad(p(k, 3), p(k + 1, 3), p(k + 1, 4.6), p(k, 4.6), [.76, .75, .70], 0, [3.8, y + .5, z]); m.quad([4.6, y + .5, z], p(k, 4.6), p(k + 1, 4.6), [4.6, y + .5, z], [.76, .75, .70], 0, [3.8, y + .5, z]); } for (const x of [3.1, 4.5]) for (const z of [-1, .9]) { m.bar([x, -.2, z], [x, 2, z], .06, rust); m.solid(.4, x, z); } m.box(3, 4.6, 1.96, 2.02, -1.1, 1, rust); for (const x of [3.5, 3.9]) m.bar([x, 0, 1.7], [x, 2.3, 1], .05, [.42, .14, .08]); for (let i = 1; i < 7; i++) m.bar([3.5, i * .33, 1.7 - i * .1], [3.9, i * .33, 1.7 - i * .1], .04, [.42, .14, .08]); }
    const cream = [.70, .67, .59]; m.at(-170.5, -431, 292.6, 0, Math.max(m.land(-170.5, 431), m.land(-168.5, 426.5), m.land(-172.5, 435.5)) + .15); m.box(-5.2, 5.2, -2, 3.2, -15, 0, cream); m.box(-5.5, 5.5, 3.2, 3.36, -15.3, .3, WHITE); roof(-5.55, 5.55, -15.35, .35, 3.36, 2.1); m.box(-3.9, -3.5, 0, 2.9, 0, .9, cream); m.box(-3.4, -2.2, 0, 2.25, 0, .05, WHITE); m.box(-2.36, -2.3, .7, 1.6, .05, .1, IRON);
    for (const [x, w] of [[.2, 2], [3.6, 2]]) { win(x, .9, w, 1.35); m.box(x - .02, x + .02, .9, 2.25, .02, .06, WHITE); for (const s of [-1, 1]) m.box(x + s * w * .33 - .22, x + s * w * .33 + .22, .92, 2.23, .03, .045, [.62, .62, .58]); } for (const z of [-3, -7, -11]) { side(-5.2, z, .9, 1.4, 1.3); side(5.2, z, .9, 1.4, 1.3); }
    if (month === 12) for (let i = 0; i < 12; i++) { const p = k => [-2.8 + Math.cos(k * .5236) * .23, 1.6 + Math.sin(k * .5236) * .23, .1]; m.bar(p(i), p(i + 1), .1, i % 4 ? [.05, .13, .04] : [.45, .04, .03]); }
    // its garden: a young pine tied to stakes, a cypress, bushes in flower
    m.at(-174.6, -434.4, 292.6); m.solid(.4); m.bar([0, -.2, 0], [0, 2.6, 0], .1, bark); leaves(m, 3000, .3, [[.11, .17, .06], [.15, .21, .07], [.08, .13, .04]], [0, 2.8, 0], r => { const t = r(), a = r() * 6.283, w = 1.35 * Math.sqrt(Math.max(.03, 1 - ((t - .4) / .65) ** 2)) * Math.sqrt(r()); return [Math.cos(a) * w, 1.9 + t * 2.3, Math.sin(a) * w]; }, r, .25); for (const x of [-.4, .4]) m.bar([x, -.1, 0], [x, 1.7, 0], .06, [.35, .24, .14]); for (const y of [.8, 1.5]) m.bar([-.45, y, 0], [.45, y, 0], .05, [.35, .24, .14]);
    m.at(-172.6, -427.4, 0); m.solid(.3); leaves(m, 1300, .2, [[.05, .12, .04], [.07, .15, .05]], [0, 1.6, 0], r => { const t = r(), a = r() * 6.283, w = .34 * Math.sqrt(Math.max(.02, 1 - t ** 1.6)) * Math.sqrt(r()); return [Math.cos(a) * w, .1 + t * 3.2, Math.sin(a) * w]; }, r, .5);
    m.F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, 1] }; const beds = Array.from({ length: 16 }, (_, i) => [-175.6 + (i % 8) * .42 + (i > 7 ? 1.2 : 0), -436.4 + (i % 8) * 1.05 + (i > 7 ? -.6 : 0), i % 3]); leaves(m, 3200, .13, [[.08, .17, .04], [.12, .21, .05]], [-174, 300, 432], r => { const q = beds[Math.floor(r() * 16)], a = r() * 6.283, w = Math.sqrt(r()) * .55, x = q[0] + Math.cos(a) * w, y = q[1] + Math.sin(a) * w; return [x, m.land(x, -y) + .1 + r() * .7 * (1 - w), -y]; }, r);
    for (const [k, col] of [[0, [.75, .52, .04]], [1, [.60, .06, .10]]]) leaves(m, 420, .1, [col], [-174, 300, 432], r => { const b = beds.filter(q => q[2] === k), q = b[Math.floor(r() * b.length)], a = r() * 6.283, w = Math.sqrt(r()) * .5, x = q[0] + Math.cos(a) * w, y = q[1] + Math.sin(a) * w; return [x, m.land(x, -y) + .5 + r() * .3, -y]; }, r);
    low(m, [[-172.4, -425.9], [-166, -423.3], [-160.6, -420.9]], .95, 0, [.58, .47, .29], CUT); m.at(-173.4, -426.5, 335); for (let i = 0; i < 3; i++) m.box(-.7, .7, -.2, .15 + i * .17, -.9, -i * .3, [.55, .48, .35]); }
  // the wall of honey stone with lavender, the wire fence and the ropes of the pole at the east bend
  { const K = [[-174.2, -426.8], [-177.6, -429.6], [-178.6, -434.2], [-173.4, -439.3], [-166.6, -450.3]]; low(m, K.slice(0, 4), .95, 0, [.58, .47, .29], CUT); low(m, [K[3], [-170.6, -443.8]], .95, 0, [.58, .47, .29], CUT); low(m, [[-170.4, -444.1], K[4]], .1, 1.5); low(m, [K[4], [-152.9, -467.6]], .05, 1.35);
    m.F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, -1] }; leaves(m, 4200, .3, [[.17, .20, .15], [.22, .24, .19], [.13, .16, .11], [.20, .17, .24]], [-172, 330, -434], r => { const i = Math.floor(r() * 3), t = r(), a = K[i], b = K[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), o = .35 + r() * .7, x = a[0] + (b[0] - a[0]) * t - (b[1] - a[1]) / l * o, y = a[1] + (b[1] - a[1]) * t + (b[0] - a[0]) / l * o; return [x, m.land(x, -y) + .7 + r() * .9 * (1 - Math.abs(o - .7)), y]; }, r, .3);
    for (const [x, y, X, Y] of [[-151.8, -469, -153.4, -465.6], [-151.8, -469, -149.6, -472]]) m.bar([X, m.land(X, -Y), Y], [x, m.land(x, -y) + 7.6, y], .025, IRON); }
  // the plot at the end of the short road: orange trees with their fruit, a pomegranate, dry brambles, mallow, the wall of the white house and the pole with its ropes
  { const winter = month > 10 || month < 4, ball = (x, y, z, s, col) => m.turn(x, z, [[0, y - s], [s * .8, y - s * .6], [s, y], [s * .8, y + s * .6], [0, y + s]], col, 0, 6);
    for (const [x, y, w, h] of [[-236.5, -411.5, 2.5, 4.3], [-243.2, -407, 2.5, 2.9], [-249, -405.2, 2.3, 2.8], [-230.6, -407.4, 2.2, 3], [-237.6, -404.6, 2, 2.7]]) { const big = h > 4, at = (a, t, k) => { const g = w * Math.sqrt(Math.max(.05, 1 - ((t - .42) / .62) ** 2)) * (1 + .12 * Math.sin(a * 3 + x)) * k; return [Math.cos(a) * g, .45 + t * (h - .45), Math.sin(a) * g]; };
      m.at(x, y, 0); m.solid(.9); for (let i = 0; i < 6; i++) { const a = i * 1.05; m.bar([0, -.2, 0], [Math.cos(a) * w * .5, h * .55, Math.sin(a) * w * .5], .1, [.20, .16, .12]); }
      leaves(m, big ? 6400 : 4200, .2, big ? [[.06, .14, .03], [.09, .18, .04], [.12, .20, .04]] : [[.17, .24, .04], [.24, .29, .05], [.12, .19, .04], [.30, .32, .06]], [0, h * .45, 0], r => at(r() * 6.283, r(), Math.sqrt(r())), r, .55);
      if (winter) for (let i = 0; i < (big ? 110 : 45); i++) { const p = at(r() * 6.283, .05 + r() * .9, 1.02); ball(...p, .055 + r() * .015, [.80, .30, .02]); } }
    for (const [X, Y] of [[-259.6, -414.6], [-139.6, -413.6]]) { m.at(X, Y, 0); m.solid(.7); const tips = [], stem = [.27, .21, .14]; for (let i = 0; i < 8; i++) { const a = i * .8 + r() * .3; branch(m, r, [Math.cos(a) * .2, -.1, Math.sin(a) * .2], [Math.cos(a) * .55, .83, Math.sin(a) * .55], .95, .07, 3, stem, q => tips.push(q)); }
    if (month > 3) leaves(m, 2200, .14, month > 10 ? [[.62, .46, .04], [.54, .36, .03], [.45, .42, .06]] : [[.12, .22, .04], [.16, .27, .05]], [0, 1.4, 0], r => tips[Math.floor(r() * tips.length)].map((v, i) => i === 1 ? Math.max(.2, v - r() * 1.3) : v + (r() - .5) * .8), r, .45);
    if (month > 8) for (let i = 0; i < 16; i++) { const p = tips[Math.floor(r() * tips.length)]; ball(p[0], Math.max(.4, p[1] - .2 - r() * .8), p[2], .075, [.50, .07, .03]); } }
    for (const [x, y, s] of [[-259.4, -409.4, 1.9], [-256.6, -406.4, 2], [-253.4, -404.4, 1.6]]) { m.at(x, y, 0); m.solid(1.1); for (let i = 0; i < 90; i++) { const a = r() * 6.283, w = r() * s, k = w + (r() - .3) * 1.1, h = (1.1 + r() * 1.3) * (1 - w / s * .45); m.bar([Math.cos(a) * w * .6, 0, Math.sin(a) * w * .6], [Math.cos(a + .3) * k, h, Math.sin(a + .3) * k], .018, [.30, .22, .14]); }
      leaves(m, 1900, .16, [[.27, .19, .10], [.33, .25, .13], [.20, .15, .08], [.22, .22, .07]], [0, .6, 0], r => { const a = r() * 6.283, w = Math.sqrt(r()) * s; return [Math.cos(a) * w, .1 + r() * 1.5 * (1 - (w / s) ** 2 * .7), Math.sin(a) * w]; }, r, .3); }
    if (winter) { m.F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, 1] }; const spots = Array.from({ length: 70 }, () => [-261 + r() * 34, -420.6 + r() * 9.5, .4 + r() * .7]); leaves(m, 9000, .095, [[.08, .20, .035], [.11, .25, .045], [.06, .15, .03]], [-244, 300, 416], r => { const q = spots[Math.floor(r() * 70)], a = r() * 6.283, w = Math.sqrt(r()) * q[2], x = q[0] + Math.cos(a) * w, y = q[1] + Math.sin(a) * w; return [x, m.land(x, -y) + .08 + r() * .3 * (1.2 - w / q[2]), -y]; }, r); }
    low(m, [[-249.2, -422.7], [-243, -421.7]], 2.7, 0, CONC); low(m, [[-243, -421.7], [-226.4, -419]], 1.7, 0, CONC); m.at(0, 0, 0);
    m.F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, -1] }; for (const [X, Y] of [[-252.4, -416.6], [-246.4, -420.9]]) m.bar([X, m.land(X, -Y), Y], [-249.8, m.land(-249.8, 421.6) + 7.6, -421.6], .025, STEEL); }
  // the poles that lean on another
  for (const [x, y, X, Y] of [[-249.7, -481.5, -247.3, -479.4], [-201.5, -501.6, -205, -503.1]]) { m.at(0, 0, 180, 0, 0); m.F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, -1] }; m.bar([X, m.land(X, -Y) - .2, Y], [x, m.land(x, -y) + 7.9, y], .16, [.2, .135, .09]); }
  // the white container at the bend
  m.at(-257.3, -503.2, 166); for (const z of [-2, 0, 2]) m.solid(1.45, 0, z); m.box(-1.2, 1.2, .28, 2.85, -3.05, 3.05, [.80, .82, .84]); for (const z of [-2.4, 2.4]) m.box(-1.1, 1.1, 0, .28, z - .15, z + .15, IRON); for (let i = 0; i < 20; i++) for (const s of [-1, 1]) m.box(s * 1.21 - .015, s * 1.21 + .015, .4, 2.75, -2.95 + i * .3, -2.87 + i * .3, [.70, .72, .75]);

  // the small electricity house: louvres, a tiled roof
  const wall = [.62, .56, .46], pale = [.66, .66, .62]; m.at(-258.4, -516.2, 74.4, 0, m.land(-258.4, 516.2) + .1); m.box(-2.2, 2.2, -1, 2.85, -3.1, 3.1, wall); m.box(-2.4, 2.4, -1, .08, 3.1, 3.9, CONC);
  for (const s of [-1, 1]) { m.quad([s * 2.2, 2.85, -3.1], [s * 2.2, 2.85, 3.1], [s * 2.2, 3.95, 0], [s * 2.2, 3.95, 0], wall, 0, [0, 3, 0]); m.quad([-2.35, 2.8, s * 3.5], [2.35, 2.8, s * 3.5], [2.35, 4.1, 0], [-2.35, 4.1, 0], TILE, TILES, [0, 0, 0]); for (const x of [-2.28, 2.28]) m.bar([x, 2.74, s * 3.5], [x, 4.03, 0], .14, pale); m.box(s * .88 - .84, s * .88 + .84, .1, 2.35, 3.1, 3.15, pale); for (let i = 0; i < 14; i++) m.box(s * .88 - .74, s * .88 + .74, .25 + i * .145, .32 + i * .145, 3.15, 3.18, [.50, .50, .47]); }
  m.bar([-2.35, 4.1, 0], [2.35, 4.1, 0], .18, TILE); m.box(-1.85, 1.85, 1.95, 2.55, -3.16, -3.1, pale); for (let i = 0; i < 5; i++) m.box(-1.8, 1.8, 2.0 + i * .11, 2.05 + i * .11, -3.2, -3.15, [.45, .43, .38]);
  m.board([-.75, 1.6, 3.2], .42, .42, (c, w, h) => { c.fillStyle = '#f4f4ee'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c81c'; c.strokeStyle = '#111'; c.lineWidth = w * .05; c.beginPath(); c.moveTo(w / 2, h * .1); c.lineTo(w * .92, h * .85); c.lineTo(w * .08, h * .85); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#111'; c.beginPath(); c.moveTo(w * .56, h * .3); c.lineTo(w * .4, h * .6); c.lineTo(w * .5, h * .6); c.lineTo(w * .45, h * .8); c.lineTo(w * .62, h * .52); c.lineTo(w * .52, h * .52); c.fill(); }, null);

  // the park: ways of paving stones, a round place with benches
  const stone = [.47, .47, .48], slab = [.52, .50, .45]; way(m, [[-251.6, -519.4], [-256.5, -522.5], [-261.2, -525.6], [-265, -531.4], [-268, -536.9], [-264.6, -542.8], [-260.6, -548.7]], 2.7, slab, CUT, .1); way(m, [[-262.6, -526.2], [-264.6, -525.7], [-267.6, -526.8], [-270.6, -528.8]], 2, stone, CUT, .14);
  const ring = []; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; ring.push([-275.2 + Math.cos(a) * 4.3, -534 + Math.sin(a) * 7.9]); } way(m, ring, 1.6, stone, CUT, .1, true); way(m, [[-275.4, -526.6], [-274.4, -521], [-273.6, -516], [-272.8, -513]], 1.8, stone, CUT, .14); way(m, [[-274.6, -522], [-272.8, -521.8]], 1.9, stone, CUT, .15); way(m, [[-275, -541.6], [-273.4, -546], [-272.9, -551]], 1.7, stone, CUT, .14);
  { m.F = { o: [0, 0, 0], a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, -1] }; const C = [-271.6, -508.7], q = (i, k) => { const a = i / 32 * 6.283, x = C[0] + Math.cos(a) * k, y = C[1] + Math.sin(a) * k; return [x, m.land(x, -y) + .105, y]; }; for (let i = 0; i < 32; i++) { for (let k = 0; k < 6; k++) m.quad(q(i, k), q(i + 1, k), q(i + 1, k + 1), q(i, k + 1), stone, CUT); const e = (j, k, u) => { const p = q(j, k); p[1] += u; return p; }; m.quad(e(i, 6, .03), e(i + 1, 6, .03), e(i + 1, 6.12, .03), e(i, 6.12, .03), CONC); m.quad(e(i, 6.12, .03), e(i + 1, 6.12, .03), e(i + 1, 6.12, -.2), e(i, 6.12, -.2), CONC, 0, e(i, 0, 0)); } }
  bench(m, -267.2, -511.2, 300); bench(m, -266.9, -507, 255); bench(m, -269.6, -513.2, 335); bench(m, -276.6, -506.6, 110); bench(m, -280.9, -531, 90, IRON); bench(m, -279.4, -541.6, 60, IRON); bench(m, -277.8, -524.4, 160, IRON);
  streetlamp(m, -268.2, -514.6, 320); streetlamp(m, -266, -502.6, 230); streetlamp(m, -269.4, -525.6, 235); streetlamp(m, -281.4, -543, 60);
  for (const [x, y] of [[-280.7, -535.6], [-267.6, -513.3]]) { m.at(x, y, 90, .03); m.solid(.3); m.box(-.3, .3, -.1, .04, -.3, .3, CONC); m.post(0, 0, .5, .03, IRON); m.turn(0, 0, [[.17, .45], [.2, 1.0], [.17, 1.0], [.15, .8], [0, .75]], [.03, .035, .05], 0, 12); m.turn(0, 0, [[.205, .92], [.21, 1.01], [.17, 1.02]], [.05, .20, .48], 0, 12); }
  // the drinking fountain
  m.at(-271.6, -521.8, 262, .1); m.solid(.8); m.box(-.75, .75, -.3, 1.0, -.45, .55, [.68, .67, .63]); m.box(-.8, .8, 1.0, 1.07, -.05, .62, [.30, .27, .24]); m.box(-.62, .62, 1.0, 1.55, -.45, -.1, [.68, .67, .63]); for (const z of [-.45, -.1]) m.quad([-.62, 1.55, z], [.62, 1.55, z], [0, 2.05, z], [0, 2.05, z], [.68, .67, .63], 0, [0, 1.5, -.27]); for (const s of [-1, 1]) m.quad([s * .66, 1.52, -.48], [s * .66, 1.52, -.07], [0, 2.09, -.07], [0, 2.09, -.48], [.68, .67, .63], 0, [0, 1, -.27]); m.box(-.45, .45, 1.03, 1.075, .05, .5, [.10, .10, .11]); m.bar([0, 1.35, -.1], [0, 1.35, .08], .035, STEEL); m.bar([0, 1.35, .08], [0, 1.27, .08], .03, STEEL);
  // swings and the slide
  m.at(-275.3, -537.6, 100, .04); { const h = 2.3, w = 1.65; for (const s of [-1, 1]) { m.solid(.3, s * w, .85); m.solid(.3, s * w, -.85); for (const z of [-1, 1]) m.bar([s * w * 1.08, -.1, z * .95], [s * w, h, 0], .09, [.62, .65, .68]); m.with({ ...m.F, a: m.F.c, c: m.F.a }, () => { for (let k = 0; k < 14; k++) { const p = i => [Math.cos(i * .4488) * .25, h + Math.sin(i * .4488) * .25, s * (w + .04)]; m.quad([0, h, s * (w + .04)], p(k), p(k + 1), [0, h, s * (w + .04)], [.55, .60, .66], 0, [0, h, 0]); } }); } m.bar([-w, h, 0], [w, h, 0], .1, [.62, .65, .68]); for (const x of [-.75, .75]) { for (const s of [-.2, .2]) m.bar([x + s, .48, 0], [x + s, h, 0], .018, IRON); m.box(x - .25, x + .25, .44, .49, -.1, .1, IRON); } }
  m.at(-275.6, -530, 190, .04); { const red = [.50, .06, .04], side = (x, a, b) => m.quad([x, a[0], a[1]], [x, b[0], b[1]], [x, b[0] + .2, b[1]], [x, a[0] + .2, a[1]], red, 0, [0, 1, 0]), L = [[1.55, -.6], [1.3, -.25], [.45, .95], [.25, 1.35], [.2, 1.85]]; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i]; m.quad([-.24, a[0], a[1]], [.24, a[0], a[1]], [.24, b[0], b[1]], [-.24, b[0], b[1]], [.60, .60, .60], 0, [0, -3, 0]); for (const x of [-.25, -.31, .25, .31]) side(x, a, b); for (const s of [-1, 1]) m.quad([s * .25, a[0] + .2, a[1]], [s * .31, a[0] + .2, a[1]], [s * .31, b[0] + .2, b[1]], [s * .25, b[0] + .2, b[1]], red); }
    for (const x of [-.36, .36]) { for (const z of [-.65, -1.2]) m.bar([x, -.1, z - (z < -1 ? 0 : 0)], [x, z < -1 ? 2.35 : 2.15, z], .06, [.10, .13, .13]); m.box(x - .02, x + .02, 1.6, 2.4, -1.15, -.55, [.20, .09, .05]); m.bar([x * .8, 0, -1.95], [x * .8, 1.5, -1.25], .05, [.10, .13, .13]); m.bar([x, .7, -1.85], [x, 2.35, -1.2], .035, [.10, .13, .13]); } m.box(-.36, .36, 1.5, 1.56, -1.25, -.55, IRON); for (let i = 1; i < 6; i++) m.box(-.29, .29, i * .25, i * .25 + .03, -1.97 + i * .118, -1.87 + i * .118, [.10, .13, .13]); m.box(.38, .41, 1.65, 2.3, -1.1, -.6, [.55, .58, .62]); m.solid(.6, 0, -.9); m.solid(.4, 0, .3); m.solid(.35, 0, 1.2); }
  // walls, fence, the two posts at the way in, the green shed
  low(m, [[-262.3, -523.9], [-253.4, -518.3], [-254.6, -517.9]], .55); low(m, [[-256.4, -512.6], [-260.6, -501.8]], .45); low(m, [[-265.6, -527.6], [-267.6, -530.9], [-269.2, -534.2]], .5); low(m, [[-284.5, -503], [-284.3, -518], [-283.2, -526], [-283, -541], [-279, -549]], .45, 1.2);
  for (const [x, y] of [[-252.2, -518.8], [-251.3, -520.4]]) { m.at(x, y); m.solid(.12); m.post(0, 0, .95, .055, [.27, .29, .32]); m.turn(0, 0, [[.055, .95], [.04, .99], [0, 1]], [.27, .29, .32], 0, 8); m.turn(0, 0, [[.058, .84], [.058, .93]], [.80, .16, .05], 0, 8); }
  m.at(-282.4, -505.4, 100); m.solid(1.2); m.box(-1.4, 1.4, -.2, 1.9, -1, 1, [.03, .24, .20]); m.box(-1.5, 1.5, 1.9, 1.98, -1.1, 1.1, [.04, .20, .17]);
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
      if(k==12){ vec2 q=vW.xz; float a=noise(q*.22), b=.5*noise(mat2(.8,.6,-.6,.8)*q*1.3+9.)+.5*noise(mat2(.54,-.84,.84,.54)*q*3.1), d=h21(floor(q*14.)); c=mix(c,c*vec3(1.5,1.22,1.2),smoothstep(.35,.75,a)); c*=mix(.95,.72+.45*b,.35+.65*near)+.22*(d-.5)*near; c=mix(c,vec3(.24,.19,.11),smoothstep(.62,.9,noise(mat2(.6,.8,-.8,.6)*q*.31+31.)*.7+.3*b)*(.2+.3*near)); }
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
