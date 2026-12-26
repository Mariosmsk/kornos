// © 2026 Marios S. Kyriakou. All rights reserved.
// The Facebook pages of the village, in the list of what is happening now. Facebook's own Page Plugin shows the posts:
// nothing is collected or kept here, and nothing is asked of Facebook before a page is pressed. The pages are in city/facebook.json
// Facebook is asked for something only after the visitor has said yes, once; they can take it back
let yes = false; try { yes = localStorage.getItem('lb.facebook') === '1'; } catch { /* private window */ }
const allow = on => { yes = on; try { on ? localStorage.setItem('lb.facebook', '1') : localStorage.removeItem('lb.facebook'); } catch { /* private window */ } };
let pages = null, failed = false, at = null, asked = null;
// the list of the pages, our own file: read once, also for the number on the tab
const load = then => (asked ??= fetch('./city/facebook.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(j => { pages = j; }, () => { failed = true; })).then(then);
const plugin = (url, w, h, en) => `https://www.facebook.com/plugins/page.php?${new URLSearchParams({ href: url, tabs: 'timeline', width: w, height: h, small_header: 'true', hide_cover: 'true', adapt_container_width: 'true', locale: en ? 'en_GB' : 'el_GR' })}`;
// city/posts.json: the posts somebody wrote down by hand, [{"date": "2026-12-31 18:30", "title": "…", "page": "…", "url": "https://…"}]; the time may be left out
let posts = null, past = null;
let server = null, polled = 0, polling = false; // the list of the worker
const zone = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Nicosia', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
const off = t => { const p = {}; for (const { type, value } of zone.formatToParts(t)) p[type] = value; return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(t / 6e4) * 6e4; };
const moment = s => { const m = /^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)$/.exec(String(s ?? '').trim()); if (!m) return null; const utc = Date.UTC(m[1], m[2] - 1, m[3], m[4], m[5]); return utc - off(utc - off(utc)); };
// something that will take place: "start" (a day alone where the hour is not known), "where" and "at" [east, south] put it over its building too, until the day is over (or "end")
function event(p) {
  const day = /^\d{4}-\d\d-\d\d$/.test(String(p.start ?? '').trim()), start = moment(day ? p.start.trim() + ' 00:00' : p.start), [x, z] = Array.isArray(p.at) ? p.at : []; if (!start || !Number.isFinite(x) || !Number.isFinite(z)) return {};
  return { start, day, act: () => Fb.show?.(p.row), end: moment(p.end) ?? moment(String(p.start).trim().slice(0, 10) + ' 23:59') + 6e4, x, z, where: String(p.where ?? '').trim(), info: String(p.info ?? '').trim(), up: Number.isFinite(p.up) ? p.up : 10, short: String(p.short ?? '').trim() || String(p.title).trim().slice(0, 40) };
}
function row(p) {
  const m = /^(\d{4})-(\d\d)-(\d\d)(?:[ T](\d\d):(\d\d))?$/.exec(String(p?.date ?? '').trim()), text = String(p?.title ?? '').trim();
  if (!m || !text || p.url && !/^https:\/\//.test(p.url)) { console.warn('city/posts.json: a post needs a date (YYYY-MM-DD, or YYYY-MM-DD HH:MM), a title and, if there is one, an https address', p); return null; }
  const utc = Date.UTC(m[1], m[2] - 1, m[3], m[4] ?? 0, m[5] ?? 0), t = utc - off(utc - off(utc));
  return p.row = { t, id: `${m[4] ? 'post' : 'postday'}:${p.url ?? text}`, g: 'notice', href: p.url, text, sub: String(p.page ?? '').trim(), from: p.url ? '[Facebook]' : '', w: .48, c: 'sev1', icon: 'flag', act() {}, head: String(p.short ?? '').trim(), ...event(p) };
}
const one = (url, w, en) => `https://www.facebook.com/plugins/post.php?${new URLSearchParams({ href: url, show_text: 'true', width: w, locale: en ? 'en_GB' : 'el_GR' })}`;
// what the map takes from others and does not get now. A short failure is not told: only one that lasts
const WHAT = { 'cyprus-buses': ['Λεωφορεία', 'Buses'], aircraft: ['Αεροπλάνα', 'Aircraft'], 'cynap-speeds': ['Κίνηση στους δρόμους', 'Road traffic'], 'cynap-events': ['Συμβάντα στους δρόμους', 'Road events'], 'dom-stations': ['Σταθμός καιρού Κόρνου', 'Kornos weather station'], firms: ['Φωτιές από δορυφόρο', 'Fires seen by satellite'], 'eumetsat-li': ['Κεραυνοί', 'Lightning'], 'kornos-news': ['Ειδήσεις', 'News'], epopl: ['Ανακοινώσεις ΕΟΑ Λάρνακας', 'Larnaka district notices'], 'dimos-lefkaron': ['Ανακοινώσεις Δήμου Λευκάρων', 'Lefkara municipality notices'], 'weather-now': ['Πρόγνωση καιρού', 'Weather forecast'], 'rain-radar': ['Ραντάρ βροχής', 'Rain radar'], 'air-kornos': ['Ποιότητα αέρα', 'Air quality'] };
const SERVER = Object.keys(WHAT).slice(0, 10), bad = new Map();
export const Fb = {
  outs(health, now = Date.now(), all = false) {
    const hour = +new Date(now).toLocaleString('en-GB', { timeZone: 'Asia/Nicosia', hour: '2-digit', hourCycle: 'h23' }), out = [];
    for (const id in WHAT) {
      const e = health.get(id), why = e?.state === 'error' || e?.state === 'stale' ? 'down' : id === 'cyprus-buses' && e?.state === 'ok' && (e.note === 'empty' || !e.note && !e.entities) && hour >= 6 && hour < 21 ? 'empty' : '';
      if (!why) { bad.delete(id); continue; }
      if (!bad.has(id)) bad.set(id, now);
      if (all && why === 'empty' || now - bad.get(id) >= 45e3 || why === 'down' && e.lastSuccess && now - e.lastSuccess > (e.intervalMs || 0) + 18e4) out.push({ id, why });
    }
    return SERVER.every(id => out.some(o => o.id === id && o.why === 'down')) ? [{ id: 'all', why: 'down' }, ...out.filter(o => !SERVER.includes(o.id))] : out;
  },
  told(app) { const h = app.live.health, l = this.outs(h, Date.now(), true), e = h.get('cyprus-buses'); if (e?.state === 'ok' && !l.some(o => o.id === 'cyprus-buses' || o.id === 'all') && ![...app.live.entities.values()].some(v => v.kind === 'bus')) l.push({ id: 'cyprus-buses', why: 'none', seen: e.note === 'seen' }); return l; },
  busnote(app) {
    const en = this.en, o = this.told(app).find(o => o.id === 'cyprus-buses' || o.id === 'all'); if (o) return o.why === 'none' && o.seen ? en ? 'none nearby now' : 'κανένα κοντά τώρα' : o.why === 'none' ? en ? 'no positions now' : 'χωρίς θέσεις τώρα' : en ? 'CYNAP error' : 'σφάλμα στο CYNAP';
    return app.live.health.get('cyprus-buses')?.state === 'error' ? en ? 'CYNAP error' : 'σφάλμα στο CYNAP' : '';
  },
  mark(app) { const row = document.querySelector('.busnote'); if (row) { const v = this.busnote(app); if (row.textContent !== v) row.textContent = v; } const n = this.outs(app.live.health).length; for (const id of ['b-layers', 'b-menu']) document.getElementById(id)?.classList.toggle('outs', n > 0); const old = document.querySelector('.outlist'); if (app.open === 'layers' && (old?.dataset.n ?? '') !== this.told(app).filter(o => o.why !== 'none').map(o => o.id + o.why).join()) { const now = this.outlist(app); old ? now ? old.replaceWith(now) : old.remove() : now && app.drawer.querySelector('.dh')?.after(now); } },
  outlist(app) {
    const X = this.X, en = this.en, list = X ? this.told(app).filter(o => o.why !== 'none') : []; if (!list.length) return null;
    const box = X('fieldset', { class: 'outlist' }, X('legend', {}, en ? 'Not working now' : 'Δεν λειτουργούν τώρα'), ...list.map(o => X('p', {}, X('b', {}, o.id === 'all' ? en ? 'Live information' : 'Ζωντανά στοιχεία' : WHAT[o.id][en ? 1 : 0]), X('span', {}, o.why === 'empty' ? en ? 'CYNAP error: it sends no bus positions' : 'Σφάλμα στο CYNAP: δεν στέλνει τις θέσεις τους' : o.id === 'all' ? en ? 'No answer. Check your connection' : 'Δεν υπάρχει απάντηση. Έλεγξε τη σύνδεσή σου' : /^(cyprus-buses|cynap-)/.test(o.id) ? en ? 'CYNAP error: it does not answer' : 'Σφάλμα στο CYNAP: δεν απαντά' : en ? 'The source does not answer' : 'Η πηγή δεν απαντά'))), X('p', { class: 'quiet' }, en ? 'They come back by themselves.' : 'Θα επανέλθουν μόνα τους.'));
    box.dataset.n = list.map(o => o.id + o.why).join(); return box;
  },
  // talking to people: who only says hello in passing brings a small button; the whole box opens when it is pressed, or the person is
  chat(X, meet, reply, end, bye) {
    const bar = meet.bar, row = bar.querySelector('.row'), send = row.querySelector('button'); let asked = false, mates = []; // who stands with them waits too
    const open = X('button', { type: 'button', class: 'open', onclick: () => { bar.classList.remove('small'); meet.wait(25); if (matchMedia('(pointer:fine)').matches) meet.box.focus(); } }, reply);
    bar.prepend(open);
    // they stay for as long as the box is open, and leave when the talk is ended
    bar.append(X('button', { type: 'button', class: 'end', onclick: () => { const p = meet.partner; meet.plan = []; meet.part(); if (p) { meet.people.hold(p.id, 1.8); meet.line(p, bye, 2.2); } } }, end));
    const update = meet.update; meet.update = function () { const p = this.partner; if (p) { if (!bar.classList.contains('small')) this.wait(5); for (const id of mates) this.people.hold(id, 2); this.people.touched.length = 0; } update.call(this); };
    send.title = send.textContent; send.setAttribute('aria-label', send.textContent); send.textContent = '➤';
    const listen = meet.listen, click = meet.click;
    meet.listen = function (p, t) { const same = this.partner?.id === p.id; if (!same) mates = this.people.met.filter(q => q.id !== p.id && Math.hypot(q.x - p.x, q.z - p.z) < 2.2).map(q => q.id); listen.call(this, p, t); if (asked) bar.classList.remove('small'); else if (!same) bar.classList.add('small'); };
    meet.click = function (x, y) { asked = true; try { return click.call(this, x, y); } finally { asked = false; } };
  },
  // the news panel. On a phone it stands at the bottom and is pulled up by its head. On a wide screen the head moves it anywhere, and its edges and corners make it wider or taller; a double press on the head puts it back
  pull(X, app) {
    const box = app.root.querySelector('.feedbox'), head = box.querySelector('.feedhead'), steer = app.root.querySelector('.steer'), edge = c => X('div', { class: c, 'aria-hidden': 'true' });
    const grip = edge('grip'), sides = { l: edge('edge l'), r: edge('edge r'), bl: edge('edge bl'), br: edge('edge br') }; box.append(grip, ...Object.values(sides));
    const low = () => innerWidth <= 760, lim = (v, a, b) => Math.max(a, Math.min(b, v)); let st = {}; try { st = JSON.parse(localStorage.getItem('lb.feedbox')) ?? {}; } catch {}
    const keep = () => { try { localStorage.setItem('lb.feedbox', JSON.stringify(st)); } catch {} };
    let more = null; // a page of Facebook is open: more room for as long as it is
    const tall = () => app.feedOpen && app.feedEl.isConnected ? app.feedEl.offsetHeight : 0;
    // on a phone the panel ends under the header, whatever is written in either: its handle must stay in reach
    const mast = document.querySelector('.mast'), roof = () => { const r = mast?.getBoundingClientRect(); return r?.height ? r.bottom + 8 : 8; };
    const put = () => {
      const h = Math.max(st.h || 0, more?.h || 0); box.classList.toggle('sized', h > 0); box.style.setProperty('--fh', Math.round(h) + 'px');
      if (low()) { const room = Math.max(80, Math.round(box.getBoundingClientRect().bottom - roof() - (box.offsetHeight - tall()))); if (tall()) { if (h > room) box.style.setProperty('--fh', room + 'px'); box.style.setProperty('--room', room + 'px'); } for (const k of ['width', 'left', 'top', 'right', 'bottom']) box.style[k] = ''; document.body.classList.remove('feedlong', 'feedside'); return; }
      const w = app.feedOpen ? lim(Math.max(st.w || 300, more?.w || 0), 260, innerWidth - 16) : 236; box.style.width = w + 'px';
      const left = lim(Number.isFinite(st.x) ? st.side === 'l' ? st.x : innerWidth - st.x - w : innerWidth - 16 - w, 8, innerWidth - w - 8), top = lim(st.y ?? 16, 8, Math.max(8, innerHeight - box.offsetHeight - 8));
      Object.assign(box.style, { left: left + 'px', top: top + 'px', right: 'auto', bottom: 'auto' });
      // never over the buttons of the map at the corner; and at the right side it is made wider from its left
      const s = steer?.getBoundingClientRect(), floor = s?.width && left + w > s.left - 8 ? s.top - 8 : innerHeight - 8, room = floor - top - (box.offsetHeight - tall()); if (tall() && h > room) box.style.setProperty('--fh', Math.max(80, Math.round(room)) + 'px'); box.classList.toggle('docked', innerWidth - left - w <= 24);
      // long enough to meet what a notice opens at the lower right: that opens beside it
      const beside = left + w > innerWidth - 348 && top + box.offsetHeight + 8 > innerHeight * .42 - 18 && left - 342 > 190;
      document.body.classList.toggle('feedside', beside); if (beside) document.body.style.setProperty('--pr', innerWidth - left + 12 + 'px');
      // over the buttons of the map: they step to its left
      const over = !!steer && left + w > innerWidth - 66 && top + box.offsetHeight + 10 > innerHeight - 18 - steer.offsetHeight;
      document.body.classList.toggle('feedlong', over); if (over) document.body.style.setProperty('--sr', innerWidth - left + 12 + 'px');
    };
    const mark = (left, top, w) => { st.side = left + w / 2 < innerWidth / 2 ? 'l' : 'r'; st.x = st.side === 'l' ? left : innerWidth - left - w; st.y = top; };
    put(); { const o = new ResizeObserver(put); o.observe(box); if (mast) o.observe(mast); } addEventListener('resize', put);
    let from = null, moved = false;
    const down = (e, how) => {
      moved = false; if (e.button) return; if (box.classList.contains('docked') && !low()) { if (how === 'br') how = 'h'; if (how === 'r') return; } const r = box.getBoundingClientRect(), t = tall();
      from = { how, id: e.pointerId, px: e.clientX, py: e.clientY, l: r.left, t: r.top, w: r.width, h: t, cap: t + (low() ? r.top - roof() : innerHeight - 8 - r.bottom), ly: e.clientY, lt: e.timeStamp, v: 0 }; e.currentTarget.setPointerCapture(e.pointerId);
    };
    const move = e => {
      if (!from || e.pointerId !== from.id) return; const f = from, dx = e.clientX - f.px, dy = e.clientY - f.py, up = low() ? -1 : 1;
      if (!moved) {
        if ((low() ? Math.abs(dy) : Math.hypot(dx, dy)) < (f.how === 'move' ? 14 : 4)) return;
        if (f.how !== 'move' && f.how !== 'l' && f.how !== 'r' && !app.feedOpen) { if (dy * up < 0) return; app.foldFeed(); }
        moved = true; box.classList.add('held'); if (more) { st.w = Math.max(st.w || 300, more.w || 0); st.h = f.h; more = { h: 0, w: 0 }; }
      }
      const dt = e.timeStamp - f.lt; if (dt > 0) { f.v = .5 * f.v + .5 * (e.clientY - f.ly) * up / dt; f.ly = e.clientY; f.lt = e.timeStamp; }
      if (f.how === 'move') mark(lim(f.l + dx, 8, innerWidth - f.w - 8), lim(f.t + dy, 8, innerHeight - box.offsetHeight - 8), f.w);
      if (f.how === 'h' || f.how.length === 2 && f.how !== 'move') st.h = lim(f.h + dy * up, 1, f.cap);
      if (f.how === 'l' || f.how === 'bl') { st.w = lim(f.w - dx, 260, Math.min(760, f.l + f.w - 8)); mark(f.l + f.w - st.w, f.t, st.w); }
      if (f.how === 'r' || f.how === 'br') { st.w = lim(f.w + dx, 260, Math.min(760, innerWidth - 8 - f.l)); mark(f.l, f.t, st.w); }
      put();
    };
    const drop = e => {
      if (!from) return; const f = from, v = e.timeStamp - f.lt > 90 ? 0 : f.v; from = null; box.classList.remove('held'); if (!moved) return;
      if (f.how !== 'move' && st.h) {
        if (low() && (v > .7 || st.h > f.cap * .9)) st.h = f.cap; // a quick pull opens all of it, a quick push goes back one step
        else if (low() && v < -.7 && st.h >= 70) st.h = f.h > innerHeight * .4 ? innerHeight * .24 : 0;
        if (st.h < 70) { st.h = 0; if (app.feedOpen) app.foldFeed(); }
      }
      put(); keep(); if (f.how !== 'move' && Math.abs(box.offsetWidth - f.w) > 4) Fb.redraw(app);
    };
    const on = (el, how) => { el.addEventListener('pointerdown', e => down(e, how())); el.addEventListener('pointermove', move); el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop); if (el !== head) el.addEventListener('mousedown', e => e.preventDefault()); };
    on(head, () => low() ? 'h' : 'move'); on(grip, () => 'h'); for (const k in sides) on(sides[k], () => k);
    head.addEventListener('click', e => { const twice = !moved && !low() && e.detail === 2; if (!moved && !twice) return; moved = false; e.preventDefault(); e.stopImmediatePropagation(); if (twice) { st = {}; if (!app.feedOpen) app.foldFeed(); put(); keep(); } }, true);
    
    grip.addEventListener('click', () => { if (!moved && low()) app.foldFeed(); moved = false; });
    Fb.room = on => { if (!!more === on) return; more = on ? low() ? { h: tall() + box.getBoundingClientRect().top - roof(), w: 0 } : { h: Math.min(560, innerHeight - 190), w: 400 } : null; put(); };
  },
  // two fingers on a touchpad over a panel enlarge the whole page and push the panels out of sight: only the map is zoomed so. Ctrl with the wheel, the zoom of the browser, stays; so does the way back from an enlarged page
  steady() {
    // a tab keeps such an enlargement even when it is loaded again; only another address clears it, and then the address is put right
    const here = new URL(location.href), once = here.searchParams.has('fit');
    if (once) { here.searchParams.delete('fit'); history.replaceState(history.state, '', here); }
    else if (visualViewport?.scale > 1.01 && matchMedia('(pointer:fine)').matches) { here.searchParams.set('fit', '1'); location.replace(here); return; }
    addEventListener('wheel', e => { if (e.ctrlKey && !e.defaultPrevented && e.deltaMode === 0 && Math.abs(e.deltaY) < 50 && !(visualViewport?.scale > 1 && e.deltaY > 0)) e.preventDefault(); }, { passive: false });
    for (const k of ['gesturestart', 'gesturechange']) addEventListener(k, e => { if (!(visualViewport?.scale > 1)) e.preventDefault(); }, { passive: false });
  },
  room() {},
  redraw(app) { const b = app.feedEl; if (b.querySelector('iframe')) { b.firstChild.fb = null; app.renderFeed(); } },
  // the photograph of the street while walking: it is dragged to any place, and folds to a small button; both are remembered
  photo(X, el, close, open) {
    let at = {}, from = null, moved = false; try { at = JSON.parse(localStorage.getItem('lb.photo')) ?? {}; } catch {}
    const keep = () => { try { localStorage.setItem('lb.photo', JSON.stringify(at)); } catch {} };
    const room = () => [Math.max(0, innerWidth - el.offsetWidth - 16), Math.max(0, innerHeight - el.offsetHeight - 16)];
    const put = () => { if (!el.offsetWidth || !Number.isFinite(at.x) || !Number.isFinite(at.y)) return; const [w, h] = room(); Object.assign(el.style, { left: 8 + at.x * w + 'px', top: 8 + at.y * h + 'px', right: 'auto', bottom: 'auto' }); };
    const fold = on => { at.shut = on; el.classList.toggle('shut', on); keep(); put(); };
    const x = X('button', { type: 'button', class: 'x', 'aria-label': close, title: close, onclick: () => fold(true) }, '×');
    const back = X('button', { type: 'button', class: 'back', 'aria-label': open, title: open, onclick: () => fold(false) });
    back.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 7h4l1.500-2h5L16 7h4v12H4z"/><circle cx="12" cy="13" r="3.500"/></svg>';
    el.append(x, back); el.classList.toggle('shut', !!at.shut);
    el.addEventListener('dragstart', e => e.preventDefault());
    el.addEventListener('pointerdown', e => { moved = false; if (e.button) return; const r = el.getBoundingClientRect(); from = { id: e.pointerId, x: e.clientX, y: e.clientY, l: r.left, t: r.top }; });
    el.addEventListener('pointermove', e => {
      if (!from || e.pointerId !== from.id) return;
      const dx = e.clientX - from.x, dy = e.clientY - from.y; if (!moved && Math.hypot(dx, dy) < 7) return;
      if (!moved) { moved = true; el.setPointerCapture(e.pointerId); el.classList.add('held'); }
      const [w, h] = room(), part = (v, n) => n ? Math.min(1, Math.max(0, (v - 8) / n)) : 0; at.x = part(from.l + dx, w); at.y = part(from.t + dy, h); put();
    });
    const drop = () => { from = null; el.classList.remove('held'); if (moved) keep(); };
    el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop);
    el.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopImmediatePropagation(); moved = false; } }, true); // a drag is not a press
    new ResizeObserver(put).observe(el); addEventListener('resize', put);
  },
  // the bar of the walk and of the car: one line; what the keys do opens by itself the first time, and later from the "?"
  bar(X, el, key, name) {
    const see = el.querySelector('.see'), set = on => { el.classList.toggle('help', on); ask.setAttribute('aria-expanded', String(on)); clearTimeout(el.helping); };
    const ask = X('button', { type: 'button', class: 'keyhelp', 'aria-label': name, title: name, 'aria-expanded': 'false', onclick: () => { set(!el.classList.contains('help')); ask.blur(); } }, '?');
    see.append(ask); el.classList.add('slim');
    new MutationObserver(() => {
      if (el.hidden) return set(false);
      let seen = matchMedia('(pointer:coarse)').matches; try { seen ||= !!localStorage.getItem(key); if (!seen) localStorage.setItem(key, '1'); } catch {}
      if (!seen) { set(true); el.helping = setTimeout(() => set(false), 12e3); }
    }).observe(el, { attributeFilter: ['hidden'] });
  },
  // a post of the list opens here, alone; a press with Ctrl or the middle button still goes to Facebook
  is: url => /^https:\/\/([\w-]+\.)*(facebook\.com|fb\.watch)\/(?!groups\/)/.test(url ?? ''), // what is in a group cannot be shown here
  open(ui, row, e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (row.start && this.show) { e.preventDefault(); if (innerWidth <= 760 && ui.open === 'feed') ui.close(); return this.show(row.post ?? row); }
    e.preventDefault(); at = { url: row.href, post: true, text: row.text, name: row.sub, back: ui.feedPick }; ui.feedPick = 'facebook';
    ui.renderFeed();
  },
  about: (X, en) => [X('div', { class: 'dh' }, X('h2', {}, en ? 'Privacy' : 'Απόρρητο')), X('p', { class: 'credits' }, en ? 'Posts and pages of Facebook are loaded only if you agree. Facebook then receives your IP address and details of your browser and may use cookies, under its own ' : 'Αναρτήσεις και σελίδες του Facebook φορτώνουν μόνο αν συμφωνήσεις. Τότε το Facebook παίρνει τη διεύθυνση IP και στοιχεία του browser σου και μπορεί να χρησιμοποιήσει cookies, με τη δική του ', X('a', { href: 'https://www.facebook.com/privacy/policy/', target: '_blank', rel: 'noopener noreferrer' }, en ? 'privacy policy' : 'πολιτική απορρήτου'), en ? '. You can take it back under each post. Visits are counted with GoatCounter. If you add a score to the list, its nickname, result and date are kept and everyone can see them. Your settings stay in your browser.' : '. Το αλλάζεις κάτω από κάθε ανάρτηση. Οι επισκέψεις μετριούνται με το GoatCounter. Αν βάλεις σκορ στη λίστα, κρατάμε το ψευδώνυμο, το αποτέλεσμα και την ημερομηνία, και τα βλέπουν όλοι. Οι ρυθμίσεις σου μένουν στον browser σου.')],
  left() { if (at?.post) at = null; this.room(false); },
  // the aircraft and the buses that passed today. The worker writes all of them down, every minute; what this browser saw itself is added, and stands alone when the worker does not answer
  seen: null, // { whole, from, missed } of the worker's list
  ask(again) {
    if (polling || document.hidden) return; polling = true; const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    fetch(local ? 'http://localhost:8787/passed' : 'https://kornos-kouza.mariosmsk.workers.dev/passed', { signal: AbortSignal.timeout(15e3) }).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => { if (!Array.isArray(j.list) || !j.from) throw 'empty'; server = j; this.seen = { whole: j.whole, from: j.from, missed: j.missed }; }).catch(() => { if (server && Date.now() - polled > 9e5) { server = null; this.seen = null; } }).finally(() => { polled = Date.now(); polling = false; again(); });
  },
  day(app, now, live) {
    const date = t => new Date(t).toLocaleDateString('en-CA', { timeZone: 'Asia/Nicosia' }), today = date(now), en = this.en; let list = past ?? [], dirty = false;
    if (Date.now() - polled > 12e4) this.ask(() => app.renderFeed());
    try { const v = JSON.parse(localStorage.getItem('lb.passed') ?? '[]'); if (Array.isArray(v)) list = v; } catch { /* private window: only until the page closes */ }
    const all = list.length; list = list.filter(p => p && p.id && date(p.t) === today); dirty = list.length !== all;
    // seen again a little later it is the same pass, not another
    const add = (id, t, gap, what) => { const p = list.find(p => p.id === id && Math.abs(t - p.last) < gap); if (!p) { if (date(t) === today) { list.push({ id, t, last: t, ...what }); dirty = true; } } else if (t - p.last > 6e4) { p.last = t; dirty = true; } };
    for (const [id, p] of app.headsUp.told) if (p.over && !p.sat) add('plane:' + id, p.t, 27e5, { who: p.who, more: p.more });
    for (const o of app.live.obs.values()) { const route = o.id.startsWith('bus:') && /γραμμή (\S+)/.exec(o.text)?.[1]; if (route) add(o.id, now, 12e5, { route }); }
    past = list; if (dirty) try { localStorage.setItem('lb.passed', JSON.stringify(list)); } catch { /* private window */ }
    if (server?.day === today) {
      const own = server.list.map(p => p.route ? p : { ...p, more: [p.alt ? en ? `${p.alt.toLocaleString('en-GB')} m up` : `${p.alt.toLocaleString('el-GR')} μ. ψηλά` : '', p.type, p.way].filter(Boolean).join(' · ') });
      list = [...own, ...list.filter(p => !own.some(q => q.id === p.id && p.t < q.last + 27e5 && p.last > q.t - 27e5))];
    }
    const shown = new Map(live.map(r => [r.id, r.t]));
    return list.filter(p => !(shown.has(p.id) && (p.route ? now - p.last < 12e5 : Math.abs(shown.get(p.id) - p.t) < 27e5))).map(p => {
      const id = p.id.slice(p.id.indexOf(':') + 1), bus = !!p.route;
      return { t: p.t, id: p.id, who: p.who, route: p.route, day: p.id + p.t, g: bus ? 'transit' : 'sky', w: bus ? .8 : 1, c: 'o-observed', icon: bus ? 'transit' : 'plane', from: app.from([bus ? 'cyprus-buses' : 'aircraft']), sub: p.more ?? '',
        text: bus ? en ? `Route ${p.route} passed through Kornos` : `Η γραμμή ${p.route} πέρασε από τον Κόρνο` : en ? `${p.who} passed over Kornos` : `${p.who}: πέρασε πάνω από τον Κόρνο`,
        act: () => app.live.entities.has(id) && app.select({ t: 'entity', id }, true) };
    });
  },
  posts(now, again) {
    if (!posts) { posts = []; fetch('./city/posts.json', { cache: 'no-cache' }).then(r => r.json()).then(j => { posts = j.map(row).filter(Boolean); if (posts.length) again(); }).catch(e => console.warn('city/posts.json', e)); }
    return posts.filter(p => p.t <= now && (p.end ? now < p.end : now - p.t < 45 * 864e5));
  },
  // one of the posts, also a past one; undefined while they are not here yet, null when there is none
  post(is) { return posts?.length ? posts.find(is) ?? null : undefined; },
  // how the map opens: as set, or from farther back, so that every card of an event is in sight, clear of the panels
  view(base, all) {
    if (!this.cards) return base; const now = Date.now(), list = this.posts(now, () => { this.ready?.(); window.lb?.app.renderFeed(); }).filter(p => p.start && now < p.end); if (!list.length) return base;
    const W = innerWidth, H = innerHeight, small = W <= 760, more = Math.min(H * .16, Math.max(0, list.length - 4) * 58), box = small ? [60, 170 + more, W - 112, H - 290] : [290, 212 + more, W - 440, H - (all ? 60 : 215)];
    if (box[2] - box[0] < 80 || box[3] - box[1] < 80) return all ? base : this.view(base, true);
    const f = H / 2 / Math.tan(Math.PI / 18), pts = [base, ...list];
    const see = v => { const { S, C, t } = v, q = pts.map(p => { const x = p.x - v.x, z = p.z - v.z, on = x * S - z * C, k = f / Math.max(1, v.dist + on * Math.cos(t)); return [W / 2 + (x * C + z * S) * k, H / 2 - on * Math.sin(t) * k]; }), X = q.map(a => a[0]), Y = q.map(a => a[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
    const fits = b => b[0] >= box[0] - 1 && b[1] >= box[1] - 1 && b[2] <= box[2] + 1 && b[3] <= box[3] + 1;
    { const az = base.az * Math.PI / 180; if (fits(see({ ...base, S: Math.sin(az), C: Math.cos(az), t: base.tilt * Math.PI / 180 }))) return base; }
    // a little turned or lower, if that lets it stay nearer
    let best = null;
    for (const turn of [0, -10, 10, -20, 20, -30, 30, -40, 40]) for (const low of [0, 6, 12]) {
      const az = (base.az + turn) * Math.PI / 180, t = (base.tilt - low) * Math.PI / 180, S = Math.sin(az), C = Math.cos(az); let v = { ...base, S, C, t };
      for (let d = base.dist; d <= 6e4; d *= 1.03) {
        v = { ...v, dist: d };
        for (let i = 0; i < 12; i++) { const b = see(v), r = ((b[0] + b[2]) - (box[0] + box[2])) / 2 * d / f, u = ((box[1] + box[3]) - (b[1] + b[3])) / 2 * d / f / Math.sin(t); v.x += r * C + u * S; v.z += r * S - u * C; }
        if (fits(see(v))) { const cost = d * (1 + Math.abs(turn) * .004 + low * .008); if (!best || cost < best.cost) best = { cost, x: v.x, z: v.z, dist: d, az: base.az + turn, tilt: base.tilt - low }; break; }
      }
    }
    if (!best) return all ? base : this.view(base, true); // on a small screen also behind the greeting, which goes away
    const { cost, ...to } = best; return to;
  },
  // a small card over the building where something will take place; a press opens it
  get cards() { try { return localStorage.getItem('lb.pins') !== 'false'; } catch { return true; } },
  pins({ X, en, app, ...rest }) { this.X = X; this.en = en; this.mark(app); return this.pins_({ X, en, app, ...rest }); },
  pins_({ X, en, app, rig, share, way, at: place, frames }) {
    let one = null; // with the cards off: what they chose in the list
    addEventListener('lb:pins', () => { next = 0; one = null; });
    const all = new Map(), tz = 'Asia/Nicosia', lang = en ? 'en-GB' : 'el-GR', fmt = (t, o) => new Date(t).toLocaleString(lang, { timeZone: tz, ...o }), day = t => Math.floor((t + off(t)) / 864e5);
    const when = (p, now) => { const d = day(p.start) - day(now), h = fmt(p.start, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); if (p.day) return d <= 0 ? (en ? 'Today' : 'Σήμερα') : d === 1 ? (en ? 'Tomorrow' : 'Αύριο') : fmt(p.start, { weekday: 'short', day: 'numeric', month: 'short' }); return now >= p.start && now < p.start + 4 * 36e5 ? (en ? 'Now' : 'Τώρα') : d === 0 ? `${en ? 'Today' : 'Σήμερα'} ${h}` : d === 1 ? `${en ? 'Tomorrow' : 'Αύριο'} ${h}` : `${fmt(p.start, { weekday: 'short', day: 'numeric', month: 'short' })}, ${h}`; };
    const fold = but => { for (const [p, e] of all) if (p !== but) { e.classList.remove('open'); e.firstChild.setAttribute('aria-expanded', 'false'); } };
    const shut = () => { fold(); if (one) { one = null; next = 0; } };
    const make = p => {
      const time = X('b', { class: 'full' }), day = X('b', { class: 'day' }), ic = /^\p{Extended_Pictographic}\uFE0F?/u.exec(p.short)?.[0] ?? '📌', name = p.short.startsWith(ic) ? p.short.slice(ic.length).trim() : p.short, head = X('button', { type: 'button', title: name, 'aria-label': name, 'aria-expanded': 'false', onclick: () => { const on = !el.classList.contains('open'); fold(); if (!on) { one = null; next = 0; } el.classList.toggle('open', on); head.setAttribute('aria-expanded', String(on)); } }, X('span', { class: 'ic' }, ic), X('span', { class: 'tt' }, name), time, day);
      const el = X('div', { class: 'evpin', hidden: true }, head, X('div', { class: 'evmore' }, X('button', { type: 'button', class: 'evx', 'aria-label': en ? 'Close' : 'Κλείσιμο', onclick: shut }, '×'), X('p', {}, fmt(p.start, { weekday: 'long', day: 'numeric', month: 'long', ...p.day ? {} : { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' } })), p.where ? X('p', {}, p.where) : null, p.info ? X('p', { class: 'info' }, p.info) : null, p.sub ? X('p', { class: 'quiet' }, p.sub) : null, p.href ? X('a', { href: p.href, target: '_blank', rel: 'noopener noreferrer' }, en ? 'On Facebook ↗' : 'Στο Facebook ↗') : null, way?.(p), share && X('button', { type: 'button', class: 'evshare', onclick: () => share(p) }, en ? 'Share' : 'Κοινοποίηση')), X('i', {}), X('u', {}));
      el.time = time; el.day = day; document.getElementById('ui').prepend(el); all.set(p, el); return el;
    };
    this.fold = fold; this.show = p => { one = p; next = 0; const el = all.get(p) ?? make(p); fold(p); el.classList.add('open'); el.firstChild.setAttribute('aria-expanded', 'true'); if (rig.walk) return; { const a = rig.goal.az * Math.PI / 180, d = 18; rig.flyTo({ x: p.x + Math.sin(a) * d, z: p.z - Math.cos(a) * d, dist: 420, tilt: 48 }, 2); } };
    addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
    // the map is moved and zoomed through the cards: they catch nothing themselves, a press on the map asks if one of them is there
    const cv = document.querySelector('canvas'), hit = (x, y, m = 0) => [...document.querySelectorAll('.evpin:not([hidden]):not(.spotpin)')].reverse().sort((a, b) => b.classList.contains('open') - a.classList.contains('open')).map(el => { const h = el.firstChild.getBoundingClientRect(), e = el.classList.contains('open') ? el.querySelector('.evmore').getBoundingClientRect() : null; return x > h.left - m && x < h.right + m && y > h.top - m && y < h.bottom + m ? { el, head: true } : e && x > e.left && x < e.right && y > e.top && y < e.bottom ? { el } : null; }).find(Boolean);
    let over = null; const soft = matchMedia('(pointer: coarse)').matches ? 7 : 0;
    cv.addEventListener('click', e => { if (rig.wasDrag) return; const a = hit(e.clientX, e.clientY) ?? (soft ? hit(e.clientX, e.clientY, soft) : null); if (!a) { if (document.querySelector('.evpin.open:not([hidden]):not(.spotpin)')) { e.stopImmediatePropagation(); shut(); } return; } e.stopImmediatePropagation(); if (a.head) a.el.firstChild.click(); }, true);
    cv.addEventListener('dblclick', e => { if (hit(e.clientX, e.clientY)) e.stopImmediatePropagation(); }, true);
    const point = e => { const a = e && !e.buttons && e.pointerType === 'mouse' ? hit(e.clientX, e.clientY)?.el ?? null : null; if (a === over) return; over?.classList.remove('hov'); a?.classList.add('hov'); if (!!a !== !!over) cv.style.cursor = a ? 'pointer' : ''; over = a; };
    cv.addEventListener('pointermove', point); cv.addEventListener('pointerleave', () => point());
    let next = 0, list = [];
    frames.push(() => {
      const n = performance.now();
      if (n > next) { next = n + 1000; const now = app.clock.now(); list = app.clock.isLive ? (posts ?? []).filter(p => p.start && p.t <= now && now < p.end && (this.cards || p === one)) : []; for (const [p, el] of all) if (!list.includes(p)) { el.remove(); all.delete(p); } for (const p of list) { const el = all.get(p) ?? make(p), t = when(p, now); if (el.time.textContent !== t) { el.time.textContent = t; el.day.textContent = t.replace(/,? \d\d:\d\d$/, ''); } el.classList.toggle('now', now >= p.start && now < p.start + 4 * 36e5); } }
      const seen = [];
      for (const p of list) {
        const el = all.get(p); if (!el) continue; const w = rig.walk, far = w ? Math.hypot(w.x - p.x, w.z - p.z) > 220 : rig.pose.dist > 62e3, s = far || document.body.classList.contains('playing') ? null : place(p.x, p.z, w ? Math.min(p.up, 8) : p.up);
        el.hidden = !s; el.classList.toggle('near', !!w || rig.pose.dist < 1100); if (s) { el.style.transform = `translate(${s[0].toFixed(1)}px,${s[1].toFixed(1)}px) translate(-50%,-100%)`; seen.push({ el, x: s[0], y: s[1] }); }
      }
      // two that would cover each other: the one farther back stands on a longer stem
      for (const a of seen) { a.w = a.el.offsetWidth / 2; a.h = a.el.offsetHeight - (a.el.stem ?? 0); }
      // at the edge of the screen the card moves in, and its arrow stays at the place
      for (const a of seen) { const on = a.x > 0 && a.x < innerWidth, dx = on ? Math.round(Math.max(-a.w + 12, Math.min(a.w - 12, Math.max(0, 8 + a.w - a.x) - Math.max(0, a.x + a.w + 8 - innerWidth)))) : 0; if ((a.el.dx ?? 0) !== dx) { a.el.dx = dx; a.el.style.setProperty('--dx', dx + 'px'); } a.x += dx; }
      seen.sort((a, b) => b.y - a.y); const put = [];
      for (const a of seen) { let up = 0; for (let k = 0; k < put.length; k++) for (const b of put) if (Math.abs(a.x - b.x) < a.w + b.w + 4 && a.y - up > b.top - 4 && a.y - up - a.h < b.bottom + 4) up = a.y - b.top + 5; up = Math.round(Math.max(0, up)); if ((a.el.stem ?? 0) !== up) { a.el.stem = up; a.el.lastChild.style.height = up + 'px'; } if (seen.length > 1) put.push({ x: a.x, w: a.w, bottom: a.y - up, top: a.y - up - a.h }); }
    });
  },
  // how many pages there are, for the tab; 0 until they are here
  count(again) { if (!pages && !asked) load(again); return pages?.length ?? 0; },
  render(ui, X, en) {
    const box = ui.feedEl, key = at && !yes ? 'ask ' + at.url : at?.post ? at.url : failed ? 'failed' : !pages ? 'wait' : at ? at.url : 'list';
    Fb.room(!!at); if (box.firstChild?.fb === key) return;
    const put = (...rows) => { box.replaceChildren(...rows); box.firstChild.fb = key; box.scrollTop = 0; };
    const go = p => { at = p; ui.renderFeed(); };
    const stop = () => X('li', { class: 'quiet' }, X('button', { type: 'button', class: 'fbstop', onclick: () => { allow(false); ui.renderFeed(); } }, en ? 'Do not load Facebook content here' : 'Να μη φορτώνει εδώ περιεχόμενο του Facebook'));
    if (at && !yes) {
      const back = () => { if (at.post) ui.feedPick = at.back; at = null; ui.renderFeed(); };
      return put(X('li', { class: 'fbtop' }, X('button', { type: 'button', onclick: back }, en ? '‹ Back' : '‹ Πίσω')),
        X('li', { class: 'fbtext' }, at.post ? at.name ? X('b', {}, at.name) : null : X('b', {}, en ? at.en : at.name), at.post ? X('span', {}, at.text) : null),
        X('li', { class: 'fbask' }, X('p', {}, en ? 'This content comes from Facebook. If it is shown here, Facebook receives your IP address and details of your browser, and may use cookies.' : 'Το περιεχόμενο έρχεται από το Facebook. Αν το δεις εδώ, το Facebook παίρνει τη διεύθυνση IP και στοιχεία του browser σου και μπορεί να χρησιμοποιήσει cookies.'),
          X('button', { type: 'button', onclick: () => { allow(true); ui.renderFeed(); } }, en ? 'Show it here' : 'Δείξε το εδώ'), X('a', { href: at.url, target: '_blank', rel: 'noopener noreferrer' }, en ? 'Open on Facebook ↗' : 'Άνοιγμα στο Facebook ↗'),
          X('p', {}, en ? 'Your answer is kept in this browser, and you can change it.' : 'Η απάντησή σου κρατιέται σε αυτόν τον browser και μπορείς να την αλλάξεις.')));
    }
    if (at?.post) {
      const w = Math.min(500, Math.max(350, Math.floor(box.clientWidth || 364) - 14)), back = () => { ui.feedPick = at.back; at = null; ui.renderFeed(); };
      return put(X('li', { class: 'fbtop' }, X('button', { type: 'button', onclick: back }, en ? '‹ Back' : '‹ Πίσω'), X('a', { href: at.url, target: '_blank', rel: 'noopener noreferrer' }, en ? 'On Facebook ↗' : 'Στο Facebook ↗')),
        X('li', { class: 'fbtext' }, at.name ? X('b', {}, at.name) : null, X('span', {}, at.text)),
        X('li', { class: 'fbpage' }, X('iframe', { src: one(at.url, w, en), title: at.text, width: w, height: Math.max(320, Math.min(640, innerHeight - 380)), allow: 'encrypted-media; web-share' })),
        X('li', { class: 'quiet' }, en ? 'If the post does not show, open it on Facebook.' : 'Αν δεν φαίνεται η ανάρτηση, άνοιξέ την στο Facebook.'), stop());
    }
    if (failed) return put(X('li', { class: 'quiet' }, en ? 'The pages could not be loaded.' : 'Οι σελίδες δεν φορτώθηκαν.'));
    if (!pages) {
      put(X('li', { class: 'quiet wait' }, en ? 'Loading…' : 'Φόρτωση…'));
      load(() => ui.renderFeed());
      return;
    }
    const out = p => ({ href: p.url, target: '_blank', rel: 'noopener noreferrer' }), name = p => en ? p.en : p.name;
    if (at) {
      const w = Math.min(500, Math.max(180, Math.floor(box.clientWidth || 340) - 14)), h = Math.max(320, Math.min(640, innerHeight - 330));
      return put(X('li', { class: 'fbtop' }, X('button', { type: 'button', onclick: () => go(null) }, en ? '‹ All pages' : '‹ Όλες οι σελίδες'), X('a', out(at), en ? 'On Facebook ↗' : 'Στο Facebook ↗')),
        X('li', { class: 'fbpage' }, X('iframe', { src: plugin(at.url, w, h, en), title: name(at), width: w, height: h, loading: 'lazy', allow: 'encrypted-media; web-share' })),
        X('li', { class: 'quiet' }, en ? 'If nothing shows, your browser is blocking Facebook content: open the page on Facebook.' : 'Αν δεν φαίνεται τίποτα, ο browser σου μπλοκάρει το περιεχόμενο του Facebook: άνοιξε τη σελίδα στο Facebook.'), stop());
    }
    put(...pages.map(p => X('li', { class: 'fb' }, X(p.posts ? 'button' : 'a', p.posts ? { type: 'button', onclick: () => go(p) } : out(p), X('span', {}, name(p), X('em', {}, en ? p.aboutEn : p.about), p.posts ? null : X('em', { class: 'from' }, en ? 'Only on Facebook ↗' : 'Μόνο στο Facebook ↗'))))),
      X('li', { class: 'quiet' }, en ? 'The posts come straight from Facebook, and only if you agree.' : 'Οι αναρτήσεις έρχονται απευθείας από το Facebook, και μόνο αν συμφωνήσεις.'));
  }
};
