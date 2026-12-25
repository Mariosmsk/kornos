// © 2026 Marios S. Kyriakou. All rights reserved.
// The tables outside the coffee shops and the taverns: whoever walks may take a free chair and order something. The other players see it (play.js).
import { Fun } from './fun-09a356c1.js';
const NEAR = 2.4, EAT = 50_000, RAD = Math.PI / 180; // metres; ms until the plate is empty
// plain things of the village, no menu of a real shop. They are sent by their number: 1 is the first, new ones go at the end (worker/play.js: 39 at most)
const MENU = [['☕', 'Κυπριακός καφές', 'Cyprus coffee'], ['🍋', 'Λεμονάδα', 'Lemonade'], ['💧', 'Νερό', 'Water'], ['🥙', 'Σουβλάκι', 'Souvlaki'], ['🍖', 'Σιεφταλιές', 'Sheftalies'], ['🥗', 'Χωριάτικη', 'Village salad'], ['🍟', 'Πατάτες', 'Chips'], ['🍒', 'Γλυκό του κουταλιού', 'Spoon sweet'],
  ['🥤', 'Φραπέ', 'Frappé'], ['🍊', 'Χυμός πορτοκάλι', 'Orange juice'], ['🍎', 'Χυμός ρόδι', 'Pomegranate juice'], ['🍵', 'Τσάι', 'Tea'], ['🍢', 'Μιξ σχάρας', 'Mixed grill'], ['🧀', 'Χαλλούμι στη σχάρα', 'Grilled halloumi'], ['🍕', 'Πίτσα', 'Pizza'], ['🫒', 'Ελιόπιτα', 'Olive pie'], ['🍰', 'Κέικ', 'Cake'], ['🔥', 'Σούβλα', 'Souvla'], ['🥤', 'Αναψυκτικό', 'Soft drink']];
