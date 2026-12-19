// © 2026 Marios S. Kyriakou. All rights reserved.
// The map as an app on the phone, and its messages when it is closed (sw.js, worker/push.js)
const SERVER = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://localhost:8787/push' : 'https://kornos-kouza.mariosmsk.workers.dev/push';
const KINDS = [['weather', 'Severe weather and lightning'], ['fire', 'Fires nearby'], ['air', 'Aircraft passing over the village']];
const get = (k, d) => { try { return JSON.parse(localStorage.getItem('lb.' + k) ?? 'null') ?? d; } catch { return d; } }, put = (k, v) => { try { localStorage.setItem('lb.' + k, JSON.stringify(v)); } catch { /* private window */ } };
const iPhone = /iPhone|iPad|iPod/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1, phone = iPhone || /Android/.test(navigator.userAgent);
const asApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const can = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const lang = () => document.documentElement.lang.startsWith('en') ? 'en' : 'el';
const key = s => Uint8Array.from(atob(s.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
let app, ask = null, busy = false;
const again = () => { if (app?.open === 'settings') app.renderSettings(); Pwa.badge(); };
addEventListener('beforeinstallprompt', e => { ask = e; again(); });
addEventListener('appinstalled', () => { ask = null; again(); });

async function tell(method, body) {
  const r = await fetch(SERVER, { method, body: body && JSON.stringify(body), headers: body ? { 'content-type': 'application/json' } : {}, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw Error(String(r.status));
  return r;
}

export const Pwa = {
  want: { weather: true, fire: true, air: false, ...get('want', {}) },
  // the address of this phone, and the language it was told
  told: get('pushed', null),
  get on() { return can && !!this.told && Notification.permission === 'granted'; },
  // the open page tells of aircraft too, unless this phone asked for messages without them
  air() { return !this.on || this.want.air; },
  async start(a) {
    app = a; this.badge();
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.addEventListener('message', e => { const id = e.data?.open; if (id && app.live.entities.has(id)) app.select({ t: 'entity', id }, true); else if (id && app.live.events.has(id)) app.select({ t: 'event', id }, true); });
    try {
      const r = await navigator.serviceWorker.register('./sw.js');
      // browsers change the address now and then
      if (this.on && ((await r.pushManager.getSubscription())?.endpoint !== this.told.endpoint || this.told.lang !== lang())) await this.join();
    } catch { /* the next visit tries again */ }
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
    put('pushed', this.told = { endpoint: sub.endpoint, lang: lang() });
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
    try { await this.join(); put('want', this.want); } catch { this.want = old; app.say(app.Y('That was not saved. Try again later.')); again(); }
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
  install(X) {
    if (asApp()) return [];
    const how = ask ? X('p', { class: 'acts' }, X('button', { class: 'pri', onclick: () => this.offer() }, 'Install the app'))
      : iPhone ? X('p', { class: 'quiet pwahow' }, 'On iPhone: press Share, then Add to Home Screen, and open the map from its new icon. Notifications work only from there.')
      : phone ? X('p', { class: 'quiet pwahow' }, 'In the menu of the browser choose Install app or Add to Home screen.') : null;
    return how ? [X('div', { class: 'dh' }, X('h2', {}, 'App on your phone')), how] : [];
  },
  settings(a, X, Y) {
    app = a; a.Y = Y;
    const out = this.install(X), on = this.on || !can && a.notify || can && !phone && a.notify;
    if (!('Notification' in window)) return out;
    out.push(X('div', { class: 'dh' }, X('h2', {}, 'Notifications')), a.sw('Notifications', on, e => this.turn(e)));
    if (this.on) out.push(...KINDS.map(([k, name]) => { const l = a.sw(name, this.want[k], e => this.pick(k, e)); l.classList.add('sub'); return l; }));
    out.push(X('p', { class: 'quiet' }, this.on ? 'They come also when the map is closed. Aircraft: up to 3 an hour, not from 10 at night to 7 in the morning. For emergencies follow the official channels and 112.'
      : on ? 'Notifications cover severe weather, emergency alerts and major disruptions while this tab is open.' : 'Severe weather, fires and, if you like, aircraft. They come also when the map is closed.'));
    return out;
  },
};
