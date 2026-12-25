// © 2026 Marios S. Kyriakou. All rights reserved.
// The playgrounds and the benches: swings, seesaws, spring riders and the slide, and every seat where one may rest. Whoever walks near one may get on.
// It is a seat that moves, or stands still, so the other players see it as they see a chair (table.js, play.js).
import { GEAR } from './local-8c1c331d.js';
const RAD = Math.PI / 180, SIDE = ['a', 'd'], MORE = ['w', 'arrowup'], LESS = ['s', 'arrowdown'];
const HIP = .46, NEAR = 2.2; // from the feet of who sits to the seat; metres
const tone = c => { const g = (c[0] * .3 + c[1] * .6 + c[2] * .1) * .26; return c.map(v => (v * .74 + g) * .92); }; // as local.js paints
const IRON = tone([.04, .04, .045]), STEEL = tone([.42, .43, .44]), RED = tone([.55, .05, .05]), WOOD = tone([.17, .065, .04]), BLUE = tone([.04, .08, .35]), WHITE = tone([.76, .75, .71]);
// a box for Table.mesh: its middle, its bottom, its size; z is forward
const box = (x, y, z, w, h, l, c) => [[[0, 0], [.707, 0], [.707, h], [0, h]], c, x, z, w, l, y, 0, 4];
// how far each goes by itself, at most and at least, in radians, and how quick; where one sits: [forward, up] from what it turns about; how it hangs when nobody is on
const KIND = {
  swing: { wide: .5, most: 1.05, least: .12, quick: 2.31, seats: l => [[0, -l]], rest: 0, look: 25, eye: l => .8 - l, el: 'Κάνε κούνια', en: 'Go on the swing',
    parts: l => [...[-.2, .2].map(x => [[[.009, -l], [.009, 0]], IRON, x, 0, 1, 1, 0, 0, 6]), box(0, -l - .05, 0, .5, .05, .2, IRON)] },
  spring: { wide: .14, most: .36, least: .03, quick: 4.4, seats: () => [[-.12, .54]], rest: 0, look: 50, eye: () => 1.3, el: 'Ανέβα στο ελατήριο', en: 'Ride the spring',
    parts: () => [...Array.from({ length: 60 }, (_, i) => box(Math.sin(i * .42) * .13, i * .0076, Math.cos(i * .42) * .13, .055, .03, .055, BLUE)), box(0, .46, 0, .24, .08, .8, WHITE), box(0, .5, .175, .28, .5, .05, RED), box(0, .83, .17, .48, .035, .035, STEEL)] },
  seesaw: { wide: .13, most: .24, least: .04, quick: 2, seats: () => [[-1.42, .065], [1.42, .065]], rest: -.155, look: 65, eye: () => .75, el: 'Κάνε τραμπάλα', en: 'Go on the seesaw',
    parts: () => [box(0, -.065, 0, .13, .13, 3.24, WOOD), ...[-1.02, 1.02].flatMap(z => [box(0, .06, z, .04, .34, .04, STEEL), box(0, .38, z, .36, .04, .04, RED)])] },
};
// the bed of the slide as local.js draws it, [height, forward]
const BED = [[1.55, -.6], [1.3, -.25], [.45, .95], [.25, 1.35], [.2, 1.85]];
const LONG = BED.slice(1).map((b, i) => Math.hypot(b[0] - BED[i][0], b[1] - BED[i][1])), ALL = LONG.reduce((a, b) => a + b);
const bed = s => { let i = 0; while (i < LONG.length - 1 && s > LONG[i]) s -= LONG[i++]; const k = Math.min(1, s / LONG[i]), a = BED[i], b = BED[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
const CLIMB = 1.7, WAIT = .6, PULL = 2.6, DOWN = Math.sqrt(2 * ALL / PULL), REST = .5; // seconds; m/s²
// a seat [forward, up] of something leaning forward by an angle: where it is now
const place = (g, [f, h], lean = g.lean ?? 0) => { const c = Math.cos(lean), s = Math.sin(lean), along = f * c + h * s; return [g.at[0] + Math.sin(g.hd) * along, g.at[1] + h * c - f * s, g.at[2] - Math.cos(g.hd) * along]; };
const clamp = (v, a) => Math.max(-a, Math.min(a, v));

export class Fun {
  ride = null; near = null; last = 0; told = new Set();

  constructor(table) {
    this.table = table; const { en, mp, X } = table, rig = en.rig, floor = this.floor = rig.h.bind(rig), jump = rig.jump; Object.assign(this, { en, mp });
    const button = (text, title, f) => { const b = X('button', { type: 'button', class: 'pri', hidden: true, title, onclick: () => { b.blur(); f(); } }, text); return b; };
    this.goB = button('', '', () => this.go()); this.moreB = button('💪 ' + mp.t('Πιο δυνατά', 'Harder'), 'W', () => this.push(.25)); this.leapB = button('🚀 ' + mp.t('Πήδα', 'Jump'), 'Space', () => this.leap());
    rig.h = (x, z) => { const s = rig.walk?.sit; return s?.fun ? s.y + (s.up ? .48 : 0) : floor(x, z); };
    rig.jump = () => { if (this.ride?.gear?.kind === 'swing') this.leap(); else jump.call(rig); };
  }
  get buttons() { return [this.goB, this.moreB, this.leapB]; }
  // is another player on the seat at x, z?
  sitter(x, z, r = .4) { for (const p of this.mp.others.values()) if (p.m === 3 && p.x !== undefined && Math.hypot(p.x - x, p.z - z) < r) return p; return null; }
  // the player on a seat of something that moves
  other(g, seat) {
    const x = Math.sin(g.hd), z = -Math.cos(g.hd), far = g.kind === 'swing' ? g.l * .95 : .45, mid = g.kind === 'swing' ? 0 : seat[0];
    for (const p of this.mp.others.values()) if (p.m === 3 && p.x !== undefined && Math.abs(p.y - g.at[1]) < 3) { const a = p.x - g.at[0], b = p.z - g.at[2]; if (Math.abs(a * z - b * x) < .3 && Math.abs(a * x + b * z - mid) < far) return p; }
    return null;
  }
  // how it leans, from where the other player is
  lean(g, seat, p) {
    if (g.kind === 'seesaw') return clamp(Math.asin(clamp((g.at[1] + seat[1] - p.y - HIP) / seat[0], .9)), .3);
    const along = (p.x - g.at[0]) * Math.sin(g.hd) - (p.z - g.at[2]) * Math.cos(g.hd); return Math.asin(clamp((along - seat[0]) / seat[1], .94));
  }
  // the nearest thing with a free place
  find(w) {
    let best = null, d = NEAR; const see = (x, z, what, taken) => { const e = Math.hypot(x - w.x, z - w.z); if (e < d && !taken?.()) { d = e; best = what; } };
    for (const g of GEAR.gear) for (const seat of KIND[g.kind].seats(g.l)) { const [x, , z] = place(g, seat); see(x, z, { gear: g, seat }, () => this.other(g, seat)); }
    for (const F of GEAR.slides) for (const k of [-1.9, 0, 1.9]) see(F.o[0] + F.c[0] * k, F.o[2] + F.c[2] * k, { slide: F });
    for (const s of GEAR.seats) see(s.x, s.z, { bench: s }, () => s.busy?.() || this.sitter(s.x, s.z));
    return best;
  }
  // who sits on it pushes harder, or lets it slow down: a part of the way from what it does by itself to the most
  push(k) { const r = this.ride, K = r?.gear && KIND[r.gear.kind]; if (K) r.goal = Math.max(K.least, Math.min(K.most, r.goal + k * (K.most - K.wide))); }
  // asked now and then while one walks
  seek(w) {
    const g = this.ride?.gear, t = this.mp.t.bind(this.mp); this.moreB.hidden = !g; this.leapB.hidden = g?.kind !== 'swing'; if (g) this.moreB.disabled = this.ride.goal >= KIND[g.kind].most;
    const n = this.near = w ? this.find(w) : null; this.goB.hidden = !n; if (!n) return false;
    const K = n.gear && KIND[n.gear.kind], text = K ? t(K.el, K.en) : n.slide ? '🛝 ' + t('Κάνε τσουλήθρα', 'Go down the slide') : '🪑 ' + t('Ξεκουράσου', 'Have a rest'); if (this.goB.textContent !== text) this.goB.textContent = text; return true;
  }
  go() {
    const w = this.en.rig.walk, on = w && !w.car && !w.sit && !this.mp.rooms?.room && this.find(w), back = this.mp.back; if (!on) return;
    const sit = { fun: true, item: 0, up: false, x: w.x, z: w.z, y: 0, hd: 0 }, r = this.ride = { ...on, w, sit, t: 0 }; let look, pitch = back ? 0 : -8;
    if (r.gear) {
      const g = r.gear, K = KIND[g.kind], turned = g.kind === 'swing' ? Math.cos(w.az * RAD - g.hd) < 0 : g.kind === 'seesaw' && r.seat[0] > 0; // on a swing one faces the way one looked, on a seesaw the other end
      r.goal = K.wide; sit.hd = g.hd + (turned ? Math.PI : 0); sit.hub = { x: g.at[0], z: g.at[2], eye: g.at[1] + K.eye(g.l) }; look = K.look; if (!g.wide) g.beat = turned ? Math.PI : 0;
      if (!this.told.has(g.kind)) { this.told.add(g.kind); this.mp.say(this.mp.t('Κράτα το W ή το ▲ για πιο δυνατά, το S ή το ▼ για πιο σιγά.', 'Hold W or ▲ to go harder, S or ▼ to slow down.') + (g.kind === 'swing' ? this.mp.t(' Με το Space πηδάς!', ' Space to jump off!') : '')); }
    } else if (r.slide) { const F = r.slide; sit.hd = Math.atan2(F.c[0], -F.c[2]); sit.hub = { x: F.o[0], z: F.o[2], eye: F.o[1] + 1.5 }; look = 65; }
    else { const s = r.bench; sit.hd = s.hd; sit.hub = { x: s.x, z: s.z, eye: s.y + .85, walls: true }; look = this.view(s); } // with a wall behind it one is seen from the front
    this.pose(0); Object.assign(w, { sit, x: sit.x, z: sit.z, az: sit.hd / RAD + (back ? look : 0), pitch, to: undefined }); this.goB.hidden = true;
  }
  // from which side one sees who rests: where no house stands between
  view(s) {
    const hit = this.mp.walk.tall ?? this.en.rig.blocked, all = s.wall ? [155, -155, 180, 110, -110] : [30, -30, 155, -155, 90, -90];
    return all.find(q => { const a = s.hd + q * RAD; for (let d = 1.2; d < 4.4; d += .2) if (hit(s.x - Math.sin(a) * d, s.z + Math.cos(a) * d)) return false; return true; }) ?? all[0];
  }
  // down to the ground again, where there is room: tries [forward, to the right] in metres
  off() {
    const r = this.ride; this.ride = null; if (!r) return; const { w, sit } = r; if (w.sit !== sit) return;
    w.sit = null; const kind = r.gear?.kind, c = kind === 'swing' ? [r.gear.at[0], r.gear.at[2]] : r.slide ? [r.slide.o[0], r.slide.o[2]] : [sit.x, sit.z], x = Math.sin(sit.hd), z = -Math.cos(sit.hd);
    const ways = r.slide ? [[2.6, 0], [3.1, 0], [3.6, 0]] : kind === 'swing' ? [[1.3, 0], [-1.3, 0], [2, 0], [-2, 0]] : kind ? [[0, .95], [0, -.95], [-1.2, 0]] : r.bench.table ? [[-.9, 0], [-1.3, 0], [0, 1.2], [0, -1.2]] : [[.95, 0], [1.3, 0], [1.8, 0], [0, 1.3], [0, -1.3]];
    const at = ([f, s]) => [c[0] + x * f - z * s, c[1] + z * f + x * s]; [w.x, w.z] = at(ways.find(v => !this.en.rig.blocked(...at(v))) ?? ways[0]);
    w.az = sit.hd / RAD; w.to = undefined;
  }
  // off the swing in the air, with the speed it has
  leap() {
    const r = this.ride, g = r?.gear; if (g?.kind !== 'swing') return; const { sit } = r, u = g.lean ?? 0, v = g.speed ?? 0, along = -g.l * Math.cos(u) * v, face = sit.hd === g.hd ? 1 : -1, way = Math.abs(along) < .5 ? face : Math.sign(along), go = along + way * .9;
    Object.assign(sit, { up: true, fly: true, hub: null }); r.gear = null; r.fly = { x: sit.x, z: sit.z, vx: Math.sin(g.hd) * go, vz: -Math.cos(g.hd) * go, vy: Math.max(0, g.l * Math.sin(u) * v) + 2 }; sit.y = Math.max(sit.y, this.floor(sit.x, sit.z) + .05);
    this.mp.sound?.blip(420, 900, .16, .07, 0, 'sine');
  }
  fall(dt) {
    const { fly: f, sit, w } = this.ride, x = sit.x + f.vx * dt, z = sit.z + f.vz * dt, { blocked } = this.en.rig;
    if (blocked(x, z) && !blocked(sit.x, sit.z)) f.vx = f.vz = 0; else { sit.x = x; sit.z = z; }
    f.vy -= 9.81 * dt; sit.y += f.vy * dt; const low = this.floor(sit.x, sit.z); if (sit.y > low) return;
    const far = Math.hypot(sit.x - f.x, sit.z - f.z); this.ride = null; w.sit = null; Object.assign(w, { x: sit.x, z: sit.z, to: undefined });
    if (blocked(w.x, w.z) && this.mp.walk) [w.x, w.z] = this.mp.walk.clear(w.x, w.z);
    this.mp.sound?.bump(); this.mp.say(this.mp.t(`Πήδηξες ${far.toFixed(1).replace('.', ',')} μέτρα!`, `You jumped ${far.toFixed(1)} metres!`));
  }
  pose(dt) {
    const r = this.ride, { sit } = r; r.t += dt;
    if (r.gear) { const [x, y, z] = place(r.gear, r.seat); Object.assign(sit, { x, z, y: y - HIP }); return true; }
    if (r.bench) { const s = r.bench; Object.assign(sit, { x: s.x, z: s.z, y: s.y - HIP }); return true; }
    const F = r.slide; let t = r.t, y, z; sit.up = t < CLIMB; sit.item = sit.up ? 0 : 39; // 39: no dish, one who slides (play.js)
    if (sit.up) { const k = t / CLIMB; y = 1.56 * Math.min(1, k * 1.15); z = -2.15 + 1.2 * k; }
    else { t = Math.max(0, t - CLIMB - WAIT); const [a, b] = bed(Math.min(ALL - .15, PULL * t * t / 2)); y = a - HIP + .05; z = b; }
    sit.x = F.o[0] + F.c[0] * z; sit.z = F.o[2] + F.c[2] * z; sit.y = F.o[1] + y; return t < DOWN + REST || sit.up;
  }

  frame(now) {
    const dt = Math.min(.1, (now - (this.last || now)) / 1e3), { rig } = this.en, r = this.ride; this.last = now;
    if (r && (rig.walk !== r.w || r.w.sit !== r.sit || r.w.car)) this.ride = null;
    const held = l => l.some(k => rig.keys.has(k)); this.push((held(MORE) - held(LESS)) * dt * .55);
    this.move(dt);
    if (!this.ride) return;
    if (r.fly) { this.fall(dt); if (this.ride) Object.assign(r.w, { x: r.sit.x, z: r.sit.z, to: undefined }); return; }
    if (!r.slide && (r.w.to || held(SIDE) || r.bench && (held(MORE) || held(LESS)))) return this.off(); // they walk on
    if (!r.slide && this.mp.in) { const p = r.gear ? this.other(r.gear, r.seat) : this.sitter(r.sit.x, r.sit.z); if (p && p.n < this.mp.n) return this.off(); } // two at once: the smaller number stays
    const more = this.pose(dt); Object.assign(r.w, { x: r.sit.x, z: r.sit.z, to: undefined }); if (!more) this.off();
  }
  // what moves: with who sits on it, a little quicker the harder one pushes, and for a while after
  move(dt) {
    const cam = this.en.rig.cam.position, shown = !this.mp.rooms?.room;
    for (const g of GEAR.gear) {
      const K = KIND[g.kind], near = shown && Math.hypot(cam.x - g.at[0], cam.y - g.at[1], cam.z - g.at[2]) < 400;
      if (!g.mesh) { if (!near) continue; const m = g.mesh = this.table.mesh(K.parts(g.l)); m.position.set(...g.at); m.rotation.order = 'YXZ'; m.rotation.y = Math.PI - g.hd; }
      g.mesh.visible = near; const mine = this.ride?.gear === g, was = g.lean ?? K.rest; let there = null;
      for (const seat of K.seats(g.l)) if (!mine || seat[0] !== this.ride.seat[0]) { const p = this.other(g, seat); if (p && (!mine || !this.mp.in || p.n < this.mp.n)) { there = this.lean(g, seat, p); break; } } // on a seesaw both see it as the smaller number has it
      if (there !== null) { g.lean = there; g.wide = Math.max((g.wide ?? 0) * (1 - dt * .3), Math.abs(there)); g.beat = Math.asin(clamp(there / (g.wide || 1), 1)); g.on = 1; }
      else {
        const goal = mine ? this.ride.goal : 0; g.wide = (g.wide ?? 0) + (goal - (g.wide ?? 0)) * (1 - Math.exp(-dt * (mine ? .6 : .4))); if (!mine && g.wide < .004) g.wide = 0;
        g.beat = ((g.beat ?? 0) + dt * K.quick * (1 + .3 * Math.max(0, (g.wide - K.wide) / (K.most - K.wide)))) % (2 * Math.PI);
        g.on = (g.on ?? 0) + (mine - (g.on ?? 0)) * (1 - Math.exp(-dt * 1.5)); g.lean = g.wide * Math.sin(g.beat) * (K.rest ? g.on : 1) + K.rest * (1 - g.on);
      }
      if (dt) g.speed = (g.lean - was) / dt; g.mesh.rotation.x = g.lean;
    }
  }
}
