// © 2026 Marios S. Kyriakou. All rights reserved.
// The Facebook pages of the village, in the list of what is happening now. Facebook's own Page Plugin shows the posts:
// nothing is collected or kept here, and nothing is asked of Facebook before a page is pressed. The pages are in city/facebook.json
// Facebook is asked for something only after the visitor has said yes, once; they can take it back
let yes = false; try { yes = localStorage.getItem('lb.facebook') === '1'; } catch { /* private window */ }
const allow = on => { yes = on; try { on ? localStorage.setItem('lb.facebook', '1') : localStorage.removeItem('lb.facebook'); } catch { /* private window */ } };
let pages = null, failed = false, at = null;
const plugin = (url, w, h, en) => `https://www.facebook.com/plugins/page.php?${new URLSearchParams({ href: url, tabs: 'timeline', width: w, height: h, small_header: 'true', hide_cover: 'true', adapt_container_width: 'true', locale: en ? 'en_GB' : 'el_GR' })}`;
// city/posts.json: the posts somebody wrote down by hand, [{"date": "2026-12-31 18:30", "title": "…", "page": "…", "url": "https://…"}]; the time may be left out
let posts = null;
const zone = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Nicosia', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
const off = t => { const p = {}; for (const { type, value } of zone.formatToParts(t)) p[type] = value; return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(t / 6e4) * 6e4; };
const moment = s => { const m = /^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)$/.exec(String(s ?? '').trim()); if (!m) return null; const utc = Date.UTC(m[1], m[2] - 1, m[3], m[4], m[5]); return utc - off(utc - off(utc)); };
// something that will take place: "start", "where" and "at" [east, south] put it over its building too, until the day is over (or "end")
function event(p) {
  const start = moment(p.start), [x, z] = Array.isArray(p.at) ? p.at : []; if (!start || !Number.isFinite(x) || !Number.isFinite(z)) return {};
  return { start, end: moment(p.end) ?? moment(String(p.start).trim().slice(0, 10) + ' 23:59') + 6e4, x, z, where: String(p.where ?? '').trim(), info: String(p.info ?? '').trim(), up: Number.isFinite(p.up) ? p.up : 10, short: String(p.short ?? '').trim() || String(p.title).trim().slice(0, 40) };
}
function row(p) {
  const m = /^(\d{4})-(\d\d)-(\d\d)(?:[ T](\d\d):(\d\d))?$/.exec(String(p?.date ?? '').trim()), text = String(p?.title ?? '').trim();
  if (!m || !text || !/^https:\/\//.test(p.url ?? '')) { console.warn('city/posts.json: a post needs a date (YYYY-MM-DD, or YYYY-MM-DD HH:MM), a title and an https address', p); return null; }
  const utc = Date.UTC(m[1], m[2] - 1, m[3], m[4] ?? 0, m[5] ?? 0), t = utc - off(utc - off(utc));
  return { t, id: `${m[4] ? 'post' : 'postday'}:${p.url}`, g: 'notice', href: p.url, text, sub: String(p.page ?? '').trim(), from: '[Facebook]', w: .48, c: 'sev1', icon: 'flag', ...event(p) };
}
const one = (url, w, en) => `https://www.facebook.com/plugins/post.php?${new URLSearchParams({ href: url, show_text: 'true', width: w, locale: en ? 'en_GB' : 'el_GR' })}`;
export const Fb = {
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
  // the news panel is pulled taller or shorter: up from its head on a phone, where it stands at the bottom, down from its lower edge on a wide screen
  pull(X, app) {
    const box = app.root.querySelector('.feedbox'), head = box.querySelector('.feedhead'), grip = X('div', { class: 'grip', 'aria-hidden': 'true' }); box.append(grip);
    const low = () => innerWidth <= 760, size = h => { box.classList.toggle('sized', h > 0); if (h > 0) box.style.setProperty('--fh', Math.round(h) + 'px'); };
    const keep = h => { try { h > 0 ? localStorage.setItem('lb.feedh', Math.round(h)) : localStorage.removeItem('lb.feedh'); } catch {} };
    try { size(+localStorage.getItem('lb.feedh') || 0); } catch {}
    const tall = () => app.feedOpen && app.feedEl.isConnected ? app.feedEl.offsetHeight : 0;
    const cap = () => { const r = box.getBoundingClientRect(), s = app.root.querySelector('.steer')?.getBoundingClientRect(); return tall() + (low() ? r.top - 74 : (s?.height ? s.top : innerHeight) - 12 - r.bottom); };
    let from = null, moved = false, h = 0, top = 0;
    const down = e => { moved = false; if (e.button || app.open === 'feed') return; from = { id: e.pointerId, y: e.clientY, t: e.timeStamp, h: tall(), ly: e.clientY, lt: e.timeStamp, v: 0 }; };
    const move = e => {
      if (!from || e.pointerId !== from.id) return;
      const way = low() ? 1 : -1, d = (from.y - e.clientY) * way; if (!moved && Math.abs(d) < 7) return;
      if (!moved) { if (!app.feedOpen) { if (d < 0) return; app.foldFeed(); } moved = true; e.currentTarget.setPointerCapture(e.pointerId); box.classList.add('held'); top = cap(); }
      const dt = e.timeStamp - from.lt; if (dt > 0) { from.v = .5 * from.v + .5 * (from.ly - e.clientY) * way / dt; from.ly = e.clientY; from.lt = e.timeStamp; }
      h = Math.max(1, Math.min(top, from.h + d)); size(h);
    };
    const drop = e => {
      if (!from) return; const v = e.timeStamp - from.lt > 90 ? 0 : from.v, was = from.h; from = null; box.classList.remove('held'); if (!moved) return;
      if (v > .7 || h > top * .9) h = top; // a quick pull opens all of it, a quick push goes back one step
      else if (v < -.7) h = was > innerHeight * .4 ? innerHeight * .24 : 0;
      if (h < 70) { h = 0; if (app.feedOpen) app.foldFeed(); }
      size(h); keep(h);
    };
    for (const el of [head, grip]) {
      el.addEventListener('pointerdown', e => { if (el === grip || low()) down(e); }); el.addEventListener('pointermove', move); el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop);
    }
    head.addEventListener('click', e => { if (moved) { moved = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    grip.addEventListener('click', () => { if (!moved && low()) app.foldFeed(); moved = false; });
  },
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
    if (ui.open !== 'feed') ui.toggle('feed'); else ui.renderFeed();
  },
  about: (X, en) => [X('div', { class: 'dh' }, X('h2', {}, en ? 'Privacy' : 'Απόρρητο')), X('p', { class: 'credits' }, en ? 'Posts and pages of Facebook are loaded only if you agree. Facebook then receives your IP address and details of your browser and may use cookies, under its own ' : 'Αναρτήσεις και σελίδες του Facebook φορτώνουν μόνο αν συμφωνήσεις. Τότε το Facebook παίρνει τη διεύθυνση IP και στοιχεία του browser σου και μπορεί να χρησιμοποιήσει cookies, με τη δική του ', X('a', { href: 'https://www.facebook.com/privacy/policy/', target: '_blank', rel: 'noopener noreferrer' }, en ? 'privacy policy' : 'πολιτική απορρήτου'), en ? '. You can take it back under each post. Visits are counted with GoatCounter. Your settings stay in your browser.' : '. Το αλλάζεις κάτω από κάθε ανάρτηση. Οι επισκέψεις μετριούνται με το GoatCounter. Οι ρυθμίσεις σου μένουν στον browser σου.')],
  left() { if (at?.post) at = null; },
  posts(now, again) {
    if (!posts) { posts = []; fetch('./city/posts.json', { cache: 'no-cache' }).then(r => r.json()).then(j => { posts = j.map(row).filter(Boolean); if (posts.length) again(); }).catch(e => console.warn('city/posts.json', e)); }
    return posts.filter(p => p.t <= now && (p.end ? now < p.end : now - p.t < 45 * 864e5));
  },
  // a small card over the building where something will take place; a press opens it
  pins({ X, en, app, rig, at: place, frames }) {
    const all = new Map(), tz = 'Asia/Nicosia', lang = en ? 'en-GB' : 'el-GR', fmt = (t, o) => new Date(t).toLocaleString(lang, { timeZone: tz, ...o }), day = t => Math.floor((t + off(t)) / 864e5);
    const when = (p, now) => { const d = day(p.start) - day(now), h = fmt(p.start, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); return now >= p.start && now < p.start + 4 * 36e5 ? (en ? 'Now' : 'Τώρα') : d === 0 ? `${en ? 'Today' : 'Σήμερα'} ${h}` : d === 1 ? `${en ? 'Tomorrow' : 'Αύριο'} ${h}` : `${fmt(p.start, { weekday: 'short', day: 'numeric', month: 'short' })}, ${h}`; };
    const fold = but => { for (const [p, e] of all) if (p !== but) { e.classList.remove('open'); e.firstChild.setAttribute('aria-expanded', 'false'); } };
    const make = p => {
      const time = X('b', {}), head = X('button', { type: 'button', 'aria-expanded': 'false', onclick: () => { const on = !el.classList.contains('open'); fold(); el.classList.toggle('open', on); head.setAttribute('aria-expanded', String(on)); } }, X('span', {}, p.short), time);
      const el = X('div', { class: 'evpin', hidden: true }, head, X('div', { class: 'evmore' }, X('p', {}, fmt(p.start, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })), p.where ? X('p', {}, p.where) : null, p.info ? X('p', { class: 'info' }, p.info) : null, p.sub ? X('p', { class: 'quiet' }, p.sub) : null, X('a', { href: p.href, target: '_blank', rel: 'noopener noreferrer' }, en ? 'On Facebook ↗' : 'Στο Facebook ↗')), X('i', {}), X('u', {}));
      el.time = time; document.getElementById('ui').prepend(el); all.set(p, el); return el;
    };
    this.show = p => { const el = all.get(p) ?? make(p); fold(p); el.classList.add('open'); el.firstChild.setAttribute('aria-expanded', 'true'); if (rig.walk) return; { const a = rig.goal.az * Math.PI / 180, d = 18; rig.flyTo({ x: p.x + Math.sin(a) * d, z: p.z - Math.cos(a) * d, dist: 420, tilt: 48 }, 2); } };
    addEventListener('keydown', e => { if (e.key === 'Escape') fold(); });
    let next = 0, list = [];
    frames.push(() => {
      const n = performance.now();
      if (n > next) { next = n + 1000; const now = app.clock.now(); list = app.clock.isLive ? (posts ?? []).filter(p => p.start && p.t <= now && now < p.end) : []; for (const [p, el] of all) if (!list.includes(p)) { el.remove(); all.delete(p); } for (const p of list) { const el = all.get(p) ?? make(p), t = when(p, now); if (el.time.textContent !== t) el.time.textContent = t; el.classList.toggle('now', now >= p.start && now < p.start + 4 * 36e5); } }
      const seen = [];
      for (const p of list) {
        const el = all.get(p); if (!el) continue; const w = rig.walk, far = w ? Math.hypot(w.x - p.x, w.z - p.z) > 220 : rig.pose.dist > 9000, s = far || document.body.classList.contains('playing') ? null : place(p.x, p.z, w ? Math.min(p.up, 8) : p.up);
        el.hidden = !s; if (s) { el.style.transform = `translate(${s[0].toFixed(1)}px,${s[1].toFixed(1)}px) translate(-50%,-100%)`; seen.push({ el, x: s[0], y: s[1] }); }
      }
      // two that would cover each other: the one farther back stands on a longer stem
      for (const a of seen) { a.w = a.el.offsetWidth / 2; a.h = a.el.offsetHeight - (a.el.stem ?? 0); }
      // at the edge of the screen the card moves in, and its arrow stays at the place
      for (const a of seen) { const on = a.x > 0 && a.x < innerWidth, dx = on ? Math.round(Math.max(-a.w + 12, Math.min(a.w - 12, Math.max(0, 8 + a.w - a.x) - Math.max(0, a.x + a.w + 8 - innerWidth)))) : 0; if ((a.el.dx ?? 0) !== dx) { a.el.dx = dx; a.el.style.setProperty('--dx', dx + 'px'); } a.x += dx; }
      seen.sort((a, b) => b.y - a.y); const put = [];
      for (const a of seen) { let up = 0; for (let k = 0; k < put.length; k++) for (const b of put) if (Math.abs(a.x - b.x) < a.w + b.w + 4 && a.y - up > b.top - 4 && a.y - up - a.h < b.bottom + 4) up = a.y - b.top + 5; up = Math.round(Math.max(0, up)); if ((a.el.stem ?? 0) !== up) { a.el.stem = up; a.el.lastChild.style.height = up + 'px'; } if (seen.length > 1) put.push({ x: a.x, w: a.w, bottom: a.y - up, top: a.y - up - a.h }); }
    });
  },
  render(ui, X, en) {
    const box = ui.feedEl, key = at && !yes ? 'ask ' + at.url : at?.post ? at.url : failed ? 'failed' : !pages ? 'wait' : at ? at.url : 'list';
    if (box.firstChild?.fb === key) return;
    const put = (...rows) => { box.replaceChildren(...rows); box.firstChild.fb = key; box.scrollTop = 0; };
    const go = p => { at = p; if (p && ui.open !== 'feed') ui.toggle('feed'); else ui.renderFeed(); };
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
      fetch('./city/facebook.json').then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(j => { pages = j; }, () => { failed = true; }).then(() => ui.renderFeed());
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
