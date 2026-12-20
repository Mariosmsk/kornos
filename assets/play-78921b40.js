// © 2026 Marios S. Kyriakou. All rights reserved.
// Many players at once (worker/play.js): whoever walks, drives or hunts jars becomes «Bot 4821», or the name they choose, and is seen by the others, on foot or in their car, and by those who look at the map from above.
const SERVER = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'ws://localhost:8787/play' : 'wss://kornos-kouza.mariosmsk.workers.dev/play';
const RAD = Math.PI / 180, LATE = 350, SEND = 200, LINGER = 60_000, IDS = 9e6; // the others are drawn so many ms late, so that they move evenly
const get = k => { try { return localStorage.getItem('lb.' + k); } catch { return null; } }, put = (k, v) => { try { localStorage.setItem('lb.' + k, v); } catch { /* private window */ } };
// what players may say to each other: only these, each in the language of who reads it. New ones go at the end, as they are sent by their number (worker/play.js: SAYS)
const PHRASES = [['Γεια!', 'Hello!'], ['Έλα μαζί μου', 'Come with me'], ['Πού είσαι;', 'Where are you?'], ['Έρχομαι!', 'On my way!'], ['Περίμενέ με', 'Wait for me'], ['Βρήκα ένα!', 'I found one!'], ['Πάμε κυνήγι;', 'Shall we hunt?'], ['Μπράβο!', 'Well done!'], ['Ναι', 'Yes'], ['Όχι', 'No'], ['Ευχαριστώ!', 'Thank you!'], ['Τα λέμε!', 'See you!'], ['👋'], ['👍'], ['😂'], ['😮'], ['❤️'], ['🎉']], WAVE = 12, WORDS = 12, SHOWN = 6000;
const turn = a => ((a + 180) % 360 + 360) % 360 - 180;
// a colour for each number: h 0–1, as on the screen; the shaders want it linear
const rgb = (h, s, v) => [5, 3, 1].map(n => { const k = (n + h * 6) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); });
const hue = n => n * .61803 % 1;

// the person one walks as: 0 is the one of the number, else 1 + woman + 2 * clothes + 20 * hair. It goes with the last number of the place, forty at a time
const TOPS = [[.1, .16, .34], [.36, .05, .05], [.1, .3, .16], [.62, .6, .56], [.045, .05, .06], [.62, .36, .05], [.08, .32, .38], [.3, .12, .3], [.6, .22, .28], [.3, .19, .1]], HAIR = [[.35, '#2b2019'], [.7, '#5b3a22'], [.93, '#9a7144'], [.1, '#b9b6b1']];
const css = c => `rgb(${c.map(v => Math.round(255 * v ** (1 / 2.2)))})`;

export class Play {
  n = 0; ws = null; others = new Map(); names = new Map(); racing = 0; off = get('hidden') === '1'; key = crypto.randomUUID(); fails = 0; sent = ''; due = 0; left = 0; asked = null; in = false; claims = new Map();

  constructor(o) {
    Object.assign(this, o); // en, U, walk, drive, jars, people, cars, coats, sound, X, say, english
    const { X, people, cars } = this;
    this.jars.mp = this;
    this.chip = X('button', { type: 'button', class: 'mpchip', onclick: () => { this.chip.blur(); this.card(); } });
    this.talk = X('button', { type: 'button', class: 'mptalk', 'aria-label': this.t('Μίλα στους άλλους', 'Talk to the others'), title: this.t('Μίλα στους άλλους', 'Talk to the others'), 'aria-expanded': 'false', onclick: () => { this.talk.blur(); this.unfold(this.pick.hidden); } }, '💬');
    const b = (p, i) => X('button', { type: 'button', onclick: e => { e.currentTarget.blur(); this.unfold(false); this.speak(i); } }, this.phrase(i));
    this.pick = X('div', { class: 'mppick', hidden: true }, X('div', {}, ...PHRASES.slice(0, WORDS).map(b)), X('div', { class: 'emo' }, ...PHRASES.slice(WORDS).map((p, i) => b(p, i + WORDS))));
    this.log = X('div', { class: 'mplog', role: 'log' });
    this.bar = X('div', { class: 'mpbar', hidden: true }, this.chip, this.talk, this.pick, this.log);
    addEventListener('pointerdown', e => { if (!this.bar.contains(e.target)) this.unfold(false); }, true);
    this.tags = X('div', { class: 'kzpins mptags', 'aria-hidden': 'true' });
    document.getElementById('ui').prepend(this.tags); document.getElementById('ui').append(this.bar);
    people.guests = near => { this.walkers(near); this.myself(); };
    this.camera();
    this.drive.struck = (n, x, z) => { this.state(); this.send({ t: 'hit', n, x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100 }); };
    this.drive.honked = () => this.send({ t: 'horn' });
    cars.guests = (near, low) => this.drivers(near, low);
    this.en.onFrame.push(() => this.frame());
    setInterval(() => { if (this.open) this.ws.send('ping'); this.away(); }, 25_000);
    addEventListener('pagehide', () => this.stop());
  }
  t(el, en) { return this.english ? en : el; }
  called(n) { return this.names.get(n) || 'Bot ' + n; }
  name(n) { return n === this.n ? this.t('Εσύ', 'You') : this.called(n); }
  phrase(i) { const p = PHRASES[i]; return p && (p.length > 1 ? this.t(...p) : p[0]); }
  get open() { return this.ws?.readyState === 1 && this.n > 0; }
  // who hides walks and drives as before and sees the others, but is no player to them
  get seen() { return this.inside && (!this.off || !!this.asked); }
  get inside() { return !!this.en.rig.walk || !!this.jars.on || !!this.asked; }

