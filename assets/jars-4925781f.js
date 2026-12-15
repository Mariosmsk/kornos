// The Kouza Hunt (Κυνήγι Κούζας) of Living Kornos. © 2026 Marios S. Kyriakou. All rights reserved. See COPYRIGHT.
// Little jars stand all over the village: on its roads, and off them in the fields and among the trees. One gathers them on foot or with the car, stage after stage, each with ten more than the last.
const KEY = 'kouzakia', STEP = 10, STAGES = 10, RAD = Math.PI / 180, POOL = 24, SEEN = 450, PINS = 40;
const OFF = .4; // share of the jars that stand off the roads
const FOOT = 2.6, CAR = 3.4; // metres within which a jar is picked up
// where the picture can be posted from a computer: it is pasted or added there, as these pages take no picture from another site
const NETS = { Facebook: 'https://www.facebook.com/', LinkedIn: 'https://www.linkedin.com/feed/?shareActive=true', Instagram: 'https://www.instagram.com/' };
// worker/ gives a certificate its own page; these two then show its picture in the post by themselves
const CERTS = 'https://kornos-kouza.mariosmsk.workers.dev/';
const SHARE = { Facebook: 'https://www.facebook.com/sharer/sharer.php?u=', LinkedIn: 'https://www.linkedin.com/sharing/share-offsite/?url=' };
const turn = a => ((a + 180) % 360 + 360) % 360 - 180;
const clock = s => { s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, two = n => String(n).padStart(2, '0'); return (h ? h + ':' + two(m) : m) + ':' + two(s % 60); };
const total = stage => STEP * stage;
const before = stage => STEP * stage * (stage - 1) / 2; // jars of all the stages before this one
const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const JAR = 'M9 1h9v3l-1.500 2.500c5.500 1.500 8 6 8 11 0 6-3.500 10-6.500 13.500h-9C6 27.500 2.500 23.500 2.500 17.500c0-5 2.500-9.500 8-11L9 4zM4.500 8C2 8.500.5 11 .5 14h1.800c.2-2.300 1.500-4 3.500-5zM22.500 8c2.500.5 4 3 4 6h-1.800c-.2-2.300-1.500-4-3.500-5z';

export class Jars {
  on = false; spots = []; pool = []; st = null; due = 0; name = '';

