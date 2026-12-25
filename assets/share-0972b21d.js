// © 2026 Marios S. Kyriakou. All rights reserved.
// Sending someone a place of the map: an announcement, a building, or any point. The link says what it was (see) and where (p), so that it still leads there when the thing itself is gone
const here = new URL(location.href), see = here.searchParams.get('see') ?? '', spot = /^(-?\d{1,2}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)$/.exec(here.searchParams.get('p') ?? '');
if (spot || see) { here.searchParams.delete('see'); here.searchParams.delete('p'); history.replaceState(null, '', here); }
const wait = ms => new Promise(r => setTimeout(r, ms)), brief = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return (h >>> 0).toString(36); };
const ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.500M7.500 7.500L12 3l4.500 4.500M5 12v7.500h14V12"/></svg>';
let o, en, pin = null, was = false, tapped = 0, free = () => false, press = () => false;
const cards = new Set(); fetch('./s/list.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : []).then(l => l.forEach(i => cards.add(i))).catch(() => {});
const t = (el, e) => en ? e : el;

export const Share = {
  // someone who comes by a link wants to see what was sent, not the greeting
  came: !!spot || !!see || here.searchParams.has('open'),
  link(params) { const u = new URL('./', document.baseURI); for (const [k, v] of Object.entries(params)) if (v) u.searchParams.set(k, v); return u.href.replaceAll('%2C', ',').replaceAll('%3A', ':').replaceAll('%7E', '~'); },
  p: (x, z) => `${o.lat(z).toFixed(6)},${o.lon(x).toFixed(6)}`,
  async send(url) { // the link alone
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    let ok = false;
    try { await navigator.clipboard.writeText(url); ok = true; } catch { const a = document.createElement('textarea'); a.value = url; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); try { ok = document.execCommand('copy'); } catch {} a.remove(); }
    o.app.say(ok ? t('Το link αντιγράφηκε. Κάνε επικόλληση όπου θέλεις να το στείλεις.', 'The link is copied. Paste it wherever you want to send it.') : t('Δεν αντιγράφηκε. Δοκίμασε ξανά.', 'It was not copied. Try again.'));
  },
  // an event that has a page of its own (s/, made by .build/cards.mjs) goes with its picture and its title
  post(p) { const id = brief(p.id); return this.send(cards.has(id) ? new URL(`s/${id}.html`, document.baseURI).href : this.link({ see: 'post~' + id, p: this.p(p.x, p.z) })); },
  // the way there with Google Maps, for a point of the map
  way(x, z, cls = '') { const a = document.createElement('a'); a.href = `https://www.google.com/maps/dir/?api=1&destination=${this.p(x, z)}`; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.className = cls; a.textContent = t('Οδηγίες στο Google Maps ↗', 'Directions on Google Maps ↗'); return a; },
  // the parts of a panel with the same under the title; nothing for what moves or has no place. A row of houses is long: to where they clicked
  ways(parts, app) {
    const s = app.sel; if (!o || !s || s.t === 'entity' && app.fleet.tracks.has(s.id)) return parts;
    let at = s.at; try { at ??= app.where(s); } catch {}
    if (!at?.every(Number.isFinite)) return parts;
    const i = parts.findIndex(e => e.tagName === 'H2') + 1 || parts.length; return [...parts.slice(0, i), this.way(...at, 'wayto'), ...parts.slice(i)];
  },
  // a click on bare ground, with nothing open that it would close: the pin. The second click of a double one is for the zoom
  tap(e) { if (was || !free() || e.detail > 1) return; clearTimeout(tapped); tapped = setTimeout(() => { if (!o.app.sel) press(e.clientX, e.clientY); }, 320); },
  // the button at the head of a panel; nothing for what moves or has no place
  btn(app) {
    const s = app.sel; if (!o || !s) return null;
    const ev = s.t === 'event' ? app.live.events.get(s.id) : null, fire = /^firms:/.test(s.id ?? '') && ev; let at = null;
    if (!fire) { if (s.t === 'entity' && app.fleet.tracks.has(s.id)) return null; try { at = app.where(s); } catch {} if (!at || !at.every(Number.isFinite)) return null; }
    const b = document.createElement('button'), name = t('Κοινοποίηση', 'Share'); b.type = 'button'; b.className = 'bigger sharer'; b.title = name; b.setAttribute('aria-label', name); b.innerHTML = ICON;
    b.onclick = () => {
      if (fire) { const q = ev.props.at ?? [ev.lat, ev.lon]; return this.send(this.link({ open: s.id, spot: q.join(), told: ev.t })); }
      const kind = s.t === 'building' && s.id ? 'house' : s.t === 'entity' || s.t === 'event' ? `${s.t}~${s.id}` : '';
      this.send(this.link({ see: kind, p: this.p(...at) }));
    };
    return b;
  },
  drop() { pin?.el.remove(); pin = null; },
  // a pin on any point of the map
  put(x, z, sent) {
    this.drop(); o.fold(); const { X } = o, at = this.p(x, z);
    const el = X('div', { class: 'evpin open spotpin', hidden: true }, X('button', { type: 'button', title: t('Κλείσιμο', 'Close'), onclick: () => this.drop() }, X('span', {}, sent ? t('📍 Το σημείο που σου έστειλαν', '📍 The point you were sent') : t('📍 Αυτό το σημείο', '📍 This point'))),
      X('div', { class: 'evmore' }, X('button', { type: 'button', class: 'evshare', onclick: () => this.send(this.link({ p: at })) }, t('Κοινοποίηση σημείου', 'Share this point')),
        this.way(x, z)), X('i', {}));
    document.getElementById('ui').prepend(el); pin = { el, x, z };
  },
  fly(x, z, panel) { const { rig } = o, a = rig.goal.az * Math.PI / 180, d = !panel ? 18 : innerWidth <= 760 ? -75 : 0; rig.flyTo({ x: x + Math.sin(a) * d, z: z - Math.cos(a) * d, dist: 420, tilt: 48 }, 2); },
  start(opts) {
    o = opts; en = o.en; const { canvas, rig, app } = o;
    free = () => !rig.walk && !o.busy() && !document.body.matches('.playing,.indoors,.kzplay,.ambient');
    press = (cx, cy) => { if (!free()) return false; const ray = rig.ray(cx, cy), g = o.city.ground(ray), at = ray.origin, house = o.city.pick(ray)?.point, q = house && (!g || at.distanceTo(house) < at.distanceTo(g)) ? house : g; if (!q || Math.hypot(q.x, q.z) > 4e4) return false; app.select(null); this.put(q.x, q.z); return true; };
    // the right button turns the map too: only a press that did not move is meant for the pin. A finger rests for half a second
    canvas.addEventListener('contextmenu', e => { e.preventDefault(); if (e.pointerType !== 'touch' && !finger && !rig.wasDrag) press(e.clientX, e.clientY); });
    addEventListener('pointerdown', () => { was = !!pin || !!app.sel || !!document.querySelector('.evpin.open'); }, true); canvas.addEventListener('dblclick', () => clearTimeout(tapped), true);
    let timer = 0, finger = 0; const off = () => clearTimeout(timer);
    canvas.addEventListener('pointerdown', e => { off(); if (e.pointerType === 'mouse') { finger = 0; return; } finger = 1; if (!e.isPrimary) return; const { clientX: x, clientY: y } = e; timer = setTimeout(() => { if (rig.wasDrag || !press(x, y)) return; rig.moved = 99; navigator.vibrate?.(15); }, 550); });
    for (const k of ['pointerup', 'pointercancel']) canvas.addEventListener(k, off);
    canvas.addEventListener('click', () => { if (!rig.wasDrag) this.drop(); }, true);
    addEventListener('keydown', e => { if (e.key === 'Escape') this.drop(); });
    o.frames.push(() => { if (!pin) return; const s = rig.walk || document.body.matches('.playing') ? null : o.at(pin.x, pin.z, 1); pin.el.hidden = !s; if (s) pin.el.style.transform = `translate(${s[0].toFixed(1)}px,${s[1].toFixed(1)}px) translate(-50%,-100%)`; });
    // the buttons of a panel stay in sight; over the text they get a ground of their own
    app.panel.addEventListener('scroll', () => app.panel.classList.toggle('slid', app.panel.scrollTop > 8), { passive: true });
    if (spot || see) this.arrive();
  },
  async arrive() {
    const { app, city } = o, x = spot && o.x(+spot[2]), z = spot && o.z(+spot[1]), near = spot && Math.hypot(x, z) < 4e4, cut = see.indexOf('~'), kind = cut < 0 ? see : see.slice(0, cut), id = cut < 0 ? '' : see.slice(cut + 1);
    while (document.querySelector('.boot:not(.out)')) await wait(150);
    await wait(300); const mine = app.sel, busy = () => app.sel !== mine; // they chose something themselves meanwhile
    if (near) this.fly(x, z, !!kind && kind !== 'post');
    if (kind === 'post') {
      for (let i = 0; i < 40; i++) { const p = o.post(q => brief(q.id) === id); if (p && Date.now() < p.end) return o.show(p); if (p || p === null) break; await wait(200); }
      app.say(t('Αυτή η εκδήλωση δεν είναι πια στον χάρτη. Εδώ είναι το σημείο της.', 'This event is no longer on the map. This is where it was.'));
    } else if (kind === 'entity' || kind === 'event') {
      for (let i = 0; i < 40 && !busy(); i++) { if ((kind === 'entity' ? app.live.entities : app.live.events).has(id)) return app.select({ t: kind, id }, !near); await wait(250); }
      if (!busy()) app.say(t('Δεν βρέθηκε πια στον χάρτη. Εδώ είναι το σημείο του.', 'It is no longer on the map. This is where it was.'));
    } else if (kind === 'house' && near) {
      const ray = o.rig.ray(0, 0).clone(); ray.origin.set(x, 3000, z); ray.direction.set(1e-7, -1, 1e-7);
      for (let i = 0; i < 40 && !busy(); i++) { const b = city.pick(ray); if (b) return app.select({ t: 'building', id: b.id, name: b.name, x: b.x, z: b.z, top: b.top, base: b.base }); await wait(250); }
    }
    if (near && !busy()) this.put(x, z, true);
  },
};