// what each kind of place has; a place whose name says nothing is a restaurant
const CARDS = [[/Ρίγανη/, [1, 9, 10, 3, 4, 13, 5, 14, 6, 7]], [/Καφενείο|cafe|Σωματείο/i, [1, 9, 12, 10, 11, 2, 3, 8, 16, 17]], [/Πιτσαρία/, [15, 6, 7, 19, 2, 3]], [/Εκδρομικός/, [18, 5, 14, 6, 19, 3]], [/./, [4, 13, 5, 14, 6, 7, 19, 10, 3]]];
const WHITE = [.82, .8, .75], GLASS = [.6, .7, .74], MEAT = [.24, .1, .04], BREAD = [.72, .5, .25], RED = [.62, .06, .03], GREEN = [.13, .33, .06], GOLD = [.85, .55, .1];
// shapes turned on a wheel: [radius, height] pairs, a colour, where, how wide, how long and how turned
const ball = (r, h = r) => [0, 1, 2, 3, 4, 5].map(i => [Math.sin(i / 5 * Math.PI) * r, h * (1 - Math.cos(i / 5 * Math.PI))]);
const plate = r => [[[0, .004], [r * .7, .006], [r, .022], [r * .98, .016], [r * .7, 0]], WHITE];
const glass = (c, x = 0, z = 0) => [[[0, .002], [.028, .002], [.034, .11], [.031, .11], [.026, .012]], GLASS, x, z, c];
const full = (c, foam) => ({ drink: true, dish: [glass()], food: [[[[.026, .006], [.032, foam ? .08 : .095], [0, foam ? .08 : .095]], c], ...foam ? [[[[.032, .08], [.033, .104], [0, .106]], foam]] : []] });
const chips = (x0, z0, r, many) => Array.from({ length: many }, (_, i) => [[[0, 0], [.008, 0], [.008, .012], [0, .012]], GOLD, x0 + Math.sin(i * 2.4) * r * Math.sqrt(i / many), z0 + Math.cos(i * 2.4) * r * Math.sqrt(i / many), 5, 1, .014 + (i % 4) * .009, i * 1.1]);
const slab = (x, z, w, l, h, c, up = .012, turn = 0) => [[[0, 0], [.707, 0], [.707, h], [0, h]], c, x, z, w, l, up, turn, 4];
const DISH = [
  { drink: true, dish: [[[[0, .004], [.06, .006], [.07, .014]], WHITE], [[[.02, .012], [.036, .03], [.04, .065], [.036, .065], [.03, .03]], WHITE], glass(0, .12, .04)], food: [[[[0, .058], [.036, .058]], [.07, .03, .01]]] },
  full([.85, .75, .25]),
  full([.35, .55, .65]),
  { dish: [plate(.14)], food: [[ball(.1, .014), BREAD, 0, 0, 1.15, .8], ...[-.05, -.015, .02, .055].map((x, i) => [ball(.02), MEAT, x, (i % 2) * .03 - .02, 1.1, 1.3, .03]), [ball(.016), RED, .06, .05, 1, 1, .025], [ball(.016), RED, -.07, .04, 1, 1, .025], [ball(.02, .008), GREEN, 0, .055, 1.6, .8, .03]] },
  { dish: [plate(.14)], food: [...[-.045, 0, .045].map(x => [ball(.02), MEAT, x, -.01, .95, 3, .012]), [ball(.02, .016), GOLD, .09, .05, 1.2, .8, .012], [ball(.03, .01), GREEN, -.07, .07, 1.4, .8, .012]] },
  { dish: [[[[0, .004], [.06, .004], [.12, .06], [.112, .06], [.055, .012]], WHITE]], food: [[ball(.1, .022), GREEN, 0, 0, 1, 1, .02], ...[0, 1, 2, 3, 4].map(i => [ball(.018), i % 2 ? RED : [.2, .42, .1], Math.sin(i * 2.4) * .055, Math.cos(i * 2.4) * .055, 1, 1, .045]), [ball(.03, .012), WHITE, 0, 0, 1.2, .8, .06]] },
  { dish: [plate(.13)], food: chips(0, 0, .06, 16) },
  { dish: [plate(.085), glass(0, .13, .03)], food: [[ball(.024), [.16, .02, .03], -.02, 0, 1, 1, .01], [ball(.022), [.2, .03, .03], .025, .01, 1, 1, .01], [[[0, .008], [.055, .009]], [.3, .05, .03]]] },
  full([.2, .1, .05], [.62, .45, .3]), full([.9, .42, .04]), full([.5, .02, .05]),
  { drink: true, dish: [[[[0, .004], [.06, .006], [.07, .014]], WHITE], [[[.025, .012], [.042, .03], [.046, .07], [.042, .07], [.036, .03]], WHITE]], food: [[[[0, .062], [.042, .062]], [.4, .16, .03]]] },
  { dish: [plate(.16)], food: [...[-.07, -.035, 0].map((x, i) => [ball(.019), MEAT, x, -.03 + i * .006, .95, i === 1 ? 2.8 : 1.4, .012]), ...[-.07, 0].map(x => [ball(.019), [.3, .13, .05], x, .03, 1, 1.3, .012]), ...chips(.07, -.03, .04, 9), [ball(.018), RED, .07, .06, 1, 1, .012], [ball(.03, .01), GREEN, .02, .085, 1.4, .7, .012], [ball(.018, .014), GOLD, -.06, .085, 1.2, .8, .012]] },
  { dish: [plate(.13)], food: [...[-.045, 0, .045].map((x, i) => slab(x, i * .006 - .01, .028, .075, .016, [.86, .78, .55], .012)), ...[-.045, 0, .045].map((x, i) => slab(x, i * .006 - .01, .026, .012, .002, [.45, .24, .08], .029)), [ball(.02, .012), RED, .01, .085, 1.4, .8, .012]] },
  { dish: [plate(.17)], food: [[[[0, 0], [.15, 0], [.152, .016], [.135, .012], [0, .012]], [.75, .5, .22], 0, 0, 1, 1, .016], [[[0, .03], [.13, .029]], [.85, .6, .2]], ...[0, 1, 2, 3, 4, 5, 6].map(i => [[[0, .035], [.02, .03]], i % 3 ? RED : [.1, .25, .05], Math.sin(i * 2.4) * .095 * (i ? 1 : 0), Math.cos(i * 2.4) * .095 * (i ? 1 : 0)])] },
  { dish: [plate(.1)], food: [slab(-.03, 0, .04, .08, .035, [.66, .42, .17], .01), slab(.035, 0, .04, .08, .035, [.62, .38, .15], .01), ...[-.04, -.02, .03, .045].map((x, i) => [ball(.006), [.05, .03, .03], x, (i % 2) * .04 - .02, 1, 1, .041])] },
  { dish: [plate(.1)], food: [slab(0, 0, .07, .1, .05, [.7, .42, .14], .01), slab(0, 0, .072, .102, .006, [.3, .12, .04], .06)] },
  { dish: [plate(.16)], food: [...[[-.06, -.03], [0, -.05], [.06, -.02], [-.03, .03], [.035, .04]].map(([x, z], i) => [ball(.033, .024), i % 2 ? MEAT : [.34, .15, .06], x, z, 1, 1.1, .012, i]), [ball(.022, .016), GOLD, -.09, .05, 1, 1, .012], [ball(.02), RED, .09, .06, 1, 1, .012]] },
  full([.12, .035, .015], [.3, .14, .08]),
];

export class Table {
  sat = []; busy = []; next = []; sets = new Map(); due = 0; open = false;