  // --- a few words
  unfold(open) { this.pick.hidden = !open; this.talk.setAttribute('aria-expanded', open); }
  speak(i) {
    const now = performance.now(); if (now - (this.spoke ?? -1e9) < 1100) return;
    this.spoke = now; this.send({ t: 'say', i });
  }
  // over the head of who speaks, and in a line by the button, as they may be out of sight
  heard(n, i) {
    const text = this.phrase(i); if (!text) return; // a newer page than this one
    const p = this.others.get(n); if (p) p.words = { text, end: performance.now() + SHOWN };
    if (i === WAVE) this.people.wave.set(IDS + n, this.U.uTime.value + 4);
    const line = this.X('p', {}, this.X('b', {}, this.name(n) + ':'), ' ' + text);
    this.log.append(line); while (this.log.children.length > 3) this.log.firstChild.remove();
    setTimeout(() => line.remove(), SHOWN); if (p) this.sound.blip(620, 880, .09, .07, 0, 'sine');
  }

  // --- the line
  start() {
    if (this.ws) return;
    const ws = this.ws = new WebSocket(`${SERVER}?k=${this.key}&n=${this.n || get('bot') || 0}`);
    ws.onmessage = e => { if (this.ws === ws && e.data !== 'pong') this.hear(JSON.parse(e.data)); };
    ws.onclose = () => {
      if (this.ws !== ws) return;
      this.ws = null; this.in = false; this.others.clear(); this.racing = 0; this.sent = ''; this.claims.clear(); this.show();
      // again, later each time; after five it waits for the next walk
      if (++this.fails > 5) { if (this.jars.race) { this.jars.leave(); this.say(this.t('Χάθηκε η σύνδεση με τους άλλους παίκτες.', 'The connection to the other players was lost.')); } return; }
      this.retry = setTimeout(() => { if (!document.hidden) this.start(); }, 2000 * 2 ** this.fails);
    };
  }
  stop() {
    clearTimeout(this.retry); const ws = this.ws; this.ws = null; this.in = false; ws?.close();
    this.others.clear(); this.racing = 0; this.sent = ''; this.claims.clear(); this.show();
  }
  send(d) { if (this.open) this.ws.send(JSON.stringify(d)); }
  // a page that nobody looks at leaves the village after a while
  away() {
    if (document.hidden) { this.left ||= performance.now(); if (performance.now() - this.left > LINGER && this.ws) this.stop(); }
    else this.left = 0;
  }
  // from the map down into the village: a player from now on
  enter() {
    this.in = true; this.sent = ''; this.send({ t: 'in' }); const name = get('name'), many = this.others.size; if (name) this.send({ t: 'name', name });
    if (!this.greeted) { this.greeted = true; const me = name || 'Bot ' + this.n; this.say(this.t(`Είσαι ο ${me}. `, `You are ${me}. `) + (many ? this.t(`Άλλοι παίκτες τώρα: ${many}`, `Other players now: ${many}`) : this.t('Δεν είναι άλλος παίκτης εδώ τώρα.', 'No other player is here now.'))); }
    if (this.jars.race || this.asked) this.send({ t: 'join' });
  }
  hear(d) {
    const { jars } = this;
    if (d.t === 'hi') {
      this.n = d.n; this.fails = 0; put('bot', d.n); this.racing = d.c; this.others.clear(); for (const [n, name] of d.names ?? []) this.names.set(n, name); for (const p of d.all) this.place(p);
      this.hello = null; if (this.seen) this.enter();
    } else if (d.t === 'full') this.fail(this.t('Το χωριό γέμισε παίκτες! Δοκίμασε σε λίγο.', 'The village is full of players! Try again in a moment.'));
    else if (d.t === 'p') for (const p of d.p) this.place(p);
    else if (d.t === 'bye') this.others.delete(d.n);
    else if (d.t === 'say') this.heard(d.n, d.i);
    else if (d.t === 'name') {
      d.name ? this.names.set(d.n, d.name) : this.names.delete(d.n);
      if (d.n === this.n) { put('name', d.name); if (this.note?.isConnected) this.card(); }
    } else if (d.t === 'noname') {
      const open = this.note?.isConnected; if (d.why !== 'soon' && !open) this.say(this.t('Το όνομά σου δεν είναι διαθέσιμο τώρα.', 'Your name is not available now.'));
      if (open) this.note.textContent = d.why === 'used' ? this.t('Το έχει ήδη άλλος παίκτης. Δοκίμασε άλλο.', 'Another player has it. Try another one.') : d.why === 'soon' ? this.t('Περίμενε λίγο και ξαναδοκίμασε.', 'Wait a moment and try again.') : this.t('Δεν γίνεται αυτό το όνομα. 2–16 γράμματα ή αριθμοί, μόνο ελληνικά ή μόνο αγγλικά.', 'That name cannot be used. 2–16 letters or digits, all Greek or all Latin.');
    } else if (d.t === 'hit') { if (this.drive.on) this.drive.pushed(d.x, d.z); }
    else if (d.t === 'horn') this.honk(d.n);
    else if (d.t === 'racing') this.racing = d.c;
    else if (d.t === 'need') {
      const spots = jars.hide();
      spots ? this.send({ t: 'spots', spots }) : this.fail(this.t('Οι δρόμοι φορτώνουν ακόμη. Δοκίμασε σε λίγο.', 'The roads are still loading. Try again in a moment.'));
    } else if (d.t === 'round') {
      const way = this.asked?.way; clearTimeout(this.asked?.timer); this.asked = null; this.claims.clear();
      if (way || jars.race) jars.together(d, way); else this.send({ t: 'leave' });
    } else if (d.t === 'got') { this.claims.delete(d.i); if (jars.race) { jars.race.got[d.i] = d.n; jars.taken(d.i, d.n === this.n); } }
    else if (d.t === 'over') { if (jars.race) { jars.race.got = d.got; jars.race.over = true; const r = jars.race; jars.leave(); this.result(r); } }
    this.show();
  }
  place([n, m, x, z, y, az, c]) {
    if (n === this.n) return;
    const now = performance.now(); let p = this.others.get(n);
    if (!p) { this.others.set(n, p = { n, q: [], ph: 0, m: 0, sp: 0 }); if (this.n && this.others.size < 6) this.hello = [n, now + 4000]; }
    const last = p.q.at(-1), s = { t: now, x, z, y, az };
    // in from the air, or far away at once: there without a way between
    if (p.m !== m || last && Math.hypot(last.x - x, last.z - z) > 60) p.q = [];
    else if (last && now - last.t > 500) p.q.push({ ...last, t: now - 200 }); // it stood until now
    p.m = m; p.c = c % 40; p.look = Math.floor(c / 40); p.q.push(s);
  }

