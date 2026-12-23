// © 2026 Marios S. Kyriakou. All rights reserved.
// Agios Efimianos: the stone chapel with its dome, the hall under its terrace, the paved court and the wall along the road, after photographs.
// Metres of the map: x to the east, z to the south. The ground of the map is smoother than the real one, so the terrace is a little lower than it is.
const FRONT = 2153.8, TOP = 357.1; // the arches of the hall, the floor of the terrace
const TERRACE = [[861, FRONT], [878.3, FRONT], [882.6, 2157.5], [882.6, 2169], [879.5, 2171.2], [864.5, 2171.2], [861.6, 2167], [861, 2160]];
const COURT = [860.6, 2144.6, 883, FRONT];
const WALL = [[846.2, 2135], [848.2, 2150], [852.4, 2160], [856.6, 2168.2], null, [858.2, 2171.4], [861.6, 2181], [864, 2191]]; // null: the gate
const STONE = [.60, .51, .36], PALE = [.66, .60, .49], TILE = [.47, .25, .15], WOOD = [.045, .035, .03], WHITE = [.78, .78, .76], SAIL = [.66, .57, .41], PAVE = [.55, .52, .46], DARK = [.05, .045, .04];

export class Chapel {
  constructor(o) { Object.assign(this, o); this.build(); } // en, U, md, pd, Mesh, Geo, Attr, Mat

