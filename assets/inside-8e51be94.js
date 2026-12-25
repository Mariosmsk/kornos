import { church, TOP } from './church-ab99988f.js';
// © 2026 Marios S. Kyriakou. All rights reserved.
// How a room of inside.js is made: boxes and turned shapes, each with a colour and what it is made of (0 plain, 1 tiles, 2 wood, 3 plaster, 4 stone, 5 light, 6 boards, 7 window)
// floor, lower wall, upper wall, wood, counter; then how the floor and the lower wall are made
const LOOK = {
  cafe: [[.5, .4, .3], [.16, .28, .3], [.72, .66, .54], [.26, .14, .07], [.2, .1, .05], 1, 6], grill: [[.42, .3, .2], [.5, .42, .32], [.74, .68, .57], [.3, .17, .08], [.24, .09, .05], 1, 4],
  pizza: [[.42, .25, .17], [.3, .1, .07], [.78, .7, .55], [.28, .15, .07], [.12, .2, .11], 1, 6], bakery: [[.56, .48, .38], [.7, .6, .45], [.8, .73, .6], [.42, .26, .12], [.5, .33, .17], 1, 6],
  pharmacy: [[.62, .64, .64], [.72, .76, .74], [.8, .82, .8], [.75, .77, .76], [.14, .36, .24], 1, 3], market: [[.5, .5, .48], [.6, .6, .56], [.76, .74, .68], [.5, .5, .5], [.1, .2, .4], 1, 3],
  pottery: [[.4, .33, .26], [.5, .42, .32], [.74, .68, .57], [.34, .2, .1], [.38, .2, .1], 4, 4],
};
const mix = (n, k) => { const v = Math.sin(n * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const SIDES = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [0, 0, 1], [1, 0, 0]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [0, 1, 0], [1, 0, 0]]];
const FRAG = `varying vec3 vW; varying vec3 vN; varying vec3 vC; varying vec3 vP; varying float vK;
void main(){ int k=int(vK+.5); vec3 N=normalize(vN), a=vC; vec2 q=abs(N.y)>.5?vP.xz:abs(N.x)>.5?vP.zy:vP.xy; float px=length(fwidth(vP)); bool flat_=abs(N.y)>.5;
  if(k==5){ gl_FragColor=vec4(a*2.2,1.); return; }
  if(k==7){ vec3 sky=uSkyCol*1.1+uSunCol*.25+vec3(.01,.015,.03); gl_FragColor=vec4(mix(sky,sky*.55,smoothstep(1.7,1.4,vP.y)),1.); return; }
  if(k==1){ vec2 t=q/.42, c=floor(t), f=abs(fract(t)-.5); float g=smoothstep(.485-px,.497,max(f.x,f.y)); a*=mod(c.x+c.y,2.)<.5?1.:.74; a*=.9+.2*h21(c); a*=.92+.16*noise(q*9.); a=mix(a,vC*.45,g); }
  if(k==2) a*=.72+.5*noise(vec2(q.x*(flat_?3.:22.),q.y*(flat_?30.:3.)));
  if(k==3) a*=.93+.1*noise(q*5.)+.04*noise(q*40.);
  if(k==4){ vec2 t=q/vec2(.5,.26); t.x+=.5*mod(floor(t.y),2.)+.2*h21(vec2(floor(t.y),3.)); vec2 c=floor(t), f=abs(fract(t)-.5); a*=.72+.5*h21(c); a*=.8+.35*noise(q*14.); a=mix(a,vC*.5,smoothstep(.43,.49,max(f.x,f.y*.97))); }
  if(k==6){ float f=abs(fract(q.x/.1)-.5); a*=.9+.15*noise(q*vec2(30.,4.)); a*=1.-.45*smoothstep(.04,.0,f); }
  gl_FragColor=vec4(lit(a,N,vW,1.),1.); }`;