  constructor(o) {
    Object.assign(this, o); // en, U, people, mp, X, Y, md, pd, Mesh, Geo, Attr, Mat
    const { X, people, mp } = this; mp.table = this;
    this.sitB = X('button', { type: 'button', class: 'pri', onclick: () => this.sit() });
    this.orderB = X('button', { type: 'button', class: 'pri', onclick: () => { this.orderB.blur(); this.unfold(!this.open); } }, mp.t('Παράγγειλε', 'Order'));
    this.upB = X('button', { type: 'button', onclick: () => this.rise() }, mp.t('Σήκω', 'Get up'));
    this.card = X('div'); this.list = X('div', { class: 'mppick', hidden: true }, this.card);
    this.bar = X('div', { class: 'seatbar', hidden: true }, this.sitB, (this.fun = new Fun(this)).goB, this.fun.moreB, this.orderB, this.upB, this.list);
    document.getElementById('ui').append(this.bar);
    addEventListener('pointerdown', e => { if (!this.bar.contains(e.target)) this.unfold(false); }, true);
    // asked for each villager about to sit: is a player there? What is left are the chairs the villagers have
    people.taken = (x, z) => { if (this.sat.some(s => Math.hypot(s[0] - x, s[1] - z) < .4)) return true; this.next.push([x, z]); return false; };
    this.en.onFrame.push(() => this.frame());
  }
  unfold(open) { this.open = open; this.list.hidden = !open; }
  free(x, z) { const on = s => Math.hypot(s[0] - x, s[1] - z) < .4; return !this.busy.some(on) && !this.sat.some(on); }
  // the nearest free chair, and whose it is
  chair(w) {
    let best = null, d = NEAR; const room = this.mp.rooms?.room;
    if (room) { for (const [x, z, hd] of room.seats) { const e = Math.hypot(x - w.x, z - w.z); if (e < d && this.free(x, z)) { d = e; best = { x, z, hd, name: room.name }; } } return best; }
    for (const [spot, seats] of this.people.seats) if (spot.sit && Math.hypot(spot.at[0] - w.x, -spot.at[1] - w.z) < spot.r + 5) for (const [x, z, hd] of seats) { const e = Math.hypot(x - w.x, z - w.z); if (e < d && this.free(x, z)) { d = e; best = { x, z, hd, name: spot.n }; } }
    return best;
  }
  names(name) { return CARDS.find(([is]) => is.test(name))[1].map(i => this.mp.t(MENU[i - 1][1], MENU[i - 1][2])); }
  usual(name, k) { const c = CARDS.find(([is]) => is.test(name))[1]; return c[Math.floor(k * c.length)]; }
  // the card of this place
  deal(name) {
    const { mp, X } = this;
    this.card.replaceChildren(...CARDS.find(([is]) => is.test(name))[1].map(i => { const [mark, el, en] = MENU[i - 1]; return X('button', { type: 'button', onclick: () => this.order(i) }, `${mark} ${mp.t(el, en)}`); }));
  }
  sit() {
    const w = this.en.rig.walk, s = w && !w.car && this.chair(w); if (!s) return;
    Object.assign(w, { sit: s, x: s.x, z: s.z, az: s.hd / RAD, pitch: -14, to: undefined }); s.item = 0; this.deal(s.name); this.sitB.blur(); this.frame();
  }
  // a step back from the table
  rise() { const w = this.en.rig.walk, s = w?.sit; if (!s) return; if (s.fun) return this.fun.off(); w.sit = null; const x = s.x - Math.sin(s.hd) * .5, z = s.z + Math.cos(s.hd) * .5; if (!this.en.rig.blocked(x, z)) { w.x = x; w.z = z; } this.unfold(false); }
  order(i) { const s = this.en.rig.walk?.sit; if (!s) return; s.item = i; s.since = performance.now(); this.unfold(false); this.mp.sound.blip(1250, 900, .07, .06, 0, 'triangle'); }
  eating(item, since) { return item > 0 && performance.now() - since < EAT; }