  // louder from near
  honk(n) {
    const p = this.others.get(n), w = this.en.rig.walk; if (!p || !w || p.x === undefined) return;
    const loud = .12 / (1 + Math.hypot(p.x - w.x, p.z - w.z) / 18); if (loud > .006) for (const f of [350, 440]) this.sound.blip(f, f * .995, .42, loud, 0, 'square');
  }
  // the cars of the others are solid for this one (Drive.meet); who is on foot is pushed aside, unhurt
  touch(w) {
    const list = this.cars.players = [];
    for (const p of this.others.values()) if (p.m === 2 && p.x !== undefined) { const a = p.az * RAD; list.push({ n: p.n, x: p.x, z: p.z, fx: Math.sin(a), fz: -Math.cos(a), half: 2.2, v: p.way ?? 0 }); }
    if (!this.in) list.length = 0; // nobody bumps into who is hidden
    if (!w || w.car || this.rooms?.room) return;
    for (const o of list) {
      const dx = w.x - o.x, dz = w.z - o.z, along = dx * o.fx + dz * o.fz, side = dz * o.fx - dx * o.fz, out = 1.45 - Math.abs(side);
      if (Math.abs(along) > o.half + .5 || out <= 0) continue;
      const s = (side < 0 ? -1 : 1) * Math.min(out, .25), x = w.x - o.fz * s, z = w.z + o.fx * s;
      if (!this.walk.hit(x, z)) { w.x = x; w.z = z; w.to = undefined; }
      if (Math.abs(o.v) > 2 && performance.now() - (this.hitAt ?? -1e9) > 900) { this.hitAt = performance.now(); this.sound.bump(); }
    }
  }

