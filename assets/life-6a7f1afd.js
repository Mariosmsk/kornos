// What answers to the pointer: the building under it, the people of the village, and the match on the pitch. The engine is handed in by the main bundle.
import { GEAR } from './local-847133db.js';
const ACC = [.93, .42, .18], rnd = Math.random, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// the pitch of Kornos: its middle, the way along it and the way across, in metres of the map
const hourAt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Nicosia', hourCycle: 'h23', hour: '2-digit' });
const PITCH = { x: 1029.1, z: 584, ax: .115, az: .993, wx: .993, wz: -.115, half: 50, wide: 31.5 };
const FORM = [[-47, 0], [-32, -20], [-35, -7], [-35, 7], [-32, 20], [-14, -22], [-17, -7], [-17, 7], [-14, 22], [3, -8], [3, 8]];
const SAY = [['Γεια σου! Κατέβα μια βόλτα!', 'Hello! Come down for a walk!'], ['Καλώς ήρθες στον Κόρνο!', 'Welcome to Kornos!'], ['Ε, εσύ εκεί πάνω!', 'Hey, you up there!'], ['Έλα για καφέ στην πλατεία!', 'Come for a coffee in the square!'], ['Πάω μια βόλτα στο χωριό.', 'I am off for a stroll.']];

// the wall around the stadium, gate left open
const WALL = [[956.7, 609.7], [930.2, 611.2], [911.7, 580.4], [976.6, 532.3], [1013.1, 501.6], [1072.9, 502], [1086.7, 650.7], [1017.5, 665.8], [1008.3, 663.6], [1002, 660], [967.8, 662.4], [966.4, 609.3], [962.4, 609.4]];
// the stand: behind the fence and a path, four parts of five rows; s runs along it to the south, b away from the pitch
const STAND = { x: 977, z: 572.4, sx: .0772, sz: .997, parts: 4, len: 7.25, gap: .65, rows: 5, deep: .7, up: .38 };
const spot = (s, b) => [STAND.x + s * STAND.sx - b * STAND.sz, STAND.z + s * STAND.sz + b * STAND.sx];
// the two shelters of the substitutes, across from the stand: Kornos in the blue one, the visitors in the grey one; a runs along the line, b away from the pitch
const HUTS = [{ u: -12, half: 3.5, c: [.06, .2, .42, 0] }, { u: 12, half: 3.5, c: [.36, .39, .38, 0] }];
const hut = (H, a, b) => [PITCH.x + (H.u + a) * PITCH.ax + (34.8 + b) * PITCH.wx, PITCH.z + (H.u + a) * PITCH.az + (34.8 + b) * PITCH.wz];
// a small house with a red roof, south of the changing rooms (from the air): u runs south along its side to the pitch, v west
const HOUSE = { x: 995.45, z: 649.45, ux: .03, uz: .9995, len: 6.6, deep: 5.4 }, house = (u, v) => [HOUSE.x + u * HOUSE.ux - v * HOUSE.uz, HOUSE.z + u * HOUSE.uz + v * HOUSE.ux];
const WALLS = [[...WALL.slice(0, 10), [973.49, 662]], [[974.4, 536.5], [978.6, 572.3], [981, 603]], [[981.2, 604.8], [983.6, 625.5]], [[984, 629], [985.2, 638.7], [967.5, 640.7]], [[966.4, 609], [981.1, 605.6]], [spot(0, 0), spot(31, 0), spot(31, 3.5), spot(0, 3.5), spot(0, 0)], ...HUTS.map(H => [hut(H, -H.half, 0), hut(H, -H.half, 1.6), hut(H, H.half, 1.6), hut(H, H.half, 0)]), [[971.29, 662.16], ...WALL.slice(10)], [house(0, 0), house(HOUSE.len, 0), house(HOUSE.len, HOUSE.deep), house(0, HOUSE.deep), house(0, 0)]]; // with the second gate, behind the changing rooms
const walled = (x, z) => {
  if (x < 911 || x > 1088 || z < 501 || z > 667) return false;
  for (const W of WALLS) for (let i = 1; i < W.length; i++) { const [a, b] = W[i - 1], du = W[i][0] - a, dv = W[i][1] - b, t = clamp(((x - a) * du + (z - b) * dv) / (du * du + dv * dv), 0, 1); if (Math.hypot(a + du * t - x, b + dv * t - z) < .25) return true; }
  return false;
};

const MASTS = [[1068.3, 547.4], [1075.7, 610.8], [987.5, 620], [981.6, 557]], wrap = d => ((d + 180) % 360 + 360) % 360 - 180;

// the clock of the friendly: two halves of 45 minutes, ten times faster than a real clock
const HALF = 2700, FAST = 10, mmss = t => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
export class Life {
  hot = null; shown = {}; bubble = null; match = null; friendly = false; last = 0; looked = 0; game = null; on = false;

