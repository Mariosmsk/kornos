// The Kouza Hunt (Κυνήγι Κούζας) of Living Kornos. © 2026 Marios S. Kyriakou. All rights reserved. See COPYRIGHT.
// Ten little jars are hidden in the village, each near a place that its people know. One finds them by a clue, on foot or with the car; an arrow shows the way only when help is asked for.
import { Scores } from './score-e321d4e8.js';
const KEY = 'kouzakia', SAVE = KEY + '.v2', TOTAL = 10, RAD = Math.PI / 180, SEEN = 200;
const CENTRE = 350, REACH = 1050, NEAR = 6; // metres from the old church; NEAR of the jars stand in the centre, the others further out
const BY = 65, GAP = 45; // a jar is at most so far from its place, and at least so far from the next jar
const DULL = /^(Ανακύκλωση|Πάρκινγκ|Πόσιμο|Διαμέρισμα)/; // no one would name these to show the way
const LEVELS = ['easy', 'normal', 'hard'];
const FOOT = 2.6, CAR = 3.4; // metres within which a jar is picked up
// where the picture can be posted from a computer: it is pasted or added there, as these pages take no picture from another site
const NETS = { Facebook: 'https://www.facebook.com/', LinkedIn: 'https://www.linkedin.com/feed/?shareActive=true', Instagram: 'https://www.instagram.com/' };
// worker/ gives a certificate its own page; these two then show its picture in the post by themselves
const CERTS = 'https://kornos-kouza.mariosmsk.workers.dev/';
const SHARE = { Facebook: 'https://www.facebook.com/sharer/sharer.php?u=', LinkedIn: 'https://www.linkedin.com/sharing/share-offsite/?url=' };
const turn = a => ((a + 180) % 360 + 360) % 360 - 180;
const clock = s => { s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, two = n => String(n).padStart(2, '0'); return (h ? h + ':' + two(m) : m) + ':' + two(s % 60); };
const JAR = 'M9 1h9v3l-1.500 2.500c5.500 1.500 8 6 8 11 0 6-3.500 10-6.500 13.500h-9C6 27.500 2.500 23.500 2.500 17.500c0-5 2.500-9.500 8-11L9 4zM4.500 8C2 8.500.5 11 .5 14h1.800c.2-2.300 1.500-4 3.500-5zM22.500 8c2.500.5 4 3 4 6h-1.800c-.2-2.300-1.500-4-3.500-5z';

export class Jars {
  on = false; race = null; spots = []; pool = []; st = null; due = 0; name = '';