  constructor(o) {
    Object.assign(this, o); // en, walk, drive, sound, model, X, Y, say, home, lang, quiet, street, places
    const { X } = this;
    try { const s = JSON.parse(localStorage.getItem(KEY) ?? 'null'); if (s?.stage >= 1 && s.stage <= STAGES && Array.isArray(s.got)) this.st = s; this.name = localStorage.getItem(KEY + '.name') ?? ''; } catch {}
    this.arrow = X('span', { class: 'arrow', 'aria-hidden': 'true' }, '➤');
    this.stage = X('b'); this.count = X('span', { class: 'n' }); this.time = X('span', { class: 'time' }); this.far = X('span', { class: 'far' });
    this.bar = X('i');
    this.clue = X('p', { class: 'clue', 'aria-live': 'polite' });
    this.go = X('div', { class: 'go' }, X('p', {}, 'Go down to the street to gather them:'),
      X('button', { onclick: () => this.move('foot') }, 'Walk'), X('button', { onclick: () => this.move('car') }, 'Drive'));
    // one thin line, so that the road stays in sight; the clue and the buttons open under it
    this.more = X('button', { class: 'more', 'aria-label': 'Clue', 'aria-expanded': 'false', onclick: () => { this.unfold(this.fold.hidden); this.more.blur(); } }, X('span', {}, 'Clue'), X('i', { 'aria-hidden': 'true' }, '▾'));
    this.swap = X('button', { onclick: () => { this.move(this.drive.on ? 'foot' : 'car'); this.unfold(false); } });
    this.fold = X('div', { class: 'fold-in', hidden: true },
      X('div', { class: 'row small' }, this.stage, this.time, X('button', { class: 'end', onclick: () => this.finish() }, 'End game')), this.clue,
      this.aid = X('div', { class: 'ends' }, X('button', { onclick: () => this.other() }, 'Another one'), X('button', { title: 'Take me near', onclick: () => this.help() }, 'Help'),
        this.swap, X('button', { onclick: () => { this.unfold(false); this.drive.on ? this.drive.stop() : this.walk.stop(); } }, 'From above')));
    this.hud = X('section', { class: 'kzhud', hidden: true },
      X('div', { class: 'row' }, X('span', { class: 'kzjar' }), this.count, this.arrow, this.far, this.more),
      X('div', { class: 'kzbar' }, this.bar), this.go, this.fold);
    this.drive.el.querySelector('.more').addEventListener('click', () => this.unfold(false));
    this.marks = X('div', { class: 'kzpins', 'aria-hidden': 'true' }); this.pins = [];
    this.card = X('section', { class: 'kzcard', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Kouza Hunt', hidden: true });
    this.card.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') this.shut(); });
    document.getElementById('ui').prepend(this.marks); document.getElementById('ui').append(this.hud, this.card);
    this.en.onFrame.push(dt => this.frame(dt));
  }

  t(s, ...v) { let r = this.Y(s); for (const x of v) r = r.replace('{}', x); return r; }
  get found() { return this.st ? before(this.st.stage) + this.st.got.length : 0; }
  get cleared() { return this.st ? this.st.stage - (this.st.got.length < total(this.st.stage) ? 1 : 0) : 0; }
  keep() { try { this.st ? localStorage.setItem(KEY, JSON.stringify(this.st)) : localStorage.removeItem(KEY); } catch {} }

  // --- cards
  show(...parts) {
    this.card.replaceChildren(this.X('button', { class: 'x', 'aria-label': 'Close', onclick: () => this.shut() }, '×'), ...parts.filter(Boolean));
    this.card.hidden = false; this.card.scrollTop = 0; document.body.classList.add('kzopen');
    for (const k of ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ']) this.en.rig.press(k, false);
    this.card.querySelector('.pri')?.focus({ preventScroll: true });
  }
  shut() { this.card.hidden = true; document.body.classList.remove('kzopen'); }
  toggle() { this.card.hidden ? this.menu() : this.shut(); }
  menu() {
    const { X } = this, s = this.st, some = this.found > 0, over = s && this.cleared >= STAGES;
    this.quiet?.();
    if (over) return this.certificate();
    const ways = (foot, car) => [X('button', { class: 'pri', onclick: foot }, 'On foot'), X('button', { class: 'pri', onclick: car }, 'By car')];
    this.show(X('span', { class: 'kzjar big' }), X('h2', {}, 'Kouza Hunt'),
      X('p', {}, 'Little clay jars are hidden all over the village. Gather them on foot or by car. Some are off the roads, in the fields and among the trees: the car can go there too.'),
      X('p', {}, 'An arrow shows the way to each jar, with the metres. Press ▾ for a clue, for another jar, or for help to go near it.'),
      X('p', { class: 'dim' }, this.t('Stage 1 has {} jars, and every next stage has {} more.', STEP, STEP)),
      some ? X('p', { class: 'kzat' }, this.t('You are at stage {}: {} of {} jars.', s.stage, s.got.length, total(s.stage))) : null,
      X('h3', {}, some ? 'Continue' : 'Start the game'),
      X('div', { class: 'acts2' }, ways(() => this.play('foot'), () => this.play('car'))),
      some ? X('div', { class: 'links' }, X('button', { onclick: () => this.certificate() }, 'Certificate'), X('button', { onclick: () => this.again() }, 'New game')) : null);
  }
  again() {
    const { X } = this;
    this.show(X('h2', {}, 'New game?'), X('p', {}, this.t('The {} jars you have gathered will be lost.', this.found)),
      X('div', { class: 'acts2' }, X('button', { class: 'pri', onclick: () => { this.leave(); this.st = null; this.keep(); this.menu(); } }, 'New game'), X('button', { onclick: () => this.menu() }, 'Back')));
  }

  // --- play
  play(way) {
    const fresh = !this.st;
    if (fresh) this.st = { stage: 1, got: [], time: 0, car: 0, foot: 0, help: 0, seed: Math.random() * 2 ** 31 | 0 };
    if (!this.lay()) { if (fresh) this.st = null; return this.say(this.Y('The roads are still loading. Try again in a moment.')); }
    this.keep(); this.shut(); this.on = this.drive.free = true; this.hud.hidden = false; document.body.classList.add('kzplay');
    if (way) this.move(way);
    this.tell(); this.brief();
  }
  unfold(open) {
    clearTimeout(this.folding);
    this.fold.hidden = !open; this.hud.classList.toggle('open', open); this.more.setAttribute('aria-expanded', open);
    if (open) this.drive.unfold(false);
  }
  // the clue and the keys are shown at the start, and fold away by themselves
  brief() {
    this.unfold(true); document.body.classList.add('kznew');
    this.folding = setTimeout(() => this.unfold(false), 8000);
    clearTimeout(this.briefed); this.briefed = setTimeout(() => document.body.classList.remove('kznew'), 8000);
  }
  move(way) {
    const { drive, walk, en } = this;
    if (way === 'car') { if (!drive.on) drive.start(); }
    else if (drive.on) drive.stop(true);
    else if (!en.rig.walk) { const at = drive.lane(this.home.x, this.home.z, this.home.az); en.rig.goal.dist > 900 && at ? walk.start(at.x, at.z, at.az) : walk.start(); }
  }
  leave() { this.keep(); this.on = this.drive.free = false; this.hud.hidden = true; document.body.classList.remove('kzplay', 'kznew'); this.drive.unfold(false); for (const j of this.pool) j.visible = false; this.marks.replaceChildren(); this.pins = []; }
  finish() { this.leave(); this.found ? this.certificate() : this.menu(); }
  // one jar is looked for at a time: the closest, until it is found or another one is asked for
  aim(left) {
    if (!left.some(([, p]) => p === this.close)) { this.close = left[0]?.[1]; this.passed = new Set(); this.hint(); }
  }
  other() {
    const got = new Set(this.st.got), g = this.en.rig.walk, all = this.spots.filter((p, i) => !got.has(i) && p !== this.close);
    if (!all.length || !g) return;
    this.passed.add(this.close);
    let rest = all.filter(p => !this.passed.has(p));
    if (!rest.length) { this.passed = new Set([this.close]); rest = all; }
    const far = p => Math.hypot(p.x - g.x, p.z - g.z);
    this.close = rest.reduce((a, b) => far(b) < far(a) ? b : a); this.due = 0; this.hint();
  }
  // where it is, in words: the street, and how far it is from a place that has a name
  hint() {
    const p = this.close;
    if (!p) return;
    const parts = [], road = this.street(p.rx, p.rz);
    let by = null;
    for (const q of this.places()) { const d = Math.hypot(q.x - p.x, q.z - p.z); if (q.n && q.n.length < 40 && d < 160 && (!by || d < by.d)) by = { n: q.n, d, x: q.x, z: q.z }; }
    if (road) parts.push(this.t('Street: {}.', this.Y(road)));
    if (by) parts.push(by.d < 15 ? this.t('Next to “{}”.', this.Y(by.n)) : this.t('{} m {} of “{}”.', Math.round(by.d / 5) * 5, this.way(p.x - by.x, p.z - by.z), this.Y(by.n)));
    if (!by) parts.push(this.t('{} m {} of the old church.', Math.round(Math.hypot(p.x - this.home.x, p.z - this.home.z) / 10) * 10, this.way(p.x - this.home.x, p.z - this.home.z)));
    parts.push(this.Y(p.wild ? 'It is off the road.' : 'It is on the road.'));
    this.clue.textContent = parts.join(' ');
  }
  way(x, z) { return this.Y(['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round(Math.atan2(x, -z) / RAD / 45 + 8) % 8]); }
  // to the road near that jar, looking at it
  help() {
    const { drive, walk, en } = this, w = en.rig.walk, p = this.close;
    if (!w || !p) return;
    this.st.help = (this.st.help || 0) + 1; this.keep();
    const t = drive.cars.traffic, n = drive.nearest(p.rx, p.rz), r = t.roads[n.road];
    if (drive.on) {
      const up = n.s > 16, s = up ? n.s - 16 : Math.min(r.L - 1, n.s + 16), q = t.spot(n.road, s, up ? 1 : -1, 0);
      return drive.place({ x: q.x, z: q.z, az: Math.atan2(q.fx, -q.fz) / RAD });
    }
    let x = p.rx, z = p.rz;
    if (!p.wild) { const q = t.spot(n.road, n.s > 11 ? n.s - 11 : Math.min(r.L - 1, n.s + 11), 1, 0); x = q.x; z = q.z; }
    walk.start(x, z, Math.atan2(p.x - x, z - p.z) / RAD);
  }
  // a small sign over each of the nearest jars, seen through the houses; over all of them from the air
  mark(left, w) {
    const list = left.slice(0, w ? 3 : PINS), cam = this.en.rig.cam;
    if (w && !list.some(e => e[1] === this.close)) list.push(left.find(e => e[1] === this.close));
    while (this.pins.length < list.length) { const b = this.X('b'), e = this.X('span', { class: 'kzpin' }, this.X('i'), b); this.marks.append(e); this.pins.push({ e, b }); }
    const v = this.at ??= this.pool[0].position.clone();
    this.pins.forEach((m, i) => {
      const p = list[i];
      if (p) v.set(p[1].x, p[1].y + (w ? 1.7 : 3), p[1].z).project(cam);
      const show = !!p && (!w || p[0] > 5) && v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1;
      if (m.show !== show) { m.show = show; m.e.style.display = show ? '' : 'none'; }
      if (!show) return;
      m.e.style.transform = `translate(${((v.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - v.y) / 2 * innerHeight).toFixed(1)}px) translate(-50%,-100%)`;
      const s = w ? Math.round(p[0]) + (this.lang === 'el-GR' ? ' μ.' : ' m') : '';
      if (m.s !== s) { m.s = s; m.b.textContent = s; }
    });
  }
  pick(i) {
    const s = this.st;
    const how = this.drive.on ? 'car' : 'foot';
    s[how] = (s[how] || 0) + 1; s.got.push(i); this.keep(); this.sound.chime(1); this.hud.classList.remove('hit'); void this.hud.offsetWidth; this.hud.classList.add('hit');
    this.tell();
    if (s.got.length >= total(s.stage)) this.won();
  }
  won() {
    const { X } = this, s = this.st;
    this.leave(); this.sound.chime(3);
    if (s.stage >= STAGES) return this.certificate();
    const done = s.stage, next = way => { this.st = { ...s, stage: done + 1, got: [], seed: Math.random() * 2 ** 31 | 0 }; this.play(way); };
    this.show(X('span', { class: 'kzjar big' }), X('h2', {}, this.t('Well done! Stage {} is complete.', done)),
      X('p', {}, this.t('You have gathered {} jars in all. The next stage has {}.', this.found, total(done + 1))),
      X('p', { class: 'kzat' }, this.t('Time: {}', clock(s.time || 0))),
      X('div', { class: 'acts2' }, X('button', { class: 'pri', onclick: () => next() }, 'Next stage'), X('button', { onclick: () => this.certificate() }, 'Stop and get the certificate')));
    this.next = next;
  }

  // --- where the jars stand: on the roads joined to the centre and around them, spread out, always the same for one seed
  lay() {
    const t = this.drive.cars.traffic, { home, walk, st } = this, n = total(st.stage), rnd = rng(st.seed), near = this.drive.nearest(home.x, home.z, 4);
    if (!t || !near) return false;
    const joined = new Set([near.road]), line = [near.road];
    while (line.length) for (const w of t.roads[line.pop()].ways) if (!joined.has(w.to)) { joined.add(w.to); line.push(w.to); }
    let all = [], wild = [];
    for (let reach = 170 + 45 * st.stage; reach < 2500; reach += 60) {
      all = []; wild = [];
      for (const i of joined) {
        const r = t.roads[i];
        if (r.m === 31 || r.m === 32) continue; // not on the motorway
        for (let d = 6; d < r.L - 4; d += 9) {
          const p = t.spot(i, d, r.one || rnd() < .5 ? 1 : -1, 0);
          if (Math.hypot(p.x - home.x, p.z - home.z) < reach && !walk.hit(p.x, p.z)) {
            all.push([p.x, p.z]);
            // off the road: straight out from it, with nothing in between, so that it can always be reached on foot
            const far = 9 + rnd() * 32, s = rnd() < .5 ? 1 : -1, ux = -p.fz * s, uz = p.fx * s, x = p.x + ux * far, z = p.z + uz * far;
            let free = !this.drive.tar(x, z) && (this.drive.nearest(x, z)?.d ?? 0) > 7;
            for (let k = 1; free && k <= far + 1.5; k += .5) free = !walk.hit(p.x + ux * k, p.z + uz * k);
            if (free) wild.push([x, z, p.x, p.z]);
          }
        }
      }
      if (all.length >= n * 5 && wild.length >= n * 2) break;
    }
    if (all.length < n) return false;
    for (const a of [all, wild]) for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; }
    const off = Math.min(Math.round(n * OFF), wild.length);
    let out = [];
    for (let gap = 90; out.length < n && gap > 4; gap *= .8) {
      out = [];
      for (const [a, most] of [[wild, off], [all, n]]) for (const p of a) { if (out.length >= most) break; if (out.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > gap)) out.push(p); }
    }
    if (out.length < n) return false;
    this.close = null; this.spots = out.map(([x, z, rx, rz]) => ({ x, z, wild: rx != null, rx: rx ?? x, rz: rz ?? z, y: this.en.city.height(x, z) })); this.due = 0;
    return true;
  }

  // the time counts only while one plays: not with a card open, the game stopped or the page out of sight
  tick() {
    const now = performance.now(), d = (now - (this.last ?? now)) / 1000, s = this.st;
    this.last = now;
    if (!this.card.hidden) return;
    s.time = (s.time || 0) + Math.min(d, 1);
    const t = clock(s.time);
    if (t !== this.told) { this.told = this.time.textContent = t; if (Math.floor(s.time) % 5 === 0) this.keep(); }
  }
  frame(dt) {
    if (!this.on) { this.last = null; return; }
    this.tick();
    const w = this.en.rig.walk, car = this.drive.on, g = w ?? this.en.rig.goal, got = new Set(this.st.got);
    this.go.hidden = !!w;
    this.aid.hidden = !w;
    if (this.was !== car) { this.was = car; this.swap.textContent = this.Y(car ? 'On foot' : 'By car'); }
    const left = [];
    for (let i = 0; i < this.spots.length; i++) {
      if (got.has(i)) continue;
      const p = this.spots[i], d = Math.hypot(p.x - g.x, p.z - g.z);
      if (w && d < (car ? CAR : FOOT)) { this.pick(i); if (!this.on) return; continue; }
      left.push([d, p]);
    }
    left.sort((a, b) => a[0] - b[0]);
    if (!this.pool.length) { const m = this.model(); for (let i = 0; i < POOL; i++) { const j = i ? m.clone() : m; j.scale.setScalar(.42); j.visible = false; this.en.scene.add(j); this.pool.push(j); } }
    const time = performance.now() / 1000;
    this.pool.forEach((j, i) => {
      const p = left[i], show = !!p && (p[0] < SEEN || !w);
      j.visible = show;
      if (!show) return;
      p[1].y = this.en.city.deck(p[1].x, p[1].z, 1, 0) ?? this.en.city.height(p[1].x, p[1].z);
      j.position.set(p[1].x, p[1].y + .18 + .1 * Math.sin(time * 2.2 + p[1].x), p[1].z); j.rotation.y = time * 1.3 + p[1].z;
      j.scale.setScalar(w ? .42 : Math.max(.42, Math.min(5, this.en.rig.goal.dist / 130))); // larger from the air
    });
    for (const [, p] of left) if (!p.seen) { p.y = this.en.city.height(p.x, p.z); p.seen = p.y !== 0; }
    this.aim(left); this.mark(left, w);
    if ((this.due -= dt) > 0 || !left.length) return;
    this.due = .1;
    const p = this.close, d = Math.hypot(p.x - g.x, p.z - g.z);
    this.arrow.style.transform = `rotate(${turn(Math.atan2(p.x - g.x, g.z - p.z) / RAD - g.az) - 90}deg)`;
    this.far.textContent = w ? this.t('{} m', Math.round(d)) : '';
    this.arrow.hidden = !w;
  }
  tell() {
    const s = this.st, n = total(s.stage);
    this.stage.textContent = this.t('Stage {}', s.stage); this.count.textContent = `${s.got.length} / ${n}`; this.bar.style.width = s.got.length / n * 100 + '%';
  }

  // --- the certificate, a picture drawn here and saved on the visitor's own device
  certificate() {
    const { X } = this, paper = X('canvas', { class: 'kzpaper', width: 1600, height: 1130, role: 'img', 'aria-label': 'Certificate' });
    const all = this.cleared >= STAGES, full = this.st.got.length >= total(this.st.stage);
    const box = X('input', { type: 'text', maxLength: 40, value: this.name, placeholder: 'Your name', 'aria-label': 'Your name', autocomplete: 'off',
      oninput: () => { this.name = box.value.trim(); try { localStorage.setItem(KEY + '.name', this.name); } catch {} this.paint(paper); } });
    const sheet = this.sheet(), note = X('div', { class: 'note', role: 'status' });
    this.show(X('h2', {}, all ? 'You gathered all the jars!' : 'Your certificate'), box, paper,
      sheet ? null : X('div', { class: 'nets' }, X('span', {}, 'Share:'), ...Object.keys(NETS).map(n => X('button', { onclick: () => this.post(n, paper, note) }, n)), X('small', { class: 'dim' }, 'On Facebook and LinkedIn the certificate gets a public link.')), note,
      X('div', { class: 'acts2' }, sheet ? X('button', { class: 'pri', onclick: () => this.share(paper, note) }, 'Share') : null,
        X('button', { class: sheet ? '' : 'pri', onclick: () => this.save(paper) }, 'Download'),
        all ? null : X('button', { onclick: () => full ? this.next ? this.next() : this.skip() : this.play() }, full ? 'Next stage' : 'Continue the game'),
        X('button', { onclick: () => this.again() }, 'New game')));
    this.paint(paper); document.fonts?.ready.then(() => this.paint(paper));
  }
  skip() { this.st = { ...this.st, stage: this.st.stage + 1, got: [], seed: Math.random() * 2 ** 31 | 0 }; this.play(); }
  paint(cv) {
    const c = cv.getContext('2d'), W = cv.width, H = cv.height, clay = '#b04a26', ink = '#3b2219', face = getComputedStyle(document.body).fontFamily;
    const line = (s, y, size, weight = 400, color = ink) => {
      c.fillStyle = color; c.textAlign = 'center';
      do c.font = `${weight} ${size}px ${face}`; while (c.measureText(s).width > W - 260 && (size -= 2) > 14);
      c.fillText(s, W / 2, y);
    };
    c.fillStyle = '#fbf5ea'; c.fillRect(0, 0, W, H);
    c.strokeStyle = clay; c.lineWidth = 14; c.strokeRect(38, 38, W - 76, H - 76); c.lineWidth = 3; c.strokeRect(62, 62, W - 124, H - 124);
    const jar = (x, y, k, a = 1) => { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(k, k); c.fillStyle = clay; c.fill(new Path2D(JAR)); c.restore(); };
    jar(W / 2 - 54, 100, 4); jar(110, H - 250, 4.5, .16); jar(W - 232, H - 250, 4.5, .16);
    line(this.Y('Certificate'), 320, 84, 700, clay); line(this.Y('Kouza Hunt in Kornos'), 378, 34);
    line(this.name || '……………………………', 500, 68, 700);
    line(this.t(this.found === 1 ? 'gathered {} little jar' : 'gathered {} little jars', this.found), 600, 46);
    const { car = 0, foot = 0 } = this.st;
    if (car || foot) line(!foot ? this.Y('all by car') : !car ? this.Y('all on foot') : this.t('{} on foot and {} by car', foot, car), 650, 34);
    line(this.t('and reached stage {}', this.st.stage), 712, 46);
    const { time, help } = this.st, aid = help === undefined ? '' : !help ? this.Y('without help') : help === 1 ? this.Y('with help once') : this.t('with help {} times', help);
    if (time) line([this.t('Time: {}', clock(time)), aid].filter(Boolean).join(' · '), 772, 46, 700);
    line(this.cleared >= STAGES ? this.Y('All the stages are complete!') : this.t('Stages completed: {}', this.cleared), 828, 34, 600, clay);
    const n = Math.min(10, this.cleared);
    for (let i = 0; i < n; i++) jar(W / 2 - n * 37 + i * 74 + 10, 850, 2);
    line(new Date().toLocaleDateString(this.lang, { day: 'numeric', month: 'long', year: 'numeric' }), 962, 30);
    line('mariosmsk.github.io/kornos', 1014, 28, 600, clay);
    // the picture is made ready now: a phone opens its share sheet only straight after the tap
    const mine = this.drawn = {}; cv.toBlob(b => { if (b && this.drawn === mine) this.file = new File([b], this.title(), { type: 'image/png' }); }, 'image/png');
  }
  title() { return `kornos-kynigi-kouzas-${this.found}.png`; }
  // phones hand the picture to any app of theirs
  sheet() { try { return matchMedia('(pointer: coarse)').matches && !!navigator.canShare?.({ files: [new File(['x'], 'x.png', { type: 'image/png' })] }); } catch { return false; } }
  async share(cv, note) {
    if (!this.file) return this.save(cv);
    try { await navigator.share({ files: [this.file] }); } // the picture alone: with a text or a link some apps leave the picture out
    catch (e) { if (e.name !== 'AbortError') { this.save(cv); note.textContent = this.Y('Sharing did not open. The picture was downloaded: add it to your post.'); } }
  }
  // the certificate in the shape these pages show whole, sent to the worker: its link
  async link(cv) {
    const mine = this.drawn;
    if (mine.url) return mine.url;
    const wide = document.createElement('canvas'), c = wide.getContext('2d'), w = cv.width * 630 / cv.height;
    wide.width = 1200; wide.height = 630;
    c.fillStyle = '#fbf5ea'; c.fillRect(0, 0, 1200, 630);
    c.imageSmoothingQuality = 'high'; c.drawImage(cv, (1200 - w) / 2, 0, w, 630);
    const body = await new Promise(ok => wide.toBlob(ok, 'image/png'));
    const r = await fetch(CERTS + '?lang=' + document.documentElement.lang.slice(0, 2), { method: 'POST', body, headers: { 'content-type': 'image/png' }, signal: AbortSignal.timeout(12000) });
    if (!r.ok) throw Error(r.status);
    return mine.url = (await r.json()).url;
  }
  async post(net, cv, note) {
    let tab = null;
    if (SHARE[net]) {
      tab = window.open('about:blank', '_blank'); // now, while the browser still counts the click
      note.textContent = this.Y('Preparing the certificate…');
      try {
        const to = SHARE[net] + encodeURIComponent(await this.link(cv));
        if (tab) { tab.opener = null; tab.location.replace(to); }
        note.replaceChildren(this.X('b', {}, this.t('The post with your certificate is ready on {}.', net)),
          this.X('div', { class: 'acts2' }, this.X('button', { class: 'pri', onclick: () => window.open(to, '_blank', 'noopener') }, this.t('Open {}', net))));
        return note.scrollIntoView({ block: 'nearest' });
      } catch {} // no link: the player adds the picture
    }
    let copied = false;
    try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': this.file })]); copied = true; } catch {}
    if (!copied || net === 'Instagram') this.save(cv); // there one must choose a file
    const open = () => window.open(NETS[net], '_blank', 'noopener');
    note.replaceChildren(this.X('b', {}, copied && net !== 'Instagram' ? '1. The picture of the certificate is copied.' : '1. The picture of the certificate is in your downloads.'), this.X('br'),
      this.X('b', {}, this.t(copied && net !== 'Instagram' ? '2. {} is opening: click in a new post and press Ctrl+V.' : '2. {} is opening: start a new post and choose the picture.', net)),
      this.X('div', { class: 'acts2' }, this.X('button', { class: 'pri', onclick: open }, this.t('Open {}', net))));
    note.scrollIntoView({ block: 'nearest' });
    if (tab) { tab.opener = null; tab.location.replace(NETS[net]); } else open(); // the button stays for a browser that blocks this
  }
  save(cv) {
    cv.toBlob(b => {
      if (!b) return;
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = this.title();
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    }, 'image/png');
  }
}
