// © 2026 Marios S. Kyriakou. All rights reserved.
// Inside the chapel of Panagia (Zoodochos Pigi), after a video of 2026: the icon screen, the icon under its red curtain, the lamps in the oil and the candles in the sand.
export const TOP = 5.35;
const SPRING = 3.55, SCREEN = -2.1; // where the vault begins, and the icon screen
const WALL = [.79, .73, .64], WOOD = [.27, .14, .075], PINE = [.52, .32, .16], GOLD = [.62, .42, .13], WHITE = [.80, .78, .73], FLOOR = [.47, .43, .36], FLAME = [1, .62, .22];
// places in city/panagia.jpg, in points of 1024
const ICON = { panagia: [0, 0, 330, 500], pantel: [334, 0, 200, 260], nikolas: [538, 0, 240, 320], dimitris: [782, 0, 240, 370], george: [334, 264, 200, 236], u1: [0, 504, 110, 170], u2: [114, 504, 110, 170], u3: [228, 504, 110, 170], u4: [342, 504, 110, 170], u5: [456, 504, 110, 170], u6: [570, 504, 110, 170], u7: [684, 504, 110, 170], u8: [798, 504, 110, 170], l1: [0, 678, 120, 300], l2: [124, 678, 120, 300], l3: [248, 678, 120, 300], l4: [372, 678, 120, 300], l5: [496, 678, 120, 300], l6: [620, 678, 120, 300] };
const SIDES = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [0, 0, 1], [1, 0, 0]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [0, 1, 0], [1, 0, 0]]];