// o: Inside, with the parts of the map it was given; leaves o.mesh, o.sign, o.bag and r.seats, r.solid
function build(o, r, HIGH) {
  let P = [], N = [], C = [], K = []; const [ground, low, high, wood, front, tiles, made] = LOOK[r.kind], W = r.w / 2, D = r.d / 2, { shop, kind } = r; r.solid = []; r.seats = [];
  const box = (x, y, z, w, h, d, c, k = 0, turn = 0) => {
    const a = Math.cos(turn), b = Math.sin(turn), size = [w, h, d];
    for (const [n, u, v] of SIDES) for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
      const p = [0, 1, 2].map(i => (n[i] + u[i] * s + v[i] * t) * size[i] / 2); P.push(x + a * p[0] - b * p[2], y + p[1], z + b * p[0] + a * p[2]); N.push(a * n[0] - b * n[2], n[1], b * n[0] + a * n[2]); C.push(...c); K.push(k);
    }
  };
  const pot = (x, y, z, line, c) => {
    for (let i = 1; i < line.length; i++) for (let j = 0; j < 12; j++) for (const [e, f] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) {
      const [q, h] = line[i - 1 + e], g = (j + f) / 12 * 6.2832, up = (line[i - 1][0] - line[i][0]) / (line[i][1] - line[i - 1][1] || 1e-3), m = Math.hypot(1, up);
      P.push(x + Math.cos(g) * q, y + h, z + Math.sin(g) * q); N.push(Math.cos(g) / m, up / m, Math.sin(g) / m); C.push(...c); K.push(0);
    }
  };
  const jar = (x, y, z, s, c = [.5, .22, .1]) => pot(x, y, z, [[.001, 0], [.06, 0], [.12, .12], [.13, .2], [.09, .3], [.045, .34], [.045, .4], [.06, .43], [.03, .42]].map(([a, b]) => [a * s, b * s]), c);
  const bottle = (x, y, z, c) => pot(x, y, z, [[.001, 0], [.036, 0], [.036, .17], [.013, .22], [.013, .28], [.001, .28]], c);
  // floor, ceiling with beams, four walls in two colours
  box(0, -.05, 0, r.w, .1, r.d, ground, tiles); box(0, HIGH + .05, 0, r.w, .1, r.d, [.74, .71, .64], 3);
  if (!shop || kind === 'pottery') for (let x = -W + .8; x < W; x += 1.5) box(x, HIGH - .08, 0, .14, .16, r.d, wood, 2);
  for (const [x, z, w, d] of [[0, -D - .05, r.w, .1], [0, D + .05, r.w, .1], [-W - .05, 0, .1, r.d], [W + .05, 0, .1, r.d]]) { box(x, .55, z, w, 1.1, d, low, made); box(x, 1.1 + (HIGH - 1.1) / 2, z, w, HIGH - 1.1, d, high, 3); box(x, 1.11, z, w + (w < 1 ? .05 : 0), .05, d + (d < 1 ? .05 : 0), wood, 2); }
  // the door, and windows with the light of the hour
  const gx = W - 1.5; box(gx, 1.1, D - .01, 1.2, 2.2, .06, wood, 2); box(gx, 1.3, D - .045, .86, 1.5, .02, [1, 1, 1], 7); box(gx - .5, 1.05, D - .07, .04, .16, .05, [.6, .5, .25]);
  for (const x of shop ? [-2] : [-3.4, 0]) { box(x, 1.75, D - .01, 1.7, 1.3, .05, wood, 2); for (const s of [-1, 1]) box(x + s * .4, 1.75, D - .04, .72, 1.12, .02, [1, 1, 1], 7); }
  for (const x of [-2.6, 2.6]) for (const z of [-1.8, 1.8]) { box(x, HIGH - .28, z, .02, .4, .02, [.05, .05, .05]); pot(x, HIGH - .72, z, [[.2, 0], [.17, .1], [.05, .25], [.001, .26]], shop ? [.7, .7, .7] : front); box(x, HIGH - .7, z, .13, .05, .13, [1, .85, .6], 5); }
  // the counter, with somebody behind it, and shelves on the wall
  const cz = -D + 1.75, cw = r.w - 2.4; box(-.8, .5, cz, cw, 1, .55, front, shop && kind !== 'pottery' ? 0 : 2); box(-.8, 1.03, cz, cw + .12, .06, .7, wood, 2); r.solid.push([-W, -D, -.8 + cw / 2 + .15, cz + .45]);
  const shelves = (x, z, w, turn, rows, deep = .3) => {
    const a = Math.cos(turn), b = Math.sin(turn), at = (u, v) => [x + a * u - b * v, z + b * u + a * v];
    for (const s of [-1, 1]) { const [p, q] = at(s * w / 2, 0); box(p, 1.15, q, .05, 2.3, deep, wood, 2, turn); }
    for (let k = 0; k < rows; k++) {
      const y = .35 + k * (1.9 / rows); box(x, y, z, w, .04, deep, wood, 2, turn);
      for (let u = -w / 2 + .14, i = 0; u < w / 2 - .1; i++) {
        const q = mix(i + k * 31, r.i + x), [p, s] = at(u, 0), hue = [[.75, .75, .72], [.1, .35, .6], [.6, .12, .08], [.85, .6, .12], [.12, .45, .25]][Math.floor(q * 5)];
        if (kind === 'pottery') { jar(p, y + .02, s, .55 + q * .35, [.42 + q * .16, .18 + q * .07, .08 + q * .03]); u += .28; }
        else if (kind === 'bakery') { pot(p, y + .02, s, [[.001, 0], [.1, .01], [.12, .05], [.08, .1], [.001, .12]], [.5 + q * .16, .28 + q * .1, .1]); u += .27; }
        else if (shop) { const h = .12 + q * .16; box(p, y + .02 + h / 2, s, .1 + q * .05, h, .12, kind === 'pharmacy' && q < .7 ? [.78, .8, .8] : hue, 0, turn); if (kind === 'pharmacy') box(p - b * .062, y + .02 + h / 2, s + a * .062, .07, .03, .004, hue, 0, turn); u += .19; }
        else { bottle(p, y + .02, s, [[.05, .16, .06], [.35, .16, .03], [.5, .5, .45], [.2, .03, .04]][Math.floor(q * 4)]); u += .115 + q * .05; }
      }
    }
  };
  if (shop) { shelves(-.8, -D + .2, cw, 0, 5); shelves(-W + .22, .9, 4, -Math.PI / 2, 4); shelves(W - .22, -.1, 3.2, Math.PI / 2, 4); r.solid.push([-W, -1.2, -W + .45, 3], [W - .45, -1.8, W, 1.6]); }
  else shelves(-3, -D + .2, 3.2, 0, 5);
  // what each kind has of its own
  const steel = [.5, .51, .52];
  if (kind === 'grill') { box(2.1, 1.15, cz, 1.5, .2, .5, steel); box(2.1, 1.26, cz, 1.36, .02, .36, [.9, .22, .04], 5); for (let i = 0; i < 7; i++) { box(1.55 + i * .18, 1.31, cz, .015, .015, .56, steel); box(1.55 + i * .18, 1.315, cz, .05, .05, .34, [.26, .11, .05]); } box(2.1, 2.55, cz - .2, 1.9, .4, 1.1, steel); }
  if (kind === 'pizza') { box(2.3, 1, -D + .5, 2, 2, 1, [.45, .2, .12], 4); box(2.3, 1.35, -D + 1.01, .8, .4, .02, [1, .35, .07], 5); }
  if (kind === 'cafe') { box(1.6, 1.28, cz, .75, .44, .42, steel); box(1.6, 1.16, cz + .22, .6, .05, .06, [.04, .04, .04]); for (let i = 0; i < 5; i++) pot(.5 + i * .12, 1.06, cz, [[.001, 0], [.03, 0], [.04, .06], [.034, .06], [.001, .02]], [.8, .79, .75]); }
  if (kind === 'pharmacy') { box(3, 2.1, -D + .06, .5, .16, .05, [.05, .8, .3], 5); box(3, 2.1, -D + .06, .16, .5, .06, [.05, .8, .3], 5); }
  if (kind === 'pottery') { pot(W - 2.4, 0, 1.4, [[.001, .0], [.22, 0], [.22, .08], [.05, .1], [.05, .6], [.24, .62], [.24, .66], [.001, .66]], wood); jar(W - 2.4, .66, 1.4, 1.1, [.36, .2, .12]); r.solid.push([W - 2.7, 1.1, W - 2.1, 1.7]); }
  if (!shop) {
    // the tables as outside: four chairs each
    for (const [x, z] of [[-3.5, .35], [-.3, .35], [3.1, .35], [-3.5, 3.05], [-.3, 3.05]]) {
      box(x, .73, z, .78, .04, .78, wood, 2); box(x, .36, z, .07, .7, .07, [.06, .05, .05]); box(x, .02, z, .44, .03, .44, [.06, .05, .05]); r.solid.push([x - .36, z - .36, x + .36, z + .36]);
      pot(x, .75, z, [[.001, 0], [.03, 0], [.03, .08], [.018, .1], [.001, .1]], [.75, .74, .7]); box(x + .09, .79, z, .06, .08, .1, [.8, .79, .76]);
      for (let k = 0; k < 4; k++) {
        const n = k * Math.PI / 2, sx = x + Math.sin(n) * .72, sz = z - Math.cos(n) * .72, at = (u, v) => [sx + Math.cos(n) * u + Math.sin(n) * v, sz + Math.sin(n) * u - Math.cos(n) * v], [bx, bz] = at(0, .2);
        r.seats.push([r.x + sx, r.z + sz, n + Math.PI]); box(sx, .44, sz, .42, .035, .42, [.55, .42, .22], 6, n); for (const y of [.62, .76, .9]) box(bx, y, bz, .42, .07, .025, wood, 2, n);
        for (const u of [-.19, .19]) { const [p, q] = at(u, .2), [f, g] = at(u, -.18); box(p, .47, q, .035, .94, .035, wood, 2, n); box(f, .22, g, .035, .44, .035, wood, 2, n); }
      }
    }
    // pictures on the walls, and jars in the corner
    [[-W + .02, 1.9, -1.2], [-W + .02, 1.95, 1.2], [W - .02, 1.9, -.6], [W - .02, 1.95, 1.6]].forEach(([x, y, z], i) => { box(x, y, z, .04, .62, .8, wood, 2); box(x, y, z, .06, .5, .68, [[.35, .45, .4], [.55, .42, .25], [.3, .4, .55], [.5, .5, .42]][i], 3); });
    jar(W - .4, 0, -1.2, 1.5); jar(W - .4, 0, -1.7, 1.05, [.42, .17, .08]);
  }
  o.paint ??= new o.Mat({ uniforms: { ...o.U }, side: 2, vertexShader: o.md + 'attribute vec3 tint; attribute float made; varying vec3 vW; varying vec3 vN; varying vec3 vC; varying vec3 vP; varying float vK; void main(){ vP=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normal; vC=tint; vK=made; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: o.pd + FRAG });
  const add = (parts, mat) => {
    const g = new o.Geo(); for (const [k, v, n] of parts) g.setAttribute(k, new o.Attr(new Float32Array(v), n));
    const m = new o.Mesh(g, mat); m.position.set(r.x, r.y, r.z); m.frustumCulled = false; m.renderOrder = 8; o.en.scene.add(m); return m;
  }, solid = () => add([['position', P, 3], ['normal', N, 3], ['tint', C, 3], ['made', K, 1]], o.paint);
  o.mesh = solid();
  P = []; N = []; C = []; K = []; box(-.3, 1.2, cz + .1, .24, .28, .15, [.6, .47, .3], 3); o.bag = solid(); o.bag.visible = false; // what one bought

  // the board with the name of the place, and what it has
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1024; c.height = 512; x.fillStyle = '#20261f'; x.fillRect(0, 0, 1024, 512); x.strokeStyle = '#8a5f35'; x.lineWidth = 22; x.strokeRect(11, 11, 1002, 490);
  x.fillStyle = '#f3ead6'; x.textAlign = 'center'; const name = o.Y(r.name); let s = 78; do x.font = `700 ${s -= 4}px Georgia,serif`; while (x.measureText(name).width > 930); x.fillText(name, 512, 120);
  x.font = '36px Georgia,serif'; x.fillStyle = '#d9cfb4'; o.goods(r).slice(0, 8).forEach((t, i) => x.fillText(t, i % 2 ? 750 : 274, 220 + (i >> 1) * 68, 440));
  const t = new o.Tex(c), k = shop ? .62 : 1, at = shop ? [-.8, 2.62, -D + .37] : [.1, 2.15, -D + .03]; t.colorSpace = o.srgb; t.anisotropy = 4; t.needsUpdate = true;
  o.sign = add([['position', [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].flatMap(([a, b]) => [at[0] + a * 1.25 * k, at[1] + b * .62 * k, at[2]]), 3], ['uv', [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2]],
    new o.Mat({ uniforms: { ...o.U, t: { value: t } }, side: 2, vertexShader: o.md + 'varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: o.pd + 'uniform sampler2D t; varying vec2 vU; varying vec3 vW; void main(){ vec3 a=texture2D(t,vU).rgb; gl_FragColor=vec4(lit(a,vec3(0.,0.,1.),vW,1.)+a*.15,1.); }' }));
}
// © 2026 Marios S. Kyriakou. All rights reserved.
// (the chapel of Panagia is made in church.js, after the real one)
// Inside the shops: a room for each coffee shop, restaurant and shop of the village. Whoever walks by its door goes in, sits and orders (table.js); players in the same room see each other (play.js).
// The rooms are invented, no real shop looks like this. Each one lies far under its own building, at its own depth, so the place of a player says which room it is.
const REACH = 15, CLOSE = 3.5, INNER = 8, DEEP = 45, STEP = 8, HIGH = 3.05;
const KINDS = [['pharmacy', /^Φαρμακείο/], ['bakery', /^Φούρνος/], ['pottery', /^Αγγειοπλαστείο/], ['market', /μάρκετ|^Υπεραγορά|^Περίπτερο/], ['pizza', /^Πιτσαρία/], ['cafe', /^Καφέ$|^Σωματείο/], ['grill', /^Καφέ και|^Σουβλάκια|^Εστιατόριο|^Φαγητό στο χέρι/]];
// what one asks for over the counter of a shop. Of the pharmacy only plain things, never a medicine
const GOODS = {
  pharmacy: [['🩹', 'Τσιρότα', 'Plasters'], ['🧴', 'Αντηλιακό', 'Sunscreen'], ['🪥', 'Οδοντόβουρτσα', 'Toothbrush'], ['🧼', 'Σαπούνι', 'Soap'], ['🧻', 'Χαρτομάντηλα', 'Tissues']],
  bakery: [['🍞', 'Χωριάτικο ψωμί', 'Village bread'], ['🥖', 'Κουλούρι', 'Sesame bread'], ['🫒', 'Ελιόπιτα', 'Olive pie'], ['🧀', 'Φλαούνα', 'Flaouna'], ['🍪', 'Παξιμάδια', 'Rusks']],
  market: [['🥛', 'Γάλα', 'Milk'], ['🍫', 'Σοκολάτα', 'Chocolate'], ['💧', 'Νερό', 'Water'], ['🍉', 'Φρούτα', 'Fruit'], ['🍦', 'Παγωτό', 'Ice cream']],
  pottery: [['🏺', 'Κούζα', 'Kouza (jar)'], ['🪴', 'Γλάστρα', 'Flower pot'], ['🥣', 'Πήλινη κούπα', 'Clay bowl'], ['🕯️', 'Καπνιστήρι', 'Clay censer']],
};
const STAFF = { pharmacy: [[.8, .83, .84], [.1, .12, .16]], bakery: [[.8, .78, .72], [.2, .2, .22]], pottery: [[.3, .2, .13], [.12, .14, .2]], market: [[.1, .25, .42], [.06, .07, .1]], cafe: [[.75, .74, .7], [.04, .04, .05]], pizza: [[.78, .76, .72], [.06, .06, .07]], grill: [[.05, .05, .06], [.05, .05, .07]] };

export class Inside {
  rooms = []; room = null; due = 0; hour = 12;

  constructor(o) {
    Object.assign(this, o); // en, U, people, walk, table, mp, X, Y, md, pd, Mesh, Geo, Attr, Mat, Tex, srgb, load
    const { X, mp, en, walk, people } = this, rig = en.rig; mp.rooms = this;
    this.inB = X('button', { type: 'button', class: 'pri', hidden: true, onclick: () => { this.inB.blur(); this.enter(this.near); } });
    this.askB = X('button', { type: 'button', class: 'pri', hidden: true, onclick: () => { this.askB.blur(); if (this.room?.light) this.room.light(); else this.list.hidden = !this.list.hidden; } }, '🛒 ' + mp.t('Τι θα πάρεις;', 'What would you like?'));
    this.outB = X('button', { type: 'button', hidden: true, onclick: () => this.leave() }, '🚪 ' + mp.t('Βγες έξω', 'Go out'));
    this.card = X('div'); this.list = X('div', { class: 'mppick', hidden: true }, this.card);
    this.table.bar.append(this.inB, this.askB, this.outB, this.list);
    // the room has its own floor and walls
    const floor = rig.h, hit = walk.hit, esc = walk.esc, now = people.now, guests = people.guests;
    rig.h = (x, z) => this.room ? this.room.y : floor.call(rig, x, z);
    walk.hit = (x, z, n = 0) => this.room && !n ? this.solid(x, z) : hit.call(walk, x, z, n);
    walk.esc = () => this.room ? (this.leave(), true) : esc?.call(walk);
    people.now = () => { const s = now(); this.hour = s.hour; return this.room ? { ...s, on: false } : s; };
    people.guests = near => { guests?.call(people, near); if (this.room) this.folk(); };
    for (const k of ['click', 'dblclick']) addEventListener(k, e => { if (this.room && e.target === en.canvas) e.stopImmediatePropagation(); }, true);
    addEventListener('pointerdown', e => { if (!this.table.bar.contains(e.target)) this.list.hidden = true; }, true);
    en.onFrame.push(() => this.frame()); this.read();
  }
  async read() {
    try {
      const r = await this.load('/city/places.json?v=' + this.en.city.version); if (!r.ok) return; let i = 0;
      for (const list of Object.values(await r.json())) if (Array.isArray(list)) for (const p of list) {
        if (typeof p?.k !== 'string' || !p.k.startsWith('place=')) continue; const kind = KINDS.find(([, is]) => is.test(p.k.slice(6)))?.[0];
        if (!kind || this.rooms.some(r => Math.hypot(r.x - p.x, r.z + p.y) < 3)) continue;
        const shop = !!GOODS[kind]; this.rooms.push({ i: i++, name: p.n, kind, shop, x: p.x, z: -p.y, w: shop ? 8 : 10.6, d: shop ? 7 : 9.2 });
      }
      this.rooms.push({ i: i++, name: 'Ζωοδόχος Πηγή', kind: 'church', shop: false, x: -28, z: -542, w: 5.2, d: 9.4 }); // last, so that the others keep their depth
    } catch {}
  }
  // the ground does not change, so every player finds the same depth
  depth(r) { return r.y ??= Math.round(this.en.city.height(r.x, r.z)) - DEEP - STEP * r.i; }
  under(p) { return p.m !== 2 && p.x !== undefined && p.y < this.en.city.height(p.x, p.z) - DEEP / 2; }
  of(p) { return this.under(p) ? this.rooms.find(r => Math.abs(this.depth(r) - p.y) < 3) : null; }
  // for the panel of a place on the map
  door(text) {
    const r = text && this.rooms.find(r => r.name === text || this.Y(r.name) === text); if (!r || this.room) return null;
    return this.X('button', { class: 'ballgo', onclick: () => this.enter(r) }, this.mp.t('🚪 Μπες μέσα', '🚪 Go inside'));
  }

  enter(r) {
    const { en, mp } = this, rig = en.rig; if (!r || !en.city.heightData || rig.walk?.car) return;
    if (this.room) this.leave();
    if (!rig.walk) { const [x, z] = this.walk.clear(r.x, r.z); rig.startWalk(x, z, 0); } const w = rig.walk; if (!w) return;
    this.home = { x: w.x, z: w.z, az: w.az }; w.sit = null; this.depth(r); this.room = r; this.w = w; const holy = r.kind === 'church'; holy ? church(this, r, FRAG) : build(this, r, HIGH);
    Object.assign(w, { x: r.x + r.w / 2 - 1.5, z: r.z + r.d / 2 - .9, az: -28, pitch: 0, eye: r.y + 1.7, to: undefined }); if (holy) Object.assign(w, { x: r.x, az: 0 });
    en.only = new Set([...this.people.sets.map(s => s.mesh), this.mesh, this.sign, this.bag]); this.U.uRoom.value.set(r.x, r.y + (holy ? 3.5 : HIGH - .2), r.z, 1);
    document.body.classList.add('indoors'); mp.mine = null; mp.reach = 1.2;
    if (r.shop) this.card.replaceChildren(...GOODS[r.kind].map(([mark, el, en]) => this.X('button', { type: 'button', onclick: () => this.buy(mp.t(el, en)) }, `${mark} ${mp.t(el, en)}`)));
    this.askB.textContent = holy ? '🕯️ ' + mp.t('Άναψε κερί', 'Light a candle') : '🛒 ' + mp.t('Τι θα πάρεις;', 'What would you like?');
    if (holy) mp.say(mp.t('Το εκκλησάκι της Παναγίας. Μπορείς να ανάψεις ένα κερί.', 'The chapel of Panagia. You can light a candle.'));
    else mp.say(`${this.hour >= 12 ? mp.t('Καλησπέρα', 'Good evening') : mp.t('Καλημέρα', 'Good morning')}! ${r.shop ? mp.t('Πέρασε στον πάγκο.', 'Come to the counter.') : mp.t('Κάθισε όπου θέλεις.', 'Sit wherever you like.')}${this.told ? '' : mp.t(' (Φανταστικός χώρος)', ' (Invented room)')}`); if (!holy) this.told = true;
    this.due = 0; this.frame();
  }
  // stay: they are already elsewhere
  leave(stay) {
    const { en, w, home } = this; if (!this.room) return; this.room = this.w = null;
    if (w && !stay) Object.assign(w, { sit: null, to: undefined, x: home.x, z: home.z, az: home.az + 180, eye: en.rig.h(home.x, home.z) + 1.7 });
    en.only = null; en.city.group.visible = true; en.sDirty = true; this.U.uRoom.value.w = 0; document.body.classList.remove('indoors');
    this.mp.mine = null; this.list.hidden = true; this.table.unfold(false); this.due = 0;
    for (const m of [this.mesh, this.sign, this.bag]) { en.scene.remove(m); m.geometry.dispose(); } this.sign.material.uniforms.t.value.dispose(); this.sign.material.dispose(); this.mesh = this.sign = this.bag = null;
  }
  buy(what) {
    const { bag, mp } = this; this.list.hidden = true; bag.visible = true; clearTimeout(this.gone); this.gone = setTimeout(() => { bag.visible = false; }, 15000);
    mp.sound.blip(1250, 900, .07, .06, 0, 'triangle'); mp.say(`${mp.t('Ορίστε', 'Here you are')}: ${what}. ${mp.t('Να είσαι καλά!', 'Take care!')}`);
  }
  // from where one stands to the wall of a shop, in metres; Infinity where what stands between is something else
  gap(p, w) {
    const x = p.x - w.x, z = p.z - w.z, d = Math.hypot(x, z); if (d > REACH) return Infinity;
    for (let s = .25; s < d; s += .25) if (this.walk.hit(w.x + x / d * s, w.z + z / d * s)) return d - s > INNER ? Infinity : s;
    return d;
  }
  solid(x, z) {
    const r = this.room, a = x - r.x, b = z - r.z;
    return Math.abs(a) > r.w / 2 - .12 || Math.abs(b) > r.d / 2 - .12 || r.solid.some(([x0, z0, x1, z1]) => a > x0 && a < x1 && b > z0 && b < z1);
  }
  wall(x, z) { const r = this.room; return Math.abs(x - r.x) > r.w / 2 - .25 || Math.abs(z - r.z) > r.d / 2 - .25; }

  frame() {
    const { en, mp } = this, w = en.rig.walk, now = performance.now(); let r = this.room;
    if (r && (w !== this.w || w?.car)) { this.leave(true); r = null; } // they left the walk, or drive
    if (r) { w.to = undefined; en.city.group.visible = false; en.night = en.soft = en.flash = 0; en.exposure = 1; }
    if (now < this.due) return; this.due = now + 200;
    this.near = null;
    if (w && !w.car && !r && !w.sit && en.city.heightData) { let best = CLOSE; for (const p of this.rooms) { const d = this.gap(p, w); if (d <= best) { best = d; this.near = p; } } }
    const at = r?.stand ? Math.hypot(w.x - r.x - r.stand[0], w.z - r.z - r.stand[1]) < 2.2 : !!r?.shop && w.z - r.z < -r.d / 2 + 3.9; if (!at) this.list.hidden = true;
    this.inB.hidden = !this.near; this.askB.hidden = !at; this.outB.hidden = !r || !!w.sit;
    if (this.near) { const text = `${mp.t('Μπες μέσα', 'Go in')} · ${this.Y(this.near.name)}`; if (this.inB.title !== text) { this.inB.title = text; this.inB.setAttribute('aria-label', text); this.inB.textContent = '🚪 ' + mp.t('Μπες μέσα', 'Go in'); } }
  }
  // who else is there: somebody at the counter, and the regulars at some tables as the hour has it
  folk() {
    if (this.room.kind === 'church') return;
    const { people, room: r, table, hour } = this, { me, off, kit, floor, wide } = people, most = [people.met.length, people.all.length, people.touched.length], now = performance.now();
    Object.assign(people, { me: null, off: null, floor: r.y, wide: [], kit: [...STAFF[r.kind], 0] });
    people.put(r.x - .6, r.z - r.d / 2 + 1.02, Math.PI + .25 * Math.sin(now / 5000), 0, 0, false, 4e6 + r.i, false);
    people.kit = null; r.eat = [];
    if (!r.shop) {
      let full = 0; const spot = [...people.seats.keys()].find(s => s.n === r.name || r.name.includes(s.n));
      for (const [a, b, k] of spot?.h ?? [[8, 12, .3], [12, 15, .6], [18, 22.5, .6]]) if (hour >= a && hour <= b) full = Math.max(full, k);
      const many = Math.round(full * r.seats.length * .45), order = r.order ??= r.seats.map((_, i) => i).sort((a, b) => mix(a, r.i + 3) - mix(b, r.i + 3));
      for (const i of order.slice(0, many)) {
        const [x, z, hd] = r.seats[i]; if (table.sat.some(s => Math.hypot(s[0] - x, s[1] - z) < .4)) continue;
        people.put(x, z, hd, 2, 0, false, 41e5 + r.i * 50 + i, false); table.next.push([x, z]);
        if (mix(i, 9) < .75) r.eat.push(['r' + i, x, z, hd, table.usual(r.name, mix(i, 5)), now - 5000 - mix(i, 6) * 30000]);
      }
    }
    Object.assign(people, { me, off, kit, floor, wide }); [people.met.length, people.all.length, people.touched.length] = most; // no villagers of the map: no talk with them
  }
  goods(r) { return r.shop ? GOODS[r.kind].map(([, el, en]) => this.mp.t(el, en)) : this.table.names(r.name); }
}
