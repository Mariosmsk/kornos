// © 2026 Marios S. Kyriakou. All rights reserved.
// The swings and the slide of the playgrounds: whoever walks near one may get on. It is a seat that moves, so the other players see it as they see a chair (table.js, play.js).
import { GEAR } from './local-7832cf82.js';
const RAD = Math.PI / 180, IRON = [.04, .04, .045], WAYS = ['a', 'd'], MORE = ['w', 'arrowup'], LESS = ['s', 'arrowdown'];
const HIP = .46, WIDE = .5, MOST = 1.05, LEAST = .12, NEAR = 2.2; // from the feet of who sits to the seat; how far a swing goes by itself, at most and at least, in radians; metres
// the bed of the slide as local.js draws it, [height, forward]
const BED = [[1.55, -.6], [1.3, -.25], [.45, .95], [.25, 1.35], [.2, 1.85]];
const LONG = BED.slice(1).map((b, i) => Math.hypot(b[0] - BED[i][0], b[1] - BED[i][1])), ALL = LONG.reduce((a, b) => a + b);
const bed = s => { let i = 0; while (i < LONG.length - 1 && s > LONG[i]) s -= LONG[i++]; const k = Math.min(1, s / LONG[i]), a = BED[i], b = BED[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
const CLIMB = 1.7, WAIT = .6, PULL = 2.6, DOWN = Math.sqrt(2 * ALL / PULL), REST = .5; // seconds; m/s²

export class Fun {
  ride = null; near = null; last = 0;

  constructor(table) {
    this.table = table; const { en, mp, X } = table, rig = en.rig, floor = rig.h; Object.assign(this, { en, mp });
    this.goB = X('button', { type: 'button', class: 'pri', hidden: true, onclick: () => { this.goB.blur(); this.go(); } });
    this.moreB = X('button', { type: 'button', class: 'pri', hidden: true, title: 'W', onclick: () => { this.moreB.blur(); this.push(.14); } }, '💪 ' + mp.t('Πιο δυνατά', 'Harder'));
    rig.h = (x, z) => { const s = rig.walk?.sit; return s?.fun ? s.y + (s.up ? .48 : 0) : floor.call(rig, x, z); };
  }
  // the nearest swing that is free, or the slide
  find(w) {
    let best = null, d = NEAR;
    for (const g of GEAR.swings) { const e = Math.hypot(g.at[0] - w.x, g.at[2] - w.z); if (e < d && !this.taken(g)) { d = e; best = { swing: g }; } }
    for (const F of GEAR.slides) for (const z of [-1.9, 0, 1.9]) { const e = Math.hypot(F.o[0] + F.c[0] * z - w.x, F.o[2] + F.c[2] * z - w.z); if (e < d) { d = e; best = { slide: F }; } }
    return best;
  }
  // how far along its way another player is on this swing; null when nobody is
  other(g) {
    const x = Math.sin(g.hd), z = -Math.cos(g.hd);
    for (const p of this.mp.others.values()) if (p.m === 3 && p.x !== undefined) { const a = p.x - g.at[0], b = p.z - g.at[2], along = a * x + b * z; if (Math.abs(a * z - b * x) < .3 && Math.abs(along) < g.l * .95) return along; }
    return null;
  }
  taken(g) { return this.other(g) !== null; }
  look(text) { if (this.goB.textContent !== text) this.goB.textContent = text; }
  // who sits on the swing pushes harder, or lets it slow down
  push(k) { const r = this.ride; if (r?.swing) r.goal = Math.max(LEAST, Math.min(MOST, r.goal + k)); }
  // asked now and then while one walks
  seek(w) {
    this.moreB.hidden = !this.ride?.swing; this.moreB.disabled = this.ride?.goal >= MOST;
    this.near = w ? this.find(w) : null; this.goB.hidden = !this.near; if (!this.near) return false;
    this.look(this.near.swing ? this.mp.t('Κάνε κούνια', 'Go on the swing') : '🛝 ' + this.mp.t('Κάνε τσουλήθρα', 'Go down the slide')); return true;
  }
  go() {
    const w = this.en.rig.walk, on = w && !w.car && !w.sit && !this.mp.rooms?.room && this.find(w); if (!on) return;
    const sit = { fun: true, item: 0, up: false, x: w.x, z: w.z, y: 0, hd: 0 }; this.ride = { ...on, w, sit, t: 0, goal: WIDE };
    if (on.swing) { // facing the way one looked
      const g = on.swing, way = Math.cos(w.az * RAD - g.hd) >= 0 ? 0 : Math.PI; sit.hd = g.hd + way; sit.hub = { x: g.at[0], z: g.at[2], eye: g.at[1] - g.l + .8 };
    } else { const F = on.slide; sit.hd = Math.atan2(F.c[0], -F.c[2]); sit.hub = { x: F.o[0], z: F.o[2], eye: F.o[1] + 1.5 }; }
    this.pose(0); Object.assign(w, { sit, x: sit.x, z: sit.z, az: sit.hd / RAD + (this.mp.back ? on.swing ? 25 : 65 : 0), pitch: this.mp.back ? 0 : -8, to: undefined }); this.goB.hidden = true;
    if (on.swing && !this.told) { this.told = true; this.mp.say(this.mp.t('Κράτα το W ή το ▲ για πιο δυνατά, το S ή το ▼ για πιο σιγά.', 'Hold W or ▲ to go harder, S or ▼ to slow down.')); }
  }
  // down to the ground again, where there is room
  off() {
    const r = this.ride; this.ride = null; if (!r) return; const { w, sit } = r; if (w.sit !== sit) return;
    w.sit = null; const c = r.swing ? [r.swing.at[0], r.swing.at[2]] : [r.slide.o[0], r.slide.o[2]], x = Math.sin(sit.hd), z = -Math.cos(sit.hd);
    for (const d of r.swing ? [1.3, -1.3, 2, -2] : [2.6, 3.1, 3.6]) if (d === 1.3 || !this.en.rig.blocked(c[0] + x * d, c[1] + z * d)) { w.x = c[0] + x * d; w.z = c[1] + z * d; if (!this.en.rig.blocked(w.x, w.z)) break; }
    w.az = sit.hd / RAD; w.to = undefined;
  }
  pose(dt) {
    const r = this.ride, { sit } = r; r.t += dt;
    if (r.swing) { const g = r.swing, u = g.turn ?? 0; sit.x = g.at[0] + Math.sin(g.hd) * Math.sin(u) * g.l; sit.z = g.at[2] - Math.cos(g.hd) * Math.sin(u) * g.l; sit.y = g.at[1] - Math.cos(u) * g.l - HIP; return true; }
    const F = r.slide; let t = r.t, y, z; sit.up = t < CLIMB; sit.item = sit.up ? 0 : 39; // 39: no dish, one who slides (play.js)
    if (sit.up) { const k = t / CLIMB; y = 1.56 * Math.min(1, k * 1.15); z = -2.15 + 1.2 * k; }
    else { t = Math.max(0, t - CLIMB - WAIT); const [a, b] = bed(Math.min(ALL - .15, PULL * t * t / 2)); y = a - HIP + .05; z = b; }
    sit.x = F.o[0] + F.c[0] * z; sit.z = F.o[2] + F.c[2] * z; sit.y = F.o[1] + y; return t < DOWN + REST || sit.up;
  }

  frame(now) {
    const dt = Math.min(.1, (now - (this.last || now)) / 1e3), { rig } = this.en, r = this.ride; this.last = now;
    if (r && (rig.walk !== r.w || r.w.sit !== r.sit || r.w.car)) this.ride = null;
    const held = l => l.some(k => rig.keys.has(k)); this.push((held(MORE) - held(LESS)) * dt * .3);
    this.swing(dt);
    if (!this.ride) return;
    if (r.swing && (r.w.to || held(WAYS))) return this.off(); // they walk on
    if (r.swing && this.other(r.swing) !== null && this.mp.in && [...this.mp.others.values()].some(p => p.m === 3 && p.n < this.mp.n && Math.hypot(p.x - r.swing.at[0], p.z - r.swing.at[2]) < .5)) return this.off(); // two at once: the smaller number stays
    const more = this.pose(dt); Object.assign(r.w, { x: r.sit.x, z: r.sit.z, to: undefined }); if (!more) this.off();
  }
  // the seats hang from their bar and move, a little quicker the harder one pushes: with who sits on them, and for a while after
  swing(dt) {
    const cam = this.en.rig.cam.position, shown = !this.mp.rooms?.room;
    for (const g of GEAR.swings) {
      const near = shown && Math.hypot(cam.x - g.at[0], cam.y - g.at[1], cam.z - g.at[2]) < 400;
      if (!g.mesh) { if (!near) continue; const l = g.l, rope = x => [[[.009, -l], [.009, 0]], IRON, x, 0, 1, 1, 0, 0, 6]; g.mesh = this.table.mesh([rope(-.2), rope(.2), [[[0, 0], [.707, 0], [.707, .05], [0, .05]], IRON, 0, 0, .5, .2 / .5, -l - .05, 0, 4]]); g.mesh.position.set(...g.at); g.mesh.rotation.order = 'YXZ'; g.mesh.rotation.y = Math.PI - g.hd; }
      g.mesh.visible = near; const mine = this.ride?.swing === g, there = mine ? null : this.other(g);
      if (there !== null) { g.turn = Math.asin(Math.max(-.94, Math.min(.94, there / g.l))); g.wide = Math.max(g.wide ?? 0, Math.abs(g.turn)); g.beat = Math.asin(Math.max(-1, Math.min(1, g.turn / (g.wide || 1)))); }
      else if (mine || g.wide > .004) {
        if (mine && !g.wide) g.beat = this.ride.sit.hd === g.hd ? Math.PI : 0; // first a little back
        g.wide = mine ? (g.wide || .05) + (this.ride.goal - (g.wide || .05)) * (1 - Math.exp(-dt * .6)) : g.wide * Math.exp(-dt * .4);
        g.beat = ((g.beat ?? 0) + dt * Math.sqrt(9.81 / g.l) * (1 + .5 * Math.max(0, g.wide - WIDE))) % (2 * Math.PI); g.turn = g.wide * Math.sin(g.beat);
      } else g.turn = g.wide = 0;
      g.mesh.rotation.x = -g.turn;
    }
  }
}