  // --- each frame
  frame() {
    const now = performance.now(), w = this.en.rig.walk, here = this.seen;
    if (here && !this.was && !this.ws) { this.fails = 0; clearTimeout(this.retry); } // in the village: in the game, by itself
    this.left = 0; if (!this.ws && !this.fails && (this.ready ||= !document.querySelector('.boot:not(.out)'))) this.start();
    if (this.open && here !== this.in) { if (here) this.enter(); else { this.in = false; this.send({ t: 'out' }); this.show(); } }
    this.was = here;
    if (this.open && now > this.due) {
      this.due = now + SEND; if (this.in) this.state();
      if (this.hello && now > this.hello[1]) this.hello = null;
      this.show();
    }
    for (const p of this.others.values()) this.step(p, now - LATE);
    this.touch(w); this.labels(w);
  }
  state() {
    const sit = this.en.rig.walk?.sit, w = this.en.rig.walk, d = this.drive, r = v => Math.round(v * 100) / 100, look = this.look * 40;
    const s = !w ? [0, 0, 0, 0, 0, 0] : sit ? [3, r(sit.x), r(sit.z), r(this.ground(sit.x, sit.z)), Math.round(turn(sit.hd / RAD)), sit.item + look] : d.on ? [2, r(d.x), r(d.z), r(d.y), Math.round(turn(d.yaw)), d.pick + look] : [1, r(w.x), r(w.z), r(w.eye - 1.7), Math.round(turn(w.az)), look], text = s.join();
    if (text === this.sent) return; // standing still costs nothing
    this.sent = text; this.send({ t: 's', s });
  }
  step(p, t) {
    const q = p.q; if (!q.length) return;
    while (q.length > 1 && q[1].t <= t) q.shift();
    const a = q[0], b = q[1] ?? a, k = b === a ? 1 : Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t || 1))), x = a.x + (b.x - a.x) * k, z = a.z + (b.z - a.z) * k;
    const now = performance.now(), dt = Math.max(1, now - (p.at ?? now)) / 1e3, go = p.at ? Math.hypot(x - p.x, z - p.z) : 0; p.at = now;
    p.sp += (Math.min(50, go / dt) - p.sp) * Math.min(1, dt * 8); { const r = a.az * RAD; p.way = p.sp * ((x - p.x) * Math.sin(r) - (z - p.z) * Math.cos(r) < 0 ? -1 : 1); } if (go < 5) p.ph += go * (p.sp > 6 ? 2.2 : 3.6);
    p.x = x; p.z = z; p.y = a.y + (b.y - a.y) * k; p.az = a.az + turn(b.az - a.az) * k;
  }
  // inside a shop the floor of the room (inside.js); and only who is in the same room, or outside like us
  ground(x, z) { return this.rooms?.room?.y ?? this.en.city.height(x, z); }
  same(p) { const r = this.rooms?.room; return r ? Math.abs(p.y - r.y) < 3 : !this.rooms?.under(p); }
  // the ground under somebody: the bridge, or the road below it
  floor(x, z, y, fx, fz) { const c = this.en.city, d = c.deck(x, z, fx, fz); return d != null && Math.abs(y - d) < 2.5 ? d : c.height(x, z); }
  walkers(near) {
    const { people } = this, off = people.off, kit = people.kit, floor = people.floor, most = [people.met.length, people.all.length, people.touched.length];
    people.off = null;
    for (const p of this.others.values()) {
      if (p.m !== 1 && p.m !== 3 || p.x === undefined || Math.hypot(p.x - near.x, p.z - near.z) > 400 || !this.same(p)) continue;
      const a = p.az * RAD; people.floor = this.rooms?.room?.y ?? this.floor(p.x, p.z, p.y, Math.sin(a), -Math.cos(a));
      people.kit = this.kit(p.n, p.look);
      if (p.m === 3) { this.seated(p.x, p.z, a, p.n, this.table?.eating(p.c, p.since)); continue; }
      people.put(p.x, p.z, a, p.sp > 6 ? 1.4 : p.sp > .3 ? 1 : 0, p.ph, false, IDS + p.n, false);
    }
    people.off = off; people.kit = kit; people.floor = floor;
    [people.met.length, people.all.length, people.touched.length] = most; // they are no villagers: no invented talk with them
  }
  // --- on foot, seen from behind like the car; the button Camera, or C, changes to the eyes and back
  camera() {
    const { en, walk, X } = this, rig = en.rig, next = () => { this.back = !this.back; this.reach = .6; put('walkcam', this.back ? '1' : '0'); };
    this.back = get('walkcam') !== '0'; this.nextCamera = next; this.look = Math.max(0, Math.min(80, +get('look') | 0));
    walk.el.querySelector('.see').prepend(X('button', { type: 'button', class: 'walkwho', onclick: e => { e.currentTarget.blur(); this.dress(); } }, this.t('Άνθρωπος', 'Person')));
    walk.el.querySelector('.see').prepend(X('button', { type: 'button', class: 'walkcam', title: 'C', onclick: e => { e.currentTarget.blur(); next(); } }, 'Camera'));
    addEventListener('keydown', e => { if (e.key.toLowerCase() === 'c' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && rig.walk && !rig.walk.car && !e.target.closest?.('input,textarea')) next(); });
    rig.behind = (w, cam, dt) => {
      if (!this.back) return;
      const a = w.az * RAD, sx = Math.sin(a), sz = -Math.cos(a), card = this.jars.card;
      if (!card.hidden && card.classList.contains('dressing')) { // face to face while one chooses
        let d = innerWidth <= 760 ? 4.4 : 2.9; while (d > 1.2 && rig.blocked(w.x + sx * d, w.z + sz * d)) d -= .2; const low = innerWidth <= 760 ? 1.1 : .05;
        cam.position.set(w.x + sx * d, w.eye - .1, w.z + sz * d); cam.lookAt(w.x, w.eye - .6 - low, w.z); return;
      }
      const el = Math.max(-8, Math.min(70, 13 - w.pitch)) * RAD, far = 4.2;
      let free = far; // nearer when a wall stands between
      for (let d = .4; d < far; d += .2) if ((this.rooms?.room ? (x, z) => this.rooms.wall(x, z) : rig.blocked)(w.x - sx * d * Math.cos(el), w.z - sz * d * Math.cos(el)) && Math.sin(el) * d < 4) { free = Math.max(.5, d - .35); break; }
      const r = this.reach = Math.min(free, (this.reach ?? far) + (free - (this.reach ?? far)) * (dt ? 1 - Math.exp(-dt * 5) : 1)), x = w.x - sx * r * Math.cos(el), z = w.z - sz * r * Math.cos(el);
      const y = Math.max(w.eye + .1 + r * Math.sin(el), rig.h(x, z) + .4); cam.position.set(x, this.rooms?.room ? Math.min(y, this.rooms.room.y + 2.75) : y, z); cam.lookAt(w.x + sx * 1.5, w.eye - .45 - Math.tan(Math.max(0, w.pitch) * -RAD) * 1.5, w.z + sz * 1.5);
    };
  }
  myself() {
    const { people } = this, w = this.en.rig.walk, m = this.mine ??= { ph: 0, sp: 0 }, now = performance.now(), dt = Math.max(1, now - (m.at ?? now)) / 1e3; m.at = now;
    if (!w || w.car) { m.x = undefined; return; }
    const go = m.x === undefined ? 0 : Math.hypot(w.x - m.x, w.z - m.z); m.x = w.x; m.z = w.z;
    m.sp += (Math.min(20, go / dt) - m.sp) * Math.min(1, dt * 10); if (go < 5) m.ph += go * (m.sp > 6 ? 2.2 : 3.6);
    if (!this.back || this.reach < 1.1) return; // too near a wall: from the eyes again
    const { me, wide, kit, floor, off } = people, all = people.all.length;
    people.me = people.off = null; people.wide = []; people.floor = w.eye - 1.73; people.kit = this.kit(this.n, this.look);
    if (w.sit) { people.floor = this.rooms?.room?.y ?? null; this.seated(w.x, w.z, w.sit.hd, this.n, this.table?.eating(w.sit.item, w.sit.since)); } else people.put(w.x, w.z, w.az * RAD, m.sp > 6 ? 1.4 : m.sp > .3 ? 1 : 0, m.ph, false, IDS + this.n, false);
    Object.assign(people, { me, wide, kit, floor, off }); people.all.length = all;
  }
  // on a chair; with something to eat or drink the hand goes to the mouth (2.5 in the shader)
  seated(x, z, a, n, eats) {
    const { people } = this, had = people.sets.map(s => s.n); people.put(x, z, a, 2, 0, false, IDS + n, false);
    if (eats) people.sets.forEach((s, i) => { if (s.n > had[i]) s.a[3].setX(s.n - 1, 2.5); });
  }
  kit(n, look) {
    if (look > 0 && look <= 80) { const k = look - 1; return [TOPS[(k >> 1) % 10], [.04, .05, .09], 0, k & 1, HAIR[Math.floor(k / 20)][0] / 17.3]; }
    return [rgb(hue(n), .8, .6).map(v => v ** 2.2), [.04, .05, .09], 0];
  }
  // another person, as another car: man or woman, clothes, hair
  dress() {
    const { X, jars } = this, k = this.look ? this.look - 1 : 0, now = [k & 1, (k >> 1) % 10, Math.floor(k / 20)];
    const set = (i, v) => { now[i] = v; this.look = 1 + now[0] + 2 * now[1] + 20 * now[2]; put('look', String(this.look)); if (!this.back) this.nextCamera(); this.dress(); };
    const dots = (i, list, name) => X('div', { class: 'mpdress' }, ...list.map((c, v) => X('button', { type: 'button', class: this.look && now[i] === v ? 'on' : '', style: `--c:${c}`, 'aria-label': `${name} ${v + 1}`, onclick: () => set(i, v) })));
    jars.show(X('h2', {}, this.t('Ο άνθρωπός σου', 'Your person')), X('div', { class: 'acts2 mpwho' }, ...[this.t('Άντρας', 'Man'), this.t('Γυναίκα', 'Woman')].map((s, v) => X('button', { type: 'button', class: this.look && now[0] === v ? 'pri' : '', onclick: () => set(0, v) }, s))),
      X('h3', {}, this.t('Ρούχα', 'Clothes')), dots(1, TOPS.map(css), this.t('Ρούχα', 'Clothes')), X('h3', {}, this.t('Μαλλιά', 'Hair')), dots(2, HAIR.map(h => h[1]), this.t('Μαλλιά', 'Hair')),
      X('button', { type: 'button', class: 'mpalone', onclick: () => jars.shut() }, this.t('Εντάξει', 'Done')));
    jars.card.classList.add('dressing');
  }
  drivers(near, low) {
    const { cars } = this;
    for (const p of this.others.values()) {
      if (this.rooms?.room || p.m !== 2 || p.x === undefined || Math.hypot(p.x - near.x, p.z - near.z) > 1500) continue;
      const [kind, coat] = this.coats[p.c] ?? this.coats[0], k = cars.kinds[kind]; if (!k || k.n >= k.at.count) continue;
      const a = p.az * RAD, fx = Math.sin(a), fz = -Math.cos(a), back = this.floor(p.x - fx * 1.4, p.z - fz * 1.4, p.y, fx, fz), front = this.floor(p.x + fx * 1.4, p.z + fz * 1.4, p.y, fx, fz), y = (back + front) / 2, up = (front - back) / 2.8;
      k.at.setXYZW(k.n, p.x, y + .03, p.z, a); k.coat.setXYZW(k.n, ...coat, up); k.n++;
      if (low && Math.hypot(p.x - near.x, p.z - near.z) < 110) cars.under.add(p.x, y + .06, p.z, a, 1.3, 2.65, .88, up);
    }
  }
  labels(w) {
    const v = this.v ??= this.en.rig.cam.position.clone(), seen = new Set();
    for (const p of this.others.values()) {
      const within = this.rooms?.room; if (!p.m || p.x === undefined || within && !this.same(p)) continue;
      const d = w ? Math.hypot(p.x - w.x, p.z - w.z) : 0;
      v.set(p.x, this.ground(p.x, p.z), p.z); if (Math.abs(p.y - v.y) < 12) v.y = Math.max(v.y, p.y); v.y += p.m === 2 ? 2.2 : p.m === 3 ? 1.7 : 2.15; v.project(this.en.rig.cam);
      if (d > 600 || v.z > 1 || Math.abs(v.x) > 1 || Math.abs(v.y) > 1) continue;
      seen.add(p);
      if (!p.tag) { p.tag = this.X('span', { class: 'mptag', style: `--c:${this.colour(p.n)}` }, this.X('b'), this.X('em')); p.label = p.bubble = ''; this.tags.append(p.tag); }
      const s = this.called(p.n) + (!within && this.rooms?.under(p) ? this.t(' · μέσα', ' · inside') : '') + (d > 25 ? ` · ${Math.round(d / 5) * 5} ${this.t('μ.', 'm')}` : ''); if (p.label !== s) p.tag.firstChild.textContent = p.label = s;
      if (p.words && performance.now() > p.words.end) p.words = null;
      const say = p.words?.text ?? ''; if (p.bubble !== say) p.tag.lastChild.textContent = p.bubble = say;
      p.tag.style.transform = `translate(${((v.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - v.y) / 2 * innerHeight).toFixed(1)}px) translate(-50%,-100%)`;
    }
    const tags = new Set([...seen].map(p => p.tag)); for (const el of [...this.tags.children]) if (!tags.has(el)) el.remove();
    for (const p of this.others.values()) if (!seen.has(p)) p.tag = null;
  }

  // --- the small line that says who one is, and its card
  show() {
    const on = this.open && (this.inside || this.others.size), many = this.others.size + 1;
    this.bar.hidden = !on; if (!on) return this.unfold(false);
    // on a phone, from above: under the title, however tall it is now; in the street the place of the style sheet
    const mast = !this.inside && innerWidth <= 760 && document.querySelector('.mast')?.getBoundingClientRect(), top = mast ? `${Math.round((mast.height ? mast.bottom : 66) + 8)}px` : '';
    if (this.bar.style.top !== top) { this.bar.style.top = top; this.bar.style.bottom = top && 'auto'; }
    this.talk.hidden = !this.in || !this.others.size; if (this.talk.hidden) this.unfold(false);
    const s = this.inside && this.off ? this.t('Εξαφανισμένος', 'Invisible') + (many > 1 ? ` · ${many - 1} ${many === 2 ? this.t('παίζει', 'playing') : this.t('παίζουν', 'playing')}` : '') : this.hello ? this.t(`Μπήκε: ${this.called(this.hello[0])}`, `${this.called(this.hello[0])} is here`)
      : !this.in ? (many === 2 ? this.t('1 παίζει τώρα', '1 playing now') : this.t(`${many - 1} παίζουν τώρα`, `${many - 1} playing now`))
      : `${this.called(this.n)} · ${many === 1 ? this.t('1 παίκτης', '1 player') : this.t(`${many} παίκτες`, `${many} players`)}${this.racing && !this.jars.race ? this.t(' · Παίζουν κυνήγι', ' · Hunt is on') : ''}`;
    if (this.chip.textContent !== s) this.chip.textContent = s;
  }
  ways() { const { X } = this; return X('div', { class: 'acts2' }, X('button', { class: 'pri', onclick: () => this.ask('foot') }, 'On foot'), X('button', { class: 'pri', onclick: () => this.ask('car') }, 'By car')); }
  card() {
    const { X, jars } = this, w = this.en.rig.walk;
    if (jars.race) return this.table(jars.race);
    if (!this.open) return;
    const far = p => w && p.m && p.x !== undefined ? Math.hypot(p.x - w.x, p.z - w.z) : Infinity, list = [...this.others.values()].sort((a, b) => far(a) - far(b));
    const see = p => { jars.shut(); this.en.rig.flyTo({ x: p.x, z: p.z, dist: 180 }); };
    jars.show(...this.in ? this.head() : [X('div', { class: 'mphead' }, X('b', {}, this.inside ? this.t('Εξαφανισμένος', 'Invisible') : this.t('Παίζουν τώρα', 'Playing now')), this.inside ? X('button', { onclick: () => this.hide(false) }, this.t('Εμφάνισέ με', 'Show me')) : null)],
      list.length ? X('ul', { class: 'mplist' }, ...list.slice(0, 12).map(p => X('li', {}, this.dot(p.n), X('b', {}, this.called(p.n)), X('span', {}, (p.m === 2 ? this.t('με αυτοκίνητο', 'by car') : this.rooms?.of(p) ? `${this.t('μέσα', 'inside')}: ${this.rooms.Y(this.rooms.of(p).name)}` : p.m === 3 ? this.t('κάθεται', 'sitting') : p.m ? this.t('με τα πόδια', 'on foot') : this.t('από ψηλά', 'from above')) + (far(p) < 1e5 ? ` · ${Math.round(far(p))} ${this.t('μ.', 'm')}` : '')), !this.inside && p.m ? X('button', { onclick: () => see(p) }, this.t('Δες', 'See')) : null)), list.length > 12 ? X('li', {}, `+${list.length - 12}`) : null)
        : X('p', { class: 'mpnote' }, this.t('Κανένας άλλος εδώ τώρα.', 'No one else is here now.')),
      X('div', { class: 'mphunt' }, X('span', { class: 'kzjar' }), X('div', {}, X('b', {}, this.t('Κυνήγι Κούζας μαζί', 'Kouza Hunt together')), X('small', {}, this.racing ? this.t(`Παίζουν τώρα: ${this.racing}`, `Playing now: ${this.racing}`) : this.t('Όποιος φτάσει πρώτος, το παίρνει.', 'Whoever gets there first takes it.')))),
      this.ways(), !this.in ? null : X('button', { class: 'mpalone', title: this.t('Οι άλλοι δεν θα σε βλέπουν. Εσύ θα τους βλέπεις.', 'The others will not see you. You will still see them.'), onclick: () => this.hide(true) }, this.t('Εξαφάνισέ με', 'Make me invisible')));
  }
  // one's colour and name, and a small link that opens the box to change it
  head() {
    const { X } = this, box = X('input', { type: 'text', maxLength: 16, value: this.names.get(this.n) ?? '', placeholder: 'Bot ' + this.n, 'aria-label': this.t('Το όνομά σου', 'Your name'), autocomplete: 'off', onkeydown: e => { if (e.key === 'Enter') go(); } });
    const go = () => { this.note.textContent = ''; this.send({ t: 'name', name: box.value }); };
    this.note = X('p', { class: 'mpnote', role: 'status' }, this.t('Το βλέπουν όλοι. Βάλε παρατσούκλι, όχι το πλήρες όνομά σου.', 'Everyone sees it. Use a nickname, not your full name.'));
    const edit = X('div', { hidden: true }, X('div', { class: 'mpname' }, box, X('button', { type: 'button', onclick: go }, 'OK')), this.note);
    const me = X('div', { class: 'mphead' }, this.dot(this.n), X('b', {}, this.called(this.n)), X('button', { type: 'button', onclick: () => { edit.hidden = false; me.hidden = true; box.focus(); box.select(); } }, this.t('Άλλαξε όνομα', 'Change name')));
    return [me, edit];
  }
  dot(n) { return this.X('i', { class: 'mpdot', style: `--c:${this.colour(n)}` }); }
  colour(n) { return `rgb(${rgb(hue(n), .8, .6).map(c => Math.round(c * 255))})`; }
  hide(on) { this.off = on; put('hidden', on ? '1' : '0'); this.jars.shut(); this.say(on ? this.t('Οι άλλοι δεν σε βλέπουν πια.', 'The others do not see you any more.') : this.t('Οι άλλοι σε βλέπουν ξανά.', 'The others see you again.')); }

  // --- the hunt together
  ask(way) {
    if (this.off) { this.off = false; put('hidden', '0'); } // one cannot hunt with others unseen
    clearTimeout(this.asked?.timer); this.fails = 0;
    this.asked = { way, timer: setTimeout(() => this.fail(this.t('Δεν έγινε σύνδεση με τους άλλους παίκτες. Δοκίμασε ξανά σε λίγο.', 'Could not reach the other players. Try again in a moment.')), 9000) };
    this.jars.shut(); this.in ? this.send({ t: 'join' }) : this.start(); // else the next frame goes in
  }
  fail(text) { clearTimeout(this.asked?.timer); this.asked = null; if (this.jars.race) this.jars.leave(); this.say(text); }
  // the server says whose it is; asked again if no answer comes
  claim(i) {
    const now = performance.now(); if (now - (this.claims.get(i) ?? -1e9) < 1500) return;
    this.claims.set(i, now); this.state(); this.send({ t: 'got', i });
  }
  scores(r) {
    const all = new Map([[this.n, 0]]); for (const n of r.got) if (n) all.set(n, (all.get(n) ?? 0) + 1);
    return [...all].sort((a, b) => b[1] - a[1]);
  }
  board(r) { const all = this.scores(r); return all.slice(0, 4).map(([n, c]) => `${this.name(n)} ${c}`).join(' · ') + (all.length > 4 ? ' …' : ''); }
  rows(r) { const { X } = this; return X('ol', { class: 'mplist' }, ...this.scores(r).slice(0, 12).map(([n, c]) => X('li', { class: n === this.n ? 'me' : '' }, this.dot(n), X('b', {}, this.name(n)), X('span', {}, String(c))))); }
  table(r) {
    const { X, jars } = this;
    jars.show(...this.head(), X('p', { class: 'kzat' }, this.t(`Μένουν ${r.got.filter(n => !n).length} κουζάκια`, `${r.got.filter(n => !n).length} jars left`)), this.rows(r),
      X('div', { class: 'acts2' }, X('button', { class: 'pri', onclick: () => jars.shut() }, 'Continue'), X('button', { onclick: () => { jars.shut(); jars.quit(); } }, 'End game')));
  }
  result(r) {
    const { X, jars } = this, all = this.scores(r), top = all[0][1], first = all.filter(e => e[1] === top), won = first.some(e => e[0] === this.n);
    if (r.over && won) jars.sound.chime(3);
    jars.show(X('span', { class: 'kzjar big' }), X('h2', {}, !r.over ? 'Kouza Hunt' : first.length > 1 && won ? this.t('Ισοπαλία στην πρώτη θέση!', 'A tie for first place!') : won ? this.t('Νίκησες!', 'You won!') : this.t(`Νικητής: ${this.name(first[0][0])}`, `${this.name(first[0][0])} won`)), this.rows(r),
      X('h3', {}, this.t('Άλλος ένας γύρος;', 'Another round?')), this.ways());
  }
}
