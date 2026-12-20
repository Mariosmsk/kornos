// Driving: one car of the visitor's own on the roads of the map. The engine, the roads and the traffic are handed in by the main bundle.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), RAD = Math.PI / 180;
const turn = a => ((a + 180) % 360 + 360) % 360 - 180;
// the five shapes of the street cars: half length, half width, wheelbase, eye of the bonnet view (height, forward), pull
const SHAPES = [
  { half: 1.97, wide: .84, base: 2.46, eye: [1.22, .75], pull: 1 },
  { half: 2.25, wide: .87, base: 2.74, eye: [1.2, .85], pull: 1.15 },
  { half: 2.56, wide: .89, base: 3, eye: [1.42, .8], pull: 1.05 },
  { half: 2.42, wide: .9, base: 2.93, eye: [1.5, 1.25], pull: .85 },
  { half: 2.2, wide: .91, base: 2.67, eye: [1.38, .75], pull: 1.1 },
];
export const GARAGE = [[0, [.42, .03, .025]], [1, [.05, .1, .24]], [2, [.74, .74, .72]], [4, [.16, .25, .2]], [3, [.8, .81, .82]]];
const VIEWS = [[7, 13], [13, 20], null]; // metres behind, degrees up; the last one is from the bonnet
const TOP = 42, ROUGH = 11, BACK = 7, CORNER = 7.5; // m/s on tar, off it, in reverse

export class Drive {
  on = false; v = 0; yaw = 0; x = 0; z = 0; y = 0; steer = 0; lean = 0; dip = 0; rise = 0; roll = 0; gas = 0; damage = 0; wrecked = false;
  self = { x: 0, z: 0, fx: 0, fz: -1, half: 2.2 };
  camYaw = 0; look = 0; lift = 0; azWas = 0; pitchWas = 0; touched = 0; reach = 7; zoomed = 1; view = 0; pick = 0; parked = null; thud = 0; shove = { x: 0, z: 0 }; hud = 0; walls = new Map();

  constructor(o) {
    Object.assign(this, o); // en, U, walk, cars, sound, under, X, Y, said, street, say
    const { X, en } = this, rig = en.rig;
    const pad = (key, mark, name) => X('button', { class: 'pad', 'aria-label': name,
      onpointerdown: e => { e.currentTarget.setPointerCapture(e.pointerId); rig.press(key, true); },
      onpointerup: () => rig.press(key, false), onpointercancel: () => rig.press(key, false) }, mark);
    this.kmh = X('b', {}, '0'); this.road = X('span', { class: 'road' });
    this.el = X('div', { class: 'walkbar drivebar', hidden: true },
      X('div', { class: 'dash' }, X('span', { class: 'kmh' }, this.kmh, ' km/h'), this.road,
        this.more = X('button', { class: 'more', 'aria-label': 'Car options', 'aria-expanded': 'false', onclick: () => { this.unfold(!this.el.classList.contains('open')); this.more.blur(); } }, '⋯')),
      X('p', { class: 'keys' }, 'Arrows or WASD to drive, Space for the handbrake, B horn, C camera, R back to the road.'),
      X('p', { class: 'see' },
        X('button', { onclick: () => this.nextView() }, 'Camera'),
        X('button', { onclick: () => this.nextCar() }, 'Another car'),
        X('button', { onclick: () => this.horn() }, 'Horn'),
        X('button', { onclick: () => this.toRoad() }, 'Back to the road'),
        X('button', { onclick: () => this.stop(true) }, 'Get out')));
    this.pads = X('div', { class: 'drivepads', hidden: true },
      X('div', {}, pad('arrowleft', '◀', 'Turn left'), pad('arrowright', '▶', 'Turn right')),
      X('div', {}, pad('arrowdown', '▼', 'Brake and reverse'), pad('arrowup', '▲', 'Accelerate')));
    document.getElementById('ui').append(this.el, this.pads);
    rig.blocked = (x, z) => this.wall(x, z);
    addEventListener('pointerdown', e => { if (!this.el.contains(e.target)) this.unfold(false); }, true);
    const ended = rig.onWalkEnd;
    rig.onWalkEnd = () => { ended?.(); this.ended(); };
    addEventListener('keydown', e => this.key(e), true);
    { const db = document.getElementById('b-drive'); if (db) this.drag(db); }
    en.onFrame.push(() => { if (this.on && rig.walk?.car !== this) this.ended(); if (!this.on) this.hum(0); });
  }

