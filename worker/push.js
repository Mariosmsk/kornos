// © 2026 Marios S. Kyriakou. All rights reserved.
// Messages to the phones that asked for them. One object keeps the phones and what was told; it looks at the sky once a minute.
//   GET    /push   { key }: our public key
//   POST   /push   { sub, want: { air, weather, fire, notice }, lang }: a phone, or what it wants now
//   DELETE /push   { endpoint }: no more messages
import { DurableObject } from 'cloudflare:workers';
import { newKeys, send, unb64 } from './webpush.js';
import { Passed } from './passed.js';
import { events, night, notices, planes, warnings } from './watch.js';
const SUBJECT = 'https://mariosmsk.github.io/kornos/', WARN = 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-cyprus';
// only the push services of the browsers: the worker must not be made to call anyone else
const HOSTS = /^(fcm\.googleapis\.com|([\w-]+\.)*push\.services\.mozilla\.com|([\w-]+\.)*push\.apple\.com|([\w-]+\.)*notify\.windows\.com)$/;
const MOST = 2000, BATCH = 40; // phones; messages at a time, as the free plan allows 50 requests
const PLANES = 3, HOUR = 36e5, AGAIN = { air: 27e5, weather: 864e5, fire: 864e5, notice: 3 * 864e5 };
const HELLO = { el: ['Οι ειδοποιήσεις άνοιξαν', 'Θα σου γράφουμε για ό,τι διάλεξες. Αλλάζει από τις Ρυθμίσεις.'], en: ['Notifications are on', 'You will hear about what you chose. Change it in the settings.'] };

