// © 2026 Marios S. Kyriakou. All rights reserved.
// The best scores of the games (worker/score.js), on the card of the Kouza Hunt. A score is sent only when the player gives a nickname and asks for it.
const SERVER = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://localhost:8787/score' : 'https://kornos-kouza.mariosmsk.workers.dev/score';
const NAME = 'lb.scorename', HELP = 60; // s that a help costs, as in worker/score.js
const clock = s => { const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, two = n => String(n).padStart(2, '0'); return (h ? h + ':' + two(m) : m) + ':' + two(s % 60); };
const LOOK = `.kzscore{list-style:none;margin:10px 0 0;padding:0;min-height:120px}.kzscore li{display:flex;gap:8px;align-items:baseline;padding:5px 6px;border-bottom:1px solid #0000000f}.kzscore i{font-style:normal;width:1.9em;flex:none;color:var(--dim)}.kzscore b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}.kzscore span{white-space:nowrap;font-variant-numeric:tabular-nums}.kzscore small{color:var(--dim);margin-left:6px}.kzscore .me{background:#b04a2418;border-radius:6px}.kzscore .none{color:var(--dim);display:block;padding:14px 6px;border:0}.kzcard .kzseg+.kzseg{margin-top:6px}.kzcard .kzrule{color:var(--dim);font-size:12.5px;margin:8px 0 0}`;

export class Scores {
  lists = null; at = 0; g = 'foot'; span = 'week'; mine = null;
  constructor(jars) { this.jars = jars; document.head.append(jars.X('style', {}, LOOK)); }
  t(el, en) { return this.jars.mp.t(el, en); }
  get name() { try { return localStorage.getItem(NAME) ?? localStorage.getItem('lb.name') ?? ''; } catch { return ''; } }

  // which list a game of one's own belongs to: on foot only if the car was never used
  static alone(st) { return { g: st.car || st.drove ? 'car' : 'foot', a: Math.max(1, Math.round(st.time || 0)), b: st.aided.length }; }
  // once it is in, the same place shows the list
  see(g) { return this.jars.X('button', { onclick: () => this.show(g) }, this.t('🏆 Λίστα σκορ', '🏆 Best scores')); }
  button(game, had) { return had?.scored ? this.see(game.g) : this.jars.X('button', { onclick: () => this.offer(game, had) }, this.t('🏆 Βάλε με στη λίστα', '🏆 Add me to the list')); }
  result(g, a, b) {
    if (g === 'match') return `${a} – ${b}`;
    if (g === 'foot' || g === 'car') return clock(a + b * HELP);
    return `${b} – ${10 - b}`;
  }
  extra(g, a, b) { return g === 'match' ? '' : g === 'foot' || g === 'car' ? b ? this.t(b === 1 ? '1 βοήθεια' : `${b} βοήθειες`, b === 1 ? '1 help' : `${b} helps`) : '' : clock(a); }
  title(g) {
    return { foot: this.t('Κυνήγι Κούζας, με τα πόδια', 'Kouza Hunt, on foot'), car: this.t('Κυνήγι Κούζας, με αυτοκίνητο', 'Kouza Hunt, by car'), easy: this.t('Με bot, εύκολο', 'With a bot, easy'), normal: this.t('Με bot, κανονικό', 'With a bot, normal'), hard: this.t('Με bot, δύσκολο', 'With a bot, hard'), match: this.t('Ποδόσφαιρο', 'Football') }[g];
  }
  open(...parts) { this.jars.show(...parts); this.jars.card.setAttribute('aria-label', this.t('Λίστα σκορ', 'Best scores')); }

  // game: { g, a, b }; had: what remembers that it was sent, so that one game goes in once
  offer(game, had = {}) {
    const { X } = this.jars, note = X('p', { class: 'kzrule', role: 'status' }), box = X('input', { type: 'text', maxLength: 16, value: this.name, placeholder: this.t('Ψευδώνυμο', 'Nickname'), 'aria-label': this.t('Ψευδώνυμο', 'Nickname'), autocomplete: 'off', onkeydown: e => { if (e.key === 'Enter') send(); } });
    const send = async () => {
      const name = box.value.trim();
      if (!name) { note.textContent = this.t('Γράψε πρώτα ένα ψευδώνυμο.', 'Type a nickname first.'); return box.focus(); }
      go.disabled = true; note.textContent = this.t('Μια στιγμή…', 'One moment…');
      let status = 0;
      try {
        const r = await fetch(SERVER, { method: 'POST', body: JSON.stringify({ ...game, name }), headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(12000) });
        status = r.status; if (!r.ok) throw Error(status);
        const d = await r.json(); had.scored = true; this.jars.keep(); try { localStorage.setItem(NAME, d.name); } catch { /* private window */ }
        this.lists = d.lists; this.at = Date.now(); this.mine = d; this.g = d.g; this.span = d.week <= 10 || d.all > 10 ? 'week' : 'all';
        if (go.isConnected) this.show();
      } catch {
        go.disabled = false;
        note.textContent = status === 422 ? this.t('Αυτό το όνομα δεν γίνεται. Από 2 μέχρι 16 γράμματα, όλα ελληνικά ή όλα λατινικά.', 'This name cannot be used. 2 to 16 letters, all Greek or all Latin.') : status === 429 ? this.t('Πολλές προσπάθειες. Ξαναδοκίμασε σε ένα λεπτό.', 'Too many tries. Try again in a minute.') : status === 400 ? this.t('Αυτό το σκορ δεν μπαίνει στη λίστα.', 'This score cannot go in the list.') : this.t('Δεν στάλθηκε. Έλεγξε το ίντερνετ και ξαναδοκίμασε.', 'It was not sent. Check the internet and try again.');
      }
    };
    const go = X('button', { class: 'pri', onclick: send }, this.t('Βάλε με στη λίστα', 'Add me to the list')), solo = game.g === 'foot' || game.g === 'car', more = !solo ? this.extra(game.g, game.a, game.b) : game.b ? `${clock(game.a)} + ${this.t(game.b === 1 ? '1 λεπτό για 1 βοήθεια' : `${game.b} λεπτά για ${game.b} βοήθειες`, game.b === 1 ? '1 minute for 1 help' : `${game.b} minutes for ${game.b} helps`)}` : '';
    this.open(X('h2', {}, this.t('Λίστα σκορ', 'Best scores')), X('p', {}, `${this.title(game.g)}: `, X('b', {}, this.result(game.g, game.a, game.b)), more ? ` (${more})` : ''), box,
      X('p', { class: 'dim' }, this.t('Το ψευδώνυμο και το σκορ θα τα βλέπουν όλοι. Μη γράψεις το πλήρες όνομά σου.', 'Everyone will see the nickname and the score. Do not write your full name.')), note,
      X('div', { class: 'acts2' }, go, X('button', { onclick: () => { this.g = game.g; this.show(); } }, this.t('Δες τη λίστα', 'See the list'))));
  }

