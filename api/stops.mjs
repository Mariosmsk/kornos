/** The timetable of every bus stop on the map for the next days, from the open GTFS files of the Ministry of Transport (CyNAP, CC BY 4.0).
 *  { at, base, lines: [[route, to (Greek), to (English), colour]], stops: { stopCode: [[minutes after base, line], …] } }. It is the timetable, not a prediction. */
import { inflateRawSync } from 'node:zlib';

const BOUNDS = { south: 34.8417, west: 33.2944, north: 35.0035, east: 33.4916 }, TZ = 'Asia/Nicosia', DAYS = 4;
const GTFS = [10, 9, 5].map((n) => `https://www.motionbuscard.org.cy/opendata/downloadfile?file=GTFS%5C${n}_google_transit.zip&rel=True`);

/** Minutes between the wall clock of Cyprus and UTC at a moment. */
const parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
function wall(t) {
  const p = Object.fromEntries(parts.formatToParts(new Date(t)).map((x) => [x.type, x.value]));
  return Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute);
}
/** A wall clock time, held as if it were UTC, to the real moment. */
export function real(w) {
  let t = w;
  for (let i = 0; i < 2; i++) t = w - (wall(t) - Math.floor(t / 6e4) * 6e4);
  return t;
}

function unzip(buf, want) {
  let e = buf.length - 22;
  while (e >= 0 && buf.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw Error('not a zip file');
  const out = {};
  for (let p = buf.readUInt32LE(e + 16), k = buf.readUInt16LE(e + 10); k-- && buf.readUInt32LE(p) === 0x02014b50;) {
    const method = buf.readUInt16LE(p + 10), size = buf.readUInt32LE(p + 20), nl = buf.readUInt16LE(p + 28), off = buf.readUInt32LE(p + 42), name = buf.toString('utf8', p + 46, p + 46 + nl);
    if (want.includes(name)) {
      const at = off + 30 + buf.readUInt16LE(off + 26) + buf.readUInt16LE(off + 28), body = buf.subarray(at, at + size);
      out[name] = (method === 8 ? inflateRawSync(body, { maxOutputLength: 1e8 }) : body).toString('utf8');
    }
    p += 46 + nl + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
  }
  return out;
}

/** Calls back with the named columns of every row, one line at a time: stop_times holds hundreds of thousands. */
function rows(text, names, each) {
  let i = 0, cols;
  while (i < text.length) {
    let j = text.indexOf('\n', i); if (j < 0) j = text.length;
    const line = text.slice(i, j).replace(/\r$/, ''); i = j + 1;
    if (!line) continue;
    const f = line.includes('"') ? [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => m[1]?.replace(/""/g, '"') ?? m[2]) : line.split(',');
    if (!cols) { cols = names.map((n) => f.findIndex((h) => h.replace(/^\ufeff/, '').trim() === n)); if (cols.includes(-1)) throw Error('a column is missing: ' + names); continue; }
    each(...cols.map((c) => f[c] ?? ''));
  }
}

/** Adds the departures of one GTFS file to out. */
export function read(zip, now, out) {
  const f = unzip(zip, ['stops.txt', 'routes.txt', 'trips.txt', 'stop_times.txt', 'calendar_dates.txt', 'translations.txt']);
  const today = wall(now); const first = today - today % 864e5 - 864e5, days = new Map(), service = new Map();
  for (let d = 0; d <= DAYS; d++) days.set(new Date(first + d * 864e5).toISOString().slice(0, 10).replaceAll('-', ''), first + d * 864e5);
  rows(f['calendar_dates.txt'], ['service_id', 'date', 'exception_type'], (s, d, x) => { if (x === '1' && days.has(d)) service.set(s, [...service.get(s) ?? [], days.get(d)]); });
  const stops = new Map(), routes = new Map(), greek = new Map(), trips = new Map(), calls = new Map();
  rows(f['stops.txt'], ['stop_id', 'stop_code', 'stop_lat', 'stop_lon'], (id, code, lat, lon) => { if (+lat > BOUNDS.south && +lat < BOUNDS.north && +lon > BOUNDS.west && +lon < BOUNDS.east) stops.set(id, code); });
  rows(f['routes.txt'], ['route_id', 'route_short_name', 'route_color'], (id, n, c) => routes.set(id, [n, /^[0-9a-f]{6}$/i.test(c) ? '#' + c : '']));
  if (f['translations.txt']) rows(f['translations.txt'], ['table_name', 'field_name', 'language', 'translation', 'record_id'], (t, k, l, v, id) => { if (t === 'trips' && k === 'trip_headsign' && l === 'el') greek.set(id, v); });
  rows(f['trips.txt'], ['route_id', 'service_id', 'trip_id', 'trip_headsign'], (r, s, id, to) => { if (service.has(s)) trips.set(id, [r, s, to]); });
  const last = new Map();
  rows(f['stop_times.txt'], ['trip_id', 'departure_time', 'stop_id', 'stop_sequence'], (trip, time, stop, n) => {
    if (!trips.has(trip)) return;
    if (+n > (last.get(trip) ?? -1)) last.set(trip, +n);
    if (stops.has(stop)) calls.set(trip, [...calls.get(trip) ?? [], [time, stop, +n]]);
  });
  for (const [trip, list] of calls) {
    const [r, s, to] = trips.get(trip), [name, colour] = routes.get(r) ?? ['', ''], line = [name, greek.get(trip) || to, to.replace(/Stati$/, 'Station'), colour], key = line.join('|');
    let k = out.keys.get(key); if (k == null) { k = out.lines.push(line) - 1; out.keys.set(key, k); }
    for (const [time, stop, n] of list) {
      if (n === last.get(trip)) continue; // it ends here, nobody boards
      const [h, m] = time.split(':').map(Number);
      for (const day of service.get(s)) { const t = real(day + (h * 60 + m) * 6e4); if (t >= now - 6e4) (out.stops[stops.get(stop)] ??= []).push([Math.round((t - out.base) / 6e4), k]); }
    }
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'GET') { res.statusCode = 405; res.end(); return; }
  const now = Date.now(), out = { base: now - now % 6e4, lines: [], stops: {}, keys: new Map() };
  const got = await Promise.allSettled(GTFS.map(async (u) => { const r = await fetch(u, { signal: AbortSignal.timeout(4e4) }); if (!r.ok) throw Error(String(r.status)); read(Buffer.from(await r.arrayBuffer()), now, out); }));
  const ok = got.filter((g) => g.status === 'fulfilled').length;
  for (const g of got) if (g.status === 'rejected') console.error(g.reason);
  if (!ok) { res.statusCode = 502; res.setHeader('Cache-Control', 'no-store'); res.end(); return; }
  for (const id of Object.keys(out.stops)) out.stops[id].sort((a, b) => a[0] - b[0]);
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', ok === GTFS.length ? 'public, max-age=600, s-maxage=21600, stale-while-revalidate=43200' : 'public, max-age=60, s-maxage=300');
  res.end(JSON.stringify({ at: now, base: out.base, lines: out.lines, stops: out.stops }));
}