  // four corners in turn; how: 0 plain, 1 cut stone, 2 roof tiles, 3 crazy paving; out: a point on the inner side
  quad(a, b, c, d, col, how = 0, out = null, uv = null) {
    const s = [0, 1, 2].map(i => c[i] - a[i]), t = [0, 1, 2].map(i => d[i] - b[i]);
    let n = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]]; const l = Math.hypot(...n) || 1; n = n.map(v => v / l);
    if (out ? (a[0] + c[0] - 2 * out[0]) * n[0] + (a[1] + c[1] - 2 * out[1]) * n[1] + (a[2] + c[2] - 2 * out[2]) * n[2] < 0 : n[1] < 0) n = n.map(v => -v);
    // along the wall and up; on a roof along the ridge and down the slope
    const h = Math.hypot(n[0], n[2]), e = h > .05 ? [-n[2] / h, 0, n[0] / h] : [1, 0, 0], g = [e[1] * n[2] - e[2] * n[1], e[2] * n[0] - e[0] * n[2], e[0] * n[1] - e[1] * n[0]];
    const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], at = [a, b, c, d];
    for (const k of [0, 1, 2, 0, 2, 3]) { this.P.push(...at[k]); this.N.push(...n); this.C.push(...col, how); this.T.push(...(uv ? uv[k] : [dot(at[k], e) % 1000, dot(at[k], g) % 1000])); }
  }
  box(x0, x1, y0, y1, z0, z1, col, how = 0, lid = col, lidHow = 0) {
    const m = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2];
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], col, how, m); this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], col, how, m);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], col, how, m); this.quad([x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], col, how, m);
    this.quad([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], lid, lidHow, m);
  }
  // a beam between two points
  bar(a, b, w, h, col, how = 0) {
    const dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1, u = -dz / l * w / 2, v = dx / l * w / 2, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    const p = (q, s, y) => [q[0] + u * s, q[1] + y, q[2] + v * s], H = h / 2;
    this.quad(p(a, 1, -H), p(b, 1, -H), p(b, 1, H), p(a, 1, H), col, how, m); this.quad(p(a, -1, -H), p(b, -1, -H), p(b, -1, H), p(a, -1, H), col, how, m);
    this.quad(p(a, -1, H), p(b, -1, H), p(b, 1, H), p(a, 1, H), col, how, m); this.quad(p(a, -1, -H), p(b, -1, -H), p(b, 1, -H), p(a, 1, -H), col, how, m);
    this.quad(p(a, -1, -H), p(a, 1, -H), p(a, 1, H), p(a, -1, H), col, how, m); this.quad(p(b, -1, -H), p(b, 1, -H), p(b, 1, H), p(b, -1, H), col, how, m);
  }
  // a ring of a turned shape, from one radius and height to the next
  turn(x, z, r0, y0, r1, y1, col, how = 0, from = 0, to = 2 * Math.PI, n = 28) {
    for (let i = 0; i < n; i++) {
      const f = from + (to - from) * i / n, g = from + (to - from) * (i + 1) / n, r = Math.max(r0, r1), q = (a, R, y) => [x + Math.cos(a) * R, y, z + Math.sin(a) * R], s = Math.hypot(r1 - r0, y1 - y0);
      this.quad(q(f, r0, y0), q(g, r0, y0), q(g, r1, y1), q(f, r1, y1), col, how, [x, Math.min(y0, y1) - (Math.abs(y1 - y0) < r ? 1 : 0), z], [[f * r, y0], [g * r, y0], [g * r, y0 + s], [f * r, y0 + s]]);
    }
  }
  // an arm of the cross: walls, two gables and a tiled roof with a pale edge; along: 'x' or 'z'
  arm(along, a0, a1, mid, half, y0, eave, ridge) {
    const p = (a, b, y) => along === 'x' ? [a, y, mid + b] : [mid + b, y, a], m = p((a0 + a1) / 2, 0, (y0 + eave) / 2), slope = (ridge - eave) / half, o = .16;
    for (const s of [-1, 1]) {
      this.quad(p(a0, half * s, y0), p(a1, half * s, y0), p(a1, half * s, eave), p(a0, half * s, eave), STONE, 1, m);
      this.quad(p(a0 - o, (half + o) * s, eave - slope * o + .1), p(a1 + o, (half + o) * s, eave - slope * o + .1), p(a1 + o, 0, ridge + .1), p(a0 - o, 0, ridge + .1), TILE, 2, m);
    }
    for (const [a, s] of [[a0, -1], [a1, 1]]) {
      this.quad(p(a, -half, y0), p(a, half, y0), p(a, half, eave), p(a, -half, eave), STONE, 1, m);
      this.quad(p(a, -half, eave), p(a, half, eave), p(a, 0, ridge), p(a, 0, ridge), STONE, 1, m);
      for (const k of [-1, 1]) this.quad(p(a + s * o, (half + o) * k, eave - slope * o - .1), p(a + s * o, 0, ridge - .1), p(a + s * o, 0, ridge + .12), p(a + s * o, (half + o) * k, eave - slope * o + .12), PALE, 0, m);
    }
  }
  // a wall that looks north with pointed openings [middle, half width, spring, top of the arch], and what is seen through them
  arches(x0, x1, z, y0, y1, doors) {
    const m = [(x0 + x1) / 2, y0, z + 5], back = z + 2.3; let x = x0;
    const face = (a, b, lo0, lo1) => this.quad([a, lo0, z], [b, lo1, z], [b, y1, z], [a, y1, z], STONE, 1, m);
    for (const [c, w, spring, top] of doors) {
      face(x, c - w, y0, y0); const N = 14, line = []; // two circles that meet at the top
      const R = (w * w + (top - spring) ** 2) / (2 * w);
      for (let i = 0; i <= N; i++) { const t = -w + 2 * w * i / N, k = R - w + Math.abs(t); line.push([c + t, y0 + spring + Math.sqrt(Math.max(0, R * R - k * k))]); }
      for (let i = 0; i < N; i++) {
        const [a, ya] = line[i], [b, yb] = line[i + 1]; face(a, b, ya, yb);
        this.quad([a, ya, z], [b, yb, z], [b, yb, z + .4], [a, ya, z + .4], PALE, 0, [c, y0 + 9, z]);
        const e = (q, y) => { const dx = q - c, dy = y - (y0 + spring) + .4, l = Math.hypot(dx, dy) || 1; return [q + dx / l * .16, y + dy / l * .16, z - .03]; };
        this.quad([a, ya, z - .03], [b, yb, z - .03], e(b, yb), e(a, ya), PALE, 0, m);
      }
      for (const s of [-1, 1]) this.quad([c + s * w, y0 - .5, z], [c + s * w, y0 - .5, z + .4], [c + s * w, y0 + spring, z + .4], [c + s * w, y0 + spring, z], PALE, 0, [c + s * 9, y0, z]);
      x = c + w;
    }
    face(x, x1, y0, y0);
    this.quad([x0 + .3, y0 - .5, back], [x1 - .3, y0 - .5, back], [x1 - .3, y1, back], [x0 + .3, y1, back], [.30, .27, .22], 0, [m[0], y0, back + 5]);
    this.quad([x0, y0 + .02, z], [x1, y0 + .02, z], [x1, y0 + .02, back], [x0, y0 + .02, back], PAVE, 3);
  }
  // pillars with a cap and dark round beams between them
  rail(a, b, y, n, low = 0) {
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, g = y(x, z);
      this.box(x - .22, x + .22, g - .4, g + 1.12, z - .22, z + .22, STONE, 1); this.box(x - .29, x + .29, g + 1.12, g + 1.2, z - .29, z + .29, [.36, .34, .31]);
      if (!i) continue;
      const s = (i - 1) / n, X = a[0] + (b[0] - a[0]) * s, Z = a[1] + (b[1] - a[1]) * s, G = y(X, Z);
      if (low) { this.bar([X, G + low / 2 - .3, Z], [x, g + low / 2 - .3, z], .3, low + .6, STONE, 1); this.bar([X, G + low + .03, Z], [x, g + low + .03, z], .4, .07, [.36, .34, .31]); }
      for (const h of low ? [.86] : [.48, .92]) this.bar([X, G + h, Z], [x, g + h, z], .13, .13, WOOD);
    }
  }
  build() {
    const { en, U } = this, land = (x, z) => en.city.land(x, z); this.P = []; this.N = []; this.C = []; this.T = [];
    // the terrace: its floor in slices from west to east, and the wall that holds it
    const inside = [870.5, TOP - 1, 2162.5];
    for (let i = 0; i < TERRACE.length; i++) {
      const [x, z] = TERRACE[i], [X, Z] = TERRACE[(i + 1) % TERRACE.length], n = Math.max(1, Math.round(Math.hypot(X - x, Z - z) / 2));
      if (i) for (let k = 0; k < n; k++) { const a = [x + (X - x) * k / n, z + (Z - z) * k / n], b = [x + (X - x) * (k + 1) / n, z + (Z - z) * (k + 1) / n]; this.quad([a[0], land(...a) - .5, a[1]], [b[0], land(...b) - .5, b[1]], [b[0], TOP, b[1]], [a[0], TOP, a[1]], STONE, 1, inside); }
      this.quad([870.5, TOP, 2162.5], [x, TOP, z], [X, TOP, Z], [X, TOP, Z], PAVE, 3);
    }
    // the hall: four wide arches and a narrow door at the west end
    const floor = Math.max(land(861, FRONT), land(870, FRONT), land(878.3, FRONT)) + .05;
    this.arches(861, 878.3, FRONT, floor, TOP - .02, [[862.6, .62, 1.15, 2.05], [866, 1.25, .9, 2.1], [869.5, 1.25, .9, 2.1], [873, 1.25, .9, 2.1], [876.5, 1.25, .9, 2.1]]);
    // the court, laid on the ground
    for (let x = COURT[0]; x < COURT[2] - .1; x += 1.6) for (let z = COURT[1]; z < COURT[3] - .1; z += 1.533) { const p = (a, b) => [a, land(a, b) + .07, b]; this.quad(p(x, z), p(x + 1.6, z), p(x + 1.6, z + 1.533), p(x, z + 1.533), PAVE, 3); }
    const top = () => TOP;
    this.rail([861.25, FRONT + .25], [878.1, FRONT + .25], top, 6); this.rail([878.1, FRONT + .25], [882.3, 2157.6], top, 2); this.rail([882.3, 2157.6], [882.3, 2168.9], top, 4); this.rail([861.25, FRONT + .25], [861.3, 2160], top, 2);
    this.quad([860.96, TOP - 1.35, 2160.4], [861.36, TOP - 1.35, 2164.6], [861.36, TOP - .15, 2164.6], [860.96, TOP - .15, 2160.4], WOOD, 0, inside); // the board with the name
    // the way up from the gate, by steps
    { const a = [857.6, 2169.9], b = [863.2, 2167.6], n = 8, lo = land(...a); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, y = lo + (TOP - lo) * (i + 1) / n - .01; this.box(x - .45, x + .45, y - 1.4, y, z - 1.15, z + 1.15, PALE, 0, PAVE, 3); } }

    // ---- the chapel: its door to the west, the apse to the east
    const Y = TOP, cx = 871.75, cz = 2164.95;
    this.box(867.95, 875.3, Y, Y + 3.4, cz - 2.62, cz + 2.62, STONE, 1, PALE); this.box(867.83, 875.42, Y + 3.4, Y + 3.52, cz - 2.74, cz + 2.74, PALE);
    this.arm('x', 867.75, 875.5, cz, 2.12, Y, Y + 4.05, Y + 5.2); this.arm('z', cz - 3.02, cz + 3.02, cx, 2.12, Y, Y + 4.05, Y + 5.2);
    this.box(cx - 2.12, cx + 2.12, Y + 3.9, Y + 5.95, cz - 2.12, cz + 2.12, STONE, 1, PALE); this.box(cx - 2.2, cx + 2.2, Y + 5.95, Y + 6.05, cz - 2.2, cz + 2.2, PALE);
    this.turn(cx, cz, 1.92, Y + 6, 1.92, Y + 7.75, STONE, 1); this.turn(cx, cz, 1.92, Y + 7.7, 2.14, Y + 7.76, TILE); this.turn(cx, cz, 2.14, Y + 7.76, 2.1, Y + 7.9, TILE);
    const dome = i => [2.1 * Math.cos(i / 7 * Math.PI / 2), Y + 7.9 + 1.35 * Math.sin(i / 7 * Math.PI / 2)];
    for (let i = 0; i < 7; i++) this.turn(cx, cz, ...dome(i), ...dome(i + 1), TILE, 2);
    for (let i = 0; i < 8; i++) { const f = (i + .5) * Math.PI / 4, q = (s, y) => [cx + Math.cos(f) * 1.95 - Math.sin(f) * s, y, cz + Math.sin(f) * 1.95 + Math.cos(f) * s]; this.quad(q(-.13, Y + 6.45), q(.13, Y + 6.45), q(.13, Y + 7.35), q(-.13, Y + 7.35), DARK, 0, [cx, Y + 7, cz]); }
    this.box(cx - .16, cx + .16, Y + 9.2, Y + 9.42, cz - .16, cz + .16, WHITE); this.box(cx - .06, cx + .06, Y + 9.4, Y + 10.35, cz - .06, cz + .06, WHITE); this.box(cx - .055, cx + .055, Y + 9.88, Y + 10, cz - .32, cz + .32, WHITE);
    this.turn(875.45, cz, 1.75, Y, 1.75, Y + 3.2, STONE, 1, -Math.PI / 2, Math.PI / 2, 14); this.turn(875.45, cz, 1.92, Y + 3.15, .02, Y + 4.05, TILE, 2, -Math.PI / 2, Math.PI / 2, 14);
    // door, its blind arch and its step; a slim window in each side and in the apse
    const w = 867.72, face = (z0, z1, y0, y1, col, d = 0) => this.quad([w - d, y0, z0], [w - d, y0, z1], [w - d, y1, z1], [w - d, y1, z0], col, 0, [cx, Y, cz]);
    face(cz - .56, cz + .56, Y, Y + 2.15, DARK, .01); face(cz - .72, cz + .72, Y + 2.15, Y + 2.3, PALE, .02); this.box(867, 867.75, Y, Y + .14, cz - .85, cz + .85, PALE);
    for (let i = 0; i < 12; i++) { const f = i / 12 * Math.PI, g = (i + 1) / 12 * Math.PI, q = (a, r) => [w - .02, Y + 2.3 + Math.sin(a) * r, cz + Math.cos(a) * r]; this.quad(q(f, .56), q(g, .56), q(g, .78), q(f, .78), [.55, .38, .24], 0, [cx, Y, cz]); }
    for (const s of [-1, 1]) this.quad([cx - .16, Y + 1.9, cz + s * 3.04], [cx + .16, Y + 1.9, cz + s * 3.04], [cx + .16, Y + 3.1, cz + s * 3.04], [cx - .16, Y + 3.1, cz + s * 3.04], DARK, 0, [cx, Y, cz]);
    this.quad([877.22, Y + 1.5, cz - .13], [877.22, Y + 1.5, cz + .13], [877.22, Y + 2.5, cz + .13], [877.22, Y + 2.5, cz - .13], DARK, 0, [cx, Y, cz]);
    // the shades: one beside the door, one along the south side
    const pole = (x, z, y0, y1, r = .035, col = WHITE) => this.turn(x, z, r, y0, r, y1, col, 0, 0, 2 * Math.PI, 6);
    this.quad([867.7, Y + 3.3, cz + .6], [867.7, Y + 2.75, cz + 2.6], [865.1, Y + 2.2, cz + 2.9], [865.4, Y + 2.35, cz + 1.4], SAIL); pole(865.1, cz + 2.9, Y, Y + 2.25); pole(865.4, cz + 1.4, Y, Y + 2.4);
    this.quad([868.6, Y + 3.2, cz + 2.65], [875.2, Y + 3.2, cz + 2.65], [875.4, Y + 2.35, 2170.6], [868.4, Y + 2.35, 2170.6], SAIL); pole(868.4, 2170.6, Y, Y + 2.4); pole(875.4, 2170.6, Y, Y + 2.4);
    // the wall along the road, and the two masts by the gate, one with the flag of Greece
    let from = null; for (const p of WALL) { if (p && from) this.rail(from, p, land, Math.max(1, Math.round(Math.hypot(p[0] - from[0], p[1] - from[1]) / 3)), .5); from = p; }
    for (const [x, z] of [[858.6, 2167.3], [860.4, 2172.6]]) { const g = land(x, z); pole(x, z, g - .3, g + 7.5, .05); }
    { const x = 860.4, z = 2172.6, y = land(x, z) + 7.3, B = [.02, .1, .36], W = [.8, .8, .8], h = 1.2 / 9, fy = i => y - i * h, k = .5, q = (a, i) => [x + .05 + a * .8, fy(i) - a * a * .12, z + a * .35 + Math.sin(a * 4) * .08];
      for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { const a = j * .3, b = a + .3, blue = i < 5 && j < 2 ? !(i === 2) : i % 2 === 0; this.quad(q(a, i), q(b, i), q(b, i + 1), q(a, i + 1), blue ? B : W); }
      this.quad(...[[.26, 0], [.34, 0], [.34, 5], [.26, 5]].map(([a, i]) => { const v = q(a, i); v[2] += .015; return v; }), W); this.quad(...[[.26, 0], [.34, 0], [.34, 5], [.26, 5]].map(([a, i]) => { const v = q(a, i); v[2] -= .015; return v; }), W); }

    // ---- to the scene
    const { Geo, Attr, Mat, Mesh, md, pd } = this, g = new Geo();
    g.setAttribute('position', new Attr(this.P, 3)); g.setAttribute('normal', new Attr(this.N, 3)); g.setAttribute('aC', new Attr(this.C, 4)); g.setAttribute('aT', new Attr(this.T, 2));
    const vertexShader = md + 'attribute vec4 aC; attribute vec2 aT; varying vec3 vW,vN; varying vec4 vC; varying vec2 vT; void main(){ vW=position; vN=normal; vC=aC; vT=aT; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }';
    const mesh = new Mesh(g, new Mat({ uniforms: { ...U }, side: 2, vertexShader, fragmentShader: pd + `varying vec3 vW,vN; varying vec4 vC; varying vec2 vT;
      float hs(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      void main(){ vec3 c=vC.rgb; vec2 p=vT; float px=max(length(dFdx(p)),length(dFdy(p))), near=smoothstep(.09,.02,px); int k=int(vC.a+.5);
        if(k==1){ float r=floor(p.y/.21), w=.34+.16*hs(vec2(r,7.)), x=p.x/w+hs(vec2(r,3.)); vec2 f=vec2(fract(x)*w,fract(p.y/.21)*.21), q=min(f,vec2(w,.21)-f); float t=hs(vec2(floor(x),r)); c*=mix(1.,.80+.36*t,smoothstep(.35,.05,px)); c=mix(c,c*vec3(1.08,.93,.80),step(.8,t)*.6); c*=mix(1.,.62,(1.-smoothstep(.006,.020,min(q.x,q.y)))*near); }
        if(k==2){ float s=abs(fract(p.x/.24)-.5)*2.; c*=mix(1.,.55+.62*sqrt(1.-s*s*.85),smoothstep(.16,.04,px)); c*=.86+.28*hs(floor(vec2(p.x/.24,p.y/.38))); }
        if(k==3){ vec2 g=vW.xz/.62, i=floor(g); float a=9., b=9., id=0.; for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ vec2 o=i+vec2(x,y); float d=length(o+.15+.7*vec2(hs(o),hs(o+31.))-g); if(d<a){ b=a; a=d; id=hs(o+5.); } else b=min(b,d); } float e=max(length(dFdx(vW.xz)),length(dFdy(vW.xz))); c*=mix(1.,.86+.24*id,smoothstep(.5,.1,e)); c*=mix(.66,1.,max(smoothstep(.03,.09,b-a),smoothstep(.03,.12,e))); }
        vec3 n=normalize(vN); if(!gl_FrontFacing&&dot(n,cameraPosition-vW)<0.) n=-n; gl_FragColor=vec4(fog(lit(c,n,vW,1.),vW,cameraPosition),1.); }` }));
    mesh.frustumCulled = false; mesh.renderOrder = 7; mesh.matrixAutoUpdate = false; mesh.userData.depth = new Mat({ uniforms: { ...U }, side: 2, vertexShader, fragmentShader: 'void main(){}', colorWrite: false });
    en.scene.add(mesh); en.casters.push(mesh); en.sDirty = true;
    // drawn only from where it can be seen
    en.onFrame.push(() => { const p = en.rig.cam.position; mesh.visible = Math.hypot(p.x - cx, p.z - cz, p.y - TOP) < 3500; });

    // whoever walks there stands on the terrace and climbs the steps
    const X0 = 855, Z0 = 2152, step = .5, W = 60, H = 44, y = new Float32Array(W * H * 3).fill(-1e3), in_ = (x, z) => { let c = false; for (let i = 0, j = TERRACE.length - 1; i < TERRACE.length; j = i++) { const [a, b] = TERRACE[i], [d, e] = TERRACE[j]; if (b > z !== e > z && x < (d - a) * (z - b) / (e - b) + a) c = !c; } return c; };
    for (let i = 0; i < H; i++) for (let j = 0; j < W; j++) {
      const x = X0 + j * step, z = Z0 + i * step, t = ((x - 857.6) * 5.6 - (z - 2169.9) * 2.3) / (5.6 ** 2 + 2.3 ** 2), off = Math.hypot(x - 857.6 - 5.6 * t, z - 2169.9 + 2.3 * t);
      if (in_(x, z)) y[(i * W + j) * 3 + 1] = TOP; else if (t > 0 && t < 1.05 && off < 1.2) y[(i * W + j) * 3 + 1] = land(857.6, 2169.9) + (TOP - land(857.6, 2169.9)) * Math.min(1, t);
      else y[(i * W + j) * 3 + 1] = land(x, z) - .01;
    }
    en.city.raised.push({ x0: X0, n0: -Z0, step, w: W, h: H, y });
    this.P = this.N = this.C = this.T = null;
  }
}