  // in the Kouza Hunt the buttons of the car stay folded
  unfold(open) { this.el.classList.toggle('open', open); this.more.setAttribute('aria-expanded', open); }

  key(e) {
    if (e.target.closest?.('input,textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'g' && !e.repeat) return this.toggle();
    if (!this.on) return;
    if (k === ' ' || k.startsWith('arrow')) e.preventDefault();
    if (e.repeat) return;
    if (k === 'c') this.nextView(); else if (k === 'b') this.horn(); else if (k === 'r') this.toRoad(); else if (k === 'x') this.nextCar();
  }

  // --- the roads, in squares of 60 m
  grid() {
    const t = this.cars.traffic;
    if (this.cells || !t) return this.cells;
    this.cells = new Map();
    t.roads.forEach((r, i) => {
      for (let a = 0; a < r.s.length - 1; a++) {
        const L = r.s[a + 1] - r.s[a], dx = r.c[a * 2 + 2] - r.c[a * 2], dz = r.c[a * 2 + 3] - r.c[a * 2 + 1];
        let was = '';
        for (let d = 0, n = Math.ceil(L / 20) || 1; d <= n; d++) {
          const k = Math.floor((r.c[a * 2] + dx * d / n) / 60) + ',' + Math.floor((r.c[a * 2 + 1] + dz * d / n) / 60);
          if (k === was) continue;
          was = k;
          this.cells.has(k) ? this.cells.get(k).push(i, a) : this.cells.set(k, [i, a]);
        }
      }
    });
    return this.cells;
  }
  nearest(x, z, rings = 1) {
    const cells = this.grid(), t = this.cars.traffic;
    let best = null;
    if (!cells) return null;
    for (let ring = 0, i0 = Math.floor(x / 60), j0 = Math.floor(z / 60); ring <= rings; ring++) {
      for (let i = -ring; i <= ring; i++) for (let j = -ring; j <= ring; j++) {
        if (Math.max(Math.abs(i), Math.abs(j)) !== ring) continue;
        const c = cells.get((i0 + i) + ',' + (j0 + j));
        for (let q = 0; c && q < c.length; q += 2) {
          const r = t.roads[c[q]], a = c[q + 1], px = r.c[a * 2], pz = r.c[a * 2 + 1], dx = r.c[a * 2 + 2] - px, dz = r.c[a * 2 + 3] - pz;
          const u = clamp(((x - px) * dx + (z - pz) * dz) / (dx * dx + dz * dz || 1), 0, 1), d = Math.hypot(px + dx * u - x, pz + dz * u - z);
          if (!best || d < best.d) best = { d, road: c[q], s: r.s[a] + u * (r.s[a + 1] - r.s[a]), w: r.w, m: r.m, dx, dz };
        }
      }
      if (best && best.d < ring * 60) break;
    }
    return best;
  }
  tar(x, z) { if (this.walk.paved(x, z)) return true; const n = this.nearest(x, z); return !!n && n.d < n.w / 2 + .6; }
  // where the car may go: the road and a little of its shoulder, so that a corner can be cut; anywhere while jars are hunted
  open(x, z) { if (this.free) return true; if (this.walk.paved(x, z)) return true; const n = this.nearest(x, z); return !!n && n.d < n.w / 2 + 2.2; }
  // a house; where the map draws a road over the edge of one, the road stays open
  wall(x, z) {
    if (!this.walk.hit(x, z)) return false;
    if (!this.grid()) return true;
    const k = Math.floor(x) + ',' + Math.floor(z);
    let w = this.walls.get(k);
    if (w === undefined) { const n = this.nearest(Math.floor(x) + .5, Math.floor(z) + .5); this.walls.set(k, w = !(n && n.d < n.w / 2 + .3)); }
    return w;
  }
  // the proper lane of the road nearest to a point, along the way one is looking
  lane(x, z, az) {
    const n = this.nearest(x, z, 40), t = this.cars.traffic;
    if (!n) return null;
    const r = t.roads[n.road], way = r.one || n.dx * Math.sin(az * RAD) - n.dz * Math.cos(az * RAD) >= 0 ? 1 : -1;
    const p = t.spot(n.road, clamp(n.s, Math.min(4, r.L / 2), Math.max(r.L - 4, r.L / 2)), way, t.laneOf(r, way));
    return { x: p.x, z: p.z, az: Math.atan2(p.fx, -p.fz) / RAD };
  }

  // --- in and out
  toggle() { this.on ? this.stop() : this.start(); }
  start(spot) {
    const rig = this.en.rig, g = rig.walk ?? rig.goal;
    if (document.querySelector('.boot:not(.out)')) return;
    let at = spot || (this.parked && rig.walk && Math.hypot(this.parked.x - g.x, this.parked.z - g.z) < 25 ? this.parked : null);
    if (!at && rig.walk) at = this.grab(g.x, g.z);
    if (!at) {
      const far = !rig.walk && rig.goal.dist > 900, home = this.home;
      at = far && home ? this.lane(home.x, home.z, home.az) : this.lane(g.x, g.z, g.az);
    }
    if (!at) return this.say(this.Y('The roads are still loading. Try again in a moment.'));
    const back = rig.walk ? this.walk.dist : rig.goal.dist;
    document.activeElement?.blur?.();
    this.walk.start(at.x, at.z, at.az); this.walk.dist = back;
    this.walk.el.hidden = true; this.walk.shot.hidden = true;
    document.getElementById('b-walk')?.classList.remove('on');
    document.getElementById('b-drive')?.classList.add('on');
    document.body.classList.add('driving');
    this.el.hidden = this.pads.hidden = false;
    if (!this.mesh) this.build();
    this.on = true; this.parked = null; rig.walk.car = this;
    this.place(at); this.en.resize();
  }
  place(at) {
    const w = this.en.rig.walk, t = this.cars.traffic;
    this.x = at.x; this.z = at.z; this.yaw = at.az; this.shove = { x: 0, z: 0 }; this.v = this.steer = this.lean = this.look = this.lift = 0; this.repair();
    if (t) t.cars = t.cars.filter(c => Math.hypot(c.x - at.x, c.z - at.z) > 9);
    const c = this.en.city, deck = c.deck(at.x, at.z, Math.sin(at.az * RAD), -Math.cos(at.az * RAD));
    this.y = deck ?? c.height(at.x, at.z);
    this.camYaw = at.az; this.azWas = w.az = at.az; this.pitchWas = w.pitch = 0;
    this.reach = 7; this.ride(0);
  }
  // drop the car onto the map: drag the Drive button onto the ground
  dropAt(x, z) {
    const at = this.lane(x, z, this.en.rig.goal.az);
    if (!at) return this.say(this.Y('No road there.'));
    this.on ? this.place(at) : this.start(at);
  }
  drag(el) {
    const X = this.X;
    let down = null, doll = null, moved = false;
    el.style.touchAction = 'none';
    const clear = () => { doll && doll.remove(); doll = null; down = null; document.body.classList.remove('dropping'); };
    el.addEventListener('pointerdown', e => { if (e.button) return; down = [e.clientX, e.clientY]; moved = false; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => {
      if (!down) return;
      if (!doll && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 9) return;
      if (!doll) { moved = true; doll = X('div', { class: 'doll' }, el.querySelector('svg').cloneNode(true)); document.body.append(doll); document.body.classList.add('dropping'); }
      doll.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-100%)`;
    });
    el.addEventListener('pointercancel', clear);
    el.addEventListener('pointerup', e => {
      const had = !!doll, cvs = this.en.canvas; clear();
      if (!had || document.elementFromPoint(e.clientX, e.clientY) !== cvs) return;
      const g = this.en.city.ground(this.en.rig.ray(e.clientX, e.clientY));
      g && this.dropAt(g.x, g.z);
    });
    el.addEventListener('click', e => { if (moved) { e.stopImmediatePropagation(); e.preventDefault(); moved = false; } }, true);
  }
  // on foot: step into any car standing or passing within reach
  grab(wx, wz) {
    let best = null, bi = -1;
    for (const c of this.cars.near || []) {
      const d = Math.hypot(c.x - wx, c.z - wz);
      if (d < 6 && (!best || d < best.d)) { best = { x: c.x, z: c.z, az: Math.atan2(c.fx, -c.fz) / RAD, d }; bi = -1; }
    }
    (this.cars.parked || []).forEach((p, i) => {
      const x = p[1], z = -p[2], d = Math.hypot(x - wx, z - wz);
      if (d < 6 && (!best || d < best.d)) { best = { x, z, az: p[3], d }; bi = i; }
    });
    if (best && bi >= 0) { this.cars.parked.splice(bi, 1); this.cars.still && this.cars.still.splice(bi, 1); }
    return best;
  }
  toRoad() { const at = this.lane(this.x, this.z, this.yaw); at && this.place(at); }
  stop(foot = false) {
    if (!this.on) return;
    if (!foot) return this.walk.stop(); // up in the air again; ended() follows
    const a = this.yaw * RAD, x = this.x + Math.cos(a) * 1.9, z = this.z + Math.sin(a) * 1.9, az = this.yaw, dist = this.walk.dist;
    this.ended(); this.walk.start(x, z, az); this.walk.dist = dist;
  }
  ended() {
    if (!this.on) return;
    this.on = false; this.v = 0; this.head(false); this.hum(0); this.brake.value = 0;
    if (this.en.rig.walk) this.en.rig.walk.car = null;
    this.parked = { x: this.x, z: this.z, az: this.yaw };
    this.mesh.visible = true; this.draw();
    this.el.hidden = this.pads.hidden = true;
    for (const k of ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ']) this.en.rig.press(k, false);
    document.body.classList.remove('driving');
    document.getElementById('b-drive')?.classList.remove('on');
  }

  // --- the car itself, drawn with the shapes and shaders of the street cars
  build() {
    const { en } = this;
    this.rollU = { value: 0 }; this.leanU = { value: 0 }; this.steerU = { value: 0 }; this.brake = { value: 0 }; this.dentU = { value: 0 };
    en.scene.add(this.under.mesh);
    this.bodies = this.cars.kinds.map(k => {
      const g = new k.mesh.geometry.constructor(), m = k.mesh.material, Buf = k.at.constructor, Mat = m.constructor;
      for (const n of ['position', 'shape']) g.setAttribute(n, k.mesh.geometry.getAttribute(n));
      const at = new Buf(new Float32Array(4), 4), coat = new Buf(new Float32Array(4), 4);
      g.setAttribute('at', at); g.setAttribute('coat', coat); g.instanceCount = 1;
      const uniforms = { ...m.uniforms, uRoll: this.rollU, uLean: this.leanU, uSteer: this.steerU, uBrake: this.brake, uDent: this.dentU };
      const vertexShader = m.vertexShader
        .replace('uniform vec4 wheel;', 'uniform vec4 wheel; uniform float uRoll,uLean,uSteer,uDent; float hdmg(vec3 q){return fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);} ')
        .replace('vec3 p=shape.xyz, n=position;', 'vec3 p=shape.xyz, n=position; p+=(vec3(hdmg(floor(p*6.)),hdmg(floor(p*6.)+3.1),hdmg(floor(p*6.)+7.2))-.5)*uDent*(.13+.16*step(p.z,0.));')
        .replace('vT=dot(at.xz,vec2(s,-c))/wheel.z;', `vT=uRoll/wheel.z; if(shape.w>2.&&shape.w<4.){ if(p.z<0.){ float a=cos(uSteer),b=sin(uSteer); vec2 o=vec2(sign(p.x)*.76,-wheel.x); p.xz-=o; p.xz=vec2(a*p.x-b*p.z,b*p.x+a*p.z)+o; n.xz=vec2(a*n.x-b*n.z,b*n.x+a*n.z); } } else p.y+=p.x*uLean;`);
      const fragmentShader = m.fragmentShader
        .replace('uniform vec4 wheel, ends;', 'uniform vec4 wheel, ends; uniform float uBrake;')
        .replace('e=vec3(1.,.05,.03)*on*1.5;', 'e=vec3(1.,.05,.03)*max(on*1.5,uBrake*3.5);');
      const mesh = new k.mesh.constructor(g, new Mat({ uniforms, vertexShader, fragmentShader, side: m.side }));
      mesh.userData.depth = new Mat({ uniforms, vertexShader, fragmentShader: 'void main(){}', side: 2, colorWrite: false });
      mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = 8;
      en.scene.add(mesh); en.casters.push(mesh);
      return { mesh, at, coat };
    });
    this.dress();
  }
  dress() {
    const [kind, coat] = GARAGE[this.pick];
    for (const b of this.bodies) b.mesh.visible = false;
    this.body = this.bodies[kind]; this.mesh = this.body.mesh; this.shape = SHAPES[kind]; this.coat = coat;
    this.self.half = this.shape.half; this.mesh.visible = true;
  }
  draw() {
    const { at, coat } = this.body, a = this.yaw * RAD, s = this.shape;
    at.setXYZW(0, this.x, this.y + .03, this.z, a); at.needsUpdate = true;
    coat.setXYZW(0, ...this.coat, this.dip + this.rise); coat.needsUpdate = true;
    this.rollU.value = this.roll; this.leanU.value = this.lean; this.steerU.value = this.steer;
    this.under.clear(); this.under.add(this.x, this.y + .06, this.z, a, 1.3, s.half + .45, .88, this.rise); this.under.done();
  }

  // --- one frame
  ground(x, z) {
    const c = this.en.city, g = c.height(x, z), d = c.deck(x, z);
    return d != null && this.y > d - 2.5 ? d : g; // on the bridge, or on the road below it
  }
  stuck(x, z, yaw) {
    const a = yaw * RAD, fx = Math.sin(a), fz = -Math.cos(a), s = this.shape, l = s.half - .15, w = s.wide - .2;
    let n = 0;
    for (const u of [-l, 0, l]) for (const q of [-w, w]) this.wall(x + fx * u - fz * q, z + fz * u + fx * q) && n++;
    return n;
  }
  knock(k) {
    if (k <= 2.5) return;
    const now = performance.now();
    if (now - this.thud < 220) return;
    this.thud = now; this.sound.bump();
    this.damage = Math.min(1, this.damage + Math.max(0, k - 3) * .02);
    this.dentU.value = this.damage;
    if (this.damage >= 1 && !this.wrecked) this.wreck();
  }
  wreck() {
    this.wrecked = true; this.head(false); this.unfold(true);
    for (const f of [190, 95]) this.sound.blip(f, f * .55, .55, .14, 0, 'sawtooth');
    this.say(this.Y('The car is wrecked. Pick another car.'));
  }
  repair() { if (this.wrecked) this.unfold(false); this.damage = 0; this.wrecked = false; if (this.dentU) this.dentU.value = 0; }
  ride(dt) {
    const rig = this.en.rig, w = rig.walk, keys = rig.keys, has = (...k) => k.some(e => keys.has(e));
    dt = Math.min(dt, .1);
    const up = has('arrowup', 'w'), down = has('arrowdown', 's'), side = +has('arrowright', 'd') - +has('arrowleft', 'a'), hand = has(' ');
    for (let left = dt; left > 1e-5; left -= .02) this.step(Math.min(left, .02), up, down, side, hand);

    const s = this.shape, a = this.yaw * RAD, fx = Math.sin(a), fz = -Math.cos(a), b = s.base / 2;
    const front = this.ground(this.x + fx * b, this.z + fz * b), rear = this.ground(this.x - fx * b, this.z - fz * b);
    const k = dt ? 1 - Math.exp(-dt * 16) : 1;
    this.y += ((front + rear) / 2 - this.y) * k; this.rise += ((front - rear) / s.base - this.rise) * k;
    Object.assign(this.self, { x: this.x, z: this.z, fx, fz });
    this.brake.value = +(hand || (down && this.v > .3) || (up && this.v < -.3));
    this.draw(); this.camera(dt, w, fx, fz); this.head(this.U.uLamps.value > .05 && !this.wrecked);
    if (Math.abs(this.v) > .5 && !this.en.near.lite) this.en.sDirty = true; // its shadow goes along
    this.hum(this.v, up);
    if ((this.hud -= dt) <= 0) {
      this.hud = .15;
      const v = String(Math.round(Math.abs(this.v) * 3.6)), n = this.wrecked ? this.Y('Wrecked') : this.street(this.x, this.z);
      if (this.kmh.textContent !== v) this.kmh.textContent = v;
      if (this.named !== n) { this.named = n; this.road.textContent = n ? this.Y(n) : ''; }
    }
  }
  step(dt, up, down, side, hand) {
    if (this.wrecked) { up = false; down = false; hand = true; }
    const s = this.shape, tar = this.tar(this.x, this.z), wet = this.U.uWet.value;
    let top = (tar ? TOP * Math.min(1, s.pull) : ROUGH) * (1 - .5 * this.damage);
    let v = this.v, sp = Math.abs(v);
    let f = 0;
    if (up) f += v < -.3 ? 9 : 5.2 * s.pull * Math.max(0, 1 - sp / top);
    if (down) f -= v > .3 ? 9.5 * (1 - .25 * wet) : 3 * Math.max(0, 1 - sp / BACK);
    f -= 9.81 * this.rise * (up || down || sp > .6 ? .6 : 0);
    let hold = .25 + .012 * sp + .0006 * sp * sp + (up || down ? 0 : .7) + (hand ? 6.5 : 0);
    if (sp > top) hold += 5;
    // it slows down by itself for a corner, the more the wheels are turned
    if (side && sp > CORNER) hold += (up ? 5.2 * s.pull : 0) + 7 * Math.min(1, (sp - CORNER) / 5) * Math.min(1, Math.abs(this.steer) / .2);
    v += f * dt; v -= Math.sign(v) * Math.min(Math.abs(v), hold * dt);
    // the faster, the less the wheels turn
    const most = .8 / (1 + sp * sp / 190), aim = side * most;
    this.steer += clamp(aim - this.steer, -dt * (side ? 3.2 : 5), dt * (side ? 3.2 : 5));
    const grip = (tar ? 15 : 10) * (1 - .25 * wet), want = v / s.base * Math.tan(this.steer) * (hand && sp > 4 ? 1.7 : 1), cap = hand ? 2.4 : Math.min(1.9, grip / Math.max(sp, 1));
    const spin = clamp(want, -cap, cap), yaw = this.yaw + spin * dt / RAD;
    this.lean += (clamp(spin * v * .007, -.05, .05) - this.lean) * (1 - Math.exp(-dt * 7));
    this.dip += (clamp((v - this.v) / dt * .0035, -.035, .03) - this.dip) * (1 - Math.exp(-dt * 8));

    const was = this.stuck(this.x, this.z, this.yaw);
    if (this.stuck(this.x, this.z, yaw) <= was) this.yaw = yaw;
    else for (const q of [.15, -.15, .3, -.3]) { // a corner of the car is at a wall: shift it aside and turn
      const x = this.x + Math.cos(yaw * RAD) * q, z = this.z + Math.sin(yaw * RAD) * q;
      if (this.stuck(x, z, yaw) <= was && this.open(x, z)) { this.x = x; this.z = z; this.yaw = yaw; break; }
    }
    // only a building blocking the straight path counts as a crash; a road edge does not
    const sx = this.x + Math.sin(this.yaw * RAD) * v * dt, sz = this.z - Math.cos(this.yaw * RAD) * v * dt;
    const hitWall = this.stuck(sx, sz, this.yaw) > was;
    // straight on, or steer along whatever is in the way (building or road edge)
    let gone = false;
    const lost = !this.open(this.x, this.z); // left standing off the road: it may drive back
    const to = (side || 1) * (v < 0 ? -1 : 1); // first to the side one is steering
    for (const o of [0, 12, -12, 26, -26, 42, -42, 60, -60]) {
      const off = o * to;
      const a = (this.yaw + off) * RAD, c = Math.cos(off * RAD), x = this.x + Math.sin(a) * v * c * dt, z = this.z - Math.cos(a) * v * c * dt;
      if (this.stuck(x, z, this.yaw) > was || !(lost || this.open(x, z))) continue;
      this.x = x; this.z = z; gone = true;
      if (off && !hitWall) { // the edge of the road: the nose comes round with it
        const y = this.yaw + Math.sign(off) * Math.min(95 * dt, Math.abs(off));
        if (this.stuck(this.x, this.z, y) <= was) this.yaw = y;
        v *= 1 - Math.min(1, dt * Math.abs(off) * .02);
      }
      if (off && hitWall) {
        this.knock(Math.abs(v) * Math.abs(Math.sin(off * RAD)) * .8);
        v *= 1 - Math.min(1, dt * Math.abs(off) * .12);
        const y = this.yaw + Math.sign(off) * Math.min(60 * dt, Math.abs(off));
        if (this.stuck(this.x, this.z, y) <= was) this.yaw = y;
      }
      break;
    }
    if (!gone) {
      if (hitWall) { this.knock(Math.abs(v)); v = Math.abs(v) > 3 ? -v * .18 : 0; }
      else v *= Math.max(0, 1 - dt * 7);
    }
    v = this.meet(v);
    const p = this.shove; // what is left of a push by another player
    if (Math.hypot(p.x, p.z) > .15) {
      const x = this.x + p.x * dt, z = this.z + p.z * dt, q = Math.exp(-dt * 1.9);
      if (this.stuck(x, z, this.yaw) <= this.stuck(this.x, this.z, this.yaw)) { this.x = x; this.z = z; p.x *= q; p.z *= q; } else p.x = p.z = 0;
    }
    const m = this.en.city.meta, e = 60;
    this.x = clamp(this.x, m.gx0 + e, m.gx0 + (m.gw - 1) * m.cell - e); this.z = clamp(this.z, -(m.gn0 + (m.gh - 1) * m.cell) + e, -m.gn0 - e);
    this.roll += v * dt; this.v = v;
  }
  // other cars: each is a row of circles
  meet(v) {
    if (this.U.uTrafficOn.value < .5) return v;
    const a = this.yaw * RAD, fx = Math.sin(a), fz = -Math.cos(a), h = this.shape.half - .85;
    for (const list of [this.cars.near, this.cars.still, this.others(), this.cars.players ?? []]) for (const o of list) {
      if (o === this.self || Math.abs(o.x - this.x) > 14 || Math.abs(o.z - this.z) > 14) continue;
      const r = .88 + (o.half > 4 ? 1.25 : .88), l = o.half - .9, n = Math.max(1, Math.ceil(l));
      for (const u of [-h, 0, h]) for (let i = -n; i <= n; i++) {
        const dx = this.x + fx * u - o.x - o.fx * l * i / n, dz = this.z + fz * u - o.z - o.fz * l * i / n, d = Math.hypot(dx, dz);
        if (d >= r || d < .01) continue;
        const nx = dx / d, nz = dz / d, x = this.x + nx * (r - d), z = this.z + nz * (r - d), into = -(fx * nx + fz * nz) * v;
        if (this.stuck(x, z, this.yaw) <= this.stuck(this.x, this.z, this.yaw)) { this.x = x; this.z = z; }
        if (o.v !== undefined) { // another player: theirs is told, and goes along with the push (pushed)
          if (into > 1.5 && performance.now() - this.thud > 450) { this.thud = performance.now(); this.sound.bump(); const k = Math.min(11, into * .85); this.struck?.(o.n, -nx * k, -nz * k); }
          if (into > 0) v -= v * Math.min(1, Math.abs(fx * nx + fz * nz) * .7);
          continue;
        }
        if (into > 0) { this.knock(into); v -= v * Math.min(1, Math.abs(fx * nx + fz * nz) * 1.1); }
      }
    }
    return v;
  }
  pushed(x, z) { this.shove = { x, z }; this.thud = performance.now(); this.sound.bump(); }
  others() { return this.cars.buses.filter(b => b !== this.self); }

  camera(dt, w, fx, fz) {
    const rig = this.en.rig, cam = rig.cam, now = performance.now(), sp = Math.abs(this.v), view = VIEWS[this.view];
    // what the visitor dragged since the last frame
    const dy = w.az - this.azWas, dp = w.pitch - this.pitchWas;
    if (dy || dp) { this.look = turn(this.look + dy); this.lift = clamp(this.lift + dp, -25, 55); this.touched = now; }
    if (rig.ptr.size) this.touched = now;
    else if (sp > 2 && now - this.touched > 1400) { const q = Math.exp(-dt * 2.2); this.look *= q; this.lift *= q; }
    this.camYaw += turn(this.yaw - this.camYaw) * (view ? 1 - Math.exp(-dt * (2.2 + Math.min(3, sp * .25))) : 1);
    const az = this.camYaw + this.look, a = az * RAD, sx = Math.sin(a), sz = -Math.cos(a);
    w.to = undefined; w.x = this.x; w.z = this.z; w.az = this.azWas = az; w.pitch = this.pitchWas = 0;
    cam.up.set(0, 1, 0);
    if (view) {
      let el = clamp(view[1] + this.lift, 2, 75) * RAD; const far = view[0] * this.zoomed;
      // nearer when a house stands between
      let free = far;
      for (let d = 2.5; d < far; d += .5) if (this.wall(this.x - sx * d * Math.cos(el), this.z - sz * d * Math.cos(el)) && Math.sin(el) * d < 6) { free = Math.max(Math.min(far, 4.8), d - .6); break; }
      this.reach += (free - this.reach) * (dt ? 1 - Math.exp(-dt * (free < this.reach ? 14 : 2.5)) : 1);
      el = Math.max(el, Math.min(75 * RAD, el + clamp(1 - this.reach / far, 0, 1) * 45 * RAD)); // and from higher up, to see over the car
      const r = this.reach, x = this.x - sx * r * Math.cos(el), z = this.z - sz * r * Math.cos(el);
      const y = Math.max(this.y + 1.1 + r * Math.sin(el), this.ground(x, z) + .7);
      cam.position.set(x, y, z); w.eye = y;
      cam.lookAt(this.x + sx * 2.5, this.y + 1.25, this.z + sz * 2.5);
    } else {
      const [h, f] = this.shape.eye, y = this.y + h + f * this.rise, p = clamp(Math.atan(this.rise) / RAD - 3 + this.lift, -50, 60) * RAD;
      cam.position.set(this.x + fx * f, y, this.z + fz * f); w.eye = y;
      cam.lookAt(cam.position.x + sx * Math.cos(p), y + Math.sin(p), cam.position.z + sz * Math.cos(p));
    }
    cam.fov = 58 + Math.min(14, sp * .38); cam.near = .3; cam.far = 14e3;
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    const l = rig.pose; l.x = this.x + sx * 45; l.z = this.z + sz * 45; l.dist = 60; l.az = az; l.tilt = 12;
    Object.assign(rig.goal, l); rig.focusY = w.eye; rig.focus.set(l.x, w.eye, l.z);
  }
  zoom(dy) { this.zoomed = clamp(this.zoomed * Math.exp(clamp(dy, -200, 200) * .0012), .6, 2.2); }
  nextView() { this.view = (this.view + 1) % VIEWS.length; this.look = this.lift = 0; }
  nextCar() { this.pick = (this.pick + 1) % GARAGE.length; this.dress(); this.repair(); this.draw(); }

  // --- lamps and noise
  head(on) {
    const { uHead, uHeadDir } = this.U, a = this.yaw * RAD, f = this.shape.half + .1;
    uHead.value.w = on ? 1 : 0;
    if (!on) return;
    uHead.value.set(this.x + Math.sin(a) * f, this.y + .8 + this.rise * f, this.z - Math.cos(a) * f, 1);
    uHeadDir.value.set(Math.sin(a), this.rise - .035, -Math.cos(a)).normalize();
  }
  horn() { this.honked?.(); for (const f of [392, 494]) this.sound.blip(f, f * .995, .42, .11, 0, 'square'); }
  hum(v, gas) {
    const s = this.sound, c = s.c;
    if (!c || (!this.motor && !this.on)) return;
    if (!this.motor) {
      const low = c.createBiquadFilter(), out = c.createGain(), a = c.createOscillator(), b = c.createOscillator();
      low.type = 'lowpass'; out.gain.value = 0; a.type = 'sawtooth'; b.type = 'triangle';
      a.connect(low); b.connect(low); low.connect(out).connect(s.out); a.start(); b.start();
      this.motor = { low, out, a, b };
    }
    const m = this.motor, sp = Math.abs(v), t = c.currentTime;
    let lo = 0, hi = 5;
    for (const g of [5, 11, 18, 27, 60]) { hi = g; if (sp < g) break; lo = g; }
    const rev = 34 + (lo ? 22 : 0) + (sp - lo * .55) / (hi - lo * .55) * 62;
    this.gas += ((gas ? 1 : 0) - this.gas) * .08;
    m.a.frequency.setTargetAtTime(rev, t, .06); m.b.frequency.setTargetAtTime(rev * .5, t, .06);
    m.low.frequency.setTargetAtTime(170 + rev * 2 + this.gas * 260, t, .08);
    m.out.gain.setTargetAtTime(this.on ? .05 + .07 * this.gas + Math.min(.04, sp * .002) : 0, t, .1);
  }
}