  async load() {
    if (this.lists && Date.now() - this.at < 60_000) return;
    const r = await fetch(SERVER, { signal: AbortSignal.timeout(12000) }); if (!r.ok) throw Error(r.status);
    this.lists = await r.json(); this.at = Date.now();
  }
  show(g = this.g) {
    this.g = g;
    const { X } = this.jars, bots = ['easy', 'normal', 'hard'], alone = ['foot', 'car'], list = X('ol', { class: 'kzscore', 'aria-live': 'polite' });
    const seg = (label, ...all) => X('div', { class: 'kzseg', role: 'group', 'aria-label': label }, ...all.map(([on, name, act]) => X('button', { type: 'button', 'aria-pressed': String(on), onclick: act }, name)));
    const to = k => () => this.show(k), over = k => () => { this.span = k; this.show(); }, m = this.mine?.g === g ? this.mine : null, place = m?.[this.span];
    this.open(X('h2', {}, this.t('Λίστα σκορ', 'Best scores')),
      seg(this.t('Παιχνίδι', 'Game'), [alone.includes(g), this.t('Μόνος', 'Alone'), to('foot')], [bots.includes(g), this.t('Με bot', 'With a bot'), to('normal')], [g === 'match', this.t('Ποδόσφαιρο', 'Football'), to('match')]),
      alone.includes(g) ? seg(this.t('Πώς', 'How'), [g === 'foot', this.t('Με τα πόδια', 'On foot'), to('foot')], [g === 'car', this.t('Με αυτοκίνητο', 'By car'), to('car')])
        : bots.includes(g) ? seg(this.t('Δυσκολία', 'Difficulty'), [g === 'easy', this.t('Εύκολο', 'Easy'), to('easy')], [g === 'normal', this.t('Κανονικό', 'Normal'), to('normal')], [g === 'hard', this.t('Δύσκολο', 'Hard'), to('hard')]) : null,
      seg(this.t('Πότε', 'When'), [this.span === 'week', this.t('7 μέρες', '7 days'), over('week')], [this.span === 'all', this.t('Όλων των εποχών', 'All time'), over('all')]),
      list, place ? X('p', { class: 'kzsay now' }, this.t(`Η θέση σου: ${place}`, `Your place: ${place}`)) : null,
      X('p', { class: 'kzrule' }, alone.includes(g) ? this.t('Και τα 10 κουζάκια, στον λιγότερο χρόνο. Κάθε βοήθεια προσθέτει 1 λεπτό.', 'All 10 jars, in the least time. Each help adds 1 minute.') : bots.includes(g) ? this.t('Πρώτα τα πιο πολλά κουζάκια, μετά ο λιγότερος χρόνος.', 'Most jars first, then the least time.') : this.t('Νίκες με τον Κόρνο: πρώτα η μεγαλύτερη διαφορά, μετά τα πιο πολλά γκολ.', 'Wins with Kornos: the biggest difference first, then the most goals.')));
    const row = (...kids) => X('li', {}, ...kids), none = s => list.replaceChildren(X('li', { class: 'none' }, s));
    const fill = () => {
      const rows = this.lists[g]?.[this.span] ?? [];
      if (!rows.length) return none(this.t('Κανένας ακόμη. Μπες πρώτος!', 'Nobody yet. Be the first!'));
      list.replaceChildren(...rows.map(([n, a, b], i) => { const name = X('b', {}), more = this.extra(g, a, b), li = row(X('i', {}, ['🥇', '🥈', '🥉'][i] ?? `${i + 1}.`), name, X('span', {}, this.result(g, a, b), more ? X('small', {}, more) : null)); name.textContent = n; if (m && n === m.name) li.className = 'me'; return li; }));
    };
    if (this.lists) fill(); else none(this.t('Φόρτωση…', 'Loading…'));
    this.load().then(() => { if (list.isConnected) fill(); }, () => { if (list.isConnected && !this.lists) none(this.t('Η λίστα δεν φορτώθηκε. Ξαναδοκίμασε σε λίγο.', 'The list could not be loaded. Try again in a while.')); });
  }
}