  frame() {
    const w = this.en.rig.walk, { mp } = this, now = performance.now();
    this.busy = this.next; this.next = [];
    this.fun.frame(now);
    if (w?.sit && !w.sit.fun && (w.car || Math.hypot(w.x - w.sit.x, w.z - w.sit.z) > .03)) { w.sit = null; this.unfold(false); } // they walk on
    this.sat = []; const at = [];
    for (const p of mp.others.values()) if (p.m === 3 && p.x !== undefined && mp.same(p)) {
      if (p.item !== p.c) { p.item = p.c; p.since = now; }
      this.sat.push([p.x, p.z]); at.push([p.n, p.x, p.z, p.az * RAD, p.c, p.since]);
      // two sat down at once: the smaller number keeps the chair
      if (w?.sit && !w.sit.fun && mp.in && p.n < mp.n && Math.hypot(p.x - w.x, p.z - w.z) < .4) { this.rise(); mp.say(mp.t('Την καρέκλα την πήρε άλλος παίκτης.', 'Another player took that chair.')); }
    }
    const s = w?.sit; if (s && !s.fun) { this.sat.push([s.x, s.z]); at.push([0, s.x, s.z, s.hd, s.item, s.since]); }
    if (mp.rooms?.room?.eat) at.push(...mp.rooms.room.eat);
    this.lay(at, now);
    if (now > this.due) {
      this.due = now + 200; const c = w && !w.car && !s ? this.chair(w) : null;
      const fun = this.fun.seek(w && !w.car && !s && !mp.rooms?.room ? w : null);
      this.bar.hidden = !s && !c && !fun && !mp.rooms?.near && !mp.rooms?.room; this.sitB.hidden = !!s || !c; this.orderB.hidden = !s || !!s.fun; this.upB.hidden = !s || !!s.fun && s.item === 39 || !!s?.up;
      if (c) { const text = `${mp.t('Κάθισε', 'Sit down')} · ${this.Y(c.name)}`; if (this.sitB.title !== text) { this.sitB.title = text; this.sitB.setAttribute('aria-label', text); this.sitB.textContent = '🪑 ' + mp.t('Κάθισε', 'Sit down'); } }
    }
  }

  // --- what is on the tables: for each who sits a dish, and what is left on it
  lay(at, now) {
    const here = new Set();
    for (const [n, x, z, hd, item, since] of at) {
      const d = DISH[item - 1]; if (!d) continue;
      here.add(n); let set = this.sets.get(n);
      if (set?.item !== item) { this.clear(n); this.sets.set(n, set = { item, dish: this.mesh(d.dish), food: this.mesh(d.food) }); }
      const tx = x + Math.sin(hd) * .72, tz = z - Math.cos(hd) * .72, y = this.mp.ground(tx, tz) + .75, left = 1 - Math.min(1, (now - since) / EAT);
      for (const m of [set.dish, set.food]) { m.position.set(x + Math.sin(hd) * .53, y, z - Math.cos(hd) * .53); m.rotation.y = -hd; m.visible = true; }
      const k = Math.sqrt(left), drink = d.drink; set.food.visible = left > .02; set.food.scale.set(drink ? 1 : k, drink ? Math.max(.05, left) : 1, drink ? 1 : k);
    }
    for (const n of [...this.sets.keys()]) if (!here.has(n)) this.clear(n);
  }
  clear(n) { const s = this.sets.get(n); if (!s) return; for (const m of [s.dish, s.food]) { this.en.scene.remove(m); this.en.only?.delete(m); m.geometry.dispose(); } this.sets.delete(n); }
  mesh(parts) {
    const P = [], N = [], C = [];
    for (const [line, colour, x = 0, z = 0, wide = 1, long = 1, up = 0, turn = 0, sides = 12] of parts) {
      const S = sides;
      const a = wide || 1, c = Math.cos(turn), s = Math.sin(turn);
      const put = ([r, y], j, n) => { const q = (j / S + (S === 4 ? .125 : 0)) * 2 * Math.PI, u = Math.cos(q) * r * a, v = Math.sin(q) * r * long; P.push(x + c * u - s * v, y + up, z + s * u + c * v); const k = Math.cos(q) * n[0], l = Math.sin(q) * n[0]; N.push(c * k - s * l, n[1], s * k + c * l); C.push(...colour); };
      for (let i = 1; i < line.length; i++) {
        const A = line[i - 1], B = line[i], d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; let n = [(B[1] - A[1]) / d, -(B[0] - A[0]) / d]; if (n[1] < -.5 || n[0] < -.99) n = [-n[0], -n[1]];
        for (let j = 0; j < S; j++) for (const [e, f] of [[A, 0], [B, 0], [B, 1], [A, 0], [B, 1], [A, 1]]) put(e, j + f, n);
      }
    }
    const g = new this.Geo(); for (const [k, v] of [['position', P], ['normal', N], ['tint', C]]) g.setAttribute(k, new this.Attr(v, 3));
    const m = new this.Mesh(g, this.paint ??= new this.Mat({ uniforms: { ...this.U }, side: 2, vertexShader: this.md + 'attribute vec3 tint; varying vec3 vW; varying vec3 vN; varying vec3 vC; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(modelMatrix)*normal; vC=tint; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: this.pd + 'varying vec3 vW; varying vec3 vN; varying vec3 vC; void main(){ gl_FragColor=vec4(fog(lit(vC,normalize(vN),vW,1.),vW,cameraPosition),1.); }' }));
    m.renderOrder = 9; m.frustumCulled = false; this.en.scene.add(m); this.en.only?.add(m); return m;
  }
}
