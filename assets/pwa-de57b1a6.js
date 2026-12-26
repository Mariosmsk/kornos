// © 2026 Marios S. Kyriakou. All rights reserved.
// The map as an app on the phone, and its messages when it is closed (sw.js, worker/push.js)
const SERVER = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://localhost:8787/push' : 'https://kornos-kouza.mariosmsk.workers.dev/push';
const KINDS = [['weather', 'Severe weather and lightning'], ['fire', 'Fires nearby'], ['air', 'Aircraft passing over the village'], ['notice', ['Ανακοινώσεις του χωριού', 'Announcements of the village']]];
const get = (k, d) => { try { return JSON.parse(localStorage.getItem('lb.' + k) ?? 'null') ?? d; } catch { return d; } }, put = (k, v) => { try { localStorage.setItem('lb.' + k, JSON.stringify(v)); } catch { /* private window */ } };
const iPhone = /iPhone|iPad|iPod/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1, phone = iPhone || /Android/.test(navigator.userAgent);
const asApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const can = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const lang = () => document.documentElement.lang.startsWith('en') ? 'en' : 'el';
const key = s => Uint8Array.from(atob(s.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
let app, ask = null, busy = false, looking = 0;
const again = () => { if (app?.open === 'settings') app.renderSettings(); Pwa.badge(); Pwa.bell(); };
addEventListener('beforeinstallprompt', e => { ask = e; again(); });
addEventListener('appinstalled', () => { ask = null; again(); });

// how far an aircraft is from the village now (m), how near its straight way passes (m), and in how many seconds (below 0: it has passed)
const HOME = [34.9226, 33.393];
function where(e, now) {
  const a = (e.heading ?? 0) * Math.PI / 180, v = e.speed || 1, go = v * Math.max(0, now - e.t) / 1e3;
  const x = (HOME[1] - e.lon) * 111320 * Math.cos(HOME[0] * Math.PI / 180) - Math.sin(a) * go, y = (HOME[0] - e.lat) * 111320 - Math.cos(a) * go;
  return { dist: Math.hypot(x, y), miss: Math.abs(x * Math.cos(a) - y * Math.sin(a)), eta: (x * Math.sin(a) + y * Math.cos(a)) / v };
}

async function tell(method, body) {
  const r = await fetch(SERVER, { method, body: body && JSON.stringify(body), headers: body ? { 'content-type': 'application/json' } : {}, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw Error(String(r.status));
  return r;
}

// the name of the main file changes with every new edition of the map
const MAIN = /assets\/index-[0-9a-f]{8}\.js/, mine = MAIN.exec(document.querySelector('script[type=module][src]')?.src ?? '')?.[0];
let checked = Date.now(), later = '';

export const Pwa = {
  // the announcements are on until somebody turns them off themselves ('chose')
  want: { weather: true, fire: true, air: false, ...get('want', {}), notice: get('chose', false) ? get('want', {}).notice !== false : true },
  // the address of this phone, and the language it was told
  told: get('pushed', null),
  get on() { return can && !!this.told && Notification.permission === 'granted'; },
  // the open page tells of aircraft too, unless this phone asked for messages without them
  air() { return !this.on || this.want.air; },
  async start(a) {
    app = a; this.badge(); this.bell();
    document.addEventListener('visibilitychange', () => this.fresh()); setInterval(() => this.fresh(), 6e5);
    const here = new URL(location.href), wanted = here.searchParams.get('open');
    if (wanted) { here.searchParams.delete('open'); const title = here.searchParams.get('title'), told = +here.searchParams.get('told'), spot = here.searchParams.get('spot'); here.searchParams.delete('spot'); here.searchParams.delete('title'); here.searchParams.delete('told'); history.replaceState(null, '', here); this.show(wanted, title, told, spot); }
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.addEventListener('message', e => { if (e.data?.open) this.show(e.data.open, e.data.title, e.data.told, e.data.spot); });
    try {
      const r = await navigator.serviceWorker.register('./sw.js');
      // browsers change the address now and then
      if (this.on && ((await r.pushManager.getSubscription())?.endpoint !== this.told.endpoint || this.told.lang !== lang())) await this.join();
    } catch { /* the next visit tries again */ }
  },
  // what a message was about. The map may still be loading, or have slept in the background with old positions: wait for new ones
  async show(id, title, told, spot) {
    if (id.startsWith('notice:')) return this.notice(id.slice(7));
    let since = 0; const turn = ++looking, sel = app.sel, air = id.startsWith('aircraft:');
    for (let end = Date.now() + 3e4; Date.now() < end; await new Promise(r => setTimeout(r, 300))) {
      if (turn !== looking || app.sel !== sel) return; // another message, or they chose something themselves
      if (document.querySelector('.boot:not(.out)')) { end = Date.now() + 3e4; continue; }
      const e = app.live.entities.get(id);
      if (e && app.live.now() - e.t < 12e4) {
        const p = air && where(e, app.live.now());
        // the camera does not go further than the map: from there on it stays over the village
        app.select({ t: 'entity', id }, !p || p.dist < 24e3);
        if (p) this.card(e.label, p, told);
        return;
      }
      if (app.live.events.has(id)) return app.select({ t: 'event', id }, true);
      // a fire that is not in the list any more, or not yet: the message itself says where it was
      const at = /^firms:/.test(id) && /^\d+(\.\d+)?,\d+(\.\d+)?$/.test(spot ?? '') ? spot.split(',').map(Number) : null;
      if (at && Date.now() - (since ||= Date.now()) > 8e3) {
        const t = told || Date.now(), here = at[0] > 34.8417 && at[0] < 35.0035 && at[1] > 33.2944 && at[1] < 33.4916;
        app.live.events.set(id, { id, kind: 'wildfire', source: 'firms', basis: 'observed', title: (title || (lang() === 'en' ? 'Possible fire' : 'Πιθανή φωτιά')).replace(/^🔥\s*/, ''), t, start: t, severity: 2, url: 'https://firms.modaps.eosdis.nasa.gov/map/', props: { at }, ...here && { lat: at[0], lon: at[1] } });
        return app.select({ t: 'event', id }, true);
      }
    }
    if (air) this.card(/^✈ (.{1,60}?)(?::| is over | will pass )/.exec(title ?? '')?.[1], null, told);
  },
  // an announcement of city/posts.json; its id is made as in worker/watch.js (notices)
  async notice(id) {
    const brief = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return (h >>> 0).toString(36); };
    try {
      const p = (await (await fetch('./city/posts.json', { cache: 'no-cache' })).json()).find(p => brief(p.url ?? p.title.trim()) === id); if (!p) return;
      for (let end = Date.now() + 6e4; document.querySelector('.boot:not(.out)') && Date.now() < end;) await new Promise(r => setTimeout(r, 300));
      const el = (t, c, ...k) => { const n = document.createElement(t); if (c) n.className = c; n.append(...k); return n; }, link = /^https:\/\//.test(p.url ?? ''), go = el(link ? 'a' : 'div', 'go', el('span', '', el('b', '', p.title), el('em', '', `${p.page ?? ''}${link ? ' · Facebook ↗' : ''}`))), no = el('button', 'no', '×'), box = el('div', 'hu asis', go, no);
      if (link) { go.href = p.url; go.target = '_blank'; go.rel = 'noopener noreferrer'; }
      no.type = 'button'; no.setAttribute('aria-label', lang() === 'en' ? 'Close' : 'Κλείσιμο'); no.onclick = () => box.remove(); app.headsUp.box.replaceChildren(box);
    } catch { /* it is in the list too */ }
  },
  // is it coming, over the village, or gone? p: where it is now, null when it is not seen any more
  card(who, p, told) {
    const en = lang() === 'en', ago = told > 0 ? (Date.now() - told) / 1e3 : 0, name = who || (en ? 'The aircraft' : 'Το αεροπλάνο');
    const min = s => { const n = Math.max(1, Math.round(s / 60)); return en ? `${n} min` : `${n} λεπτ${n === 1 ? 'ό' : 'ά'}`; };
    const km = p && Math.round(p.dist / 1e3), far = p ? en ? `Now ${km} km away` : `Τώρα είναι ${km} χλμ. μακριά` : en ? 'It is no longer on the map' : 'Δεν φαίνεται πια στον χάρτη';
    const [a, b] = p && p.dist < 2500 ? [en ? `${name} is over Kornos now` : `${name}: πάνω από τον Κόρνο τώρα`, '']
      : p && p.eta > 0 && p.miss < 3000 ? [en ? `${name} will pass over Kornos` : `${name}: θα περάσει πάνω από τον Κόρνο`, en ? `In about ${min(p.eta)}` : `Σε περίπου ${min(p.eta)}`]
      : p && p.eta <= 0 && p.miss < 5000 ? [en ? `${name} has already passed over Kornos` : `${name}: πέρασε ήδη πάνω από τον Κόρνο`, `${en ? `About ${min(-p.eta)} ago` : `Πριν από περίπου ${min(-p.eta)}`} · ${far}`]
      // messages come up to 5 minutes before it passes; it has turned since, or is out of sight
      : ago > 360 ? [en ? `${name} must have passed already` : `${name}: λογικά πέρασε ήδη από τον Κόρνο`, `${en ? `The message came ${min(ago)} ago` : `Η ειδοποίηση ήρθε πριν από ${min(ago)}`} · ${far}`]
      : [en ? `${name} is not over Kornos now` : `${name}: δεν είναι πάνω από τον Κόρνο τώρα`, far];
    const el = (t, c, ...k) => { const n = document.createElement(t); if (c) n.className = c; n.append(...k); return n; };
    const no = el('button', 'no', '×'), box = el('div', 'hu asis', el('div', 'go', el('i', '', '✈'), el('span', '', el('b', '', a), el('em', '', b))), no);
    no.setAttribute('aria-label', en ? 'Close' : 'Κλείσιμο'); no.onclick = () => box.remove();
    app.headsUp.box.replaceChildren(box); setTimeout(() => box.remove(), 4e4);
  },
  // a map that stayed open, or slept in the background: is there a newer one? Not more often than every 10 minutes
  async fresh() {
    if (!mine || document.hidden || Date.now() - checked < 59e4) return;
    checked = Date.now();
    try {
      const r = await fetch('./', { cache: 'no-store', signal: AbortSignal.timeout(15000) }), now = r.ok && MAIN.exec(await r.text())?.[0];
      if (now && now !== mine && now !== later) this.renew(now);
    } catch { /* no network: the next time */ }
  },
  // it never loads again by itself: they may be driving or looking for jars
  renew(now) {
    const en = lang() === 'en', el = (t, c, ...k) => { const n = document.createElement(t); if (c) n.className = c; n.append(...k); return n; };
    const go = el('button', 'go', el('i', '', '↻'), el('span', '', el('b', '', en ? 'There is a new version of the map' : 'Υπάρχει νέα έκδοση του χάρτη'), el('em', '', en ? 'Tap to update' : 'Πάτησε για ενημέρωση')));
    const no = el('button', 'no', '×'), box = el('div', 'hu asis', go, no);
    go.type = no.type = 'button'; go.onclick = () => location.reload();
    no.setAttribute('aria-label', en ? 'Close' : 'Κλείσιμο'); no.onclick = () => { later = now; box.remove(); };
    app.headsUp.box.replaceChildren(box);
  },
  async join() {
    const r = await navigator.serviceWorker.ready;
    let sub = await r.pushManager.getSubscription();
    if (!sub || !this.told) {
      const { key: k } = await (await tell('GET')).json(), ours = key(k), has = sub?.options?.applicationServerKey;
      if (sub && has && String(new Uint8Array(has)) !== String(ours)) { await sub.unsubscribe(); sub = null; }
      sub ??= await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: ours });
    }
    await tell('POST', { sub: sub.toJSON(), want: this.want, lang: lang() });
    put('want', this.want); put('pushed', this.told = { endpoint: sub.endpoint, lang: lang() });
  },
  async leave() {
    const old = this.told; put('pushed', this.told = null);
    if (!old) return;
    // without its address the server finds out by itself at the next message
    await Promise.allSettled([tell('DELETE', { endpoint: old.endpoint }), navigator.serviceWorker.ready.then(r => r.pushManager.getSubscription()).then(s => s?.unsubscribe())]);
  },
  async turn(on) {
    if (busy) return again(); busy = true;
    try {
      if (!on) { app.notify = false; put('notify', false); await this.leave(); return; }
      if (!('Notification' in window)) return;
      if (Notification.permission !== 'granted' && await Notification.requestPermission() !== 'granted') { app.say(app.Y('Notifications are blocked for this site. Allow them in the settings of the browser.')); return; }
      let ok = !phone; // an open page on a computer can tell by itself
      if (can) try { await this.join(); ok = true; } catch { app.say(app.Y('Notifications could not be turned on. Try again later.')); }
      put('notify', app.notify = ok);
    } finally { busy = false; again(); }
  },
  async pick(k, on) {
    const old = this.want; this.want = { ...old, [k]: on };
    try { await this.join(); put('want', this.want); if (k === 'notice') put('chose', true); } catch { this.want = old; app.say(app.Y('That was not saved. Try again later.')); again(); }
  },
  async offer() {
    const e = ask;
    if (e) { ask = null; e.prompt(); await e.userChoice; return again(); }
    if (app.open !== 'settings') app.toggle('settings');
    document.querySelector('.drawer .pwahow')?.scrollIntoView({ block: 'center' });
  },
  // the button beside the title: on phones only, where the map can be installed and is not yet
  badge() {
    const at = document.querySelector('.mast'), old = at?.querySelector('.getapp'), show = phone && !asApp() && (ask || iPhone || !('onbeforeinstallprompt' in window));
    if (!at || !!old === !!show) return;
    if (old) return old.remove();
    const b = document.createElement('button'); b.type = 'button'; b.className = 'getapp'; b.textContent = lang() === 'en' ? 'Install app' : 'Εγκατάσταση'; b.title = lang() === 'en' ? 'Put the map on your phone as an app' : 'Βάλε τον χάρτη στο κινητό σαν εφαρμογή'; b.onclick = () => this.offer();
    at.append(b);
  },
  get active() { return this.on || !!app?.notify && (!can || !phone); },
  // the bell beside the head of the news list: with its name until they are on, then only the bell
  bell() {
    const box = app?.root.querySelector('.feedbox'); if (!box) return;
    const en = lang() === 'en', on = this.active; let b = box.querySelector('.bell');
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'bell'; b.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.500 7 2.500 8h-17c0-1 2.500-2 2.500-8zM10 20.500a2.200 2.200 0 0 0 4 0"/></svg><span></span>'; b.onclick = () => this.ring(); box.querySelector('.feedhead').after(b); }
    b.classList.toggle('on', on); b.lastChild.textContent = on ? '' : en ? 'Notifications' : 'Ειδοποιήσεις';
    b.title = on ? en ? 'Notifications are on. Choose which' : 'Οι ειδοποιήσεις είναι ανοικτές. Διάλεξε ποιες' : en ? 'Turn notifications on' : 'Άνοιξε τις ειδοποιήσεις'; b.setAttribute('aria-label', b.title);
  },
  ring() {
    if (app.open !== 'settings') app.toggle('settings');
    document.querySelector('.drawer .pwanote, .drawer .pwahow')?.scrollIntoView({ block: 'nearest' });
    if (!this.active && 'Notification' in window) this.turn(true);
  },
  install(X) {
    if (asApp()) return [];
    const how = ask ? X('p', { class: 'acts' }, X('button', { class: 'pri', onclick: () => this.offer() }, 'Install the app'))
      : iPhone ? X('p', { class: 'quiet pwahow' }, 'On iPhone: press Share, then Add to Home Screen, and open the map from its new icon. Notifications work only from there.')
      : phone ? X('p', { class: 'quiet pwahow' }, 'In the menu of the browser choose Install app or Add to Home screen.') : null;
    return how ? [X('div', { class: 'dh' }, X('h2', {}, 'App on your phone')), how] : [];
  },
  settings(a, X, Y) {
    app = a; a.Y = Y;
    const en = lang() === 'en', first = iPhone && !('Notification' in window), app1 = this.install(X), out = first ? [...app1] : [], on = this.on || !can && a.notify || can && !phone && a.notify;
    const cards = [X('div', { class: 'dh' }, X('h2', {}, en ? 'Announcements' : 'Ανακοινώσεις')), a.sw(en ? 'Show them on the map' : 'Να φαίνονται στον χάρτη', get('pins', true), e => { put('pins', e); dispatchEvent(new Event('lb:pins')); }), X('p', { class: 'quiet' }, en ? 'The red cards over the buildings. They always stay in the list of what is happening now.' : 'Οι κόκκινες κάρτες πάνω από τα κτίρια. Στη λίστα «Τι γίνεται τώρα» μένουν πάντα.')];
    if (!('Notification' in window)) return [...out, ...cards, ...first ? [] : app1];
    out.push(X('div', { class: 'dh pwanote' }, X('h2', {}, 'Notifications')), a.sw(on ? en ? 'On' : 'Ενεργές' : en ? 'Turn on' : 'Ενεργοποίηση', on, e => this.turn(e)));
    if (this.on) out.push(...KINDS.map(([k, name]) => { const l = a.sw(Array.isArray(name) ? name[+en] : name, this.want[k], e => this.pick(k, e)); l.classList.add('sub'); return l; }));
    out.push(X('p', { class: Notification.permission === 'denied' ? 'quiet pwano' : 'quiet' }, Notification.permission === 'denied' ? 'Notifications are blocked for this site. Allow them in the settings of the browser.' : this.on ? 'They come also when the map is closed. Aircraft: up to 3 an hour, not from 10 at night to 7 in the morning. For emergencies follow the official channels and 112.'
      : on ? 'Notifications cover severe weather, emergency alerts and major disruptions while this tab is open.' : en ? 'Severe weather, fires, announcements of the village and, if you like, aircraft. They come also when the map is closed.' : 'Έντονος καιρός, φωτιές, ανακοινώσεις του χωριού και, αν θέλεις, αεροπλάνα. Έρχονται και με κλειστό τον χάρτη.'));
    return [...out, ...cards, ...app1];
  },
};