  constructor(o) {
    Object.assign(this, o); // en, U, live, app, clock, people, meet, walk, sound, say, X, english, zg, md, pd, Tex, srgb, Mesh, Geo, Attr, Mat, Seg, SegGeo, SegMat
    const { X, people, meet } = this;
    this.hold = { hover: this.shape(.16, 2), pick: this.shape(.3, 4) };
    this.ball = this.sphere(); this.en.scene.add(this.ball);
    this.chip = X('button', { type: 'button', onclick: () => { if (this.match) return; if (this.friendly) return this.end(); this.friendly = true; this.game = null; this.look(); } });
    this.joinB = X('button', { type: 'button', class: 'join', onclick: () => this.join() }, this.t('Μπες στο παιχνίδι', 'Join the match'));
    const hit = this.walk.hit.bind(this.walk); this.walk.hit = (x, z, n = 0) => !n && walled(x, z) || hit(x, z, n);
    this.bar = X('div', { class: 'matchbar', hidden: true }, this.chip, this.joinB);
    const linked = () => { if (/^#(match|agonas)$/.test(location.hash)) this.linked = true; }; linked(); addEventListener('hashchange', linked);
    this.song = X('div', { class: 'said song', hidden: true }); document.getElementById('ui').append(this.bar, this.song); this.controls();
    const shirt = () => { people.back.value = this.words(512, 440, '', '#fff', [['KORNOS', 118, 74], ['FC 2013', 84, 172]], [[110, 330, 206]]); };
    this.crest = new Image(); this.crest.onload = () => { this.ready = true; shirt(); }; this.crest.onerror = () => { this.crest = null; this.ready = true; };
    shirt(); this.crest.src = './city/kornosfc.png';
    people.off = this.offPitch; people.extra = (near) => this.play(near);
    people.lead = (h, me) => this.lead(h, me);
    meet.more = p => this.more(p);
    this.en.canvas.addEventListener('pointerleave', () => { this.hot = null; });
    this.en.onFrame.push(() => this.frame());
  }
  t(el, en) { return this.english ? en : el; }
  now() { return this.U.uTime.value; }

  // ---- the building under the pointer, and the chosen one
  shape(alpha, width) {
    const { Mesh, Geo, Mat, Seg, SegGeo, SegMat } = this;
    const fill = new Mesh(new Geo(), new Mat({ transparent: true, depthWrite: false, side: 2, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      vertexShader: 'void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: `void main(){ gl_FragColor=vec4(${ACC.map(v => v.toFixed(2))},${alpha.toFixed(2)}); }` }));
    const line = new Seg(new SegGeo(), new SegMat({ color: 0xffa15c, linewidth: width, transparent: true, depthTest: false, depthWrite: false }));
    fill.renderOrder = 47; line.renderOrder = 48;
    for (const m of [fill, line]) { m.frustumCulled = false; m.visible = false; this.en.scene.add(m); }
    return { fill, line, id: null };
  }
  // the footprint of a building, as it stands in its tile; a box where there is none
  ring(b) {
    const i = b.id.lastIndexOf(':'), n = +b.id.slice(i + 1), s = this.en.city.tiles.get(b.id.slice(0, i)), out = [];
    if (s?.foot && s.at && s.at[n + 1] - s.at[n] > 2) for (let k = s.at[n]; k < s.at[n + 1]; k++) out.push([s.cx + s.foot[k * 2] / 4, s.cz - s.foot[k * 2 + 1] / 4]);
    else if (b.box) { const [x, z, X, Z] = b.box; out.push([x, z], [X, z], [X, Z], [x, Z]); }
    return out;
  }
  show(h, b) {
    const id = b?.id ?? null;
    if (h.id === id) return;
    h.id = id; const r = b ? this.ring(b) : [];
    h.fill.visible = h.line.visible = r.length > 2;
    if (r.length < 3) return;
    const cx = r.reduce((s, p) => s + p[0], 0) / r.length, cz = r.reduce((s, p) => s + p[1], 0) / r.length;
    const q = r.map(([x, z]) => { const d = Math.hypot(x - cx, z - cz) || 1; return [x + (x - cx) / d * .12, z + (z - cz) / d * .12]; }), lo = b.base, hi = b.top + .12, tri = [], seg = [];
    q.forEach(([x, z], k) => {
      const [X, Z] = q[(k + 1) % q.length];
      tri.push(x, lo, z, X, lo, Z, X, hi, Z, x, lo, z, X, hi, Z, x, hi, z);
      seg.push(x, hi, z, X, hi, Z, x, lo + .1, z, X, lo + .1, Z);
    });
    h.fill.geometry.dispose(); h.fill.geometry = new this.Geo(); h.fill.geometry.setAttribute('position', new this.Attr(tri, 3));
    h.line.geometry.dispose(); h.line.geometry = new this.SegGeo().setPositions(seg);
  }
  hover(e, taken) {
    const inside = this.en.mpp < 5 && !this.en.rig.walk, // in the street nothing lights up
      p = !taken && inside ? this.who(e.clientX, e.clientY) : null;
    this.hot = taken || p || !inside ? null : this.en.city.pick(this.en.rig.ray(e.clientX, e.clientY));
    return p ? this.t('Χαιρέτα', 'Say hello') : this.hot ? this.hot.name || ' ' : '';
  }

  // ---- people
  // whoever stands under the pointer, seen from above
  who(x, y) {
    if (this.en.rig.walk || !this.people.all?.length) return null;
    const r = this.en.canvas.getBoundingClientRect(); let best = null, near = 16;
    for (const p of this.people.all) { const s = this.at(p.x, p.z, p.child ? .6 : .95, r); if (!s) continue; const d = Math.hypot(s[0] - x, s[1] - y); if (d < near) { near = d; best = p; } }
    return best;
  }
  at(x, z, up, r = this.en.canvas.getBoundingClientRect()) {
    const v = (this.v ??= this.en.rig.cam.position.clone()).set(x, this.en.city.height(x, z) + up, z).project(this.en.rig.cam);
    return v.z > 1 ? null : [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height];
  }
  click(e) {
    const p = this.en.mpp < 5 ? this.who(e.clientX, e.clientY) : null;
    if (!p) return false;
    this.greet(p.id, 4.5);
    this.people.held.set(p.id, { x: p.x, z: p.z, until: this.now() + 4.5, up: true });
    this.bubble?.el.remove();
    const el = this.X('div', { class: 'said' }, this.t(...SAY[Math.floor(rnd() * SAY.length)]));
    document.getElementById('ui').append(el); this.bubble = { el, x: p.x, z: p.z, end: this.now() + 4.5 };
    return true;
  }
  greet(id, s = 3) { this.people.wave.set(id, this.now() + s); }
  more(p) {
    const b = (text, go) => this.X('button', { type: 'button', class: 'act', onclick: go }, text), held = this.people.held.get(p.id), out = [b(this.t('Χαιρέτα', 'Wave'), () => { this.greet(p.id); this.meet.wait(12); })];
    if (!p.child) out.push(held?.with
      ? b(this.t('Μείνε εδώ', 'Stay here'), () => { held.with = false; held.until = this.now() + 4; this.meet.line({ ...p }, this.t('Εντάξει, τα λέμε!', 'All right, see you!'), 2.4); this.meet.listen(p, 8); })
      : b(this.t('Έλα μαζί μου', 'Come with me'), () => { this.people.hold(p.id, 9); const h = this.people.held.get(p.id); if (!h) return; h.with = true; this.meet.line({ ...p }, this.t('Πάμε! Σε ακολουθώ.', 'Let us go! I am right behind you.'), 2.6); this.meet.listen(p, 10); }));
    return out;
  }
  // one step of somebody who walks along; gives the way they face and their stride, or nothing while they stand
  lead(h, me) {
    const t = this.now(), dt = clamp(t - (h.t ?? t), 0, .1), dx = me.x - h.x, dz = me.z - h.z, d = Math.hypot(dx, dz); h.t = t; h.until = t + 5;
    if (d < (h.go ? 1.7 : 2.6)) { h.go = false; return null; }
    h.go = true; const s = Math.min(d - 1.6, (d > 7 ? 5.5 : d > 4 ? 3 : 1.6) * dt); h.x += dx / d * s; h.z += dz / d * s; h.ph = (h.ph ?? 0) + s * 3.6;
    return [Math.atan2(dx, -dz), h.ph];
  }

  // ---- the match
  sphere() {
    const P = [], N = [], p = (i, j) => { const a = i / 8 * Math.PI, b = j / 12 * 2 * Math.PI; return [Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)]; };
    for (let i = 0; i < 8; i++) for (let j = 0; j < 12; j++) for (const [a, b] of [[0, 0], [1, 1], [1, 0], [0, 0], [0, 1], [1, 1]]) { const v = p(i + a, j + b); N.push(...v); P.push(...v.map(k => k * .15)); }
    const g = new this.Geo(); g.setAttribute('position', new this.Attr(P, 3)); g.setAttribute('normal', new this.Attr(N, 3));
    const m = new this.Mesh(g, new this.Mat({ uniforms: { ...this.U }, side: 2, vertexShader: this.md + 'varying vec3 vW; varying vec3 vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normal; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: this.pd + 'varying vec3 vW; varying vec3 vN; void main(){ gl_FragColor=vec4(fog(lit(vec3(.85),normalize(vN),vW,1.),vW,cameraPosition),1.); }' }));
    m.renderOrder = 9; m.frustumCulled = false; m.visible = false; return m;
  }
  // is there a match at the stadium now, by the programme of the federation?
  look() {
    if (this.linked && !document.querySelector('.boot:not(.out)')) { this.linked = false; this.open(); }
    const t = this.live.now(); this.match = null;
    if (this.clock.isLive) for (const e of this.live.events.values()) if (e.source === 'epopl' && e.kind === 'sports' && t >= e.start - 6e5 && t <= e.end) this.match = e;
    if (this.match && this.on) this.leave();
    // the floodlights, when it is dark: from 17:00 to 20:00 of the hour on the map, and while there is a match
    { const h = +hourAt.format(this.clock.lightTime()); this.lit = h >= 17 && h < 20 || !!this.match || !!this.friendly; }
    const f = this.en.rig.pose, w = this.en.rig.walk, at = w ?? f, near = Math.hypot(at.x - PITCH.x, at.z - PITCH.z) < (w ? 90 : 260) && (w || f.dist < 900) && this.people.now().on;
    if (near || Math.hypot(at.x - PITCH.x, at.z - PITCH.z) < 3500) this.boards();
    this.bar.hidden = !near || !!w?.car; this.chip.disabled = !!this.match; this.joinB.hidden = !!this.match;
    const text = this.match ? `${this.match.props.home} – ${this.match.props.away} · ${this.t('οι παίκτες είναι προσομοίωση', 'the players are simulated')}` : this.friendly ? this.t('Τέλος φιλικού', 'End the friendly') : this.t('Δες ένα φανταστικό φιλικό', 'Watch an imaginary friendly');
    if (this.chip.textContent !== text) this.chip.textContent = text;
    { const k = this.kept(), go = k ? this.t(`Συνέχισε το παιχνίδι (${k.score[0]} – ${k.score[1]}, ${mmss(k.clock)})`, `Go on with the match (${k.score[0]} – ${k.score[1]}, ${mmss(k.clock)})`) : this.t('Μπες στο παιχνίδι', 'Join the match'); if (this.joinB.textContent !== go) this.joinB.textContent = go; }
  }
  kickoff() {
    const ids = []; for (let i = 9e5; ids.length < 150; i++) if (ids.length > 23 || this.zg(i, 3) < .5) ids.push(i);
    const man = (side, k, u, v) => ({ side, k, u, v, hu: u, hv: v, vu: 0, vv: 0, fu: side ? -1 : 1, fv: 0, sp: 0, ph: 0, kick: -9, cheer: 0 }), men = [];
    for (const side of [0, 1]) FORM.forEach(([u, v], k) => men.push(man(side, k, side ? -u : u, side ? -v : v)));
    this.game = { ids, men, t: this.now(), now: 0, ball: { u: 0, v: 0, h: 0, vu: 0, vv: 0, vh: 0 }, by: null, last: null, lastT: -9, only: null, keep: 1, safe: 0, save: true, to: null, call: 0, act: null, wait: 1.6, kicks: 0, scorer: null, score: [0, 0], clock: 0, half: 1, run: false, over: 0, ref: man(2, 1, 4, 6), joy: 0, me: null,
      crowd: this.seats(), bench: this.subs() };
  }
  // who came: on the benches of the stand, a few on their feet by the fence and at the canteen
  seats() {
    const S = STAND, out = [], east = Math.atan2(S.sz, S.sx); let n = 0;
    for (let k = 0; k < S.parts; k++) for (let r = 0; r < S.rows; r++) for (let i = 0; i < 10; i++) {
      n++; if (this.zg(n, 31) > .42 - Math.abs(r - 2) * .05) continue;
      const s = k * (S.len + S.gap) + .5 + i * .69 + this.zg(n, 32) * .12, [x, z] = spot(s, .35 + r * S.deep); out.push({ x, z, hd: east + (this.zg(n, 33) - .5) * .5, y: this.base(k) + r * S.up, sit: true, n });
    }
    { const [x, z] = spot(S.len * 1.5 + S.gap, .05 + 4 * S.deep); out.unshift({ x, z, hd: east, y: this.base(1) + 4 * S.up, sit: false, n: 900 }); } // the one with the flag
    for (let i = 0; i < 9; i++) { const s = [-9.5, -7.2, -4.8, -2.6, 3, 11.2, 17.5, 24, 29.5][i], [x, z] = spot(s, -1 + this.zg(i, 34) * .4); out.push({ x, z, hd: east + (this.zg(i, 35) - .5) * .8, y: null, sit: false, n: 901 + i }); }
    return out.slice(0, 100);
  }
  // the substitutes on their bench, and those who stand by it
  subs() {
    const out = [], P = PITCH, face = Math.atan2(-P.wx, P.wz);
    HUTS.forEach((H, side) => { [[-2.8, 1.1, 1], [-1.95, 1.1, 0], [-1.1, 1.1, 1], [-.1, 1.1, 0], [.8, 1.1, 1], [2.1, 1.1, 2], [2.9, .1, 2, 1], [-4.6, .3, 2, 1], [-5.3, .1, 0, 1]].forEach(([a, b, wear, up], i) => { const [x, z] = hut(H, side ? -a : a, b); out.push({ x, z, side, wear, sit: !up, hd: face + (this.zg(i + side * 20, 37) - .5) * .7, n: i }); }); });
    return out;
  }
  base(k) { return (this.bases ??= Array.from({ length: STAND.parts }, (_, i) => { const at = s => this.en.city.height(...spot(i * (STAND.len + STAND.gap) + s, 0)); return Math.max(at(0), at(STAND.len / 2), at(STAND.len)); }))[k]; }
  // the ball leaves the foot: along the ground, through the air when it is far, or hard at the goal
  kick(i, u, v, shot) {
    const g = this.game, b = g.ball, p = g.men[i], du = u - p.u, dv = v - p.v, d = Math.hypot(du, dv) || 1, T = d / 17, high = !shot && d > 26, sp = shot ? 24 : high ? 17 : Math.min(20, Math.sqrt(16 + 8 * d));
    p.fu = du / d; p.fv = dv / d; p.kick = g.now; b.u = p.u + p.fu * .7; b.v = p.v + p.fv * .7; b.h = .1;
    b.vu = p.fu * sp; b.vv = p.fv * sp; b.vh = shot ? 1 + rnd() * 4.6 : high ? 4.9 * T : 0;
    g.by = null; g.last = i; g.lastT = g.now; g.only = null; g.save = rnd() < .66; if (shot) g.to = null;
    { const k = this.loud(); this.sound.blip(shot ? 170 : 140, 55, shot ? .13 : .08, (shot ? .5 : .24) * k, 0, 'sine'); this.sound.blip(900, 300, .03, .06 * k, 0, 'triangle'); }
  }
  take(i) { const g = this.game; g.by = i; g.to = null; g.only = null; g.keep = g.men[i].k ? .5 + rnd() * 1.6 : 1.3; g.safe = .7; g.ball.h = 0; g.ball.vu = g.ball.vv = g.ball.vh = 0; }
  passTo(i) {
    const g = this.game, p = g.men[i], way = p.side ? -1 : 1; let best = null, top = -1e9;
    g.men.forEach((q, j) => {
      if (j === i || q.side !== p.side || !q.k) return;
      const du = q.u - p.u, dv = q.v - p.v, d = Math.hypot(du, dv) || 1;
      let s = i === g.me ? (du * p.fu + dv * p.fv) / d * 30 - Math.abs(d - 14) * .4 : du * way * .5 - Math.abs(d - 15) + rnd() * 16 - (g.men.some(o => o.side !== p.side && Math.hypot(o.u - q.u, o.v - q.v) < 2.5) ? 7 : 0);
      if (j === g.me) s += g.call > 0 ? 1e3 : 6;
      if (s > top) { top = s; best = j; }
    });
    const q = g.men[best]; this.kick(i, clamp(q.u + q.vu * .6 + way, -49, 49), clamp(q.v + q.vv * .6, -31, 31)); g.to = best; if (best === g.me) g.call = 0;
  }
  goal(side) {
    const g = this.game; g.score[side]++; g.wait = 7.5; g.joy = 5; g.kicks = 1 - side; g.scorer = g.men[g.last]?.side === side ? g.last : side * 11 + 9; g.by = g.to = null;
    for (const p of g.men) if (p.side === side) p.cheer = 3.2 + rnd();
    if (this.on) { this.say(this.t(`ΓΚΟΛ! Κόρνος ${g.score[0]} – ${g.score[1]} Φιλοξενούμενοι`, `GOAL! Kornos ${g.score[0]} – ${g.score[1]} Visitors`)); this.tell(); this.keep(); }
  }
  // half-time, or the end
  pause() {
    const g = this.game, b = g.ball, [k, v] = g.score, res = this.t(`Κόρνος ${k} – ${v} Φιλοξενούμενοι`, `Kornos ${k} – ${v} Visitors`); g.run = false; g.by = g.to = g.only = g.scorer = null; b.u = b.v = b.h = b.vu = b.vv = b.vh = 0;
    if (g.half === 1) { g.half = 2; g.kicks = 1; g.wait = 7; g.back = true; g.hung = true; this.whistle(.45, 1); if (this.on) { this.keep(); this.say(`${this.t('Ημίχρονο!', 'Half-time!')} ${res}`); } return; }
    g.over = .01; g.wait = 0; g.back = false; g.hung = false; this.whistle(.4, .4, 1.3);
    if (k !== v) { g.joy = k > v ? 6 : 0; for (const p of g.men) if (p.side === (k > v ? 0 : 1)) p.cheer = 5 + rnd(); }
    if (this.on) { this.forget(); this.say(`${this.t('Τέλος αγώνα!', 'Full time!')} ${res}`); if (k > v) setTimeout(() => { if (this.on && this.game === g) this.en.scores?.offer({ g: 'match', a: k, b: v }); }, 3000); }
  }
  // somebody goes to a place, gathering speed and losing it as a body does, and turns the way they run, or to the ball
  go(p, u, v, top, dt) {
    const du = u - p.u, dv = v - p.v, d = Math.hypot(du, dv), w = d < .35 ? 0 : Math.min(top, d * 2.2); this.push(p, d ? du / d * w : 0, d ? dv / d * w : 0, dt);
  }
  push(p, wu, wv, dt) {
    const b = this.game.ball, au = wu - p.vu, av = wv - p.vv, a = Math.hypot(au, av), k = a ? Math.min(1, 15 * dt / a) : 0;
    p.vu += au * k; p.vv += av * k; p.u += p.vu * dt; p.v += p.vv * dt; p.sp = Math.hypot(p.vu, p.vv);
    p.ph += p.sp * dt * (p.sp > 2.8 ? 2.1 : 4.3);
    const tu = p.sp > .7 ? p.vu : b.u - p.u, tv = p.sp > .7 ? p.vv : b.v - p.v, now = Math.atan2(p.fv, p.fu), turn = Math.atan2(Math.sin(Math.atan2(tv, tu) - now), Math.cos(Math.atan2(tv, tu) - now)), to = now + clamp(turn, -10 * dt, 10 * dt);
    p.fu = Math.cos(to); p.fv = Math.sin(to); p.cheer = Math.max(0, p.cheer - dt);
  }
  step(dt) {
    const g = this.game, b = g.ball, m = g.men; g.now += dt; g.joy = Math.max(0, g.joy - dt); g.call = Math.max(0, g.call - dt); g.safe -= dt;
    const had = g.by === g.me;
    const mine = (i, p) => { if (i !== g.me) return false; const w = this.want, n = Math.hypot(w[0], w[1]), top = g.now < p.slow ? 2.4 : (w[2] ? 8.2 : 5.8) * (g.by === i ? .92 : 1);
      if (g.now - p.lunge < .4 && g.by !== i && !p.tried) { const du = b.u - p.u, dv = b.v - p.v, d = Math.hypot(du, dv) || 1; this.push(p, du / d * 9.4, dv / d * 9.4, dt); return true; } this.push(p, n ? w[0] / n * top : 0, n ? w[1] / n * top : 0, dt); p.u = clamp(p.u, -53, 53); p.v = clamp(p.v, -33.2, 33.2); return true; };
    if (!this.match) {
      if (g.run) { g.clock = Math.min(g.clock + dt * FAST, HALF * g.half); if (g.clock >= HALF * g.half && g.wait <= 4.2) this.pause(); }
      if (this.on) { this.tick(); if (g.run && g.now - (g.saved ?? 0) > 2) { g.saved = g.now; this.keep(); } }
      if (g.over) { // the match has ended: they gather in the middle, until there is a new one
        g.over += dt; g.act = null; if (!this.on && g.over > 15) return this.kickoff();
        m.forEach((p, i) => { if (!mine(i, p)) this.go(p, p.hu * .3, p.hv * .4, 3.2, dt); }); this.go(g.ref, 3, 5, 3, dt); return;
      }
    }
    if (g.wait > 0) { // after a goal, and before the start: joy, then everybody to the middle, and nobody starts before all are there
      g.wait -= dt; g.act = null;
      const s = m[g.scorer], joy = s && g.wait > 4.2;
      if (!joy) { b.u = b.v = b.h = 0; b.vu = b.vv = b.vh = 0; if (s && !g.back) { g.back = true; if (this.on) this.say(this.t('Όλοι στο κέντρο!', 'Everybody to the middle!')); } }
      let late = 0;
      m.forEach((p, i) => {
        const way = p.side ? -1 : 1; if (joy) { if (mine(i, p)) return; if (p.side === s.side && p.k) return this.go(p, s.u + Math.cos(i * 1.3) * 1.8, s.v + Math.sin(i * 1.3) * 1.8, p === s ? 0 : 6.5, dt); }
        const u = p.k === 9 && p.side === g.kicks ? -way * .7 : way * Math.min(way * p.hu, -2), v = p.k === 9 && p.side === g.kicks ? 0 : p.hv; this.go(p, u, v, 7.6, dt); if (Math.hypot(p.u - u, p.v - v) > 1.2) late++;
      });
      this.go(g.ref, 3, 5, 5, dt);
      if (g.wait <= 0 && late && (g.held = (g.held ?? 0) + dt) < 15) g.wait = .01;
      if (g.wait <= 0) { g.scorer = null; g.back = false; g.held = 0; g.run = true; this.take(g.kicks * 11 + 9); }
      return;
    }
    if (g.by != null) {
      const i = g.by, p = m[i], way = p.side ? -1 : 1, r = .5 + .3 * Math.abs(Math.sin(p.ph)) * Math.min(1, p.sp / 4), q = 1 - Math.exp(-dt * 16);
      b.u += (p.u + p.fu * r - b.u) * q; b.v += (p.v + p.fv * r - b.v) * q; b.h = 0; g.keep -= dt;
      const foe = g.safe > 0 || !p.k ? -1 : m.findIndex(o => o.side !== p.side && o.k && Math.hypot(o.u - b.u, o.v - b.v) < 1.2);
      if (foe >= 0 && rnd() < dt * (foe === g.me ? 1.5 : i === g.me ? .7 : 1)) this.take(foe);
      else if (i === g.me) {
        if (g.act === 'pass') this.passTo(i);
        else if (g.act === 'shot') { // where one looks, helped a little towards the goal
          const far = 50 - p.u, at = p.v + p.fv / Math.max(p.fu, .05) * far, near = p.fu > .25 && far < 45;
          near ? this.kick(i, 50.6, clamp(at, -3.4, 3.4) + (rnd() - .5) * (1 + far * .06), true) : this.kick(i, p.u + p.fu * 30, p.v + p.fv * 30, true);
        }
      } else if (g.keep < 0 || g.call > 0 && g.safe < .2 && m[g.me]?.side === p.side) {
        if (p.u * way > 29 && Math.abs(p.v) < 18 && !(g.call > 0)) this.kick(i, way * 50.6, (rnd() < .5 ? -1 : 1) * (1.4 + rnd() * 2.6) + (rnd() - .5) * 3, true);
        else this.passTo(i);
      }
    } else {
      const was = b.u; b.u += b.vu * dt; b.v += b.vv * dt;
      if (b.h > 0 || b.vh > 0) { b.vh -= 9.8 * dt; b.h += b.vh * dt; if (b.h <= 0) { b.h = 0; b.vh = b.vh < -1.5 ? -b.vh * .5 : 0; b.vu *= .8; b.vv *= .8; } }
      else { const s = Math.hypot(b.vu, b.vv), k = s ? Math.max(0, 1 - 4 * dt / s) : 0; b.vu *= k; b.vv *= k; }
      const s = Math.hypot(b.vu, b.vv);
      let got = -1, near = 9;
      m.forEach((p, i) => {
        if (g.only != null && p.side !== g.only || i === g.last && g.now - g.lastT < .6) return;
        const d = Math.hypot(p.u - b.u, p.v - b.v), hands = !p.k && Math.abs(p.u) > 33.5;
        if (d > (hands ? 1.35 : 1) || b.h > (hands ? 2.4 : 1.4) || d > near) return;
        if (s > 15 && (hands ? !g.save : rnd() > dt * 7)) return;
        near = d; got = i;
      });
      if (got >= 0) { if (!m[got].k && s > 12) g.miss = 1; this.take(got); }
      else if (Math.abs(b.u) >= PITCH.half && Math.abs(was) < PITCH.half && Math.abs(b.v) < 3.6 && b.h < 2.4) { this.goal(b.u > 0 ? 0 : 1); b.vu *= .1; b.vv *= .1; }
      else if (Math.abs(b.u) > PITCH.half + .6) { const k = b.u > 0 ? 11 : 0; if (Math.abs(b.v) < 12) g.miss = 1; b.u = m[k].u; b.v = m[k].v; this.take(k); }
      else if (Math.abs(b.v) > PITCH.wide + .2) { b.v = Math.sign(b.v) * (PITCH.wide - .2); b.h = b.vu = b.vv = b.vh = 0; g.only = 1 - (m[g.last]?.side ?? 0); g.to = null; }
    }
    this.tackle(had);
    if (g.act === 'pass' && g.by !== g.me) g.call = 2.5;
    g.act = null;
    if (g.wait > 0) return;
    const own = g.by == null ? null : m[g.by].side, iu = b.u + b.vu * .45, iv = b.v + b.vv * .45;
    const chase = [0, 1].map(s => m.reduce((a, p, i) => p.side === s && p.k && i !== g.me && (a < 0 || Math.hypot(p.u - iu, p.v - iv) < Math.hypot(m[a].u - iu, m[a].v - iv)) ? i : a, -1));
    m.forEach((p, i) => {
      if (mine(i, p)) return;
      const way = p.side ? -1 : 1;
      if (!p.k) { // the goalkeeper: to the line of the shot, or across the goal with the ball
        const shot = g.by == null && b.vu * -way > 9, at = shot ? b.v + b.vv * Math.abs((p.u - b.u) / (b.vu || 1)) : b.v * .16;
        return this.go(p, p.hu + way * (own === p.side ? 4 : 1), clamp(at, -3.5, 3.5), shot ? 6 : 3, dt);
      }
      if (i === g.by) { const foe = m.find(o => o.side !== p.side && o.k && (o.u - p.u) * way > 0 && Math.hypot(o.u - p.u, o.v - p.v) < 5); return this.go(p, clamp(p.u + way * 9, -47, 47), clamp(p.v * .93 + (foe ? Math.sign(p.v - foe.v || 1) * 5 : 0), -30, 30), 5.6, dt); }
      if (g.by == null && (i === g.to || i === chase[p.side])) return this.go(p, clamp(iu, -50, 50), clamp(iv, -31.5, 31.5), 7.4, dt);
      if (own === 1 - p.side && i === chase[p.side]) return this.go(p, b.u - way * .4, b.v, 6.6, dt);
      const lead = own === p.side ? 7 : own == null ? 1 : -3;
      this.go(p, clamp(p.hu + b.u * .55 + way * lead + Math.sin(g.now * .4 + i * 2) * 2, -45, 45), clamp(p.hv * .85 + b.v * .3 + Math.cos(g.now * .33 + i) * 2, -30, 30), 6.2, dt);
    });
    this.go(g.ref, clamp(b.u - 7, -44, 44), clamp(b.v + 7, -28, 28), 5.6, dt);
  }
  // to take the ball from the feet of another: a lunge at it, that succeeds more often from the front than from behind; who misses loses a moment
  tackle(had) {
    const g = this.game, b = g.ball, p = g.men[g.me]; if (!p) return;
    const q = g.men[g.by], foe = q && q.side !== p.side && q.k ? q : null;
    if (g.act === 'shot' && !had && (foe || !q) && !(g.now - p.lunge < 1) && !(g.now < p.slow)) { p.lunge = g.now; p.tried = false; }
    if (p.tried !== false || !foe) return;
    if (g.now - p.lunge >= .4) { p.tried = true; p.slow = g.now + .35; return; }
    if (Math.hypot(b.u - p.u, b.v - p.v) > 1.7) return;
    const du = p.u - foe.u, dv = p.v - foe.v, back = (du * foe.fu + dv * foe.fv) / (Math.hypot(du, dv) || 1) < -.3;
    p.tried = true; p.kick = g.now; this.sound.blip(150, 60, .09, .3 * this.loud(), 0, 'sine');
    if (rnd() < (back ? .5 : .8)) { this.take(g.me); g.safe = 1.1; } else p.slow = g.now + .6;
  }
  // the sounds of a match: the stand that talks, sings, sighs and shouts for a goal, the whistle, and the ball
  shout(name) {
    const s = this.sound, c = s.c; if (!c || !s.playing || !s.bufs[name]) return 0;
    this.quiet(.15); const b = c.createBufferSource(), v = c.createGain(); b.buffer = s.bufs[name]; v.gain.value = this.loud() * 1.5; b.connect(v).connect(s.out); b.start(); this.cry = { b, v }; s.heard.push(name); return b.buffer.duration;
  }
  quiet(t) { const y = this.cry, c = this.sound.c; this.cry = null; if (y) { y.v.gain.setTargetAtTime(0, c.currentTime, t / 3); y.b.stop(c.currentTime + t * 2); } }
  hush() { this.quiet(.5); const m = this.murmur, c = this.sound.c; this.murmur = null; if (m) { m.v.gain.setTargetAtTime(0, c.currentTime, .2); m.b.stop(c.currentTime + 1.2); } }
  loud() { const e = this.en.rig.cam.position, h = this.ground0 ??= this.en.city.height(PITCH.x, PITCH.z); return .75 / (1 + (Math.hypot(e.x - PITCH.x, e.y - h, e.z - PITCH.z) / 110) ** 2); }
  // a whistle with a pea in it: two near tones that tremble
  whistle(...long) {
    const s = this.sound, c = s.c; if (!c || !s.playing) return;
    let t = c.currentTime + .05; const k = this.loud();
    for (const d of long) {
      const v = c.createGain(), trem = c.createOscillator(), deep = c.createGain(); trem.frequency.value = 34; deep.gain.value = .05 * k; trem.connect(deep).connect(v.gain);
      v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.11 * k, t + .02); v.gain.setValueAtTime(.11 * k, t + d - .04); v.gain.linearRampToValueAtTime(0, t + d); v.connect(s.out);
      for (const f of [2790, 2960]) { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.connect(v); o.start(t); o.stop(t + d); }
      trem.start(t); trem.stop(t + d); const end = deep; trem.onended = () => { end.disconnect(); v.disconnect(); }; t += d + .12;
    }
    s.heard.push('whistle');
  }
  stand() {
    const g = this.game, s = this.sound, c = s.c, ours = !this.match || /κ[οό]ρνο/i.test([this.match.title, this.match.props.home, this.match.props.away].join(' '));
    if (c && !this.asked) { this.asked = true; for (const n of ['kornoscrowd', 'kornos1', 'kornos2', 'kornosgoal', 'kornosooh']) fetch(`./sounds/${n}.mp3`).then(r => r.arrayBuffer()).then(b => c.decodeAudioData(b)).then(b => { s.bufs[n] = b; }).catch(() => {}); }
    if (c && !this.murmur && s.bufs.kornoscrowd) { const b = c.createBufferSource(), v = c.createGain(); b.buffer = s.bufs.kornoscrowd; b.loop = true; v.gain.value = 0; b.connect(v).connect(s.out); b.start(); this.murmur = { b, v }; }
    if (this.murmur) { const b = g.ball, near = clamp((Math.abs(b.u) - 18) / 30, 0, 1); this.murmur.v.gain.setTargetAtTime(this.loud() * (.28 + .3 * near) * (g.now < g.sing ? .35 : 1), c.currentTime, .4); }
    if (this.cry) this.cry.v.gain.setTargetAtTime(this.loud() * 1.5, c.currentTime, .2);
    const total = g.score[0] + g.score[1];
    if (g.heard == null) { g.heard = total; g.mine = g.score[0]; g.hung = true; }
    if (total > g.heard) { g.heard = total; g.hung = true; this.whistle(.7); if (ours && g.score[0] > (g.mine ?? 0)) { this.shout('kornosgoal'); g.song = 'ΓΚΟΟΟΛ!'; g.sing = g.now + 4; } else if (ours) { this.shout('kornosooh'); g.sing = 0; } g.mine = g.score[0]; g.next = g.now + 9; }
    if (g.hung && g.wait <= 0) { g.hung = false; this.whistle(.9); }
    if (g.only != null && g.called !== g.only) this.whistle(.28); g.called = g.only;
    if (g.miss) { if (g.miss === 1 && g.wait <= 0 && !(g.now < g.sing)) { this.shout('kornosooh'); g.next = Math.max(g.next ?? 0, g.now + 3.5); } g.miss = 0; }
    if (!ours) return;
    g.next ??= g.now + 4;
    if (g.now > g.next && g.wait <= 0) { g.turns = (g.turns ?? 0) + 1; const b = g.turns % 3 === 0, d = this.shout(b ? 'kornos2' : 'kornos1') || 8; g.song = b ? 'ΠΑΜΕ ΚΟΡΝΟΣ, ΠΑΜΕ!' : 'ΚΟΡΝΟΣ! ΚΟΡΝΟΣ!'; g.sing = g.now + d - .9; g.next = g.now + d + 4 + rnd() * 6; }
  }
  // nobody strolls inside the walls of the stadium: those who are there come with the match
  offPitch = (x, z) => { if (x < 911 || x > 1088 || z < 501 || z > 667) return false; let odd = false; for (let i = 0, j = WALL.length - 1; i < WALL.length; j = i++) { const [a, b] = WALL[i], [c, d] = WALL[j]; if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) odd = !odd; } return odd; };
  play(near) {
    if (!this.match && !this.friendly || Math.hypot(near.x - PITCH.x, near.z - PITCH.z) > 420) { this.ball.visible = this.ring0.visible = false; if (this.flag) this.flag.visible = false; this.game = null; this.hush(); return; }
    if (!this.game) this.kickoff();
    const g = this.game, t = this.now(), P = PITCH, people = this.people; g.me = this.on ? 9 : null;
    for (let left = clamp(t - g.t, 0, .12); left > 1e-4; left -= .03) this.step(Math.min(left, .03)); g.t = t; this.stand();
    const xz = (u, v) => [P.x + u * P.ax + v * P.wx, P.z + u * P.az + v * P.wz], ours = !this.match;
    // shirt, shorts, and whether the name of the club is on the back
    const kit = [ours ? [[.56, .015, .03], [.56, .015, .03], 2] : [[.04, .3, .1], [.02, .02, .025], 1], [[.75, .75, .72], [.07, .12, .35], 1], [[.02, .33, .42], [.02, .02, .02], 1], [[.03, .03, .035], [.03, .03, .035], 1]];
    people.off = null; const put = (p, k, i) => {
      const [x, z] = xz(p.u, p.v), hd = Math.atan2(p.fu * P.ax + p.fv * P.wx, -(p.fu * P.az + p.fv * P.wz)), kt = (g.now - p.kick) / .4;
      const [mode, ph] = kt < 1 && p.sp < 5 ? [.45, -.7 + 2.1 * Math.min(1, kt * 1.6)] : p.cheer > 0 && p.sp < 2.8 ? [.15, 0] : p.sp > 2.8 ? [1.4, p.ph] : p.sp > .3 ? [1, p.ph] : [0, 0];
      people.kit = kit[k]; people.put(x, z, hd, mode, ph, false, g.ids[i], false);
    };
    g.men.forEach((p, i) => put(p, p.k ? p.side : 2, i)); put(g.ref, 3, 22); people.kit = null;
    g.crowd.forEach((c, i) => {
      const up = (g.joy > 0 || g.now < g.sing) && c.n % 3, q = this.zg(c.n, 36); people.floor = c.y;
      people.kit = q < .5 ? [[.03, .03, .035], q < .2 ? [.2, .21, .23] : [.05, .06, .09], 0] : q < .64 && ours ? [[.5, .02, .03], [.05, .06, .09], 0] : null;
      people.put(c.x, c.z, c.hd, up || c.n === 900 ? .15 : c.sit ? 2 : 0, 0, c.n !== 900 && c.n % 8 === 0, g.ids[24 + i], false);
    });
    people.floor = null; g.bench.forEach((c, i) => { // their own goal lifts them off the bench
      const up = g.joy > 0 && g.kicks === 1 - c.side; people.kit = c.wear === 2 ? [[.03, .03, .035], [.04, .04, .05], 0] : c.wear ? kit[c.side] : [c.side ? [.05, .08, .2] : [.05, .05, .055], kit[c.side][1], 0];
      people.put(c.x, c.z, c.hd, up ? .15 : c.sit ? 2 : 0, 0, false, g.ids[124 + i], false);
    });
    people.kit = null; people.off = this.offPitch; if (this.flag) this.flag.visible = ours;
    const [x, z] = xz(g.ball.u, g.ball.v); this.ball.position.set(x, this.en.city.height(x, z) + .17 + g.ball.h, z); this.ball.visible = true;
    const me = this.on ? g.men[9] : null; this.ring0.visible = !!me;
    if (me) { const [x, z] = xz(me.u, me.v); this.ring0.position.set(x, this.en.city.height(x, z) + .07, z); }
  }

  // ---- the name of the club: on boards around the pitch, and on the back of the shirts
  words(w, h, back, ink, lines, crests = []) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    if (back) { x.fillStyle = back; x.fillRect(0, 0, w, h); }
    x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (const [text, size, y] of lines) { x.font = `800 ${size}px "Commissioner Variable",Arial,sans-serif`; x.fillText(text, w / 2, y, w * .94); }
    if (this.ready && this.crest) for (const [u, v, d] of crests) { x.fillStyle = '#fff'; x.beginPath(); x.arc(u, v, d / 2, 0, 7); x.fill(); x.drawImage(this.crest, u - d / 2, v - d / 2, d, d); }
    const t = new this.Tex(c); t.colorSpace = this.srgb; t.anisotropy = 8; return t;
  }
  boards() {
    if (this.signs || !this.ready) return;
    const P = PITCH; let pos = [], uv = [], nor = []; const add = (u, v, du, dv, w, h) => { // a board that stands at a place and runs along a way, to be read from both sides
      const at = k => { const a = u + du * k * w / 2, b = v + dv * k * w / 2; return [P.x + a * P.ax + b * P.wx, P.z + a * P.az + b * P.wz]; };
      for (const s of [1, -1]) {
        const [x, z] = at(-s), [X, Z] = at(s), L = Math.hypot(X - x, Z - z), n = [-(Z - z) / L, 0, (X - x) / L], o = .04, y = this.en.city.height(x, z) + .12, Y = this.en.city.height(X, Z) + .12;
        const q = [[x + n[0] * o, y, z + n[2] * o, 0, 0], [X + n[0] * o, Y, Z + n[2] * o, 1, 0], [X + n[0] * o, Y + h, Z + n[2] * o, 1, 1], [x + n[0] * o, y + h, z + n[2] * o, 0, 1]];
        for (const k of [0, 1, 2, 0, 2, 3]) { pos.push(q[k][0], q[k][1], q[k][2]); uv.push(q[k][3], q[k][4]); nor.push(...n); }
      }
    };
    for (let i = -3; i <= 3; i++) add(i * 12.4, -33.9, 1, 0, 11.6, 1);
    for (const i of [-2, -1, 1, 2]) for (const e of [-1, 1]) add(e * 54, i * 12 - Math.sign(i) * 2, 0, 1, 11, 1);
    add(0, 50.8, .9994, -.0228, 30, 1.75); // the large one, on the wall behind the benches
    const paint = words => {
      const g = new this.Geo(); g.setAttribute('position', new this.Attr(pos, 3)); g.setAttribute('normal', new this.Attr(nor, 3)); g.setAttribute('uv', new this.Attr(uv, 2));
      const m = new this.Mesh(g, new this.Mat({ uniforms: { ...this.U, words: { value: words } },
        vertexShader: this.md + 'varying vec2 vT; varying vec3 vW; varying vec3 vN; void main(){ vT=uv; vN=normal; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
        fragmentShader: this.pd + 'uniform sampler2D words; varying vec2 vT; varying vec3 vW; varying vec3 vN; void main(){ gl_FragColor=vec4(fog(lit(texture2D(words,vT).rgb,normalize(vN),vW,1.),vW,cameraPosition),1.); }' }));
      m.renderOrder = 8; m.frustumCulled = false; this.en.scene.add(m); pos = []; uv = []; nor = []; return m;
    };
    this.signs = paint(this.words(2320, 200, '#b8101f', '#ffd21f', [['KORNOS FC 2013', 164, 110]], [[240, 100, 184], [2080, 100, 184]]));
    this.stands(); this.outline();
    { // the ticket office, on the outside of the wall by the gate
      const [x, z, X, Z] = [949, 610.35, 952.4, 610.15], y = this.en.city.height(951, 610.3) + 1.75;
      for (const [a, b, Y, u, v] of [[x, z, 0, 0, 0], [X, Z, 0, 1, 0], [X, Z, .6, 1, 1], [x, z, 0, 0, 0], [X, Z, .6, 1, 1], [x, z, .6, 0, 1]]) { pos.push(a, y + Y, b); uv.push(u, v); nor.push(.06, 0, .998); }
      paint(this.words(680, 120, '#eceae4', '#33302c', [['ΤΑΜΕΙΟ - ΕΙΣΙΤΗΡΙΑ', 54, 64]]));
    }
  }

  // planks and tubes of the stand, and the bent posts of the fence with their wires
  stands() {
    const S = STAND, pos = [], nor = [], col = [], uv = [], WOOD = [.34, .29, .23, 1], TUBE = [.4, .42, .44, 0], H = (x, z) => this.en.city.height(x, z);
    const bar = (a, b, w, h, c) => {
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1; d.forEach((v, i) => { d[i] = v / L; });
      const n = Math.hypot(d[0], d[2]), s = n > .05 ? [-d[2] / n, 0, d[0] / n] : [1, 0, 0], u = [s[1] * d[2] - s[2] * d[1], s[2] * d[0] - s[0] * d[2], s[0] * d[1] - s[1] * d[0]];
      const at = (e, i, j) => [0, 1, 2].map(k => e[k] + s[k] * i * w / 2 + u[k] * j * h / 2);
      const face = (p, q, r, t, m, l) => { for (const [v, x, y] of [[p, 0, 0], [q, l, 0], [r, l, 1], [p, 0, 0], [r, l, 1], [t, 0, 1]]) { pos.push(...v); nor.push(...m); col.push(...c); uv.push(x, y); } };
      for (const [i, j, k, l] of [[1, -1, 1, 1], [-1, -1, -1, 1], [-1, 1, 1, 1], [-1, -1, 1, -1]]) face(at(a, i, j), at(b, i, j), at(b, k, l), at(a, k, l), i === k ? s.map(v => v * i) : u.map(v => v * j), L);
      for (const [e, g] of [[a, -1], [b, 1]]) face(at(e, -1, -1), at(e, 1, -1), at(e, 1, 1), at(e, -1, 1), d.map(v => v * g), w);
    };
    for (let k = 0; k < S.parts; k++) {
      const s0 = k * (S.len + S.gap), s1 = s0 + S.len, y = this.base(k); for (let s = s0 + .6; s < s1 - .3; s += .9) { const [x, z] = spot(s, .4); GEAR.seats.push({ x, z, y: y + .455, hd: Math.atan2(S.sz, S.sx), wall: true, busy: () => !!this.game }); } const P = (s, b, h) => { const [x, z] = spot(s, b); return [x, y + h, z]; }, G = (s, b) => { const [x, z] = spot(s, b); return [x, H(x, z) - .1, z]; }, back = S.rows * S.deep, top = (S.rows - 1) * S.up + .45;
      for (let r = 0; r < S.rows; r++) {
        for (const o of [-.1, .07]) bar(P(s0, .42 + r * S.deep + o, r * S.up + .43), P(s1, .42 + r * S.deep + o, r * S.up + .43), .15, .05, WOOD);
        if (r) for (const o of [-.1, .07]) bar(P(s0, r * S.deep - .02 + o, r * S.up - .02), P(s1, r * S.deep - .02 + o, r * S.up - .02), .15, .05, WOOD);
      }
      for (let i = 0; i <= 3; i++) { const s = s0 + .1 + (S.len - .2) * i / 3; // the frames under them
        bar(P(s, .1, -.02), P(s, back - .1, top - .12), .06, .06, TUBE);
        for (let r = 0; r < S.rows; r++) bar(G(s, .42 + r * S.deep), P(s, .42 + r * S.deep, r * S.up + .4), .05, .05, TUBE);
      }
      for (const s of [s0 - .06, s1 + .06]) { // the double rails that climb at both ends
        bar(G(s, 0), P(s, 0, 1.15), .07, .07, TUBE); bar(G(s, back), P(s, back, top + 1), .07, .07, TUBE);
        for (const o of [0, .48]) bar(P(s, 0, 1.15 - o), P(s, back, top + 1 - o), .06, .06, TUBE);
      }
      for (const o of [0, .48]) bar(P(s0 - .06, back, top + 1 - o), P(s1 + .06, back, top + 1 - o), .06, .06, TUBE);
    }
    for (const W of WALLS.slice(1, 4)) for (let i = 1; i < W.length; i++) { // the arms lean over the side of the people
      const [a, b] = W[i - 1], [c, d] = W[i], L = Math.hypot(c - a, d - b), n = Math.round(L / 2.6), ox = -(d - b) / L, oz = (c - a) / L; let was = null;
      for (let j = 0; j <= n; j++) {
        const x = a + (c - a) * j / n, z = b + (d - b) * j / n, y = H(x, z), arm = t => [x + ox * .5 * t, y + 2.5 + .42 * t, z + oz * .5 * t];
        bar([x, y - .1, z], arm(0), .065, .065, TUBE); bar(arm(0), arm(1), .06, .06, TUBE);
        const now = [.3, .65, 1].map(arm); if (was) now.forEach((p, q) => bar(was[q], p, .014, .014, TUBE)); was = now;
      }
    }
    this.rooms(bar); this.huts(bar);
    const g = new this.Geo(); for (const [n, v, k] of [['position', pos, 3], ['normal', nor, 3], ['tint', col, 4], ['uv', uv, 2]]) g.setAttribute(n, new this.Attr(v, k));
    const m = new this.Mesh(g, new this.Mat({ uniforms: { ...this.U }, side: 2,
      vertexShader: this.md + 'attribute vec4 tint; varying vec4 vC; varying vec2 vT; varying vec3 vW; varying vec3 vN; void main(){ vC=tint; vT=uv; vN=normal; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
      fragmentShader: this.pd + 'varying vec4 vC; varying vec2 vT; varying vec3 vW; varying vec3 vN; void main(){ vec3 a=vC.rgb, N=normalize(vN); if(dot(N,cameraPosition-vW)<0.) N=-N; if(vC.a>.5) a*=.62+.5*noise(vec2(vT.x*1.3,vT.y*9.)+vW.yy*7.)+.25*noise(vec2(vT.x*.5,vT.y*30.)); gl_FragColor=vec4(fog(lit(a,N,vW,1.),vW,cameraPosition),1.); }' }));
    m.userData.depth = new this.Mat({ uniforms: { ...this.U }, vertexShader: this.md + 'void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'void main(){}', side: 2, colorWrite: false });
    m.renderOrder = 8; m.frustumCulled = false; this.en.scene.add(m); this.en.casters.push(m); this.en.sDirty = true;
    { // the black flag of the fans, waved from the highest row
      const [x, z] = spot(S.len * 1.5 + S.gap, .05 + 4 * S.deep), y = this.base(1) + 4 * S.up + 1.5, p = [], t = [];
      const quad = (u0, v0, u1, v1, k) => { for (const [u, v] of [[u0, v0], [u1, v0], [u1, v1], [u0, v0], [u1, v1], [u0, v1]]) { p.push(u, v, k); t.push(u, v); } };
      for (let i = 0; i < 16; i++) for (let j = 0; j < 6; j++) quad(i / 16, j / 6, (i + 1) / 16, (j + 1) / 6, 1); quad(0, 0, 1, 1, 0);
      const f = new this.Geo(); f.setAttribute('position', new this.Attr(p, 3)); f.setAttribute('uv', new this.Attr(t, 2));
      this.flag = new this.Mesh(f, new this.Mat({ side: 2, uniforms: { ...this.U, words: { value: this.words(512, 352, '#17161a', '#f39a1e', [['ΚΟΡΝΟΣ', 108, 70]], [[256, 232, 190]]) }, hand: { value: this.en.rig.cam.position.clone().set(x, y, z) } },
        vertexShader: this.md + 'uniform vec3 hand; varying vec2 vT; varying vec3 vW; varying float vK; void main(){ vT=uv; vK=position.z; float s=.45*sin(uTime*2.1), c=cos(s); vec2 q; float w=0.; if(vK>.5){ q=vec2(position.x*1.75,1.15+position.y*1.2-position.x*.22*(1.+.4*sin(uTime*2.1))); w=.16*position.x*sin(position.x*7.-uTime*7.)+.05*sin(position.y*5.+uTime*4.)*position.x; } else q=vec2((position.x-.5)*.035,position.y*2.4-.35); q=vec2(q.x*c+q.y*sin(s),q.y*c-q.x*sin(s)); vec3 p=hand+vec3(w,q.y,q.x); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }',
        fragmentShader: this.pd + 'uniform sampler2D words; varying vec2 vT; varying vec3 vW; varying float vK; void main(){ vec3 N=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(N,cameraPosition-vW)<0.) N=-N; vec2 q=vT; if(cameraPosition.x>vW.x) q.x=1.-q.x; vec3 a=vK>.5?texture2D(words,q).rgb:vec3(.3,.22,.14); gl_FragColor=vec4(fog(lit(a,N,vW,1.)+a*.12*(1.-uNight),vW,cameraPosition),1.); }' }));
      this.flag.renderOrder = 8; this.flag.frustumCulled = false; this.flag.visible = false; this.en.scene.add(this.flag);
    }
  }

  // a shelter: a frame of iron, a back of ribbed sheet, a round white roof, and the bench inside
  huts(bar) {
    const WHITE = [.72, .72, .69, 0], SHEET = [.5, .5, .45, 0], RIB = [.36, .36, .32, 0], PANE = [.58, .62, .62, 0], BLACK = [.03, .03, .035, 0], BIN = [.2, .24, .06, 0], LID = [.06, .2, .5, 0], RED = [.6, .06, .04, 0];
    for (const H of HUTS) {
      const h = H.half, D = 1.6, y0 = Math.max(...[-h, 0, h].map(a => this.en.city.height(...hut(H, a, .8)))), at = (a, b, y) => { const [x, z] = hut(H, a, b); return [x, y0 + y, z]; }, I = H.c;
      const box = (a0, a1, b0, b1, l, t, c) => bar(at(a0, (b0 + b1) / 2, (l + t) / 2), at(a1, (b0 + b1) / 2, (l + t) / 2), b1 - b0, t - l, c);
      box(-h - .1, h + .1, -.1, D + .1, -.5, .04, [.4, .39, .36, 0]);
      box(-h, h, D - .03, D, .04, 2.1, SHEET); for (let a = -h + .1; a < h; a += .22) box(a - .025, a + .025, D - .06, D - .03, .04, 2.1, RIB);
      for (const a of [-h, h]) {
        for (const b of [0, D]) box(a - .04, a + .04, b - .04, b + .04, 0, 2.12, I);
        box(a - .012, a + .012, 0, D, .04, 1, WHITE); box(a - .012, a + .012, 0, D, 1.05, 2.1, PANE); for (const y of [1.02, 2.1]) box(a - .03, a + .03, 0, D, y - .03, y + .03, I);
      }
      for (const b of [0, D]) box(-h, h, b - .035, b + .035, 2.07, 2.14, I);
      const arc = t => [D / 2 - Math.cos(t) * (D / 2 + .14), 2.12 + Math.sin(t) * .5], N = 10; // the roof, and its round ends
      for (let i = 0; i < N; i++) {
        const p = arc(Math.PI * i / N), q = arc(Math.PI * (i + 1) / N); bar(at(0, ...p), at(0, ...q), 2 * h + .24, .035, WHITE);
        for (const a of [-h, h]) { const m = (p[0] + q[0]) / 2, w = Math.abs(q[0] - p[0]); box(a - .012, a + .012, m - w / 2, m + w / 2, 2.1, (p[1] + q[1]) / 2, WHITE); }
      }
      for (let a = -2.8; a < 3; a += .8) { const [x, , z] = at(a, 1.08, 0); GEAR.seats.push({ x, z, y: y0 + .45, hd: Math.atan2(-PITCH.wx, PITCH.wz), wall: true, busy: () => !!this.game }); }
      box(-h + .1, h - .1, .92, 1.34, .39, .45, I); box(-h + .1, h - .1, 1.42, 1.47, .62, .98, I); for (const a of [-h + .4, 0, h - .4]) box(a - .03, a + .03, .98, 1.3, .04, .39, I);
      const s = H.u < 0 ? -1 : 1; // the bin, the bags, the crate with the bottles
      box(s * (h + 1) - .26, s * (h + 1) + .26, .9, 1.42, -.1, .74, BIN); box(s * (h + 1) - .29, s * (h + 1) + .29, .87, 1.45, .74, .8, LID);
      box(-.9, -.35, .12, .42, .04, .34, BLACK); box(1.2, 1.62, .05, .33, .04, .26, RED); for (const a of [1.28, 1.41, 1.54]) box(a - .035, a + .035, .15, .22, .26, .4, WHITE);
    }
  }

  // the canteen, a hut of white panels with a porch of sheet iron, and the changing rooms, long, flat and low
  rooms(bar) {
    const frame = (x, z, X, Z, gx, gz) => {
      const L = Math.hypot(X - x, Z - z), ex = (X - x) / L, ez = (Z - z) / L, y0 = this.en.city.height(gx, gz), at = (u, v, y) => [x + ex * u - ez * v, y0 + y, z + ez * u + ex * v]; // u to the south, v to the west
      return { at, box: (u0, u1, v0, v1, a, b, c) => bar(at(u0, (v0 + v1) / 2, (a + b) / 2), at(u1, (v0 + v1) / 2, (a + b) / 2), v1 - v0, b - a, c), sheet: (v0, y0, v1, y1, u0, u1, t, c) => bar(at((u0 + u1) / 2, v0, y0), at((u0 + u1) / 2, v1, y1), u1 - u0, t, c), fall: (u0, y0, u1, y1, v0, v1, t, c) => bar(at(u0, (v0 + v1) / 2, y0), at(u1, (v0 + v1) / 2, y1), v1 - v0, t, c) };
    };
    const WHITE = [.66, .66, .63, 0], SHEET = [.36, .33, .3, 0], GREY = [.42, .43, .43, 0], WOOD = [.36, .28, .2, 1], BLACK = [.025, .025, .028, 0], DARK = [.06, .07, .08, 0], ORANGE = [.62, .17, .05, 0], BLUE = [.05, .08, .2, 0], IRON = [.5, .51, .52, 0];
    { const { at, box, sheet, fall } = frame(975.6, 561.8, 976.1, 568.3, 973, 566);
      box(0, 6, 0, 5.2, -1.2, 2.5, WHITE); sheet(-.2, 2.66, 5.4, 2.5, -.2, 6.15, .1, GREY);
      for (let v = .65; v < 5.2; v += .65) { box(5.99, 6.015, v - .012, v + .012, 0, 2.5, GREY); box(-.015, .01, v - .012, v + .012, 0, 2.5, GREY); } for (let u = .6; u < 6; u += .6) for (const v of [0, 5.2]) box(u - .012, u + .012, v - .015, v + .015, 0, 2.5, GREY);
      box(5.98, 6.04, .7, 1.6, 0, 2.05, WOOD); box(5.98, 6.05, 2.3, 4.5, 1, 2, DARK); box(6, 6.45, 2.2, 4.6, .92, .98, WOOD);
      fall(5.95, 2.5, 9.4, 2.15, -.1, 5.4, .04, SHEET); for (let v = 0; v <= 5.4; v += .3) fall(5.95, 2.53, 9.4, 2.18, v - .05, v + .05, .04, GREY);
      for (const v of [.1, 2.7, 5.2]) box(9, 9.11, v - .055, v + .055, -.5, 2.16, WOOD); box(8.98, 9.12, -.1, 5.4, 2.04, 2.15, WOOD);
      box(-4, -1.2, .4, 3.4, -1.2, 2.05, WHITE); sheet(.2, 2.15, 3.6, 2.08, -4.15, -1.05, .07, GREY);
      for (const [u, v] of [[6.9, -.75], [7.65, -.75], [8.4, -.75], [6.6, 4.8]]) for (let k = 0; k < 4; k++) { const c = Math.cos(k * Math.PI / 8), s = Math.sin(k * Math.PI / 8), r = .3, w = 2 * r * Math.tan(Math.PI / 8); for (const y of [[0, .88, 0], [.28, .31, .015], [.58, .61, .015]]) bar(at(u - c * (r + y[2]), v - s * (r + y[2]), (y[0] + y[1]) / 2), at(u + c * (r + y[2]), v + s * (r + y[2]), (y[0] + y[1]) / 2), w, y[1] - y[0], BLACK); }
      for (const [u, v] of [[7.7, 1.4], [7.8, 3.7]]) {
        box(u - .04, u + .04, v - .04, v + .04, 0, .72, WHITE); for (let k = 0; k < 4; k++) { const c = Math.cos(k * Math.PI / 8) * .45, s = Math.sin(k * Math.PI / 8) * .45; bar(at(u - c, v - s, .735), at(u + c, v + s, .735), .373, .03, WHITE); }
        for (const [q, c] of [[.6, ORANGE], [2.6, WHITE], [4.4, ORANGE]]) { const a = u + .85 * Math.cos(q), b = v + .85 * Math.sin(q); box(a - .21, a + .21, b - .21, b + .21, .41, .45, c); for (const i of [-.18, .18]) for (const j of [-.18, .18]) box(a + i - .02, a + i + .02, b + j - .02, b + j + .02, -.03, .41, c); box(a + .17, a + .21, b - .21, b + .21, .45, .85, c); }
      }
    }
    { const [X, Z] = house(HOUSE.len, 0), { box, sheet } = frame(HOUSE.x, HOUSE.z, X, Z, ...house(HOUSE.len / 2, HOUSE.deep / 2)), RED = [.5, .17, .1, 0], L = HOUSE.len, D = HOUSE.deep;
      box(0, L, 0, D, -1.2, 2.5, WHITE); sheet(-.3, 2.78, D + .3, 2.56, -.3, L + .3, .12, RED);
      box(.7, 1.65, -.04, .02, 0, 2.05, BLUE); box(L - 2.1, L - .7, -.04, .02, 1, 1.9, DARK); box(L - 2.2, L - .6, -.08, .02, .94, 1, WHITE); }
    { const { box, sheet } = frame(975, 609.25, 975.75, 635, 972, 622);
      box(0, 25.8, 0, 6.6, -1.5, 2.7, WHITE); box(-.35, 26.15, -.35, 6.95, 2.7, 2.88, IRON);
      for (const u of [3, 9.5, 16, 22.5]) { box(u - .5, u + .5, -.04, .02, 0, 2.1, BLUE); box(u + 2, u + 3.2, -.04, .02, 1.5, 2.1, DARK); }
      for (const u of [4.5, 15]) { sheet(1.6, 3.1, 3.4, 4, u, u + 3.2, .07, BLUE); for (const i of [.1, 1.75]) box(u + i, u + i + 1.35, 3.45, 3.95, 3.85, 4.35, IRON); for (const i of [.1, 3]) box(u + i, u + i + .06, 3.5, 3.56, 2.85, 3.9, IRON); }
    }
  }

  // from far away the wall is thinner than a pixel: a line along its top keeps it on the map
  outline() {
    const line = (W, up, color, width) => {
      const p = []; for (let i = 1; i < W.length; i++) { const [a, b] = W[i - 1], du = W[i][0] - a, dv = W[i][1] - b, n = Math.ceil(Math.hypot(du, dv) / 6); for (let j = 0; j < n; j++) for (const k of [j, j + 1]) { const x = a + du * k / n, z = b + dv * k / n; p.push(x, this.en.city.height(x, z) + up, z); } }
      const l = new this.Seg(new this.SegGeo().setPositions(p), new this.SegMat({ color, linewidth: width, transparent: true, opacity: 0, depthWrite: false })); l.renderOrder = 9; l.frustumCulled = false; l.visible = false; this.en.scene.add(l); return l;
    };
    this.lines = [line(WALL.slice(0, 12), 2.4, 0xd9d3c4, 2.4), ...WALLS.slice(1, 4).map(W => line(W, 2.6, 0xaab0b2, 1.2))];
  }

  // the glow of the four floodlights
  lamps() {
    const P = PITCH, y0 = this.en.city.height(P.x, P.z); this.U.uFloodY.value = y0 + 17;
    const pos = [], uv = []; for (const [x, z] of MASTS) { const d = Math.hypot(P.x - x, P.z - z), y = this.en.city.height(x, z) + 16.8; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { pos.push(x + (P.x - x) / d * .5, y, z + (P.z - z) / d * .5); uv.push(a, b); } }
    const g = new this.Geo(); g.setAttribute('position', new this.Attr(pos, 3)); g.setAttribute('uv', new this.Attr(uv, 2));
    this.glow = new this.Mesh(g, new this.Mat({ uniforms: { ...this.U }, transparent: true, depthWrite: false, blending: 2,
      vertexShader: this.md + 'varying vec2 vT; void main(){ vT=uv; vec4 p=viewMatrix*vec4(position,1.); float r=max(4.5,-p.z*.016); p.xy+=uv*r; p.z+=1.5; gl_Position=projectionMatrix*p; }',
      fragmentShader: 'precision highp float; uniform float uFlood; varying vec2 vT; void main(){ float d=dot(vT,vT); if(d>1.) discard; gl_FragColor=vec4(vec3(1.,.96,.86)*(exp(-d*90.)*5.+exp(-d*9.)*.55+exp(-d*3.)*.12*(1.-d))*uFlood,1.); }' }));
    this.glow.renderOrder = 45; this.glow.frustumCulled = false; this.glow.visible = false; this.en.scene.add(this.glow);
  }

  // ---- to play with them
  controls() {
    const { X } = this, rig = this.en.rig, act = k => e => { e?.preventDefault?.(); if (this.game) this.game.act = k; };
    this.score = X('b', {}, ''); this.time = X('time', {}, '00:00'); this.dots = X('button', { type: 'button', class: 'more', 'aria-expanded': 'false', 'aria-label': this.t('Επιλογές αγώνα', 'Match options'), onclick: () => this.menu(!this.hud.classList.contains('open')) }, '⋯'); this.want = [0, 0, false]; this.stick = [0, 0];
    this.hud = X('div', { class: 'walkbar playbar', hidden: true }, X('div', { class: 'score' }, X('img', { src: './city/kornosfc.png', alt: '' }), X('span', {}, this.t('Κόρνος', 'Kornos')), this.score, X('span', { class: 'away' }, this.t('Φιλοξενούμενοι', 'Visitors')), this.time, this.dots),
      X('p', { class: 'keys' }, this.t('Βελάκια ή WASD για τρέξιμο, Shift για σπριντ, κενό για πάσα (ή για να ζητήσεις μπάλα), F για σουτ ή για να κλέψεις την μπάλα, Q και E για να κοιτάξεις γύρω.', 'Arrows or WASD to run, Shift to sprint, Space to pass (or to call for the ball), F to shoot or to steal the ball, Q and E to look around.')),
      X('p', { class: 'see' }, X('button', { type: 'button', onclick: () => this.fresh() }, this.t('Νέο παιχνίδι', 'New match')), X('button', { type: 'button', onclick: () => { this.menu(false); this.en.scores?.show('match'); } }, this.t('Λίστα σκορ', 'Best scores')), X('button', { type: 'button', onclick: () => this.leave() }, this.t('Βγες από το παιχνίδι', 'Leave the match')), X('button', { type: 'button', onclick: () => this.end() }, this.t('Τέλος φιλικού', 'End the friendly'))));
    const knob = X('i', {}), base = X('div', { class: 'stick' }, knob), drag = e => { const r = base.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1, n = Math.max(1, Math.hypot(x, y)); this.stick = [x / n, -y / n]; knob.style.transform = `translate(${x / n * 36}px,${y / n * 36}px)`; }, drop = () => { this.stick = [0, 0]; knob.style.transform = ''; };
    base.addEventListener('pointerdown', e => { base.setPointerCapture(e.pointerId); drag(e); }); base.addEventListener('pointermove', e => { if (base.hasPointerCapture(e.pointerId)) drag(e); });
    for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) base.addEventListener(k, drop);
    this.pads = X('div', { class: 'playpads', hidden: true }, base, X('div', {}, X('button', { type: 'button', class: 'pad', onpointerdown: act('pass') }, this.t('Πάσα', 'Pass')), this.shotB = X('button', { type: 'button', class: 'pad', onpointerdown: act('shot') }, this.t('Σουτ', 'Shoot'))));
    this.mark = X('div', { class: 'ballmark', hidden: true }, X('i', {}), X('b', {}));
    document.getElementById('ui').append(this.hud, this.pads, this.mark);
    addEventListener('pointerdown', e => { if (!this.hud.contains(e.target)) this.menu(false); }, true);
    addEventListener('keydown', e => {
      if (!this.on || e.target.closest?.('input,textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === ' ' || k.startsWith('arrow')) e.preventDefault();
      if (k === 'escape') { e.stopImmediatePropagation(); return this.leave(); }
      if (!e.repeat && (k === ' ' || k === 'f' || k === 'φ')) act(k === ' ' ? 'pass' : 'shot')();
    }, true);
    addEventListener('pagehide', () => { if (this.on) this.keep(); });
    const ended = rig.onWalkEnd; rig.onWalkEnd = () => { ended?.(); this.ended(); };
    const ring = []; for (let i = 0; i < 28; i++) for (const j of [i, i + 1]) ring.push(Math.cos(j / 28 * 6.2832) * .62, 0, Math.sin(j / 28 * 6.2832) * .62);
    this.ring0 = new this.Seg(new this.SegGeo().setPositions(ring), new this.SegMat({ color: 0xffd9a0, linewidth: 3, transparent: true, depthWrite: false }));
    this.ring0.renderOrder = 46; this.ring0.frustumCulled = false; this.ring0.visible = false; this.en.scene.add(this.ring0);
  }
  // the score of the one who plays is kept for some hours, also when the page is closed
  keep() { const g = this.game; if (g && !g.over && (g.clock > 0 || g.score[0] + g.score[1])) try { localStorage.setItem('kornos.match', JSON.stringify({ score: g.score, clock: Math.floor(g.clock), half: g.half, at: Date.now() })); } catch {} }
  kept() { try { const k = JSON.parse(localStorage.getItem('kornos.match')), c = k?.clock ?? 0; return k && Date.now() - k.at < 6 * 36e5 && k.score?.length === 2 && k.score.every(Number.isInteger) && c >= 0 && c < HALF * 2 && (k.score[0] + k.score[1] > 0 || c > 60) ? { score: k.score, clock: c, half: k.half === 2 ? 2 : 1 } : null; } catch { return null; } }
  forget() { try { localStorage.removeItem('kornos.match'); } catch {} }
  fresh() { this.menu(false); this.forget(); document.activeElement?.blur?.(); this.kickoff(); this.tell(); this.tick(); }
  tick() { const g = this.game, text = g.over ? this.t('Τέλος', 'Full time') : !g.run && g.half === 2 && g.clock === HALF ? this.t('Ημίχρονο', 'Half-time') : mmss(g.clock); if (this.time.textContent !== text) this.time.textContent = text;
    if (g.by != null) { const foe = g.men[g.by].side === 1, b = foe ? this.t('Κλέψιμο', 'Steal') : this.t('Σουτ', 'Shoot'); if (this.shotB.textContent !== b) { this.shotB.textContent = b; this.shotB.classList.toggle('steal', foe); } } }
  tell() { const s = this.game?.score ?? [0, 0]; this.score.textContent = `${s[0]} – ${s[1]}`; }
  // on a phone what one can do with the match is behind the three dots
  menu(on) { this.hud.classList.toggle('open', on); this.dots.setAttribute('aria-expanded', String(on)); }
  // from a button or from the link …/#match
  open() {
    const d = this.drive?.(); if (d?.on) d.stop();
    if (this.match) { this.app.select(null); this.app.close(); if (this.en.rig.walk) this.walk.stop(); this.en.rig.flyTo({ x: PITCH.x, z: PITCH.z, dist: 260, tilt: 55 }, 2); } else this.join();
  }
  join() {
    if (this.match || this.on) return;
    const rig = this.en.rig, az = Math.atan2(PITCH.ax, -PITCH.az) * 180 / Math.PI, dist = rig.walk ? this.walk.dist : rig.goal.dist;
    this.friendly = true; this.app.select(null); this.app.close(); document.activeElement?.blur?.();
    this.kickoff(); { const k = this.kept(); if (k) { Object.assign(this.game, { score: [...k.score], clock: k.clock, half: k.half, kicks: k.half - 1 }); this.say(this.t(`Συνεχίζεις από το ${k.score[0]} – ${k.score[1]}, στο ${mmss(k.clock)}`, `You go on from ${k.score[0]} – ${k.score[1]}, at ${mmss(k.clock)}`)); } } this.walk.start(PITCH.x, PITCH.z, az); this.walk.dist = dist; this.walk.el.hidden = true; this.walk.shot.hidden = true;
    document.body.classList.add('playing'); this.hud.hidden = this.pads.hidden = false; this.bar.hidden = true; this.far = 10; this.side = this.up = 0; this.az = this.azWas = az; this.pitchWas = 0;
    const w = rig.walk; w.pitch = 0; w.car = this; this.on = true; this.cam = null; this.tell(); this.tick(); this.en.resize();
  }
  // where the ball is: a mark above it, or at the edge of the screen an arrow towards it
  point(b, az, cx, cz) {
    const P = PITCH, x = P.x + b.u * P.ax + b.v * P.wx, z = P.z + b.u * P.az + b.v * P.wz, r = this.en.canvas.getBoundingClientRect(), s = this.at(x, z, b.h + .9, r), e = this.mark, me = this.game.men[9], d = Math.round(Math.hypot(b.u - me.u, b.v - me.v));
    const out = !s || s[0] < r.left + 30 || s[0] > r.right - 30 || s[1] < r.top + 30 || s[1] > r.bottom - 30; e.hidden = this.game.by === 9; e.classList.toggle('out', out);
    const text = out ? `${this.t('Μπάλα', 'Ball')} ${d} ${this.t('μ.', 'm')}` : ''; if (e.lastChild.textContent !== text) e.lastChild.textContent = text;
    if (!out) { e.style.transform = `translate(${s[0]}px,${s[1]}px) translate(-50%,-100%)`; e.firstChild.style.transform = ''; return; }
    const a = wrap(Math.atan2(x - cx, -(z - cz)) * 180 / Math.PI - az) * Math.PI / 180, k = Math.min(r.width * .42 / Math.max(Math.abs(Math.sin(a)), .01), r.height * .3 / Math.max(Math.abs(Math.cos(a)), .01));
    e.style.transform = `translate(${r.left + r.width / 2 + Math.sin(a) * k}px,${r.top + r.height * .45 - Math.cos(a) * k}px) translate(-50%,-50%)`; e.firstChild.style.transform = `rotate(${a * 180 / Math.PI + 180}deg)`;
  }
  leave() { if (this.on) this.walk.stop(); }
  // the friendly is over for good: the pitch empties and the score is not kept
  end() { this.leave(); this.forget(); this.friendly = false; this.game = null; this.look(); this.say(this.t('Τέλος φιλικού', 'The friendly is over')); }
  ended() {
    if (!this.on) return;
    this.keep(); this.menu(false); this.on = false; if (this.en.rig.walk?.car === this) this.en.rig.walk.car = null;
    this.hud.hidden = this.pads.hidden = this.mark.hidden = true; this.want = [0, 0, false]; document.body.classList.remove('playing'); this.look();
  }
  zoom(dy) { this.far = clamp(this.far * Math.exp(clamp(dy, -200, 200) * .0012), 5, 24); }
  // one frame of the one who plays: what they ask for, and the eye behind them, looking at the goal of the others with the ball, and for the ball without it
  ride(dt) {
    const rig = this.en.rig, w = rig.walk, cam = rig.cam, has = (...k) => k.some(e => rig.keys.has(e)), P = PITCH, p = this.game?.men[9], q = 1 - Math.exp(-dt * 9);
    const dy = w.az - this.azWas, dp = w.pitch - this.pitchWas; this.side = clamp(this.side + dy, -170, 170); this.up = clamp(this.up + dp, -12, 45);
    if (!rig.ptr.size) { const k = Math.exp(-dt * .9); this.side *= k; this.up *= k; }
    let f = +has('arrowup', 'w', 'ς') - +has('arrowdown', 's', 'σ') + this.stick[1], r = +has('arrowright', 'd', 'δ') - +has('arrowleft', 'a', 'α') + this.stick[0];
    const turn = +has('e', 'ε') - +has('q', ';'); if (turn) this.side = clamp(this.side + turn * 150 * dt, -170, 170);
    { const g = this.game, o = g?.ball, mine = g && g.by === 9, U = mine ? 50 : o?.u ?? 50, V = mine ? 0 : o?.v ?? 0, du = U - (p?.u ?? 0), dv = V - (p?.v ?? 0);
      if (g && !g.back && g.wait <= 0 && Math.hypot(du, dv) > (mine ? 1 : 3.5)) { const to = Math.atan2(du * P.ax + dv * P.wx, -(du * P.az + dv * P.wz)) * 180 / Math.PI, d = wrap(to - this.az); this.az += clamp(d * (1 - Math.exp(-dt * 2.4)), -130 * dt, 130 * dt); } }
    if (this.game?.back) { const d = wrap(Math.atan2(P.ax, -P.az) * 180 / Math.PI - this.az); this.az += clamp(d * (1 - Math.exp(-dt * 1.8)), -110 * dt, 110 * dt); }
    const az = this.az + this.side, a = az * Math.PI / 180, sx = Math.sin(a), sz = -Math.cos(a), X = sx * f - sz * r, Z = sz * f + sx * r;
    this.want = [X * P.ax + Z * P.az, X * P.wx + Z * P.wz, has('shift') || Math.hypot(...this.stick) > .93];
    const b = this.game?.ball, u = p?.u ?? 0, v = p?.v ?? 0, x = P.x + u * P.ax + v * P.wx, z = P.z + u * P.az + v * P.wz;
    this.cam = this.cam ? [this.cam[0] + (x - this.cam[0]) * q, this.cam[1] + (z - this.cam[1]) * q] : [x, z];
    const [cx, cz] = this.cam, el = (21 + this.up) * Math.PI / 180, y0 = this.en.city.height(cx, cz), px = cx - sx * this.far * Math.cos(el), pz = cz - sz * this.far * Math.cos(el), y = Math.max(y0 + 1.2 + this.far * Math.sin(el), this.en.city.height(px, pz) + .6);
    w.to = undefined; w.x = cx; w.z = cz; w.az = this.azWas = az; w.pitch = this.pitchWas = 0; w.eye = y;
    cam.up.set(0, 1, 0); cam.position.set(px, y, pz); cam.lookAt(cx + sx * 4, y0 + 1.2, cz + sz * 4); cam.fov = 58; cam.near = .3; cam.far = 14e3; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    const l = rig.pose; l.x = cx + sx * 45; l.z = cz + sz * 45; l.dist = 60; l.az = az; l.tilt = 12; Object.assign(rig.goal, l); rig.focusY = y; rig.focus.set(l.x, y, l.z);
    if (b) this.point(b, az, cx, cz);
  }

  frame() {
    { const on = this.lit && this.U.uLamps.value > .02 && this.en.city.height(PITCH.x, PITCH.z); if (on && !this.glow) this.lamps(); this.U.uFlood.value = on ? this.U.uLamps.value * 1.1 : 0; if (this.glow) this.glow.visible = !!on; }
    if (this.lines) { const d = this.en.rig.cam.position.distanceTo(this.mid ??= this.en.rig.cam.position.clone().set(PITCH.x, this.en.city.height(PITCH.x, PITCH.z), PITCH.z)), o = clamp((d - 500) / 500, 0, 1) * clamp((7000 - d) / 2000, 0, 1) * (1 - .7 * this.U.uNight.value); for (const l of this.lines) { l.visible = o > .01 && !this.en.rig.walk; l.material.opacity = o * .9; } }
    const n = performance.now(), sel = this.app.sel, pick = sel?.t === 'building' && sel.id ? sel : null;
    if (this.en.rig.walk) this.hot = null;
    this.show(this.hold.pick, this.en.rig.walk ? null : pick); this.show(this.hold.hover, this.hot && this.hot.id !== pick?.id ? this.hot : null);
    if (n - this.looked > 1000) { this.looked = n; this.look(); for (const [k, v] of this.people.wave) if (v < this.now()) this.people.wave.delete(k); }
    const g = this.game, s0 = g && g.now < g.sing && this.at(...spot(15.5, 1.7), 4.6); this.song.hidden = !s0;
    if (s0) { if (this.song.textContent !== g.song) this.song.textContent = g.song; this.song.style.transform = `translate(${s0[0]}px,${s0[1]}px) translate(-50%,-100%)`; }
    const b = this.bubble;
    if (b) { const s = this.at(b.x, b.z, 2.1); if (this.now() > b.end || this.en.rig.walk || !s) { b.el.remove(); this.bubble = null; } else b.el.style.transform = `translate(${s[0]}px,${s[1]}px) translate(-50%,-100%)`; }
  }
}
