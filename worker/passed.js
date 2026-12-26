// © 2026 Marios S. Kyriakou. All rights reserved.
// Every aircraft and bus that passed Kornos today, also while nobody has the map open. push.js looks once a minute and keeps them.
//   GET /passed : { day, from: when the look began today, missed: minutes without a look, list: [{ id, t, last, who, alt, type, way } | { id, t, last, route }] }
const HOME = { lat: 34.9226, lon: 33.393 }, OVER = 2500; // as in the map (headsUp)
const STOP = { lat: 34.9213, lon: 33.3972 }, BUS = 1300, ROUTES = ['53', '410', '455']; // as in the map (bus-here)
const AGAIN = 27e5, STAY = 12e5, M = 111_195;
const flat = (p, o) => [(p.lon - o.lon) * M * Math.cos(o.lat * Math.PI / 180), (p.lat - o.lat) * M];
export const day = t => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Nicosia', year: 'numeric', month: '2-digit', day: '2-digit' }).format(t);
const early = t => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Nicosia', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(t) < '00:10';

// between two looks an airliner flies 14 km: what counts is the line from the one place to the next
export function crossed(a, b) {
  const q = flat(b, HOME); if (!a || b.t <= a.t || b.t - a.t > 24e4) return Math.hypot(...q) < OVER ? b.t : null;
  const p = flat(a, HOME), dx = q[0] - p[0], dy = q[1] - p[1], k = Math.max(0, Math.min(1, -(p[0] * dx + p[1] * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(p[0] + k * dx, p[1] + k * dy) < OVER ? Math.round(a.t + k * (b.t - a.t)) : null;
}
// fix: where each aircraft was at the look before
export function passes(up, now, fix) {
  const list = [], next = {};
  for (const e of up) {
    if (e?.lat == null || e.lon == null || !(now - e.t < 18e4)) continue;
    if ((e.kind === 'aircraft' || e.kind === 'helicopter') && !e.props?.onGround) {
      const at = { lat: e.lat, lon: e.lon, t: e.t }, t = crossed(fix[e.id], at); if (Math.hypot(...flat(e, HOME)) < 1e5) next[e.id] = at;
      if (t) list.push({ id: 'plane:' + e.id, t, gap: AGAIN, what: { who: String(e.label || (e.kind === 'helicopter' ? 'Helicopter' : 'Aircraft')).slice(0, 60), alt: e.alt ? Math.round(e.alt / 100) * 100 : 0, type: String(e.props?.typeName ?? '').slice(0, 60), way: e.props?.from && e.props?.to ? `${e.props.from} → ${e.props.to}`.slice(0, 80) : '' } });
    } else if (e.kind === 'bus' && ROUTES.includes(String(e.props?.route)) && e.label !== 'Λεωφορείο' && Math.hypot(...flat(e, STOP)) < BUS) list.push({ id: 'bus:' + e.id, t: e.t, gap: STAY, what: { route: String(e.props.route) } });
  }
  return { list, next };
}
export class Passed {
  constructor(storage) { this.storage = storage; this.sql = storage.sql; this.sql.exec('CREATE TABLE IF NOT EXISTS passed (id TEXT, t INTEGER, last INTEGER, what TEXT, PRIMARY KEY (id, t))'); }
  async look(up, now) {
    const { list, next } = passes(up, now, await this.storage.get('fix') ?? {}), was = await this.storage.get('watch'), today = day(now);
    const gap = was ? now - was.last : 0, lost = gap > 24e4 ? Math.round(gap / 6e4) : 0;
    await this.storage.put({ fix: next, watch: was?.day === today ? { ...was, last: now, missed: was.missed + lost } : { day: today, from: now, last: now, missed: 0 } });
    for (const p of list) {
      const old = this.sql.exec('SELECT t FROM passed WHERE id = ? AND ABS(? - last) < ? LIMIT 1', p.id, p.t, p.gap).toArray()[0];
      if (old) this.sql.exec('UPDATE passed SET last = MAX(last, ?) WHERE id = ? AND t = ?', p.t, p.id, old.t); else this.sql.exec('INSERT OR IGNORE INTO passed VALUES (?, ?, ?, ?)', p.id, p.t, p.t, JSON.stringify(p.what));
    }
    if (was?.day !== today) this.sql.exec('DELETE FROM passed WHERE t < ?', now - 2 * 864e5);
  }
  async today() {
    const now = Date.now(), w = await this.storage.get('watch'), d = day(now);
    if (w?.day !== d) return { day: d, from: null, whole: false, missed: 0, list: [] };
    return { day: d, from: w.from, whole: early(w.from), missed: w.missed + (now - w.last > 24e4 ? Math.round((now - w.last) / 6e4) : 0), list: this.sql.exec('SELECT * FROM passed WHERE t > ? ORDER BY t DESC LIMIT 600', now - 864e5 - 36e5).toArray().filter(p => day(p.t) === d).map(p => ({ id: p.id, t: p.t, last: p.last, ...JSON.parse(p.what) })) };
  }
}