export class Push extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql; this.passed = new Passed(ctx.storage);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS subs (endpoint TEXT PRIMARY KEY, p256dh TEXT, auth TEXT, lang TEXT, air INTEGER, weather INTEGER, fire INTEGER);
      CREATE TABLE IF NOT EXISTS told (id TEXT PRIMARY KEY, kind TEXT, t INTEGER, until INTEGER);
      CREATE TABLE IF NOT EXISTS queue (n INTEGER PRIMARY KEY, endpoint TEXT, note TEXT, until INTEGER, tries INTEGER);`);
    // the announcements came later: on for everybody, once; after that it is as each one chooses
    if (!this.all("SELECT 1 FROM pragma_table_info('subs') WHERE name = 'notice'").length) this.sql.exec('ALTER TABLE subs ADD COLUMN notice INTEGER DEFAULT 1');
    if (!this.all("SELECT 1 FROM told WHERE id = 'all:notice'").length) { this.sql.exec('UPDATE subs SET notice = 1'); this.sql.exec("INSERT INTO told VALUES ('all:notice', 'mark', 0, 9000000000000000)"); }
  }
  all(q, ...a) { return this.sql.exec(q, ...a).toArray(); }
  async keys() {
    return this.ctx.blockConcurrencyWhile(async () => {
      let k = await this.ctx.storage.get('keys');
      if (!k) await this.ctx.storage.put('keys', k = await newKeys());
      return k;
    });
  }
  async key() { return (await this.keys()).pub; }
  async add({ endpoint, p256dh, auth, lang, want }) {
    const old = this.all('SELECT 1 FROM subs WHERE endpoint = ?', endpoint).length;
    if (!old && this.all('SELECT COUNT(*) AS n FROM subs')[0].n >= MOST) return false;
    this.sql.exec('INSERT OR REPLACE INTO subs (endpoint, p256dh, auth, lang, air, weather, fire, notice) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', endpoint, p256dh, auth, lang, +want.air, +want.weather, +want.fire, +want.notice);
    if (!old) { const [title, body] = HELLO[lang]; this.put(endpoint, { title, body, tag: 'hello' }, Date.now() + HOUR); await this.ctx.storage.setAlarm(Date.now()); }
    return true;
  }
  drop(endpoint) { this.sql.exec('DELETE FROM subs WHERE endpoint = ?', endpoint); this.sql.exec('DELETE FROM queue WHERE endpoint = ?', endpoint); }
  put(endpoint, note, until, tries = 0) { this.sql.exec('INSERT INTO queue (endpoint, note, until, tries) VALUES (?, ?, ?, ?)', endpoint, JSON.stringify(note), Math.round(until), tries); }

  // every minute
  async tick() {
    const now = Date.now(), asks = this.all('SELECT SUM(air) AS air, SUM(weather) AS weather, SUM(fire) AS fire, SUM(notice) AS notice FROM subs')[0];
    this.sql.exec('DELETE FROM told WHERE until < ?', now);
    const quiet = night(now), air = asks.air > 0 && !quiet, notes = [];
    {
      const five = Math.floor(now / 6e4) % 5 === 0;
      const [d, xml] = await Promise.all([
        fetch(this.env.LIVE, { signal: AbortSignal.timeout(25_000) }).then(r => r.ok ? r.json() : null).catch(() => null), // always: what passes is written down (passed.js)
        five && asks.weather > 0 ? fetch(WARN, { signal: AbortSignal.timeout(15_000) }).then(r => r.ok ? r.text() : '').catch(() => '') : '',
      ]);
      if (d) {
        await this.passed.look(Array.isArray(d.up) ? d.up : [], Date.now()).catch(e => console.warn('passed', e));
        if (air) {
          const { out, aim } = planes(d.up ?? [], Date.now(), new Set(await this.ctx.storage.get('aim') ?? []));
          await this.ctx.storage.put('aim', [...aim]);
          notes.push(...out);
        }
        // the fires and the lightning change slowly: without aircraft to look for, every five minutes is enough
        if (air || five && (asks.weather > 0 || asks.fire > 0)) notes.push(...events(d.ev ?? [], now));
      }
      if (xml) notes.push(...warnings(xml, now));
    }
    // not at night: they are told in the morning, if it is still their day
    if (asks.notice > 0 && !quiet) {
      const posts = await fetch(`${this.env.POSTS}?t=${Math.floor(now / 6e4)}`, { signal: AbortSignal.timeout(15_000) }).then(r => r.ok ? r.json() : null).catch(() => null);
      notes.push(...notices(posts, now));
    }
    let left = PLANES - this.all("SELECT COUNT(*) AS n FROM told WHERE kind = 'air' AND t > ?", now - HOUR)[0].n;
    for (const n of notes) {
      if (this.all('SELECT 1 FROM told WHERE id = ?', n.id).length || n.kind === 'air' && left-- <= 0) continue;
      // told once and for all phones: what was not asked for now is not told later either
      this.sql.exec('INSERT INTO told VALUES (?, ?, ?, ?)', n.id, n.kind, now, now + Math.max(AGAIN[n.kind], HOUR));
      const to = this.all(`SELECT endpoint, lang FROM subs WHERE ${n.kind} = 1`); console.log('told', n.id, 'to', to.length, 'phones');
      for (const s of to) { const [title, body] = n[s.lang]; this.put(s.endpoint, { title, body, tag: n.id, spot: n.spot }, n.until); }
    }
    await this.drain();
  }
  async day() { return this.passed.today(); }
  async alarm() { await this.drain(); }
  async drain() {
    const now = Date.now(), keys = await this.keys();
    this.sql.exec('DELETE FROM queue WHERE until < ?', now);
    // taken off before they are sent, so that none goes twice
    const rows = this.all('DELETE FROM queue WHERE n IN (SELECT n FROM queue ORDER BY n LIMIT ?) RETURNING *', BATCH);
    let again = false;
    await Promise.all(rows.map(async q => {
      const sub = this.all('SELECT * FROM subs WHERE endpoint = ?', q.endpoint)[0];
      if (!sub) return;
      const status = await send(sub, JSON.parse(q.note), { keys, subject: SUBJECT, ttl: (q.until - now) / 1e3 }).catch(() => 0);
      if (status === 404 || status === 410) this.drop(q.endpoint);
      else if (status === 0 || status === 429 || status >= 500) { if (q.tries < 2) { this.put(q.endpoint, JSON.parse(q.note), q.until, q.tries + 1); again = true; } }
      else if (status >= 300) console.warn('push', new URL(q.endpoint).host, status);
    }));
    if (this.all('SELECT 1 FROM queue LIMIT 1').length) await this.ctx.storage.setAlarm(Date.now() + (again ? 20_000 : 500));
  }
}

const is = (s, n) => { try { return typeof s === 'string' && unb64(s).length === n; } catch { return false; } };
export async function push(req, env, say, head) {
  const it = env.PUSH.get(env.PUSH.idFromName('kornos'));
  if (req.method === 'GET') return Response.json({ key: await it.key() }, { headers: head });
  const { success } = await env.LIMIT.limit({ key: 'push ' + (req.headers.get('cf-connecting-ip') ?? 'local') });
  if (!success) return say(429, 'Too many, try again in a minute', head);
  if (Number(req.headers.get('content-length')) > 4000) return say(413, 'Too large', head);
  const d = await req.json().catch(() => null);
  if (req.method === 'DELETE') { if (typeof d?.endpoint === 'string') await it.drop(d.endpoint); return new Response(null, { status: 204, headers: head }); }
  const { endpoint, keys } = d?.sub ?? {}; let to;
  try { to = new URL(endpoint); } catch { /* not an address */ }
  if (to?.protocol !== 'https:' || to.port || !HOSTS.test(to.hostname) || endpoint.length > 1000 || !is(keys?.p256dh, 65) || !is(keys?.auth, 16)) return say(400, 'Not a subscription', head);
  const want = Object.fromEntries(['air', 'weather', 'fire', 'notice'].map(k => [k, k === 'notice' ? d.want?.[k] !== false : d.want?.[k] === true]));
  return await it.add({ endpoint, p256dh: keys.p256dh, auth: keys.auth, lang: d.lang === 'en' ? 'en' : 'el', want }) ? new Response(null, { status: 204, headers: head }) : say(503, 'Full', head);
}
export const passed = async (env, head) => Response.json(await env.PUSH.get(env.PUSH.idFromName('kornos')).day(), { headers: { ...head, 'cache-control': 'public, max-age=30' } });
export const look = env => env.PUSH.get(env.PUSH.idFromName('kornos')).tick();
