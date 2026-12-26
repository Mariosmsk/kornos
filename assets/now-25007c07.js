// © 2026 Marios S. Kyriakou. All rights reserved.
// «Τι γίνεται τώρα»: the news panel, one list with the newest first; the passes of a bus line, the planes and the weather are one row each.
// Here too: the parts of the menu, the light and dark colours, the numbers on places that stand close together. The styles are in look.css.
// what belongs to this community alone; another village changes only this
const PLACE = { now: ['Τι γίνεται τώρα', 'Happening now'], council: /^(Δημοτικό Διαμέρισμα Κόρνου|Δήμος Λευκάρων)$/, councilId: /^dimos-lefkaron/, station: 'dom-stations:KORNOS', zone: 'Asia/Nicosia' };
const DAY = 864e5, HOUR = 36e5;
const ICONS = {
  all: 'M4 6h16M4 12h16M4 18h10', notice: 'M4 10v4h3l7 4V6l-7 4zM17.500 9.500a4 4 0 0 1 0 5M7 14l1.200 5h2.300l-1-4', news: 'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 12.500h7M7 16h4', facebook: 'M14 21v-8h3l.5-3.500H14V7.500c0-1.200.5-2 2-2h1.700V2.500C17 2.300 16 2.200 15 2.200c-2.700 0-4.500 1.600-4.500 4.800v2.500H7.500V13h3v8z',
  event: 'M5 6h14v14H5zM5 10h14M9 3.500V7M15 3.500V7', bus: 'M5 5.500h14a1.500 1.500 0 0 1 1.500 1.500v9.500h-17V7A1.500 1.500 0 0 1 5 5.500zM3.500 12h17M9 5.500V12M15 5.500V12M7.500 16.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3M16.500 16.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3',
  sky: 'M10.500 13.500L3.500 11l1.300-1.300 6.700.6 4.300-4.300c1-1 2.700-1.400 3.500-.8.6.8.2 2.500-.8 3.500l-4.300 4.300.6 6.700-1.300 1.300-2.500-7-3 3 .3 2.300-1 1-1.400-3-3-1.400 1-1 2.300.3z', weather: 'M7 18.500h10a4 4 0 0 0 .6-7.950A6 6 0 0 0 6.100 11.300 3.700 3.700 0 0 0 7 18.500z',
  roads: 'M8 3L5 21M16 3l3 18M12 4v3M12 10.500v3M12 17v3', fires: 'M12 3c.5 3.500 5.500 5.500 5.500 11a5.500 5.500 0 0 1-11 0c0-2 1-3.500 2-4.500.3 1.500 1 2.200 1.700 2.500C10 9 10.500 5.500 12 3z', sports: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17M12 8.500l3.300 2.400-1.300 3.900h-4l-1.300-3.900zM12 3.500v5M4 10l4.700.9M20 10l-4.700.9M7.500 19l2.500-4.200M16.500 19L14 14.800', more: 'M12 11.300v5.200M12 7.600v.2M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17',
  outward: 'M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5', inward: 'M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5', theme: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17M12 3.500v17M12 7l4.500 -1.500M12 11h8M12 15h7.500M12 19l3 .5',
  alert: 'M12 4L2.800 20h18.400zM12 10v4.500M12 17v.2', log: 'M12 7.500V12l3 2M4.500 9A8 8 0 1 1 4 12.500M4 5v4h4', down: 'M6.500 9.500l5.500 5.500 5.500-5.500', back: 'M14.500 6l-6 6 6 6', here: 'M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5M12 2v3M12 19v3M2 12h3M19 12h3',
};
const NS = 'http://www.w3.org/2000/svg';
const icon = (k, size = 18) => { const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'); for (const [a, v] of Object.entries({ viewBox: '0 0 24 24', width: size, height: size, 'aria-hidden': 'true', class: 'ni' })) s.setAttribute(a, v); p.setAttribute('d', ICONS[k] ?? ICONS.more); s.append(p); return s; };
const get = (k, or) => { try { return JSON.parse(localStorage.getItem('lb.' + k)) ?? or; } catch { return or; } }, put = (k, v) => { try { localStorage.setItem('lb.' + k, JSON.stringify(v)); } catch { /* private window */ } };
const day = t => new Date(t).toLocaleDateString('en-CA', { timeZone: PLACE.zone });
const ROUTE = /(?:γραμμή|route|line)\s+([\dA-ZΑ-Ω]+)/i;

// what was seen in an earlier visit has no mark; kept in this browser only
let before = get('seen', null), first = !before, seen = new Set(before ?? []), saving = 0;
const NEWS = new Set(['notice', 'news']);

export const Now = {
  icon, open: new Set(), ui: null,
  t: (en, a, b) => en ? b : a,
  clock: t => new Date(t).toLocaleTimeString('el-GR', { timeZone: PLACE.zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }),
  date: (t, en, o = { day: 'numeric', month: 'short' }) => new Date(t).toLocaleDateString(en ? 'en-GB' : 'el-GR', { timeZone: PLACE.zone, ...o }),
  // its age, short, for the column at the left: «7 λεπ.», «4 ώρες», «Χθες», «24 Δεκ»; what has no hour gets its day
  when(t, id, now, en) {
    const bare = /^(dimos-lefkaron|epopl|postday):/.test(id) || /^kornos-news:/.test(id) && /T0[78]:00:00/.test(new Date(t).toISOString()), d = day(t), gap = Math.max(0, now - t);
    if (!bare && gap < 6e4) return this.t(en, 'Τώρα', 'Now');
    if (!bare && gap < 36e5) { const m = Math.round(gap / 6e4); return this.t(en, `${m} λεπ.`, `${m} min`); }
    if (d === day(now)) { if (bare) return this.t(en, 'Σήμερα', 'Today'); const h = Math.round(gap / 36e5); return this.t(en, h === 1 ? '1 ώρα' : `${h} ώρες`, `${h} h`); }
    return d === day(now - DAY) ? this.t(en, 'Χθες', 'Yesterday') : this.date(t, en).replace('.', '');
  },
  fresh: e => NEWS.has(e.g) && !seen.has(e.id) && (!first || Date.now() - e.t < DAY),
  // after some seconds on the screen it counts as seen for the next visit; the mark stays until then, or until it is pressed
  note(list) {
    clearTimeout(saving); saving = setTimeout(() => { const ids = list.filter(e => NEWS.has(e.g)).map(e => e.id), all = [...new Set([...ids, ...before ?? []])].slice(0, 300); before = all; put('seen', all); }, 4000);
  },
  // a row, as it always was: its age at the left, what happened, something more in grey, and the source in brackets
  row(ui, X, en, e, now, o = {}) {
    const age = o.age ?? this.when(e.t, e.id, now, en), more = o.meta ?? (e.sub ? ui.say2(e.sub) : ''), [, sign, text] = /^((?:[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]+\s+)?)([\s\S]*)$/u.exec(o.title ?? e.text);
    const press = ev => { if (!seen.has(e.id)) { seen.add(e.id); li.classList.remove('unread'); this.sum(ui, ui.feedItems(), en); } if (o.press) return o.press(ev); if (e.href) { if (e.start && e.short || ui.fb.is(e.href)) ui.fb.open(ui, e, ev); return; } if (innerWidth <= 760 && ui.open === 'feed') ui.close(); e.act?.(); };
    const li = X('li', { class: ['nrow', o.class, e.c, this.fresh(e) ? 'unread' : ''].filter(Boolean).join(' ') }, X(e.href ? 'a' : 'button', { ...e.href ? { href: e.href, target: '_blank', rel: 'noopener noreferrer', title: e.tip ?? '' } : { type: 'button' }, ...o.attrs, onclick: press },
      X('time', { title: new Date(e.t).toLocaleDateString(en ? 'en-GB' : 'el-GR', { timeZone: PLACE.zone, dateStyle: 'medium' }) }, age),
      X('span', { class: 'ntx' }, o.kick ? X('small', {}, o.kick) : null, X('span', { class: 'nsay' }, sign, text), more ? X('em', {}, more) : null, e.from ? X('em', { class: 'from' }, e.from, e.href ? ' ↗' : '') : null), o.end ? X('span', { class: 'nend' }, o.end) : null));
    li.k = e.id; return li;
  },
  // how many, and since when: of the whole day only when somebody was looking all day (the worker, passed.js)
  span(ui, en) {
    const s = ui.fb.seen; if (!s) return this.t(en, 'όσο ήταν ανοικτός ο χάρτης', 'while the map was open');
    return s.whole ? this.t(en, 'σήμερα', 'today') : this.t(en, 'από τις ', 'since ') + this.clock(s.from);
  },
  // several of a kind are one row; a press shows them one by one
  bunch(ui, X, en, k, list, now, o) {
    const many = list.length > 1, on = many && this.open.has(k), flip = () => { on ? this.open.delete(k) : this.open.add(k); ui.feedKey = ''; ui.renderFeed(); [...ui.feedEl.querySelectorAll('.nrow')].find(l => l.k === k)?.firstChild.focus({ preventScroll: true }); };
    const li = this.row(ui, X, en, { ...list[0], id: k }, now, { ...o, ...many ? { press: flip, attrs: { 'aria-expanded': String(on) }, class: (o.class ?? '') + ' bunch', end: o.end ?? icon('down', 16) } : {} });
    if (on) li.append(X('ul', { class: 'npass' }, ...list.map(e => X('li', {}, X('button', { type: 'button', onclick: () => e.act?.() }, X('time', {}, this.clock(e.t)), X('span', {}, o.each?.(e) ?? e.text))))));
    return li;
  },
  // --- the account
  parts(ui, items, now) {
    const out = { urgent: [], buses: new Map(), planes: [], coming: [], weather: [], events: [], live: [], notice: [], news: [] };
    for (const e of items) {
      const g = ui.group(e), route = e.route ?? (/^bus:/.test(e.id) ? ROUTE.exec(e.text)?.[1] : null), hard = /sev[23]/.test(e.c);
      if (route) { const l = out.buses.get(String(route)) ?? []; l.push(e); out.buses.set(String(route), l); }
      else if (g === 'sky' && /^plane:/.test(e.id)) (e.over === false ? out.coming : out.planes).push(e);
      else if (e.start && e.short) out.events.push(e);
      else if (hard && g !== 'news' || g === 'notice' && (PLACE.council.test(e.sub) || PLACE.councilId.test(e.id)) && now - e.t < 2 * DAY) out.urgent.push(e);
      else if (g === 'weather') out.weather.push(e);
      else if (g === 'notice') out.notice.push(e); else if (g === 'news') out.news.push(e); else out.live.push(e);
    }
    out.notice.unshift(...out.urgent.filter(e => ui.group(e) === 'notice').slice(2)); { let n = 0; out.urgent = out.urgent.filter(e => ui.group(e) !== 'notice' || n++ < 2); }
    out.events.sort((a, b) => a.start - b.start); return out;
  },
  digest(ui, X, en, items, now) {
    const p = this.parts(ui, items, now), t = (a, b) => this.t(en, a, b), out = [], add = (at, li) => li && out.push([at, li]);
    for (const e of p.coming) add(Infinity, this.row(ui, X, en, e, now, { class: 'soon', age: '', title: e.who, meta: `${t('Έρχεται πάνω από τον Κόρνο', 'Will pass over Kornos')}: ${e.sub}` }));
    for (const e of p.urgent) add(e.t, this.row(ui, X, en, e, now, { class: 'hero', kick: ui.group(e) === 'notice' ? t('Δημοτική ανακοίνωση', 'Municipal notice') : t('Προσοχή', 'Attention') }));
    const span = this.span(ui, en), least = ui.fb.seen?.missed > 15 ? t('τουλάχιστον ', 'at least ') : '';
    for (const [r, l] of p.buses) add(l[0].t, this.bunch(ui, X, en, 'route ' + r, l, now, { title: now - l[0].t < 12e4 ? t(`Η γραμμή ${r} περνά τώρα από τον Κόρνο.`, `Route ${r} is passing through Kornos now.`) : t(`Η γραμμή ${r} πέρασε από τον Κόρνο στις ${this.clock(l[0].t)}.`, `Route ${r} passed through Kornos at ${this.clock(l[0].t)}.`), meta: l.length > 1 ? t(`${least}${l.length} φορές ${span}`, `${least}${l.length} times ${span}`) : '', each: () => t('πέρασε από τον Κόρνο', 'passed through Kornos') }));
    if (p.planes.length) { const l = p.planes, one = l.length === 1; add(l[0].t, this.bunch(ui, X, en, 'planes', l, now, one ? {} : { title: t(`${least ? 'Τουλάχιστον ' : ''}${l.length} αεροπλάνα πέρασαν πάνω από τον Κόρνο ${span}.`, `${least ? 'At least ' : ''}${l.length} aircraft passed over Kornos ${span}.`), meta: `${t('Τελευταίο: ', 'Last: ')}${l[0].who ?? ''}, ${this.clock(l[0].t)}`, each: e => [e.who ?? e.text, e.sub].filter(Boolean).join(' · ') })); }
    for (const e of p.events) { const d = day(e.start); add(e.t, this.row(ui, X, en, e.from || !e.sub ? e : { ...e, from: `[${ui.say2(e.sub)}]` }, now, { class: 'event', meta: [(d <= day(now) ? t('Σήμερα', 'Today') : d === day(now + DAY) ? t('Αύριο', 'Tomorrow') : this.date(e.start, en, { weekday: 'long', day: 'numeric', month: 'long' })) + (e.day === true ? '' : ', ' + this.clock(e.start)), e.where].filter(Boolean).join(' · ') })); }
    for (const e of [...p.weather, ...p.live, ...p.notice, ...p.news]) add(e.t, this.row(ui, X, en, e, now));
    return out.length ? out.sort((a, b) => b[0] - a[0] || 0).map(x => x[1]) : [X('li', { class: 'quiet' }, t('Τίποτα ιδιαίτερο αυτή τη στιγμή.', 'Nothing notable right now.'))];
  },
  // everything, the newest first, under its day
  list(ui, X, en, items, now) {
    const out = []; let was = '';
    for (const e of items) { const d = day(e.t); if (d !== was) { was = d; out.push(X('li', { class: 'nhead' }, X('h3', {}, d === day(now) ? this.t(en, 'Σήμερα', 'Today') : d === day(now - DAY) ? this.t(en, 'Χθες', 'Yesterday') : this.date(e.t, en, { weekday: 'long', day: 'numeric', month: 'long' })))); } out.push(this.row(ui, X, en, e, now)); }
    return out;
  },
  render(ui, X, en, items, wait) {
    if (!this.ui) return; // start() draws it, when all is here
    const now = ui.clock.now(), whole = ui.feedPick === 'all', short = whole && ui.clock.isLive;
    const key = [ui.feedPick, short, wait, ui.hood, Math.floor(now / 6e4), [...this.open].join(), ...items.map(e => e.id + e.t + e.text + e.sub), this.span(ui, en)].join('|'); if (key === ui.feedKey) return;
    const top = ui.feedKey && ui.feedKey.startsWith(ui.feedPick + '|' + short) ? ui.feedEl.scrollTop : 0; ui.feedKey = key;
    const rows = short ? this.digest(ui, X, en, items, now) : this.list(ui, X, en, items, now);
    if (wait) rows.unshift(X('li', { class: 'quiet wait' }, this.t(en, 'Φόρτωση ειδήσεων…', 'Loading the news…'))); else if (!items.length && !short) rows.push(X('li', { class: 'quiet' }, this.t(en, 'Τίποτα εδώ αυτή τη στιγμή.', 'Nothing here right now.')));
    ui.feedEl.replaceChildren(...rows); ui.feedEl.scrollTop = top; this.note(items);
  },
  // the number of the new ones, beside the title
  sum(ui, items, en) {
    const n = items.filter(e => this.fresh(e)).length;
    ui.feedN.textContent = n ? String(n) : ''; ui.feedN.title = n ? this.t(en, `${n} νέα`, `${n} new`) : '';
  },

  // --- the menu: a plain list, its parts divided by lines
  menu(X, en) {
    this.isEn = en; const rail = document.querySelector('.rail'), look = X('button', { type: 'button', class: 'ib more', id: 'b-theme', onclick: () => { const to = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; put('look', to === (this.en3.night > .5 ? 'dark' : 'light') ? 'auto' : to); this.theme(); if (this.ui.open === 'settings') this.ui.renderSettings(); } }, icon('theme', 20), X('span', {}, '')), at = id => rail.querySelector('#b-' + id), lines = [1, 2, 3, 4].map(() => X('hr'));
    const set = () => { watch.disconnect(); rail.querySelectorAll('hr').forEach(e => e.remove()); [['search'], ['walk', 'drive', 'places', 'here'], ['layers', 'time', 'notes'], ['jars', 'hunt'], ['sound', 'theme', 'settings', 'about']].forEach((ids, i) => { if (i) rail.append(lines[i - 1]); for (const id of ids) { const b = id === 'theme' ? look : at(id); if (b) rail.append(b); } }); rail.append(...[at('menu'), rail.querySelector('.words'), rail.querySelector(':scope>.fold')].filter(Boolean)); watch.observe(rail, { childList: true }); };
    const watch = new MutationObserver(set); set();
    for (const b of rail.querySelectorAll('.ib')) { const s = b.querySelector('span')?.textContent; if (s) b.setAttribute('aria-label', s); }
    this.rail(X, en, rail); const mast = document.querySelector('.mast'), tall = () => { if (mast.offsetHeight) document.documentElement.style.setProperty('--mast', mast.offsetHeight + 'px'); }; new ResizeObserver(tall).observe(mast); tall();
    // on a phone «Πού είμαι» stands on the map, under the thumb
    const steer = document.querySelector('.steer'), here = X('button', { type: 'button', class: 'herego', 'aria-label': this.t(en, 'Πού είμαι', 'Where am I'), onclick: () => at('here').click() }, icon('here', 18)); steer.prepend(here);
    new MutationObserver(() => here.classList.toggle('on', at('here').classList.contains('on'))).observe(at('here'), { attributes: true, attributeFilter: ['class'] });
    addEventListener('pointerdown', e => { if (rail.classList.contains('all') && !rail.contains(e.target)) { rail.classList.remove('all'); at('menu').setAttribute('aria-expanded', 'false'); } }, true);
  },

  // wide with the names or narrow with the pictures alone (kept in lb.icons by the button .words). In the narrow one, and for the small ones at the end, the name shows at the side
  rail(X, en, rail) {
    const side = rail.querySelector('.words'), hide = rail.querySelector(':scope>.fold'), tip = X('div', { class: 'railtip', 'aria-hidden': 'true' }), wide = matchMedia('(min-width:761px)'); let on = null;
    side.replaceChildren(icon('back', 18)); rail.after(tip);
    const state = () => { const s = rail.classList.contains('icons') ? this.t(en, 'Άνοιξε το μενού', 'Expand the menu') : this.t(en, 'Μάζεψε το μενού', 'Collapse the menu'); side.title = s; side.setAttribute('aria-label', s); side.setAttribute('aria-expanded', String(!rail.classList.contains('icons'))); side.removeAttribute('aria-pressed'); };
    const away = () => { if (on) { if (on.held && !on.title) on.title = on.held; on = null; } tip.classList.remove('on'); };
    const show = b => {
      if (b === on) return; away(); if (!b || !wide.matches) return;
      const small = rail.classList.contains('icons') || rail.classList.contains('folded') || b === side || b === hide; if (!small) return;
      const name = (b === side || b === hide ? '' : b.querySelector('span:not(.count)')?.textContent) || b.title || b.getAttribute('aria-label'); if (!name) return;
      on = b; b.held = b.title; b.title = ''; tip.textContent = name; const r = b.getBoundingClientRect();
      tip.style.left = (rail.getBoundingClientRect().right + 8) + 'px'; tip.style.top = (r.top + r.height / 2) + 'px'; tip.classList.add('on');
    };
    rail.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') show(e.target.closest('button')); }); rail.addEventListener('pointerleave', away); rail.addEventListener('pointerdown', away); rail.addEventListener('scroll', away, { passive: true });
    rail.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) show(e.target.closest('button')); }); rail.addEventListener('focusout', away);
    rail.addEventListener('keydown', e => {
      if (e.key === 'Escape') return away(); if (e.ctrlKey || e.altKey || e.metaKey) return;
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!step && e.key !== 'Home' && e.key !== 'End') return;
      const all = [...rail.querySelectorAll('button')].filter(b => b.offsetParent).map(b => [b, b.getBoundingClientRect()]).sort((a, b) => Math.abs(a[1].top - b[1].top) > 8 ? a[1].top - b[1].top : a[1].left - b[1].left).map(a => a[0]), i = all.indexOf(document.activeElement);
      e.preventDefault(); e.stopPropagation(); (step ? all[(i + step + all.length) % all.length] : e.key === 'Home' ? all[0] : all.at(-1))?.focus();
    });
    const pressed = () => { for (const b of rail.querySelectorAll('.ib:not(#b-menu)')) { const v = String(b.classList.contains('on')); if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v); } };
    new MutationObserver(() => { state(); pressed(); if (on && !on.offsetParent) away(); }).observe(rail, { subtree: true, attributes: true, attributeFilter: ['class'] }); state(); pressed();
  },

  // the map alone: every panel steps aside until the same button or Esc. What is pressed on the map still tells what it is
  whole(X, en, ui) {
    const steer = document.querySelector('.steer'), body = document.body, b = X('button', { type: 'button', class: 'whole', onclick: () => body.classList.toggle('maponly') }), name = () => { const on = body.classList.contains('maponly'), s = on ? this.t(en, 'Δείξε ξανά τα μενού (Esc)', 'Show the menus again (Esc)') : this.t(en, 'Μόνο ο χάρτης', 'Only the map'); b.title = s; b.setAttribute('aria-label', s); b.setAttribute('aria-pressed', String(on)); b.replaceChildren(icon(on ? 'inward' : 'outward', 18)); };
    steer.querySelector('.fold').before(b); let was = false; name();
    new MutationObserver(() => {
      const c = body.classList, on = c.contains('maponly'); if (on && ['walking', 'driving', 'playing', 'kzplay'].some(k => c.contains(k))) return c.remove('maponly');
      if (on === was) return; was = on; name(); if (on) { ui.close(); if (ui.sel) ui.select(null); } dispatchEvent(new Event('resize'));
    }).observe(body, { attributes: true, attributeFilter: ['class'] });
    addEventListener('keydown', e => { if (e.key === 'Escape' && body.classList.contains('maponly') && !document.querySelector('.panel:not([hidden]),.drawer:not([hidden])') && !e.target.closest?.('input,textarea')) { body.classList.remove('maponly'); e.stopImmediatePropagation(); } }, true);
  },

  // --- dark by night and light by day, as the map; or as one chooses. A choice that is the same as the hour goes back to the hour
  theme() { const k = get('look', 'auto'), dark = k === 'dark' || k === 'auto' && this.en3.night > .5, v = dark ? 'dark' : 'light', el = document.documentElement; if (el.dataset.theme !== v) el.dataset.theme = v; const glass = matchMedia('(hover:hover)').matches && /high|medium/.test(this.en3.tier); const b = document.querySelector('#b-theme'); if (b && b.v !== v) { b.v = v; const s = dark ? this.t(this.isEn, 'Φωτεινό', 'Light') : this.t(this.isEn, 'Σκούρο', 'Dark'); b.lastChild.textContent = s; b.title = dark ? this.t(this.isEn, 'Φωτεινά παράθυρα και μενού', 'Light panels and menu') : this.t(this.isEn, 'Σκούρα παράθυρα και μενού', 'Dark panels and menu'); b.setAttribute('aria-label', b.title); } },
  themes(ui, X, en) { const now = get('look', 'auto'); return [X('div', { class: 'dh' }, X('h2', {}, this.t(en, 'Εμφάνιση', 'Appearance'))), X('div', { class: 'chips' }, ...[['auto', 'Με την ώρα', 'By the hour'], ['light', 'Φωτεινή', 'Light'], ['dark', 'Σκούρα', 'Dark']].map(([k, a, b]) => X('button', { class: k === now ? 'on' : '', 'aria-pressed': String(k === now), onclick: () => { put('look', k); this.theme(); ui.renderSettings(); } }, this.t(en, a, b))))]; },

  // --- places that stand too close for the zoom are one mark with their number; a press goes closer
  near(cells, x, y) { const i = Math.round(x / 24), j = Math.round(y / 24); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const m = cells.get((i + a) * 4096 + j + b); if (m && Math.hypot(m.cx - x, m.cy - y) < 23) return m; } return null; },
  place(cells, m, x, y) { m.cx = x; m.cy = y; cells.set(Math.round(x / 24) * 4096 + Math.round(y / 24), m); },
  counts(X, en3, world, box) {
    const pool = []; en3.onFrame.push(() => {
      const list = en3.rig.walk || document.body.classList.contains('ambient') ? [] : world.shown.filter(m => m.n > 1).slice(0, 40);
      for (let i = 0; i < Math.max(list.length, pool.length); i++) {
        const m = list[i]; let b = pool[i]; if (!b) { b = pool[i] = X('button', { type: 'button', class: 'many', tabindex: '-1', onclick: () => { const g = en3.rig.goal; b.m && en3.rig.flyTo({ x: b.m.x, z: b.m.z, dist: Math.max(260, g.dist * .42) }, 1); } }); box.append(b); }
        b.hidden = !m; b.m = m; if (m) { const s = String(m.n); if (b.textContent !== s) b.textContent = s; b.style.transform = `translate(${(m.sx + 8).toFixed(1)}px,${(m.sy - 9).toFixed(1)}px) translate(-50%,-50%)`; }
      }
    });
  },

  start(ui, X, en, { fb, say, world, labels, edition }) {
    this.ui = ui; this.X = X; this.en3 = ui.en; ui.fb = fb; ui.say2 = say; const box = ui.root.querySelector('.feedbox'), head = box.querySelector('.feedhead');
    head.querySelector('span').replaceChildren(document.createTextNode(this.t(en, ...PLACE.now)));
    box.setAttribute('aria-label', this.t(en, ...PLACE.now));
    this.menu(X, en); this.whole(X, en, ui); this.counts(X, ui.en, world, labels); this.theme(); setInterval(() => this.theme(), 1000);
    const mail = document.querySelector('.mailto'); if (mail && edition) mail.prepend(document.createTextNode(edition + ' · '));
    ui.feedKey = ''; ui.renderFeed();
  },
  title: en => PLACE.now[+en],
};