// o: Inside; FRAG: how the rooms are painted. Leaves o.mesh, o.sign (the icons), o.bag (the candles one lights), r.solid and r.seats
export function church(o, r, FRAG) {
  let P = [], N = [], C = [], K = []; const W = r.w / 2, D = r.d / 2, pics = { P: [], N: [], T: [] }; r.seats = []; r.stand = [-1.2, 1];
  const box = (x, y, z, w, h, d, c, k = 0, turn = 0) => {
    const a = Math.cos(turn), b = Math.sin(turn), size = [w, h, d];
    for (const [n, u, v] of SIDES) for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
      const p = [0, 1, 2].map(i => (n[i] + u[i] * s + v[i] * t) * size[i] / 2); P.push(x + a * p[0] - b * p[2], y + p[1], z + b * p[0] + a * p[2]); N.push(a * n[0] - b * n[2], n[1], b * n[0] + a * n[2]); C.push(...c); K.push(k);
    }
  };
  const pot = (x, y, z, line, c, k = 0, m = 14) => {
    for (let i = 1; i < line.length; i++) for (let j = 0; j < m; j++) for (const [e, f] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) {
      const [q, h] = line[i - 1 + e], g = (j + f) / m * 6.2832, dq = line[i][0] - line[i - 1][0], dh = line[i][1] - line[i - 1][1], l = Math.hypot(dq, dh) || 1;
      P.push(x + Math.cos(g) * q, y + h, z + Math.sin(g) * q); N.push(Math.cos(g) * dh / l, -dq / l, Math.sin(g) * dh / l); C.push(...c); K.push(k);
    }
  };
  const flame = (x, y, z, s = 1) => pot(x, y, z, [[.001, 0], [.011 * s, .018 * s], [.001, .06 * s]], FLAME, 5, 6);
  const candle = (x, y, z, h = .2) => { pot(x, y, z, [[.008, 0], [.008, h], [.001, h]], [.72, .55, .25], 0, 6); flame(x, y + h, z); };
  // a picture, its middle and where it looks: n = [x, z]
  const icon = (name, x, y, z, w, h, n = [0, 1], frame = null) => {
    if (frame) box(x - n[0] * .012, y, z - n[1] * .012, n[0] ? .024 : w + .07, h + .07, n[0] ? w + .07 : .024, frame, 2);
    const [u, v, uw, vh] = ICON[name].map(q => q / 1024), X = n[1], Z = -n[0], up = .012;
    for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { pics.P.push(x + X * s * w / 2 + n[0] * up, y + t * h / 2, z + Z * s * w / 2 + n[1] * up); pics.N.push(n[0], 0, n[1]); pics.T.push(u + uw * (s + 1) / 2, 1 - v - vh * (1 - t) / 2); }
  };

  // floor, walls, the vault with its arches
  box(0, -.05, 0, r.w, .1, r.d, FLOOR, 8);
  for (const s of [-1, 1]) { box(s * (W + .05), SPRING / 2, 0, .1, SPRING, r.d, WALL, 3); box(s * (W - .03), SPRING + .03, 0, .1, .07, r.d, WHITE); }
  box(0, TOP / 2, D + .05, r.w, TOP + .2, .1, WALL, 3); box(0, TOP / 2, -D - .05, r.w, TOP + .2, .1, [.60, .66, .76], 3);
  const M = 20, arch = i => { const a = Math.PI * i / M; return [Math.cos(a) * W, SPRING + Math.sin(a) * (TOP - SPRING), -Math.cos(a), -Math.sin(a)]; };
  const strip = (z0, z1, drop, c) => { for (let i = 0; i < M; i++) for (const [e, z] of [[0, z0], [1, z0], [1, z1], [0, z0], [1, z1], [0, z1]]) { const [x, y, nx, ny] = arch(i + e); P.push(x + nx * drop, y + ny * drop, z); N.push(nx, ny, 0); C.push(...c); K.push(3); } };
  strip(-D, D, 0, WALL); for (const z of [-.1, 2.6]) { strip(z - .17, z + .17, .09, [.66, .40, .25]); for (const s of [-1, 1]) box(s * (W - .03), SPRING / 2, z, .1, SPRING, .34, [.66, .40, .25], 3); }
  // the door behind, a window in each side
  box(0, 1.15, D - .02, 1.25, 2.3, .07, WOOD, 6); box(.46, 1.05, D - .07, .04, .16, .05, GOLD); box(0, 3.3, D - .02, .9, .7, .05, WOOD, 2); box(0, 3.3, D - .05, .78, .58, .02, [1, 1, 1], 7);
  box(W - .01, 1.95, 3.55, .05, 1.1, .8, WOOD, 2); box(W - .04, 1.95, 3.55, .02, .96, .66, [1, 1, 1], 7);

  // ---- the icon screen on its two steps
  const z = SCREEN, y0 = .32, slot = (r.w - .96) / 6, blue = [.10, .30, .85];
  box(0, .08, (z + .95 - D) / 2, r.w, .16, z + .95 + D, FLOOR, 8); box(0, .24, (z + .6 - D) / 2, r.w, .16, z + .6 + D, FLOOR, 8); r.solid = [[-W, -D, W, z + .28]];
  box(0, y0 + 1.6, z - .16, r.w, 3.2, .02, [.13, .06, .03], 2);
  for (let i = 0; i < 6; i++) {
    const x = (i < 3 ? -W + slot * (i + .5) : .48 + slot * (i - 2.5));
    box(x, y0 + .48, z, slot, .96, .12, WOOD, 2); box(x, y0 + .5, z + .065, slot - .2, .7, .02, [.42, .20, .085], 2); box(x, y0 + .5, z + .08, slot - .3, .58, .02, WOOD, 2);
    icon(['l1', 'l2', 'l3', 'l4', 'l5', 'l6'][i], x, y0 + 1.53, z - .05, slot - .14, 1.1); box(x, y0 + 2.26, z, slot, .34, .1, WOOD, 2);
    for (let k = 0; k < 8; k++) { const a = Math.PI * (k + .5) / 8; box(x + Math.cos(a) * (slot / 2 - .09), y0 + 2.08 + Math.sin(a) * .16, z + .055, .1, .035, .035, [.45, .22, .09], 2, 0); }
  }
  for (const x of [-W + .04, -W + slot, -W + 2 * slot, -.48, .48, .48 + slot, .48 + 2 * slot, W - .04]) { box(x, y0 + 1.2, z + .04, .085, 2.4, .13, [.38, .18, .075], 2); for (let k = 0; k < 9; k++) box(x, y0 + 1.05 + k * .13, z + .115, .05, .06, .02, [.46, .23, .1], 2, .7); box(x, y0 + 2.08, z + .06, .13, .07, .16, WOOD, 2); }
  // the royal doors with the blue curtain
  for (let k = 0; k < 14; k++) { const x = -.4 + k * .0615, h = 1.62 + Math.sqrt(Math.max(0, 1 - (x / .44) ** 2)) * .5; box(x, y0 + h / 2 + .1, z - .06 - (k % 2) * .02, .06, h, .02, k % 2 ? blue : [.16, .42, .95]); }
  for (const s of [-1, 1]) { for (let k = 0; k < 4; k++) { const h = .98 + (3 - k) * .055 * (k < 3 ? 1 : 0), x = s * (.06 + k * .11); box(x, y0 + h / 2, z + .03, .108, h, .05, WOOD, 2); } box(s * .22, y0 + .5, z + .062, .28, .66, .02, [.42, .20, .085], 2); }
  const cross = (x, y, z, s, c) => { box(x, y, z, .03 * s, .3 * s, .02 * s, c); box(x, y + .05 * s, z, .2 * s, .03 * s, .02 * s, c); };
  cross(0, y0 + 1.3, z + .04, 1, GOLD); cross(0, y0 + 1.75, z + .01, 1, GOLD);
  box(0, y0 + 2.26, z, .96, .34, .1, WOOD, 2); box(0, y0 + 2.46, z + .05, r.w, .1, .24, [.40, .19, .08], 2);
  for (let k = 0; k < 26; k++) box(-W + .1 + k * (r.w / 26), y0 + 2.38, z + .13, .1, .05, .03, [.48, .24, .1], 2, 0);
  // the row above, in white, and what stands on it
  const n = 8, w = r.w / n; for (let i = 0; i < n; i++) icon('u' + (i + 1), -W + w * (i + .5), y0 + 2.84, z + .03, w - .08, .62); for (let i = 0; i <= n; i++) box(-W + w * i, y0 + 2.84, z + .04, .07, .68, .1, WHITE); box(0, y0 + 2.84, z - .02, r.w, .68, .06, WHITE); box(0, y0 + 3.22, z + .02, r.w, .12, .18, WHITE);
  const by = y0 + 3.28, bz = z - .02, dark = [.05, .035, .03], skin = [.52, .33, .19]; box(0, by + .62, bz, .1, 1.24, .05, dark, 2); box(0, by + .86, bz, .82, .1, .05, dark, 2); box(0, by + .56, bz + .035, .11, .46, .03, skin); box(0, by + .46, bz + .045, .15, .13, .03, WHITE); for (const s of [-1, 1]) box(s * .19, by + .83, bz + .035, .34, .045, .03, skin); pot(0, by + .84, bz + .05, [[.001, 0], [.055, .06], [.001, .13]], skin);
  for (const s of [-1, 1]) { pot(s * .62, by, bz, [[.13, 0], [.12, .35], [.13, .55], [.05, .72], [.001, .72]], s < 0 ? [.23, .04, .06] : [.30, .05, .05]); pot(s * .62, by + .68, bz, [[.001, 0], [.055, .06], [.001, .13]], skin); box(s * .62, by + .75, bz - .05, .2, .2, .01, GOLD, 0); }
  for (const s of [-1, 1]) for (const x of [1.5, 2.2]) candle(s * x, by, bz, .22);

  // ---- before it: a stand with an icon and flowers, a reading desk, stalls along the walls
  const stand = (x, z, name, turn) => {
    box(x, .55, z, .46, 1.1, .4, PINE, 2, turn); box(x, .32, z + .205, .3, .46, .02, WOOD, 2, turn); box(x, .82, z + .205, .28, .36, .02, [.08, .05, .03], 0, turn); pot(x, .66, z + .24, [[.03, 0], [.03, .09], [.02, .12]], GOLD); pot(x, .77, z + .24, [[.02, 0], [.08, .06], [.001, .13]], [.8, .78, .7]);
    box(x, 1.14, z, .62, .05, .5, PINE, 2, turn); icon(name, x, 1.42, z + .05, .38, .46, [0, 1], WOOD); box(x, 1.3, z - .06, .05, .4, .05, PINE, 2); r.solid.push([x - .33, z - .3, x + .33, z + .35]);
  };
  stand(1.12, SCREEN + 1.25, 'pantel', 0); stand(-1.62, SCREEN + 1.25, 'u4', 0);
  const stall = (x, z, s) => { box(x, .5, z, .42, .06, .52, PINE, 2); box(x + s * .2, .85, z, .05, 1.6, .56, PINE, 2); for (const k of [-1, 1]) { box(x, .55, z + k * .28, .46, 1.1, .05, PINE, 2); box(x - s * .02, 1.12, z + k * .28, .52, .06, .1, WOOD, 2); } };
  for (const z of [1.0, 1.62, 2.24]) stall(W - .32, z, 1); r.solid.push([W - .62, .66, W, 2.56]); for (const z of [2.0, 2.62, 3.24]) stall(-W + .32, z, -1); r.solid.push([-W, 1.66, -W + .62, 3.56]);
  // the icon of the Panagia under its curtain, on the right wall, with what people have hung there
  icon('panagia', W - .03, 1.86, -.83, 1.02, 1.55, [-1, 0]); for (const [q, c] of [[-.3, [.7, .4, .1]], [.3, [.42, .2, .08]]]) pot(W - .09, .78, -.83 + q, [[.001, 0], [.035, .05], [.03, .25], [.001, .33]], c);
  icon('dimitris', -W + .03, 1.85, .62, .62, .95, [1, 0]); icon('nikolas', -W + .03, 1.85, -.72, .6, .8, [1, 0]); icon('george', -W + .03, 1.85, 1.42, .56, .66, [1, 0], [.03, .025, .02]); icon('l6', W - .03, 1.9, .55, .42, .9, [-1, 0], WOOD); icon('u5', W - .03, 1.95, 1.7, .5, .75, [-1, 0], WOOD);

  // ---- the round stand with sand: the bowl with the oil, the censer; and a table with candles
  const [sx, sz] = r.stand; r.solid.push([sx - .42, sz - .42, sx + .42, sz + .42]);
  pot(sx, 0, sz, [[.001, .02], [.3, .02], [.26, .07], [.07, .12], [.05, .45], [.12, .52], [.05, .6], [.06, .8], [.3, .88], [.42, .9], [.43, 1.02], [.4, 1.02], [.4, .97]], GOLD, 0, 24); pot(sx, .97, sz, [[.4, 0], [.001, .012]], [.50, .37, .2], 3, 24);
  pot(sx - .08, .98, sz - .06, [[.11, 0], [.2, .035], [.19, .035]], [.33, .44, .33], 0, 20); pot(sx - .08, 1.0, sz - .06, [[.1, 0], [.17, .1], [.18, .11], [.165, .1]], GOLD, 0, 20); pot(sx - .08, 1.085, sz - .06, [[.165, 0], [.001, .001]], [.05, .02, .01], 0, 20);
  for (const [a, b] of [[-.09, -.05], [.02, .06], [.05, -.07]]) flame(sx - .08 + a, 1.095, sz - .06 + b, .8);
  pot(sx + .2, .98, sz + .16, [[.04, 0], [.02, .05], [.065, .09], [.075, .14], [.06, .13], [.001, .11]], [.12, .07, .05]);
  box(sx + .8, .74, sz + .5, .5, .04, .36, GOLD); for (const a of [-1, 1]) for (const b of [-1, 1]) box(sx + .8 + a * .22, .37, sz + .5 + b * .15, .03, .74, .03, GOLD); for (let k = 0; k < 9; k++) box(sx + .64 + k * .035, .775, sz + .5, .014, .014, .28, [.72, .55, .25]); r.solid.push([sx + .52, sz + .3, sx + 1.08, sz + .7]);
  // the chandelier
  const cy = 3.15, cz = 1.35; box(0, (cy + .9 + TOP) / 2, cz, .015, TOP - cy - .9, .015, GOLD);
  pot(0, cy - .12, cz, [[.001, 0], [.05, .06], [.02, .12], [.09, .2], [.04, .32], [.07, .5], [.03, .62], [.05, .8], [.001, 1.05]], GOLD);
  for (const [R, y, m] of [[.52, .12, 12], [.3, .5, 8]]) for (let i = 0; i < m; i++) { const a = i / m * 6.2832, x = Math.cos(a), q = Math.sin(a); for (let k = 1; k < 6; k++) box(x * R * k / 5.5, cy + y - Math.sin(k / 5.5 * Math.PI) * .09, cz + q * R * k / 5.5, R / 5, .02, .02, GOLD, 0, a); pot(x * R, cy + y, cz + q * R, [[.001, -.03], [.035, .01], [.012, .012], [.012, .08], [.001, .08]], GOLD, 0, 6); pot(x * R, cy + y + .08, cz + q * R, [[.001, 0], [.014, .025], [.001, .07]], [1, .78, .45], 5, 6); }

  o.church ??= new o.Mat({ uniforms: { ...o.U }, side: 2, vertexShader: o.md + 'attribute vec3 tint; attribute float made; varying vec3 vW; varying vec3 vN; varying vec3 vC; varying vec3 vP; varying float vK; void main(){ vP=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normal; vC=tint; vK=made; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: o.pd + FRAG.replace('if(k==1)', 'if(k==8){ vec2 c=q*42.; float f=smoothstep(.55,.15,px*42.); a*=mix(.86,mix(.42,1.12,step(.4,h21(floor(c+.6*noise(q*3.))))),f); }\n  if(k==1)').replace('lit(a,N,vW,1.)', 'lit(a,N,vW,1.)*1.5') });
  const add = (parts, mat) => { const g = new o.Geo(); for (const [k, v, n] of parts) g.setAttribute(k, new o.Attr(new Float32Array(v), n)); const m = new o.Mesh(g, mat); m.position.set(r.x, r.y, r.z); m.frustumCulled = false; m.renderOrder = 8; o.en.scene.add(m); return m; };
  const solid = () => add([['position', P, 3], ['normal', N, 3], ['tint', C, 3], ['made', K, 1]], o.church);
  o.mesh = solid(); P = []; N = []; C = []; K = [];
  const spots = 24; for (let i = 0; i < spots; i++) { const a = i * 2.4 + .9, q = .25 + .11 * ((i * 7) % 5) / 5; candle(sx + Math.cos(a) * q, .975, sz + Math.sin(a) * q, .17 + .05 * ((i * 3) % 4) / 4); }
  o.bag = solid(); const each = P.length / 3 / spots; r.lit = 0; o.bag.geometry.setDrawRange(0, 0); r.light = () => { r.lit = Math.min(spots, r.lit + 1); o.bag.geometry.setDrawRange(0, each * r.lit); };
  const img = new Image(), t = new o.Tex(img); t.colorSpace = o.srgb; t.anisotropy = 4; img.onload = () => { t.needsUpdate = true; }; img.src = './city/panagia.jpg?v=' + o.en.city.version;
  o.sign = add([['position', pics.P, 3], ['normal', pics.N, 3], ['uv', pics.T, 2]], new o.Mat({ uniforms: { ...o.U, t: { value: t } }, side: 2, vertexShader: o.md + 'varying vec2 vU; varying vec3 vW,vN; void main(){ vU=uv; vN=normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: o.pd + 'uniform sampler2D t; varying vec2 vU; varying vec3 vW,vN; void main(){ vec3 a=texture2D(t,vU).rgb; gl_FragColor=vec4(lit(mix(vec3(dot(a,vec3(.3,.6,.1))),a,.8),normalize(vN),vW,1.)*1.45+a*.3+.004,1.); }' }));
}