  constructor(o) {
    Object.assign(this, o); // en, walk, drive, sound, model, X, Y, say, home, lang, quiet, street, places
    const { X } = this;
    try { const s = JSON.parse(localStorage.getItem(SAVE) ?? 'null'); if (s?.spots?.length === TOTAL && Array.isArray(s.got) && Array.isArray(s.aided)) this.st = s; localStorage.removeItem(KEY); this.name = localStorage.getItem(KEY + '.name') ?? ''; this.level = localStorage.getItem(KEY + '.level') ?? 'normal'; } catch {}
    this.scores = this.en.scores = new Scores(this);
    this.arrow = X('span', { class: 'arrow', 'aria-hidden': 'true' }, '➤');
    this.count = X('span', { class: 'n' }); this.time = X('span', { class: 'time' }); this.far = X('span', { class: 'far' });
    this.bar = X('i');
    this.clue = X('p', { class: 'clue', 'aria-live': 'polite' });
    this.go = X('div', { class: 'go' }, X('p', {}, 'Go down to the street to gather them:'),
      X('button', { onclick: () => this.move('foot') }, 'Walk'), X('button', { onclick: () => this.move('car') }, 'Drive'));
    // one thin line and the clue, so that the road stays in sight; the other buttons open under them
    this.more = X('button', { class: 'more', 'aria-label': 'Options', 'aria-expanded': 'false', onclick: () => { this.unfold(this.fold.hidden); this.more.blur(); } }, X('i', { 'aria-hidden': 'true' }, '▾'));
    this.ask = X('button', { class: 'ask1', title: 'Show me the way', onclick: () => { this.help(); this.ask.blur(); } }, 'Help');
    this.swap = X('button', { onclick: () => { this.move(this.drive.on ? 'foot' : 'car'); this.unfold(false); } });
    this.eye = X('button', { onclick: () => { this.mp.nextCamera(); this.eye.blur(); } }, 'Camera');
    this.aid = X('div', { class: 'ends' }, X('button', { onclick: () => this.other() }, 'Another one'), this.swap, this.eye,
      X('button', { onclick: () => { this.unfold(false); this.drive.on ? this.drive.stop() : this.walk.stop(); } }, 'From above'));
    this.board = X('p', { class: 'board' });
    this.fold = X('div', { class: 'fold-in', hidden: true }, this.aid, X('div', { class: 'ends' }, this.time, X('button', { class: 'end', onclick: () => this.finish() }, 'End game')));
    this.hud = X('section', { class: 'kzhud', hidden: true },
      X('div', { class: 'row' }, X('span', { class: 'kzjar' }), this.count, this.arrow, this.far, this.ask, this.more),
      X('div', { class: 'kzbar' }, this.bar), this.go, X('div', { class: 'under' }, this.board, this.clue, this.fold));
    this.drive.el.querySelector('.more').addEventListener('click', () => this.unfold(false));
    this.marks = X('div', { class: 'kzpins', 'aria-hidden': 'true' });
    this.card = X('section', { class: 'kzcard', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Kouza Hunt', hidden: true });
    this.card.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') this.shut(); });
    document.getElementById('ui').prepend(this.marks); document.getElementById('ui').append(this.hud, this.card);
    this.en.onFrame.push(dt => this.frame(dt));
    // Escape: first the card, then out of the game and up in the air, with the jars kept
    this.walk.esc = () => { if (!this.card.hidden) { this.shut(); return true; } if (this.on) this.quit(); };
    addEventListener('keydown', e => { if (e.key === 'Escape' && this.on && !this.en.rig.walk) { e.stopImmediatePropagation(); this.walk.esc(); } }, true);
  }

  t(s, ...v) { let r = this.Y(s); for (const x of v) r = r.replace('{}', x); return r; }
  get found() { return this.st?.got.length ?? 0; }
  get done() { return this.found >= TOTAL; }
  get helped() { return this.st.aided.includes(this.close?.i); }
  keep() { if (this.race) return; try { this.st ? localStorage.setItem(SAVE, JSON.stringify(this.st)) : localStorage.removeItem(SAVE); } catch {} }

  // --- cards
  show(...parts) {
    this.listing = false;
    this.card.setAttribute('aria-label', this.Y('Kouza Hunt')); this.card.replaceChildren(this.X('button', { class: 'x', 'aria-label': 'Close', onclick: () => this.shut() }, '×'), ...parts.filter(Boolean));
    this.card.classList.remove('dressing'); this.card.hidden = false; this.card.scrollTop = 0; document.body.classList.add('kzopen');
    for (const k of ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ']) this.en.rig.press(k, false);
    this.card.querySelector('.pri')?.focus({ preventScroll: true });
  }
  shut() { this.listing = false; this.card.hidden = true; document.body.classList.remove('kzopen'); }
  toggle() { this.card.hidden ? this.menu() : this.shut(); }
  menu() {
    const { X } = this;
    this.quiet?.();
    if (this.race) return this.mp.card();
    if (this.done) return this.certificate();
    const t = (el, en) => this.mp.t(el, en), many = this.mp.racing, near = this.mp.count, mode = this.along ?? (many > 0 ? 'others' : 'alone'), all = mode === 'others', level = LEVELS.includes(this.level) ? this.level : 'normal';
    const pick = (on, name) => X('button', { type: 'button', 'aria-pressed': String(mode === on), onclick: () => { this.along = on; this.menu(); } }, name);
    const go = way => X('button', { class: 'pri', onclick: () => all ? this.mp.ask(way) : mode === 'bot' ? this.versus(way, level) : this.play(way) }, way === 'car' ? 'By car' : 'On foot');
    const hard = (k, name) => X('button', { type: 'button', 'aria-pressed': String(level === k), onclick: () => { this.level = k; try { localStorage.setItem(KEY + '.level', k); } catch {} this.menu(); } }, name);
    this.show(X('div', { class: 'kzhead' }, X('span', { class: 'kzjar' }), X('div', {}, X('h2', {}, 'Kouza Hunt'), X('p', {}, this.t('{} clay jars, hidden in the village', TOTAL)))),
      X('div', { class: 'kzseg', role: 'group' }, pick('alone', t('Μόνος', 'Alone')), pick('others', t('Με άλλους', 'With others') + (many ? ` · ${many}` : '')), pick('bot', t('Με bot', 'With a bot'))),
      ...mode === 'bot' ? [X('p', { class: 'kzsay' }, t('Ένα bot του υπολογιστή 🤖 ψάχνει τα ίδια κουζάκια. Όποιος φτάσει πρώτος, το παίρνει. Δεν παίρνεις πιστοποιητικό.', 'A computer bot 🤖 hunts the same jars. Whoever gets there first takes it. No certificate in this game.')),
        X('div', { class: 'kzseg', role: 'group', 'aria-label': t('Δυσκολία', 'Difficulty') }, hard('easy', t('Εύκολο', 'Easy')), hard('normal', t('Κανονικό', 'Normal')), hard('hard', t('Δύσκολο', 'Hard')))]
      : all ? [X('p', { class: 'kzsay' }, t('Ίδια κουζάκια για όλους. Όποιος φτάσει πρώτος, το παίρνει.', 'The same jars for everyone. Whoever gets there first takes it.')),
        X('p', { class: 'kzsay' + (many ? ' now' : '') }, many ? t(`Παίζουν τώρα: ${many}. Μπες κι εσύ!`, `Playing now: ${many}. Join them!`) : t('Ξεκίνα εσύ, και οι άλλοι μπαίνουν όποτε θέλουν.', 'Start it, and others can join at any time.'))]
      : near ? [X('p', { class: 'kzsay now' }, near === 1 ? t('Είναι 1 ακόμη παίκτης στο χωριό. Για να παίξετε μαζί, διάλεξε «Με άλλους»: στο «Μόνος» ο καθένας έχει τα δικά του κουζάκια.', 'There is 1 more player in the village. To play together, choose «With others»: with «Alone» each has their own jars.') : t(`Είναι ${near} ακόμη παίκτες στο χωριό. Για να παίξετε μαζί, διάλεξε «Με άλλους»: στο «Μόνος» ο καθένας έχει τα δικά του κουζάκια.`, `There are ${near} more players in the village. To play together, choose «With others»: with «Alone» each has their own jars.`)),
        ...this.found ? [X('div', { class: 'kzsofar' }, X('span', {}, t('Βρήκες', 'Found')), X('b', {}, `${this.found} / ${TOTAL}`)), X('div', { class: 'kzbar' }, X('i', { style: `width:${this.found / TOTAL * 100}%` }))] : []]
      : this.found ? [X('div', { class: 'kzsofar' }, X('span', {}, t('Βρήκες', 'Found')), X('b', {}, `${this.found} / ${TOTAL}`)), X('div', { class: 'kzbar' }, X('i', { style: `width:${this.found / TOTAL * 100}%` }))]
      : [X('ol', { class: 'steps' }, X('li', {}, 'Read the clue: a place nearby and the street.'), X('li', {}, 'Go there and find the jar.'), X('li', {}, 'Stuck? Help shows an arrow. Your certificate counts it.'))],
      X('div', { class: 'acts2' }, go('foot'), go('car')),
      X('div', { class: 'links' }, ...mode === 'alone' && this.found ? [X('button', { onclick: () => this.certificate() }, 'Certificate'), X('button', { onclick: () => this.again() }, 'New game')] : [], X('button', { onclick: () => this.scores.show(mode === 'bot' ? level : 'foot') }, t('🏆 Λίστα σκορ', '🏆 Best scores'))));
    this.listing = true;
  }
  // the menu again, when the number of those who hunt together changes while it is open
  recount() { if (this.listing && !this.card.hidden && this.along == null) this.menu(); }
  fresh() { this.leave(); this.st = null; this.keep(); this.menu(); }
  again() {
    const { X } = this;
    this.show(X('h2', {}, 'New game?'), X('p', {}, this.t('The {} jars you have gathered will be lost.', this.found)),
      X('div', { class: 'acts2' }, X('button', { class: 'pri', onclick: () => this.fresh() }, 'New game'), X('button', { onclick: () => this.menu() }, 'Back')));
  }

  // --- play
  play(way) {
    if (!this.st) {
      const spots = this.hide();
      if (!spots) return this.say(this.Y('The roads are still loading. Try again in a moment.'));
      this.st = { spots, got: [], aided: [], time: 0, car: 0, foot: 0 };
    }
    this.spots = this.st.spots.map(([x, z, rx, rz, wild], i) => ({ i, x, z, rx, rz, wild: !!wild, y: this.en.city.height(x, z) })); this.close = null; this.due = 0;
    this.keep(); this.shut(); this.on = this.drive.free = true; this.hud.hidden = false; document.body.classList.add('kzplay');
    if (way) this.move(way);
    this.tell(); this.brief();
  }
  // the same jars for all the players (play.js): the game of one's own is put aside meanwhile, and nothing of this one is kept
  together(round, way) {
    if (!this.race) { this.keep(); this.own = this.st; }
    const same = this.race?.id === round.id, old = this.st;
    this.race = { id: round.id, got: round.got };
    this.st = { spots: round.spots, got: round.got.flatMap((n, i) => n ? [i] : []), aided: same ? old.aided : [], time: same ? old.time : 0, car: 0, foot: 0 };
    this.play(way);
  }
  // against the bot (play.js: Rivals): the same as with the others, but on this page only; nothing of it is kept
  versus(way, level) {
    const spots = this.hide();
    if (!spots) return this.say(this.Y('The roads are still loading. Try again in a moment.'));
    if (this.race) this.leave();
    this.keep(); this.own = this.st;
    this.race = { id: 'bot', bots: level, me: -1, got: Array(TOTAL).fill(0) };
    this.st = { spots, got: [], aided: [], time: 0, car: 0, foot: 0 };
    this.play(way); this.mp.rivals.start(this.race, spots, level);
  }
  taken(i, mine) {
    if (!this.st.got.includes(i)) this.st.got.push(i);
    if (mine) { this.sound.chime(1); this.hud.classList.remove('hit'); void this.hud.offsetWidth; this.hud.classList.add('hit'); } else this.sound.blip(330, 250, .18, .08, 0, 'triangle');
    this.tell();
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
  leave() { this.keep(); this.on = this.drive.free = false; this.hud.hidden = true; document.body.classList.remove('kzplay', 'kznew'); this.drive.unfold(false); for (const j of this.pool) j.visible = false; if (this.pin) this.pin.style.display = 'none';
    if (this.race) { const bots = this.race.bots; this.race.time = this.st?.time ?? 0; this.race = null; this.st = this.own ?? null; this.own = null; this.board.textContent = ''; bots ? this.mp.rivals.stop() : this.mp.send({ t: 'leave' }); }
  }
  quit() { if (this.race) return this.finish(); this.leave(); this.say(this.Y('You left the game. Your jars are kept.')); }
  finish() { const race = this.race; this.leave(); if (race) return this.mp.result(race); this.found ? this.certificate() : this.menu(); }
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
  // where it is, in words: a place that people know, towards which other place, and the street
  hint() {
    const p = this.close;
    if (!p) return;
    const all = this.known(), far = q => Math.hypot(q.x - p.x, q.z - p.z), by = all.reduce((a, b) => far(b) < far(a) ? b : a), d = far(by);
    const to = (a, b) => Math.atan2(b.x - a.x, a.z - b.z) / RAD, parts = [];
    if (d < 13) parts.push(this.t('Right next to: “{}”.', this.Y(by.n)));
    else {
      // the nearest place that lies the same way
      let on = null;
      for (const q of all) { const e = Math.hypot(q.x - by.x, q.z - by.z); if (e > d + 8 && e < 260 && Math.abs(turn(to(by, q) - to(by, p))) < 32 && (!on || e < on.e)) on = { n: q.n, e }; }
      const m = Math.round(d / 5) * 5;
      parts.push(on ? this.t('Near: “{}”, {} m towards: “{}”.', this.Y(by.n), m, this.Y(on.n)) : this.t('Near: “{}”, {} m {}.', this.Y(by.n), m, this.way(p.x - by.x, p.z - by.z)));
    }
    const road = this.street(p.rx, p.rz);
    if (road) parts.push(this.t('Street: {}.', this.Y(road)));
    parts.push(this.Y(p.wild ? 'A little off the road.' : 'It is on the road.'));
    this.clue.textContent = parts.join(' ');
  }
  known() { return this.places().filter(q => q.n && q.n.length < 44 && !DULL.test(q.n)); }
  way(x, z) { return this.Y(['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round(Math.atan2(x, -z) / RAD / 45 + 8) % 8]); }
  // the arrow, the metres and a sign over this jar
  help() {
    if (!this.close || this.helped) return;
    this.st.aided.push(this.close.i); this.keep(); this.due = 0;
  }
  // a small sign over the jar that help was asked for, seen through the houses
  mark(w) {
    const p = this.helped ? this.close : null, v = this.at ??= this.pool[0].position.clone();
    if (!this.pin) { this.pinm = this.X('b'); this.pin = this.X('span', { class: 'kzpin' }, this.X('i'), this.pinm); this.marks.append(this.pin); }
    if (p) v.set(p.x, p.y + (w ? 1.7 : 3), p.z).project(this.en.rig.cam);
    const d = p && w ? Math.hypot(p.x - w.x, p.z - w.z) : 0, show = !!p && (!w || d > 5) && v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1;
    this.pin.style.display = show ? '' : 'none';
    if (!show) return;
    this.pin.style.transform = `translate(${((v.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - v.y) / 2 * innerHeight).toFixed(1)}px) translate(-50%,-100%)`;
    const s = w ? this.t('{} m', Math.round(d)) : '';
    if (this.pinm.textContent !== s) this.pinm.textContent = s;
  }
  pick(i) {
    if (this.race) return this.race.bots ? this.mp.rivals.take(i, this.race.me) : this.mp.claim(i);
    const s = this.st;
    const how = this.drive.on ? 'car' : 'foot';
    s[how] = (s[how] || 0) + 1; s.got.push(i); this.keep(); this.sound.chime(1); this.hud.classList.remove('hit'); void this.hud.offsetWidth; this.hud.classList.add('hit');
    this.tell();
    if (this.done) { this.leave(); this.sound.chime(3); this.certificate(); }
  }

  // --- where the jars are hidden: each near another known place, on the roads joined to the centre or a little off them
  hide() {
    const t = this.drive.cars.traffic, { home, walk } = this, start = this.drive.nearest(home.x, home.z, 4), known = this.known();
    if (!t || !start || known.length < 15) return null;
    const joined = new Set([start.road]), line = [start.road], from = (x, z) => Math.hypot(x - home.x, z - home.z);
    while (line.length) for (const w of t.roads[line.pop()].ways) if (!joined.has(w.to)) { joined.add(w.to); line.push(w.to); }
    const spots = new Map(known.filter(q => from(q.x, q.z) < REACH).map(q => [q, []]));
    const put = (x, z, rx, rz, wild) => {
      if (from(x, z) < 35) return; // not in front of one at the start
      let by = null, d = BY;
      for (const q of known) { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; by = q; } }
      spots.get(by)?.push([x, z, rx, rz, wild].map(v => Math.round(v * 100) / 100));
    };
    for (const i of joined) {
      const r = t.roads[i];
      if (r.m === 31 || r.m === 32) continue; // not on the motorway
      for (let d = 6; d < r.L - 4; d += 7) {
        const p = t.spot(i, d, r.one || Math.random() < .5 ? 1 : -1, 0);
        if (from(p.x, p.z) > REACH + BY || walk.hit(p.x, p.z)) continue;
        put(p.x, p.z, p.x, p.z, 0);
        // off the road: straight out from it, with nothing in between, so that it can always be reached
        const far = 8 + Math.random() * 18, s = Math.random() < .5 ? 1 : -1, ux = -p.fz * s, uz = p.fx * s, x = p.x + ux * far, z = p.z + uz * far;
        let free = (this.drive.nearest(x, z)?.d ?? 0) > 7;
        for (let k = 1; free && k <= far + 1.5; k += .5) for (const q of [-1.3, 0, 1.3]) free &&= !walk.hit(p.x + ux * k - uz * q, p.z + uz * k + ux * q);
        if (free) put(x, z, p.x, p.z, 1);
      }
    }
    const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const places = mix([...spots].filter(e => e[1].length)), inner = places.filter(([q]) => from(q.x, q.z) < CENTRE), outer = places.filter(([q]) => from(q.x, q.z) >= CENTRE), out = [];
    const take = (list, most) => {
      for (const [, all] of list) {
        if (out.length >= most) return;
        const ok = mix(all).filter(p => out.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) > GAP));
        const p = ok.find(p => p[4] === out.length % 2) ?? ok[0]; // on the road and off it in turn
        if (p) { out.push(p); all.length = 0; }
      }
    };
    take(inner, NEAR); take(outer, TOTAL); take(inner, TOTAL);
    return out.length === TOTAL ? out : null;
  }

  // the time counts only while one plays: not with a card open, the game stopped or the page out of sight
  tick() {
    const now = performance.now(), d = (now - (this.last ?? now)) / 1000, s = this.st;
    this.last = now;
    if (!this.card.hidden) return;
    s.time = (s.time || 0) + Math.min(d, 1); if (this.drive.on) s.drove = true;
    const t = clock(s.time);
    if (t !== this.told) { this.told = this.time.textContent = t; if (Math.floor(s.time) % 5 === 0) this.keep(); }
  }
  frame(dt) {
    if (!this.on) { this.last = null; return; }
    this.tick();
    const w = this.en.rig.walk, car = this.drive.on, g = w ?? this.en.rig.goal, got = new Set(this.st.got);
    this.go.hidden = !!w;
    this.aid.hidden = !w; this.eye.hidden = car;
    if (this.was !== car) { this.was = car; this.swap.textContent = this.Y(car ? 'On foot' : 'By car'); }
    const left = [];
    for (let i = 0; i < this.spots.length; i++) {
      if (got.has(i)) continue;
      const p = this.spots[i], d = Math.hypot(p.x - g.x, p.z - g.z);
      if (w && d < (car ? CAR : FOOT)) { this.pick(i); if (!this.on) return; continue; }
      left.push([d, p]);
    }
    left.sort((a, b) => a[0] - b[0]);
    this.aim(left);
    if (!this.pool.length) { const m = this.model(); for (let i = 0; i < TOTAL; i++) { const j = i ? m.clone() : m; j.scale.setScalar(.42); j.visible = false; this.en.scene.add(j); this.pool.push(j); } }
    const time = performance.now() / 1000;
    this.pool.forEach((j, i) => {
      const p = left[i], show = !!p && (w ? p[0] < SEEN || p[1] === this.close && this.helped : p[1] === this.close && this.helped); // from the air only the one that help shows
      j.visible = show;
      if (!show) return;
      p[1].y = this.en.city.deck(p[1].x, p[1].z, 1, 0) ?? this.en.city.height(p[1].x, p[1].z);
      j.position.set(p[1].x, p[1].y + .18 + .1 * Math.sin(time * 2.2 + p[1].x), p[1].z); j.rotation.y = time * 1.3 + p[1].z;
      j.scale.setScalar(w ? .42 : Math.max(.42, Math.min(5, this.en.rig.goal.dist / 130))); // larger from the air
    });
    for (const [, p] of left) if (!p.seen) { p.y = this.en.city.height(p.x, p.z); p.seen = p.y !== 0; }
    this.mark(w);
    if ((this.due -= dt) > 0 || !left.length) return;
    this.due = .1;
    const p = this.close, d = Math.hypot(p.x - g.x, p.z - g.z);
    this.arrow.style.transform = `rotate(${turn(Math.atan2(p.x - g.x, g.z - p.z) / RAD - g.az) - 90}deg)`;
    this.far.textContent = this.t('{} m', Math.round(d));
    this.arrow.hidden = this.far.hidden = !w || !this.helped; this.ask.hidden = this.helped;
  }
  tell() {
    this.board.textContent = this.race ? this.mp.board(this.race) : '';
    this.count.textContent = `${this.found} / ${TOTAL}`; this.bar.style.width = this.found / TOTAL * 100 + '%';
  }

  // --- the certificate, a picture drawn here and saved on the visitor's own device
  // a game won against the others or the bot: who, and by how much
  victory(won) { this.certificate(won); }
  certificate(won = null) {
    this.won = won;
    const { X } = this, paper = X('canvas', { class: 'kzpaper', width: 1600, height: 1130, role: 'img', 'aria-label': 'Certificate' });
    const all = this.done;
    const box = X('input', { type: 'text', maxLength: 40, value: this.name, placeholder: 'Your name', 'aria-label': 'Your name', autocomplete: 'off',
      oninput: () => { this.name = box.value.trim(); try { localStorage.setItem(KEY + '.name', this.name); } catch {} this.paint(paper); } });
    const sheet = this.sheet(), note = X('div', { class: 'note', role: 'status' });
    this.show(X('h2', {}, won ? this.mp.t(won.tie ? 'Πρώτη θέση! Το πιστοποιητικό σου' : 'Νίκησες! Το πιστοποιητικό σου', won.tie ? 'First place! Your certificate' : 'You won! Your certificate') : all ? 'Well done! You found all the jars!' : 'Your certificate'), box, paper,
      sheet ? null : X('div', { class: 'nets' }, X('span', {}, 'Share:'), ...Object.keys(NETS).map(n => X('button', { onclick: () => this.post(n, paper, note) }, n)), X('small', { class: 'dim' }, 'On Facebook and LinkedIn the certificate gets a public link.')), note,
      X('div', { class: 'acts2' }, sheet ? X('button', { class: 'pri', onclick: () => this.share(paper, note) }, 'Share') : null,
        X('button', { class: sheet ? '' : 'pri', onclick: () => this.save(paper) }, 'Download'),
        won ? null : all ? X('button', { onclick: () => this.fresh() }, 'Play again') : X('button', { onclick: () => this.play() }, 'Continue the game'),
        !won && all ? this.scores.button(Scores.alone(this.st), this.st) : null,
        won || all ? null : X('button', { onclick: () => this.again() }, 'New game')));
    this.paint(paper); document.fonts?.ready.then(() => this.paint(paper));
  }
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
    line(this.won ? this.mp.t('Πιστοποιητικό νίκης', 'Certificate of victory') : this.Y('Certificate'), 320, 84, 700, clay); line(this.Y('Kouza Hunt in Kornos'), 378, 34);
    line(this.name || '……………………………', 500, 68, 700);
    if (this.won) return this.winner(c, W, line, jar, clay);
    const { car = 0, foot = 0, time, aided } = this.st, n = aided.length;
    line(this.done ? this.t('found all {} little jars', TOTAL) : this.t('found {} of the {} little jars', this.found, TOTAL), 600, 50, 700);
    if (car || foot) line(!foot ? this.Y('all by car') : !car ? this.Y('all on foot') : this.t('{} on foot and {} by car', foot, car), 654, 34);
    line(this.t('Time: {}', clock(time || 0)), 722, 46, 700);
    line(!n ? this.Y('Without any help!') : n === 1 ? this.Y('With help for 1 jar') : this.t('With help for {} jars', n), 786, 42, 700, clay);
    for (let i = 0; i < TOTAL; i++) jar(W / 2 - TOTAL * 37 + i * 74 + 10, 832, 2, i < this.found ? 1 : .2);
    line(new Date().toLocaleDateString(this.lang, { day: 'numeric', month: 'long', year: 'numeric' }), 962, 30);
    line('mariosmsk.github.io/kornos', 1014, 28, 600, clay);
    // the picture is made ready now: a phone opens its share sheet only straight after the tap
    const mine = this.drawn = {}; cv.toBlob(b => { if (b && this.drawn === mine) this.file = new File([b], this.title(), { type: 'image/png' }); }, 'image/png');
  }
  winner(c, W, line, jar, clay) {
    const { rows, tie, time, level } = this.won, t = (el, en) => this.mp.t(el, en), [me, ...rest] = rows, LV = { easy: ['εύκολο', 'easy'], normal: ['κανονικό', 'normal'], hard: ['δύσκολο', 'hard'] }[level];
    line(tie ? t('μοιράστηκε την πρώτη θέση στο Κυνήγι Κούζας', 'shared first place in the Kouza Hunt') : t('νίκησε στο Κυνήγι Κούζας', 'won the Kouza Hunt'), 600, 50, 700);
    line(t('απέναντι σε: ', 'against: ') + rest.map(r => r[0]).join(', ') + (LV ? ` (${t(...LV)})` : ''), 654, 34);
    line(t('Σκορ: ', 'Score: ') + [me, ...rest].map(r => r[1]).join(' – ') + ' · ' + this.t('Time: {}', clock(time || 0)), 722, 46, 700);
    line(t(`βρήκε τα ${me[1]} από τα ${TOTAL} κουζάκια`, `found ${me[1]} of the ${TOTAL} little jars`), 786, 42, 700, clay);
    for (let i = 0; i < TOTAL; i++) jar(W / 2 - TOTAL * 37 + i * 74 + 10, 832, 2, i < me[1] ? 1 : .2);
    line(new Date().toLocaleDateString(this.lang, { day: 'numeric', month: 'long', year: 'numeric' }), 962, 30);
    line('mariosmsk.github.io/kornos', 1014, 28, 600, clay);
    const mine = this.drawn = {}; c.canvas.toBlob(b => { if (b && this.drawn === mine) this.file = new File([b], this.title(), { type: 'image/png' }); }, 'image/png');
  }
  title() { return this.won ? `kornos-niki-kouzas-${this.won.rows[0][1]}.png` : `kornos-kynigi-kouzas-${this.found}.png`; }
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
