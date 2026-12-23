import { inflateSync } from "node:zlib";
// <define:__CITY__>
var define_CITY_default = { air: { lat: 35.1, lon: 33.4, nm: 90 }, center: { lat: 34.9226, lon: 33.393 }, bounds: { south: 34.8417, west: 33.2944, north: 35.0035, east: 33.4916 }, tz: "Asia/Nicosia", id: "kornos", units: "metric" };

// shared/city.ts
var HERE = import.meta.url;
function read() {
  if (typeof define_CITY_default !== "undefined") return define_CITY_default;
  const p = globalThis.process, fs = p?.getBuiltinModule?.("node:fs"), url = p?.getBuiltinModule?.("node:url");
  if (!fs || !url) throw new Error("The city file could not be read: this needs Node 20.19 or newer, or a Vite build.");
  const id = cityId(), f = url.fileURLToPath(new URL(`../cities/${id}/city.json`, HERE));
  if (!fs.existsSync(f)) throw new Error(`No city "${id}": ${f} is missing. Set CITY to a folder under cities/.`);
  return check(JSON.parse(fs.readFileSync(f, "utf8")), id);
}
function cityId() {
  if (typeof define_CITY_default !== "undefined") return define_CITY_default.id;
  const p = globalThis.process;
  let id = p?.env?.CITY;
  if (!id) try {
    const fs = p?.getBuiltinModule?.("node:fs"), url = p?.getBuiltinModule?.("node:url");
    id = /^\s*CITY\s*=\s*['"]?([a-z0-9-]+)/m.exec(fs.readFileSync(url.fileURLToPath(new URL("../.env", HERE)), "utf8"))?.[1];
  } catch {
  }
  id ||= "boston";
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error(`CITY must be lowercase letters, digits and hyphens, not "${id}"`);
  return id;
}
function check(c, id) {
  const bad = (m) => {
    throw new Error(`cities/${id}/city.json: ${m}`);
  };
  if (!c || typeof c !== "object") bad("must hold one JSON object");
  if (c.v !== 1) bad(`"v" is ${JSON.stringify(c.v)}; this engine reads version 1`);
  if (c.id !== id) bad(`"id" is ${JSON.stringify(c.id)} but the folder is "${id}"`);
  for (const k of ["name", "title", "region", "description", "tz"]) if (typeof c[k] !== "string" || !c[k]) bad(`"${k}" is required`);
  const num2 = (v, lo, hi) => typeof v === "number" && v >= lo && v <= hi;
  if (!num2(c.center?.lat, -90, 90) || !num2(c.center?.lon, -180, 180)) bad('"center" needs lat and lon');
  const b = c.bounds ?? {};
  if (!num2(b.south, -90, 90) || !num2(b.north, -90, 90) || !num2(b.west, -180, 180) || !num2(b.east, -180, 180) || b.south >= b.north || b.west >= b.east) bad('"bounds" needs south < north and west < east');
  if (c.center.lat < b.south || c.center.lat > b.north || c.center.lon < b.west || c.center.lon > b.east) bad('"center" must lie inside "bounds"');
  try {
    new Intl.DateTimeFormat("en", { timeZone: c.tz });
  } catch {
    bad(`"tz" is not a time zone name: ${c.tz}`);
  }
  if (!c.view?.open || !["x", "z", "dist", "az", "tilt"].every((k) => typeof c.view.open[k] === "number")) bad('"view.open" needs x, z, dist, az and tilt');
  const web = (v) => {
    try {
      return typeof v === "string" && new URL(v).protocol === "https:";
    } catch {
      return false;
    }
  };
  if (c.by !== void 0 && ((c.by?.name === void 0 ? typeof c.by?.rights !== "string" : typeof c.by.name !== "string" || !c.by.name) || c.by.url !== void 0 && !web(c.by.url))) bad('"by" needs a name or a sentence under "rights", and its "url" must be an https address');
  if (c.mail !== void 0 && !/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(c.mail)) bad('"mail" is an email address');
  if (c.home !== void 0 && !web(c.home)) bad('"home" must be an https address');
  if (c.repo !== void 0 && !web(c.repo)) bad('"repo" must be an https address');
  const n = c.newsletter;
  if (n !== void 0 && (!web(n?.action) || typeof n.label !== "string" || !n.label || n.tag !== void 0 && !/^[a-z0-9-]+$/.test(n.tag) || n.credit !== void 0 && !(Array.isArray(n.credit) && typeof n.credit[0] === "string" && web(n.credit[1])))) bad('"newsletter" needs an https "action" and a "label"; "tag" is lowercase letters, digits and hyphens; "credit" is [text, https address]');
  if (c.credit !== void 0 && typeof c.credit !== "boolean") bad('"credit" is true or false');
  if (c.seasons !== void 0 && !["north", "south", "evergreen", "mediterranean"].includes(c.seasons)) bad('"seasons" is "north", "south", "evergreen" or "mediterranean"');
  if (c.units !== void 0 && !["metric", "us"].includes(c.units)) bad('"units" is "metric" or "us"');
  return c;
}
var CITY = read();

// server/src/core/adapter.ts
var defineAdapter = (a) => a;
var HttpError = class extends Error {
  constructor(status, url, retryAfterMs, body = "") {
    super(`HTTP ${status} ${new URL(url).host}${body ? ": " + body.slice(0, 160) : ""}`);
    this.status = status;
    this.url = url;
    this.retryAfterMs = retryAfterMs;
  }
  status;
  url;
  retryAfterMs;
};
var MPS_PER_KNOT = 0.514444;
var FT = 0.3048;
function ts(v) {
  if (v == null || v === "") return void 0;
  if (typeof v === "number") return v > 1e12 ? v : v * 1e3;
  const n = Date.parse(String(v));
  return Number.isFinite(n) ? n : void 0;
}
function localTime(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{1,2}):(\d{2})(?::(\d{2}))?)?/.exec(s.trim());
  if (!m) return void 0;
  const utc = Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] ?? 0), +(m[5] ?? 0), +(m[6] ?? 0));
  let guess = utc;
  for (let i = 0; i < 2; i++) guess = utc - localOffsetMs(guess);
  return guess;
}
var fmt = new Intl.DateTimeFormat("en-US", {
  timeZone: CITY.tz,
  hourCycle: "h23",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit"
});
function localOffsetMs(t) {
  const p = {};
  for (const { type, value } of fmt.formatToParts(new Date(t))) p[type] = value;
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - Math.floor(t / 1e3) * 1e3;
}
function plain(html, max = 400) {
  const s = String(html ?? "").replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;|&rsquo;|&#8217;/g, "\u2019").replace(/&ndash;|&#8211;/g, "\u2013").replace(/&mdash;|&#8212;/g, "\u2014").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Math.min(+n, 1114111))).replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  return s.length > max ? s.slice(0, max - 1).trimEnd() + "\u2026" : s;
}
function csv(text) {
  const rows = [];
  let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          f += '"';
          i++;
        } else q = false;
      } else f += c;
    } else if (c === '"') q = true;
    else if (c === ",") {
      row.push(f);
      f = "";
    } else if (c === "\n") {
      row.push(f.endsWith("\r") ? f.slice(0, -1) : f);
      rows.push(row);
      row = [];
      f = "";
    } else f += c;
  }
  if (f || row.length) {
    row.push(f);
    rows.push(row);
  }
  const head = rows.shift()?.map((h) => h.trim().replace(/^﻿/, "")) ?? [];
  return rows.filter((r) => r.length > 1 || r[0]).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
}
function distM(aLat, aLon, bLat, bLon) {
  const k = Math.PI / 180, x = (bLon - aLon) * k * Math.cos((aLat + bLat) / 2 * k), y = (bLat - aLat) * k;
  return Math.hypot(x, y) * 63710088e-1;
}
function bearing(aLat, aLon, bLat, bLon) {
  const k = Math.PI / 180, y = Math.sin((bLon - aLon) * k) * Math.cos(bLat * k);
  const x = Math.cos(aLat * k) * Math.sin(bLat * k) - Math.sin(aLat * k) * Math.cos(bLat * k) * Math.cos((bLon - aLon) * k);
  return (Math.atan2(y, x) / k + 360) % 360;
}

// shared/model.ts
var BOUNDS = CITY.bounds;
var CENTER = CITY.center;
var inBounds = (lat, lon, pad = 0) => lat >= BOUNDS.south - pad && lat <= BOUNDS.north + pad && lon >= BOUNDS.west - pad && lon <= BOUNDS.east + pad;

// server/src/adapters/transit/_gtfs.ts
import { inflateRawSync } from "node:zlib";
function pb(buf) {
  const out = /* @__PURE__ */ new Map();
  let i = 0;
  const varint = () => {
    let r = 0, m = 1, b;
    do {
      if (i >= buf.length) throw new Error("truncated protobuf");
      b = buf[i++];
      r += (b & 127) * m;
      m *= 128;
    } while (b & 128);
    return r;
  };
  while (i < buf.length) {
    const tag = varint(), no = Math.floor(tag / 8), wt = tag & 7;
    let v;
    if (wt === 0) v = varint();
    else if (wt === 1) {
      v = buf.subarray(i, i + 8);
      i += 8;
    } else if (wt === 2) {
      const n = varint();
      if (i + n > buf.length) throw new Error("truncated protobuf");
      v = buf.subarray(i, i + n);
      i += n;
    } else if (wt === 5) {
      v = buf.readFloatLE(i);
      i += 4;
    } else throw new Error("bad protobuf wire type " + wt);
    (out.get(no) ?? out.set(no, []).get(no)).push(v);
  }
  return out;
}
var msg = (m, n) => {
  const v = m?.get(n)?.[0];
  return Buffer.isBuffer(v) ? pb(v) : void 0;
};
var str = (m, n) => {
  const v = m?.get(n)?.[0];
  return Buffer.isBuffer(v) ? v.toString("utf8") : void 0;
};
var num = (m, n) => {
  const v = m?.get(n)?.[0];
  return typeof v === "number" ? v : void 0;
};
function vehiclePositions(buf) {
  const feed = pb(buf), head = msg(feed, 1), vehicles = [];
  for (const e of feed.get(2) ?? []) {
    if (!Buffer.isBuffer(e)) continue;
    const ent = pb(e), v = msg(ent, 4), pos = msg(v, 2), trip = msg(v, 1), desc = msg(v, 8);
    const lat = num(pos, 1), lon = num(pos, 2);
    if (lat == null || lon == null || !lat && !lon) continue;
    const t2 = num(v, 5);
    vehicles.push({
      id: str(desc, 1) ?? str(ent, 1) ?? "",
      label: str(desc, 2),
      trip: str(trip, 1),
      route: str(trip, 5),
      lat,
      lon,
      bearing: num(pos, 3),
      speed: num(pos, 5),
      t: t2 ? t2 * 1e3 : void 0,
      status: num(v, 4),
      stop: str(v, 7),
      occupancy: num(v, 9)
    });
  }
  const t = num(head, 3);
  return { t: t ? t * 1e3 : void 0, vehicles };
}
function unzip(buf, names) {
  const out = {};
  let e = buf.length - 22;
  while (e >= 0 && buf.readUInt32LE(e) !== 101010256) e--;
  if (e < 0) throw new Error("not a zip file");
  let p = buf.readUInt32LE(e + 16);
  const n = buf.readUInt16LE(e + 10);
  for (let k = 0; k < n && buf.readUInt32LE(p) === 33639248; k++) {
    const method = buf.readUInt16LE(p + 10), size = buf.readUInt32LE(p + 20), nl = buf.readUInt16LE(p + 28), xl = buf.readUInt16LE(p + 30), cl = buf.readUInt16LE(p + 32), off = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nl);
    if (names.includes(name)) {
      const data = off + 30 + buf.readUInt16LE(off + 26) + buf.readUInt16LE(off + 28), body = buf.subarray(data, data + size);
      out[name] = (method === 8 ? inflateRawSync(body, { maxOutputLength: 5e7 }) : body).toString("utf8");
    }
    p += 46 + nl + xl + cl;
  }
  return out;
}
function gtfsRoutes(zip) {
  const f = unzip(zip, ["routes.txt"]), out = {};
  for (const r of csv(f["routes.txt"] ?? "")) out[r.route_id] = { name: r.route_long_name || r.route_short_name, color: /^[0-9a-f]{6}$/i.test(r.route_color) ? "#" + r.route_color : void 0, short: r.route_short_name || void 0, type: r.route_type === "" || r.route_type == null ? void 0 : +r.route_type };
  return out;
}

// cities/kornos/adapters/transit/cyprus-buses.ts
var RT = "http://20.19.98.194:8328/Api/api/gtfs-realtime";
var GTFS = [10, 9, 5].map((n) => `https://www.motionbuscard.org.cy/opendata/downloadfile?file=GTFS%5C${n}_google_transit.zip&rel=True`);
var routes = {};
var at = 0;
var cyprus_buses_default = defineAdapter({
  id: "cyprus-buses",
  intervalMs: 5e3,
  minMs: 5e3,
  staleAfterMs: 5 * 6e4,
  async poll(ctx) {
    const now = Date.now();
    if (now - at > 24 * 36e5) {
      at = now - 23 * 36e5;
      let ok = 0;
      for (const u of GTFS) try {
        routes = { ...routes, ...gtfsRoutes(await ctx.buffer(u, { timeoutMs: 6e4 })) };
        ok++;
      } catch (e) {
        ctx.log(`timetable: ${e.message}`);
      }
      if (ok === GTFS.length) at = now;
    }
    const d = vehiclePositions(await ctx.buffer(RT, { timeoutMs: 12e3 })), out = [];
    ctx.note?.(d.vehicles.length ? "seen" : "empty"); // empty: it answers, with no position of any bus in Cyprus
    for (const v of d.vehicles) {
      if (!v.id || !inBounds(v.lat, v.lon, 0.05)) continue;
      const t = v.t ?? d.t ?? now;
      if (now - t > 12 * 6e4) continue;
      const r = v.route ? routes[v.route] : void 0;
      out.push({ id: `cyprus-buses:${v.id}`, kind: "bus", source: "cyprus-buses", basis: "observed", label: r?.short || "\u039B\u03B5\u03C9\u03C6\u03BF\u03C1\u03B5\u03AF\u03BF", lat: v.lat, lon: v.lon, heading: v.bearing, speed: v.speed, t, expires: now + 4 * 6e4, props: { route: r?.short, routeName: r?.name, to: r?.name, color: r?.color, vehicle: v.id } });
    }
    ctx.setEntities(out);
  }
});

// cities/kornos/adapters/roads/cynap.ts
var NAP = "https://www.traffic4cyprus.org.cy/swarco3/api/Data/";
var FIX = "https://fixcyprus.cy/gnosis/open/api/nap/datasets/";
var one = (x, tag) => new RegExp(`<(?:\\w+:)?${tag}(?:\\s[^>]*)?>([^<]*)<`).exec(x)?.[1].trim();
var blocks = (x, tag) => [...x.matchAll(new RegExp(`<(?:\\w+:)?${tag}\\s[^>]*id="([^"]+)"[^>]*>([\\s\\S]*?)</(?:\\w+:)?${tag}>`, "g"))].map((m) => ({ id: m[1], x: m[2] }));
var at2 = (x) => ({ lat: Number(one(x, "latitude")), lon: Number(one(x, "longitude")) });
var km = (p) => p.slice(1).reduce((s, b, i) => s + Math.hypot((b[0] - p[i][0]) * 111.2, (b[1] - p[i][1]) * 91.2), 0);
var paths = null;
var when = 0;
var LIMIT = 100;
var speeds = defineAdapter({
  id: "cynap-speeds",
  intervalMs: 3 * 6e4,
  staleAfterMs: 20 * 6e4,
  async poll(ctx) {
    if (!paths || Date.now() - when > 24 * 36e5) {
      const m = /* @__PURE__ */ new Map();
      for (const b of blocks(await ctx.text(NAP + "PredefinedLocationPublication", { timeoutMs: 4e4 }), "predefinedLocationReference")) {
        const c = /coordinates&gt;([^&]+)&lt;/.exec(b.x)?.[1];
        if (!c) continue;
        const p = c.trim().split(/\s+/).map((q) => q.split(",").map(Number)), l = km(p);
        if (l <= 12 && p.some(([a, o]) => inBounds(a, o))) m.set(b.id, { p, km: l });
      }
      if (!m.size) throw new Error("no road sections");
      paths = m;
      when = Date.now();
    }
    const out = [];
    for (const b of blocks(await ctx.text(NAP + "PredefinedLocationDataPublication", { timeoutMs: 4e4 }), "predefinedLocationReference")) {
      const s = paths.get(b.id);
      if (!s) continue;
      const v = Number(one(b.x, "obs_speed")), sec = Number(one(b.x, "obs_t_time")), t = Date.parse(one(b.x, "measurement_timestamp") ?? "");
      if (!(v > 5 && v < 170 && sec > 0) || Math.abs(s.km / sec * 3600 - v) > v * 0.25 || !(t > Date.now() - 30 * 6e4)) continue;
      const p = s.p.filter((_, i) => i % 2 === 0 || i === s.p.length - 1), c = p[p.length >> 1], ratio = Math.round(Math.min(1, v / LIMIT) * 100) / 100;
      out.push({ id: `cynap-speeds:${b.id}`, kind: "roadsegment", source: "cynap-speeds", basis: "observed", label: "\u0391\u03C5\u03C4\u03BF\u03BA\u03B9\u03BD\u03B7\u03C4\u03CC\u03B4\u03C1\u03BF\u03BC\u03BF\u03C2", lat: c[0], lon: c[1], t, expires: Date.now() + 15 * 6e4, props: { path: p, ratio, kmh: Math.round(v), north: s.p.at(-1)[0] > s.p[0][0], status: `${Math.round(v)} km/h, ${Math.round(sec / 60)} \u03BB\u03B5\u03C0\u03C4\u03AC \u03B3\u03B9\u03B1 ${s.km.toFixed(0)} km` } });
    }
    ctx.setEntities(out);
  }
});
var works = defineAdapter({
  id: "cynap-events",
  intervalMs: 5 * 6e4,
  staleAfterMs: 40 * 6e4,
  async poll(ctx) {
    const now = Date.now(), seen = /* @__PURE__ */ new Map();
    for (const b of blocks(await ctx.text(NAP + "SituationPublication", { timeoutMs: 4e4 }), "situationRecord")) {
      const p = at2(b.x), text = one(b.x, "description"), start = localTime(one(b.x, "overallStartTime") ?? ""), end = localTime(one(b.x, "overallEndTime") ?? "");
      if (!text || !(km([[CITY.center.lat, CITY.center.lon], [p.lat, p.lon]]) <= 8) || end && end < now) continue; // the motorway by Kornos
      const lane = /lane/i.test(one(b.x, "subtype") ?? ""), k = `${p.lat},${p.lon}`, had = seen.get(k);
      if (had) {
        if (lane) had.props.lane = "\u039A\u03BB\u03B5\u03B9\u03C3\u03C4\u03AE \u03BB\u03C9\u03C1\u03AF\u03B4\u03B1";
        continue;
      }
      seen.set(k, { id: `cynap-events:${b.id}`, kind: /Maintenance|Works|Management/.test(b.x) ? "construction" : "traffic", source: "cynap-events", basis: "scheduled", title: "\u0388\u03C1\u03B3\u03B1 \u03C3\u03C4\u03BF\u03BD \u03B1\u03C5\u03C4\u03BF\u03BA\u03B9\u03BD\u03B7\u03C4\u03CC\u03B4\u03C1\u03BF\u03BC\u03BF", detail: plain(text, 300), ...p, start, end, t: localTime(one(b.x, "situationRecordVersionTime") ?? "") ?? now, severity: 1, props: lane ? { lane: "\u039A\u03BB\u03B5\u03B9\u03C3\u03C4\u03AE \u03BB\u03C9\u03C1\u03AF\u03B4\u03B1" } : {} });
    }
    ctx.setEvents([...seen.values()]);
  }
});
var KIND = { HAZARD_ON_SHOULDER_CAR_STOPPED: ["\u03A3\u03C4\u03B1\u03BC\u03B1\u03C4\u03B7\u03BC\u03AD\u03BD\u03BF \u03CC\u03C7\u03B7\u03BC\u03B1 \u03C3\u03C4\u03B7\u03BD \u03AC\u03BA\u03C1\u03B7", 1.5], HAZARD_ON_ROAD_CAR_STOPPED: ["\u03A3\u03C4\u03B1\u03BC\u03B1\u03C4\u03B7\u03BC\u03AD\u03BD\u03BF \u03CC\u03C7\u03B7\u03BC\u03B1 \u03C3\u03C4\u03BF\u03BD \u03B4\u03C1\u03CC\u03BC\u03BF", 1.5], HAZARD_ON_ROAD_POT_HOLE: ["\u039B\u03B1\u03BA\u03BA\u03BF\u03CD\u03B2\u03B1", 24 * 30], HAZARD_ON_ROAD_OBJECT: ["\u0391\u03BD\u03C4\u03B9\u03BA\u03B5\u03AF\u03BC\u03B5\u03BD\u03BF \u03C3\u03C4\u03BF\u03BD \u03B4\u03C1\u03CC\u03BC\u03BF", 3], HAZARD_ON_ROAD_CONSTRUCTION: ["\u0388\u03C1\u03B3\u03B1 \u03C3\u03C4\u03BF\u03BD \u03B4\u03C1\u03CC\u03BC\u03BF", 72], HAZARD_WEATHER_FLOOD: ["\u03A0\u03BB\u03B7\u03BC\u03BC\u03C5\u03C1\u03B9\u03C3\u03BC\u03AD\u03BD\u03BF\u03C2 \u03B4\u03C1\u03CC\u03BC\u03BF\u03C2", 6], HAZARD_WEATHER_FOG: ["\u039F\u03BC\u03AF\u03C7\u03BB\u03B7", 3], JAM: ["\u039A\u03AF\u03BD\u03B7\u03C3\u03B7", 1], ACCIDENT: ["\u03A4\u03C1\u03BF\u03C7\u03B1\u03AF\u03BF", 2], ROAD_CLOSED: ["\u039A\u03BB\u03B5\u03B9\u03C3\u03C4\u03CC\u03C2 \u03B4\u03C1\u03CC\u03BC\u03BF\u03C2", 24 * 14] };
var waze = defineAdapter({
  id: "cynap-waze",
  intervalMs: 3 * 6e4,
  staleAfterMs: 30 * 6e4,
  async poll(ctx) {
    const now = Date.now(), out = [];
    for (const m of (await ctx.text(FIX + "waze_alerts/", { timeoutMs: 4e4 })).matchAll(/<(?:\w+:)?trafficElement>([\s\S]*?)<\/(?:\w+:)?trafficElement>/g)) {
      const x = m[1], p = at2(x);
      if (!inBounds(p.lat, p.lon) || km([[CITY.center.lat, CITY.center.lon], [p.lat, p.lon]]) > 4) continue; // Kornos and what is right around it
      const f = Object.fromEntries([...x.matchAll(/commentType>([^<]+)<\/[^>]+>\s*<[^>]*value>([^<]*)</g)].map((q) => [q[1], q[2]]));
      const k = KIND[f.subtype] ?? KIND[f.type], t = localTime((f.report_time ?? "").replace(" ", "T"));
      if (!k || !t || now - t > k[1] * 36e5) continue;
      out.push({ id: `cynap-waze:${one(x, "id")}`, kind: f.type === "ACCIDENT" ? "crash" : f.type === "ROAD_CLOSED" ? "road-closure" : "traffic", source: "cynap-waze", basis: "observed", title: k[0], place: f.street ? plain(f.street, 60) : void 0, ...p, t, start: t, severity: f.type === "ACCIDENT" ? 2 : 1, props: {} });
    }
    ctx.setEvents(out);
  }
});
var ev = defineAdapter({
  id: "cynap-chargers",
  intervalMs: 6 * 36e5,
  async poll(ctx) {
    const out = [], x = await ctx.text(FIX + "electric_vehicle_chargers/", { timeoutMs: 6e4 }), now = Date.now();
    for (const m of x.matchAll(/chargingPointIdentification>([^<]+)<([\s\S]*?)(?=<[^>]*chargingPointIdentification>[^<]+<|$)/g)) {
      const p = at2(m[2]);
      if (inBounds(p.lat, p.lon)) out.push({ id: `cynap-chargers:${m[1].trim()}`, kind: "ev", source: "cynap-chargers", basis: "observed", label: plain(m[1], 60), ...p, t: now, props: { power: `${one(m[2], "maximumPower")} kW`, status: one(m[2], "value") } });
    }
    ctx.setEntities(out);
  }
});
var cynap_default = [speeds, works, waze, ev];

// server/src/adapters/env/_readings.ts
function readings(rows) {
  const out = [];
  for (const [name, v, unit] of rows) {
    if (v == null || !Number.isFinite(v)) continue;
    const a = Math.abs(v), d = a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3;
    out.push({ name, value: Math.round(v * 10 ** d) / 10 ** d, unit });
  }
  return out;
}

// cities/kornos/adapters/env/_stations.ts
var DOM = "https://www.dom.org.cy/AWS/OpenData/CyDoM.xml";
function stations(xml) {
  const g = (x, t) => new RegExp(`<${t}>\\s*([^<]*?)\\s*</${t}>`).exec(x)?.[1] ?? "", where = /* @__PURE__ */ new Map();
  for (const m of xml.matchAll(/<station>([\s\S]*?)<\/station>/g)) where.set(g(m[1], "station_code"), { lat: +g(m[1], "station_latitude"), lon: +g(m[1], "station_longitude") });
  return [...xml.matchAll(/<observations>([\s\S]*?)<\/observations>/g)].flatMap((m) => {
    const code = g(m[1], "station_code"), p = where.get(code), t = localTime(g(m[1], "date_time").slice(0, 16).replace(" ", "T"));
    if (!p || !t) return [];
    const v = {};
    for (const o of m[1].matchAll(/<observation>([\s\S]*?)<\/observation>/g)) {
      const n = parseFloat(g(o[1], "observation_value"));
      if (Number.isFinite(n)) v[g(o[1], "observation_name")] = /knots/i.test(g(o[1], "observation_unit")) ? n * 0.5144 : n;
    }
    return [{ code, ...p, t, v }];
  });
}

// cities/kornos/adapters/env/local.ts
var NAME = { KORNOS: "\u039C\u03B5\u03C4\u03B5\u03C9\u03C1\u03BF\u03BB\u03BF\u03B3\u03B9\u03BA\u03CC\u03C2 \u03C3\u03C4\u03B1\u03B8\u03BC\u03CC\u03C2 \u039A\u03CC\u03C1\u03BD\u03BF\u03C5", MATHIATIS: "\u039C\u03B5\u03C4\u03B5\u03C9\u03C1\u03BF\u03BB\u03BF\u03B3\u03B9\u03BA\u03CC\u03C2 \u03C3\u03C4\u03B1\u03B8\u03BC\u03CC\u03C2 \u039C\u03B1\u03B8\u03B9\u03AC\u03C4\u03B7", LEFKARA: "\u039C\u03B5\u03C4\u03B5\u03C9\u03C1\u03BF\u03BB\u03BF\u03B3\u03B9\u03BA\u03CC\u03C2 \u03C3\u03C4\u03B1\u03B8\u03BC\u03CC\u03C2 \u039B\u03B5\u03C5\u03BA\u03AC\u03C1\u03C9\u03BD", CYTASAT: "\u039C\u03B5\u03C4\u03B5\u03C9\u03C1\u03BF\u03BB\u03BF\u03B3\u03B9\u03BA\u03CC\u03C2 \u03C3\u03C4\u03B1\u03B8\u03BC\u03CC\u03C2 Cytasat" };
var meteo = defineAdapter({
  id: "dom-stations",
  intervalMs: 2 * 6e4,
  staleAfterMs: 60 * 6e4,
  async poll(ctx) {
    ctx.setEntities(stations(await ctx.text(DOM)).filter((s) => inBounds(s.lat, s.lon, 0.04) && Date.now() - s.t < 3 * 36e5).map((s) => ({
      id: `dom-stations:${s.code}`,
      kind: "sensor",
      source: "dom-stations",
      basis: "observed",
      label: NAME[s.code] ?? s.code,
      lat: s.lat,
      lon: s.lon,
      t: s.t,
      props: { readings: readings([["\u0398\u03B5\u03C1\u03BC\u03BF\u03BA\u03C1\u03B1\u03C3\u03AF\u03B1", s.v["Air Temperature (1.2m)"], "\xB0C"], ["\u039C\u03AD\u03B3\u03B9\u03C3\u03C4\u03B7 \u03C3\u03AE\u03BC\u03B5\u03C1\u03B1", s.v["Extreme Day Max. Temp."], "\xB0C"], ["\u0395\u03BB\u03AC\u03C7\u03B9\u03C3\u03C4\u03B7 \u03C3\u03AE\u03BC\u03B5\u03C1\u03B1", s.v["Extreme Day Min. Temp."], "\xB0C"], ["\u03A5\u03B3\u03C1\u03B1\u03C3\u03AF\u03B1", s.v["Relative Humidity (1.2m)"], "%"], ["\u0392\u03C1\u03BF\u03C7\u03AE 10 \u03BB\u03B5\u03C0\u03C4\u03CE\u03BD", s.v["Accumulated Rainfall (10 min.)"], "mm"], ["\u0386\u03BD\u03B5\u03BC\u03BF\u03C2", s.v["Wind Speed (10m)"] ?? s.v["Wind Speed (2m)"], "m/s"], ["\u0397\u03BB\u03B9\u03B1\u03BA\u03AE \u03B1\u03BA\u03C4\u03B9\u03BD\u03BF\u03B2\u03BF\u03BB\u03AF\u03B1", s.v["Global Radiation"], "W/m\xB2"]]), url: "https://www.dom.org.cy" }
    })));
  }
});
var air = defineAdapter({
  id: "air-kornos",
  intervalMs: 60 * 6e4,
  async poll(ctx) {
    const d = await ctx.json(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${CENTER.lat}&longitude=${CENTER.lon}&current=pm10,pm2_5,dust,uv_index,european_aqi&timeformat=unixtime`), c = d?.current, t = ts(c?.time);
    if (!c || !t) throw new Error("no air reading");
    ctx.env("air", { pm10: c.pm10, pm25: c.pm2_5, dust: c.dust, uv: c.uv_index, aqi: c.european_aqi }, t, "estimated");
    ctx.setEntities([{ id: "air-kornos:village", kind: "sensor", source: "air-kornos", basis: "estimated", label: "\u039F \u03B1\u03AD\u03C1\u03B1\u03C2 \u03C0\u03AC\u03BD\u03C9 \u03B1\u03C0\u03CC \u03C4\u03BF\u03BD \u039A\u03CC\u03C1\u03BD\u03BF", lat: 34.9213, lon: 33.3972, t, props: { readings: readings([["\u03A3\u03BA\u03CC\u03BD\u03B7", c.dust, "\xB5g/m\xB3"], ["PM10", c.pm10, "\xB5g/m\xB3"], ["PM2,5", c.pm2_5, "\xB5g/m\xB3"], ["\u0394\u03B5\u03AF\u03BA\u03C4\u03B7\u03C2 UV", c.uv_index, ""]]) } }]);
  }
});
var DAMS = [{ k: "Dipotamos", n: "\u03A6\u03C1\u03AC\u03B3\u03BC\u03B1 \u0394\u03B9\u03C0\u03CC\u03C4\u03B1\u03BC\u03BF\u03C5", lat: 34.8516, lon: 33.3593, mcm: 15.5 }, { k: "Lefkara", n: "\u03A6\u03C1\u03AC\u03B3\u03BC\u03B1 \u039B\u03B5\u03C5\u03BA\u03AC\u03C1\u03C9\u03BD", lat: 34.8944, lon: 33.2956, mcm: 13.85 }];
var dams = defineAdapter({
  id: "cyprus-dams",
  intervalMs: 12 * 36e5,
  async poll(ctx) {
    const d = await ctx.json(`https://cyprus-water.appspot.com/api/percentages?date=${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`), t = Date.parse(`${String(d.date).replace(/ \d+:.*/, "")} 12:00 UTC`);
    if (!Number.isFinite(t)) throw new Error("no date on the dam levels");
    const on = new Date(t).toLocaleDateString("el-GR", { day: "numeric", month: "long", year: "numeric" });
    ctx.setEntities(DAMS.filter((x) => typeof d.damNamesToPercentage?.[x.k] === "number").map((x) => ({ id: `cyprus-dams:${x.k}`, kind: "gauge", source: "cyprus-dams", basis: Date.now() - t < 4 * 864e5 ? "observed" : "historical", label: x.n, lat: x.lat, lon: x.lon, t, props: { status: `\u039C\u03AD\u03C4\u03C1\u03B7\u03C3\u03B7 ${on}`, readings: readings([["\u03A0\u03BB\u03B7\u03C1\u03CC\u03C4\u03B7\u03C4\u03B1", d.damNamesToPercentage[x.k] * 100, "%"], ["\u039D\u03B5\u03C1\u03CC", d.damNamesToPercentage[x.k] * x.mcm, "\u03B5\u03BA\u03B1\u03C4. m\xB3"]]) } })));
  }
});
var local_default = [meteo, air, dams];

// server/src/adapters/air/_privacy.ts
import { createHash, randomBytes } from "node:crypto";
var GOV = new RegExp([
  "POLICE",
  "SHERIFF",
  "TROOPER",
  "MARSHAL",
  "STATE OF ",
  "COMMONWEALTH OF",
  "CITY OF",
  "COUNTY OF",
  "TOWN OF",
  "DEPARTMENT OF",
  "\\bDEPT\\b",
  "HOMELAND",
  "CUSTOMS",
  "JUSTICE",
  "FEDERAL (BUREAU|AVIATION|GOVERNMENT)",
  "UNITED STATES",
  "US (GOVERNMENT|ARMY|NAVY|AIR FORCE|COAST)",
  "NATIONAL GUARD",
  "COAST GUARD",
  "CIVIL AIR PATROL",
  "DRUG ENFORCEMENT"
].join("|"), "i");
var MEDICAL = new RegExp([
  "MED ?FLIGHT",
  "LIFE ?(FLIGHT|LINE|LINK|STAR|NET|GUARD)",
  "AIR ?(METHODS|MED|EVAC)",
  "AMBULANCE",
  "HOSPITAL",
  "\\bMEDICAL",
  "MEDEVAC",
  "MED-?TRANS",
  "REACH AIR",
  "METRO AVIATION",
  "HEALTH",
  "RESCUE",
  "DHART",
  "ANGEL FLIGHT"
].join("|"), "i");
var CALL = /^(MEDFLT|MEDEVAC|MEDIC|MDFLT|LIFE|LFLT|LN\d|BMF|MMF|DHART|DHRT|POLICE|TROOP|MSP\d|NYSP|CBP|OMAHA|EVAC|RESCUE|GUARD|ANGEL|NGF|AFLT|PAT\d|RCH|SAM\d|SPAR|VENUS|CNV)/;
var HELI = /^(A109|A119|A139|A149|A169|A189|ALO[23]|AS3[235B]|AS50|AS55|AS65|B06|B06T|B105|B212|B222|B230|B407|B412|B427|B429|B430|B47[GJ]|B505|BK17|CDUS|CH47|EC\d\d|EN28|EN48|EXPL|G2CA|GAZL|H47|H500|H60|H64|HU50|K126|KMAX|LAMA|LYNX|MD52|MD60|NH90|PUMA|R22|R44|R66|S61|S64|S65|S70|S76|S92|UH1|UH1Y|V22)$/;
var isHeli = (a) => a.category === "A7" || !!a.t && HELI.test(a.t);
function withhold(a) {
  if ((a.dbFlags ?? 0) & (1 | 4 | 8)) return "flag";
  if (a.hex.startsWith("~") || a.type?.startsWith("tisb_other") || a.type?.startsWith("tisb_track")) return "anonymous";
  if (parseInt(a.hex, 16) >= 11401160 && parseInt(a.hex, 16) <= 11534335) return "military";
  if (a.category?.startsWith("C")) return "surface";
  const own = a.ownOp ?? "", call = a.flight?.trim() ?? "";
  if (GOV.test(own)) return "government";
  if (MEDICAL.test(own) || CALL.test(call)) return "medical";
  if (isHeli(a) && !own) return "unknown rotorcraft";
  return void 0;
}
var AIRLINE = /^([A-Z]{3})(\d{1,4}[A-Z]{0,2})$/;
var CARRIERS = new Set("JBU DAL AAL UAL SWA ASA NKS FFT HAL RPA EDV JIA ENY GJS SKW ASH PDT QXE KAP TCN MXY VXP SCX ACA JZA ROU WJA POE BAW VIR AFR KLM DLH SWR AUA BEL IBE TAP EIN ICE SAS FIN LOT ITY AZA DLA AEA THY UAE QTR ETD ELY JAL KAL HAL AMX CMP AVA LAN TAM GTI FDX UPS CLX GEC ISR ETH RAM TVF CFG NBT PGT SIA CPA CSN CES CHH HVN SVA EVA ANA".split(" "));
var salt = randomBytes(16);
var privateId = (hex) => createHash("sha256").update(salt).update(hex).digest("hex").slice(0, 10);

// server/src/adapters/air/_runways.ts
var AIRPORT = CITY.airport;
var PAIRS = AIRPORT?.runways ?? [];
var RUNWAYS = PAIRS.flatMap(([a, alat, alon, b, blat, blon]) => {
  const len = distM(alat, alon, blat, blon);
  return [{ id: a, lat: alat, lon: alon, hdg: bearing(alat, alon, blat, blon), len }, { id: b, lat: blat, lon: blon, hdg: bearing(blat, blon, alat, alon), len }];
});
function classify(f) {
  if (f.alt > 1100 || f.gs < 45) return;
  let best;
  for (const r of RUNWAYS) {
    const turn = Math.abs((f.track - r.hdg + 540) % 360 - 180);
    if (turn > 12) continue;
    const d = distM(r.lat, r.lon, f.lat, f.lon), brg = bearing(r.lat, r.lon, f.lat, f.lon) - r.hdg, k = Math.PI / 180;
    const along = d * Math.cos(brg * k), cross = Math.abs(d * Math.sin(brg * k));
    if (along < 300 && along > -16e3 && f.vr < 1 && f.alt < -along * 0.075 + 160 && cross < 180 + -along * 0.02) {
      const s = cross + turn * 25;
      if (!best || s < best.score) best = { op: "arr", rwy: r.id, score: s };
    } else if (along > r.len * 0.35 && along < r.len + 4500 && f.vr > 2.5 && cross < 200 + Math.max(0, along - r.len) * 0.12) {
      const s = cross + turn * 25;
      if (!best || s < best.score) best = { op: "dep", rwy: r.id, score: s };
    }
  }
  return best && { op: best.op, rwy: best.rwy };
}
var RunwayLog = class {
  seen = /* @__PURE__ */ new Map();
  add(hex, op, rwy, t) {
    const k = hex + op + rwy, p = this.seen.get(k);
    if (!p) this.seen.set(k, { t, n: 1, op, rwy });
    else if (t > p.t) {
      p.t = t;
      p.n++;
    }
  }
  summary(now = Date.now(), windowMs = 45 * 6e4) {
    const arr = {}, dep = {};
    let last = 0;
    for (const [k, s] of this.seen) {
      if (now - s.t > windowMs) {
        this.seen.delete(k);
        continue;
      }
      if (s.n < 2) continue;
      const o = s.op === "arr" ? arr : dep;
      o[s.rwy] = (o[s.rwy] ?? 0) + 1;
      last = Math.max(last, s.t);
    }
    const ids = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([r]) => r);
    return { arrivals: ids(arr), departures: ids(dep), arrivalCounts: arr, departureCounts: dep, windowMin: windowMs / 6e4, last };
  }
};

// server/src/adapters/air/_routes.ts
var VRS = "https://raw.githubusercontent.com/vradarserver/standing-data/main";
var airports;
var airlines;
var routes2 = /* @__PURE__ */ new Map();
var tried = /* @__PURE__ */ new Map();
var busy = false;
var lastFetch = 0;
async function load(ctx, want) {
  airports ??= ctx.cacheGet("airports");
  airlines ??= ctx.cacheGet("airlines");
  if (!airlines) {
    const rows2 = csv(await ctx.text(`${VRS}/airlines/schema-01/airlines.csv`));
    ctx.cacheSet("airlines", airlines = Object.fromEntries(rows2.filter((r) => /^[A-Z]{3}$/.test(r.ICAO)).map((r) => [r.ICAO, r.Name])), 30 * 864e5);
    return;
  }
  if (!airports) {
    const rows2 = csv(await ctx.text("https://davidmegginson.github.io/ourairports-data/airports.csv", { timeoutMs: 6e4 }));
    airports = {};
    for (const r of rows2) if (/^(large|medium)_airport$/.test(r.type) && r.iata_code && r.ident.length === 4)
      airports[r.icao_code || r.ident] = [r.iata_code, r.municipality.replace(/\s*\(.*/, "") || r.name, +(+r.latitude_deg).toFixed(3), +(+r.longitude_deg).toFixed(3)];
    ctx.cacheSet("airports", airports, 30 * 864e5);
    return;
  }
  if (!want) return;
  tried.set(want, Date.now());
  const rows = csv(await ctx.text(`${VRS}/routes/schema-01/${want[0]}/${want}-all.csv`));
  const m = Object.fromEntries(rows.map((r) => [r.Callsign, r.AirportCodes]));
  routes2.set(want, m);
  ctx.cacheSet("routes:" + want, m, 7 * 864e5);
}
function warm(ctx, callsigns) {
  if (busy || Date.now() - lastFetch < 3e3) return;
  let want;
  for (const c of callsigns) {
    const a = AIRLINE.exec(c)?.[1];
    if (!a || routes2.has(a)) continue;
    const hit = ctx.cacheGet("routes:" + a);
    if (hit) {
      routes2.set(a, hit);
      continue;
    }
    if (Date.now() - (tried.get(a) ?? 0) > 6 * 36e5) {
      want = a;
      break;
    }
  }
  if (!want && airports && airlines) return;
  busy = true;
  lastFetch = Date.now();
  load(ctx, want).catch(() => {
    lastFetch = Date.now() + 6e4;
  }).finally(() => {
    busy = false;
  });
}
var airlineName = (callsign) => airlines?.[AIRLINE.exec(callsign)?.[1] ?? ""];
function route(callsign, lat, lon, low) {
  const codes = routes2.get(AIRLINE.exec(callsign)?.[1] ?? "")?.[callsign]?.split("-");
  if (!codes || !airports) return;
  let best;
  for (let i = 0; i + 1 < codes.length; i++) {
    const a = airports[codes[i]], b = airports[codes[i + 1]];
    if (!a || !b) continue;
    const len = distM(a[2], a[3], b[2], b[3]), detour = distM(a[2], a[3], lat, lon) + distM(lat, lon, b[2], b[3]) - len;
    if (detour > Math.max(15e4, len * 0.15)) continue;
    if (AIRPORT && (low === "arr" && codes[i + 1] !== AIRPORT.icao || low === "dep" && codes[i] !== AIRPORT.icao)) continue;
    if (!best || detour < best.detour) best = { detour, leg: { from: `${a[1]} (${a[0]})`, to: `${b[1]} (${b[0]})`, fromIata: a[0], toIata: b[0] } };
  }
  return best?.leg;
}

// server/src/adapters/air/aircraft.ts
var AT = CITY.air ?? { lat: +CITY.center.lat.toFixed(2), lon: +CITY.center.lon.toFixed(2), nm: 40 };
var HUB = AIRPORT ?? CITY.center;
var FI = `https://opendata.adsb.fi/api/v3/lat/${AT.lat}/lon/${AT.lon}/dist/${AT.nm}`;
var LOL = `https://api.adsb.lol/v2/point/${AT.lat}/${AT.lon}/${AT.nm}`;
var LOL_EVERY = { keyless: 175e3, keyed: 9e4 };
var GEOID = AIRPORT?.geoidM ?? 0;
var st = { fiAfter: 0, fiFails: 0, lolAfter: 0, lolAt: 0, fiError: void 0 };
var log = new RunwayLog();
var cleared = /* @__PURE__ */ new Map();
var typeTitle = (s) => s.replace(/(?<![\w-])([A-Z])([A-Z]{2,})(?![\w-])/g, (_, a, b) => a + b.toLowerCase()).replace(/\b(Airbus A)-(\d)/, "$1$2");
async function snapshot(ctx) {
  const prefer = ctx.secret("AIRCRAFT_PROVIDER"), t = Date.now();
  if (prefer !== "adsb.lol" && t >= st.fiAfter) {
    try {
      const d = await ctx.json(FI, { timeoutMs: 8e3 });
      st.fiFails = 0;
      st.fiError = void 0;
      return { list: d.aircraft ?? d.ac ?? [], now: ts(d.now) ?? t, via: "adsb.fi" };
    } catch (e) {
      st.fiError = e;
      st.fiFails++;
      st.fiAfter = t + Math.max(e instanceof HttpError ? e.retryAfterMs ?? 0 : 0, Math.min(2e4 * 2 ** st.fiFails, 6e5));
    }
  }
  if (t >= st.lolAfter) {
    const key = ctx.secret("ADSB_LOL_API_KEY");
    st.lolAfter = t + (key ? LOL_EVERY.keyed : LOL_EVERY.keyless);
    const d = await ctx.json(LOL, { timeoutMs: 25e3, headers: key ? { "x-api-key": key } : {} });
    st.lolAt = Date.now();
    return { list: d.ac ?? d.aircraft ?? [], now: ts(d.now) ?? t, via: "adsb.lol" };
  }
  if (t - st.lolAt < 2e5) return void 0;
  throw st.fiError ?? new Error("no aircraft provider available");
}
var aircraft_default = defineAdapter({
  id: "aircraft",
  intervalMs: 5e3,
  staleAfterMs: 6e4,
  optional: ["AIRCRAFT_PROVIDER", "ADSB_LOL_API_KEY"],
  async poll(ctx) {
    const snap = await snapshot(ctx);
    if (!snap) return;
    const { list, now, via } = snap, t0 = Date.now();
    for (const [h, t] of cleared) if (t0 - t > 24 * 36e5) cleared.delete(h);
    const qnhs = list.map((a) => a.nav_qnh).filter((q) => !!q && q > 940 && q < 1060 && Math.abs(q - 1013.25) > 0.3).sort((a, b) => a - b);
    const qnh = qnhs.length >= 5 ? qnhs[qnhs.length >> 1] : 1013.25;
    const out = [], calls = [];
    let withheld = 0;
    for (const a of list) {
      if (a.lat == null || a.lon == null) continue;
      const ground = a.alt_baro === "ground", age = a.seen_pos ?? 0;
      if (age > (ground ? 120 : 60)) continue;
      if (via === "adsb.lol" ? withhold(a) || !(cleared.has(a.hex) || CARRIERS.has(a.flight?.slice(0, 3) ?? "") && AIRLINE.test(a.flight?.trim() ?? "")) : withhold(a)) {
        withheld++;
        cleared.delete(a.hex);
        continue;
      }
      if (via === "adsb.fi") cleared.set(a.hex, t0);
      const t = now - age * 1e3, call = a.flight?.trim() || void 0, airline = call && AIRLINE.test(call) ? call : void 0;
      const alt = ground ? AIRPORT && distM(a.lat, a.lon, AIRPORT.lat, AIRPORT.lon) < 4e3 ? AIRPORT.groundM ?? 0 : void 0 : a.alt_geom != null ? Math.max(0, a.alt_geom * FT - GEOID) : typeof a.alt_baro === "number" ? Math.max(0, a.alt_baro * FT + (qnh - 1013.25) * 8.23) : void 0;
      const vr = (a.geom_rate ?? a.baro_rate) != null ? (a.geom_rate ?? a.baro_rate) * FT / 60 : void 0;
      const gs = a.gs != null ? a.gs * MPS_PER_KNOT : void 0, heading = a.track ?? a.true_heading;
      let rw;
      const heli = isHeli(a);
      if (AIRPORT && !ground && !heli && alt != null && gs != null && a.track != null && vr != null && distM(a.lat, a.lon, AIRPORT.lat, AIRPORT.lon) < 2e4) {
        rw = classify({ lat: a.lat, lon: a.lon, alt, track: a.track, gs, vr });
        if (rw && airline) log.add(a.hex, rw.op, rw.rwy, t);
      }
      if (airline) calls.push(airline);
      const leg = airline ? route(airline, a.lat, a.lon, rw?.op) : void 0, name = airline && airlineName(airline);
      const typeName = a.desc ? typeTitle(a.desc) : void 0;
      out.push({
        id: "aircraft:" + (airline ? a.hex : privateId(a.hex)),
        kind: heli ? "helicopter" : "aircraft",
        source: "aircraft",
        basis: "observed",
        // a registration used as a callsign identifies its owner, so private aircraft are described by type only
        label: airline ? name ? `${name} ${AIRLINE.exec(airline)[2]}` : airline : typeName ?? a.t ?? (heli ? "Helicopter" : "Private aircraft"),
        lat: a.lat,
        lon: a.lon,
        alt: alt == null ? void 0 : Math.round(alt),
        heading: heading ?? void 0,
        speed: gs == null ? void 0 : +gs.toFixed(1),
        t,
        expires: t0 + (via === "adsb.fi" ? 6e4 : 2e5),
        props: {
          callsign: airline,
          type: a.t,
          typeName,
          category: a.category,
          onGround: ground || void 0,
          vr: vr == null ? void 0 : +vr.toFixed(1),
          squawk: a.squawk,
          airline: name,
          from: leg?.from,
          to: leg?.to,
          routeBasis: leg ? "scheduled" : void 0,
          runway: rw?.rwy,
          phase: rw ? rw.op === "arr" ? `Landing runway ${rw.rwy}` : `Departing runway ${rw.rwy}` : void 0,
          via
        }
      });
    }
    ctx.setEntities(out);
    const low = out.filter((e) => inBounds(e.lat, e.lon, 0.2) && (e.alt ?? 0) < 3e3).sort((x, y) => distM(x.lat, x.lon, HUB.lat, HUB.lon) - distM(y.lat, y.lon, HUB.lat, HUB.lon));
    warm(ctx, [...low.map((e) => e.props.callsign).filter((c) => !!c), ...calls]);
    const s = log.summary();
    if (s.last) ctx.env("runways", { airport: AIRPORT?.iata, ...s, last: void 0 }, s.last, "estimated");
  }
});

// server/src/adapters/local/near.ts
var WAYS = ["βόρεια", "βορειοανατολικά", "ανατολικά", "νοτιοανατολικά", "νότια", "νοτιοδυτικά", "δυτικά", "βορειοδυτικά"];
function away(lat, lon) {
  const c = CITY.center, dx = (lon - c.lon) * Math.cos(c.lat * Math.PI / 180), dy = lat - c.lat;
  return { m: distM(lat, lon, c.lat, c.lon), way: WAYS[(Math.round(Math.atan2(dx, dy) / (Math.PI / 4)) + 8) % 8] };
}
var kilometres = (m) => {
  const n = Math.max(1, Math.round(m / 1e3));
  return `${n} ${n === 1 ? "χιλιόμετρο" : "χιλιόμετρα"}`;
};
// only a place on the map gets a mark; the rest is told in words
var spot = (lat, lon) => inBounds(lat, lon) ? { lat, lon } : {};
// the villages within 20 km or a little more, to tell about where something is (Wikidata, CC0), and their district: N Nicosia, L Larnaca. The map has the same list (assets/spot-*.js)
var VILLAGES = [
  ["Κόρνος", "Kornos", 34.922, 33.396, "L"], ["Σταυροβούνι", "Stavrovouni", 34.886, 33.436, "L"], ["Δελίκηπος", "Delikipos", 34.918, 33.362, "L"], ["Σιά", "Sia", 34.955, 33.390, "N"], ["Πυργά", "Pyrga", 34.926, 33.434, "L"],
  ["Μοσφιλωτή", "Mosfiloti", 34.953, 33.425, "L"], ["Ψευδάς", "Psevdas", 34.945, 33.461, "L"], ["Μαθιάτης", "Mathiatis", 34.963, 33.336, "N"], ["Αλάμπρα", "Alampra", 34.993, 33.402, "N"], ["Αγία Άννα", "Agia Anna", 34.943, 33.481, "L"],
  ["Λύμπια", "Lympia", 34.983, 33.450, "N"], ["Αγία Βαρβάρα", "Agia Varvara", 34.998, 33.369, "N"], ["Λυθροδόντας", "Lythrodontas", 34.951, 33.298, "N"], ["Αγγλισίδες", "Anglisides", 34.855, 33.456, "L"], ["Πάνω Λεύκαρα", "Pano Lefkara", 34.867, 33.307, "L"],
  ["Κάτω Λεύκαρα", "Kato Lefkara", 34.862, 33.317, "L"], ["Μενόγια", "Menogeia", 34.844, 33.441, "L"], ["Πέρα Χωριό", "Pera Chorio", 35.013, 33.390, "N"], ["Δάλι", "Dali", 35.021, 33.421, "N"], ["Κοτσιάτης", "Kotsiatis", 35.013, 33.350, "N"],
  ["Κοφίνου", "Kofinou", 34.824, 33.391, "L"], ["Νήσου", "Nisou", 35.022, 33.390, "N"], ["Καταλιόντας", "Kataliontas", 34.993, 33.308, "N"], ["Κάτω Δρυς", "Kato Drys", 34.851, 33.304, "L"], ["Αλεθρικό", "Alethriko", 34.861, 33.494, "L"],
  ["Κλαυδιά", "Klavdia", 34.893, 33.515, "L"], ["Λουρουκίνα", "Louroukina", 35.012, 33.464, "N"], ["Σκαρίνου", "Skarinou", 34.819, 33.359, "L"], ["Αναφωτία", "Anafotida", 34.824, 33.464, "L"], ["Απλάντα", "Aplanta", 34.830, 33.476, "L"],
  ["Μαργί", "Margi", 35.024, 33.326, "N"], ["Καλό Χωριό", "Kalo Chorio", 34.929, 33.536, "L"], ["Αναλιόντας", "Analiontas", 35.007, 33.291, "N"], ["Αλαμινός", "Alaminos", 34.807, 33.435, "L"], ["Άγιος Θεόδωρος", "Agios Theodoros", 34.800, 33.385, "L"],
  ["Κιβισίλι", "Kivisili", 34.840, 33.505, "L"], ["Καπέδες", "Kapedes", 34.976, 33.253, "N"], ["Ποταμιά", "Potamia", 35.043, 33.446, "N"], ["Βάβλα", "Vavla", 34.842, 33.269, "L"], ["Χοιροκοιτία", "Choirokoitia", 34.797, 33.335, "L"],
  ["Κόσιη", "Kosi", 34.967, 33.550, "L"], ["Βαβατσινιά", "Vavatsinia", 34.893, 33.229, "L"], ["Μαζωτός", "Mazotos", 34.804, 33.489, "L"], ["Καμπιά", "Kampia", 35.005, 33.251, "N"], ["Λάγια", "Lageia", 34.843, 33.247, "L"],
  ["Τερσεφάνου", "Tersefanou", 34.854, 33.547, "L"], ["Πετροφάνι", "Petrofani", 35.031, 33.509, "L"], ["Λατσιά", "Latsia", 35.103, 33.378, "N"], ["Γέρι", "Geri", 35.105, 33.419, "N"], ["Τσέρι", "Tseri", 35.072, 33.323, "N"],
  ["Άγιος Σωζόμενος", "Agios Sozomenos", 35.065, 33.439, "N"], ["Τόχνη", "Tochni", 34.781, 33.324, "L"], ["Σοφτάδες", "Softades", 34.836, 33.551, "L"], ["Πέρα", "Pera", 35.033, 33.254, "N"], ["Αραδίππου", "Aradippou", 34.948, 33.588, "L"],
  ["Πυρόι", "Pyrogi", 35.071, 33.486, "N"], ["Δρομολαξιά", "Dromolaxia", 34.874, 33.587, "L"], ["Κίτι", "Kiti", 34.849, 33.575, "L"], ["Αβδελλερό", "Avdellero", 35.010, 33.570, "L"]
];
var WAYS_EN = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"];
function area(lat, lon) {
  const near = VILLAGES.map((v) => ({ v, m: distM(lat, lon, v[2], v[3]) })).sort((a, b) => a.m - b.m), { v, m } = near[0], home = away(lat, lon);
  const way = (Math.round(Math.atan2((lon - v[3]) * Math.cos(lat * Math.PI / 180), lat - v[2]) / (Math.PI / 4)) + 8) % 8, k = (d) => Math.max(1, Math.round(d / 1e3));
  return {
    at: [+lat.toFixed(5), +lon.toFixed(5)],
    area: v[4] === "N" ? { el: `${v[0]}, επαρχία Λευκωσίας`, en: `${v[1]}, Nicosia district` } : { el: `${v[0]}, επαρχία Λάρνακας`, en: `${v[1]}, Larnaca district` },
    near: m < 1200 ? null : { el: `${k(m)} χλμ. ${WAYS[way]} από: ${v[0]}`, en: `${k(m)} km ${WAYS_EN[way]} of ${v[1]}` },
    from: home.m < 1500 ? { el: "μέσα ή δίπλα στον Κόρνο", en: "in or beside Kornos" } : { el: `${k(home.m)} χλμ. ${home.way} του Κόρνου`, en: `${k(home.m)} km ${WAYS_EN[WAYS.indexOf(home.way)]} of Kornos` }
  };
}

// Hot spots seen by the VIIRS satellites. 20 km keeps out the Vasilikos power station and cement works, which look like a fire every night.
var FIRMS = "https://firms.modaps.eosdis.nasa.gov/data/active_fire/";
var FIRE_M = 2e4;
function hotspots(text, now) {
  return csv(text).map((r) => {
    const hm = r.acq_time.padStart(4, "0");
    return { lat: +r.latitude, lon: +r.longitude, t: Date.parse(`${r.acq_date}T${hm.slice(0, 2)}:${hm.slice(2)}:00Z`), sure: r.confidence !== "low", mw: +r.frp };
  }).filter((p) => p.sure && now - p.t < 864e5 && distM(p.lat, p.lon, CITY.center.lat, CITY.center.lon) <= FIRE_M);
}
function fires(points, now) {
  const groups = [];
  for (const p of points.sort((a, b) => a.t - b.t)) {
    const g = groups.find((g2) => g2.some((q) => distM(p.lat, p.lon, q.lat, q.lon) < 1500));
    if (g) g.push(p);
    else groups.push([p]);
  }
  return groups.map((g) => {
    const first = g[0], near = g.map((p) => ({ ...p, ...away(p.lat, p.lon) })).sort((a, b) => a.m - b.m)[0], t = g.at(-1).t, age = now - t, props = area(near.lat, near.lon);
    return {
      id: `firms:${first.lat.toFixed(3)},${first.lon.toFixed(3)}:${first.t / 6e4}`,
      kind: "wildfire",
      source: "firms",
      basis: "observed",
      title: near.m < 1500 ? "Πιθανή φωτιά μέσα ή δίπλα στον Κόρνο" : `Πιθανή φωτιά ${kilometres(near.m)} ${near.way} του Κόρνου`,
      detail: "Ο δορυφόρος είδε κάτι πολύ ζεστό. Μπορεί να είναι και καύση κλαδιών. Δεν είναι επίσημη ειδοποίηση. Αν δεις φωτιά, κάλεσε το 112 ή το 1407.",
      ...spot(near.lat, near.lon),
      place: props.area.el,
      t,
      start: t,
      severity: age < 216e5 && near.m < 6e3 ? 3 : age < 432e5 ? 2 : 1,
      url: `https://firms.modaps.eosdis.nasa.gov/map/#d:24hrs;@${props.at[1]},${props.at[0]},13.0z`,
      expires: t + 864e5,
      props
    };
  });
}
var firms_default = defineAdapter({
  id: "firms",
  intervalMs: 3e5,
  async poll(ctx) {
    const now = Date.now(), files = (await Promise.allSettled([["noaa-20-viirs-c2", "J1"], ["noaa-21-viirs-c2", "J2"], ["suomi-npp-viirs-c2", "SUOMI"]].map(([dir, f]) => ctx.text(`${FIRMS}${dir}/csv/${f}_VIIRS_C2_Europe_24h.csv`)))).filter((r) => r.status === "fulfilled" && /\n\S/.test(r.value)).map((r) => r.value);
    if (!files.length) throw new Error("no fire file with rows in it");
    ctx.setEvents(fires(files.flatMap((f) => hotspots(f, now)), now));
  }
});

// Lightning seen by the imager on Meteosat-12: a small picture every five minutes, where a pixel with colour is a flash.
var LI = "https://view.eumetsat.int/geoserver/mtg_fd/li_afa/wms?service=WMS";
var FLASH_M = 5e4;
var PX = 80;
function rgba(png) {
  const w = png.readUInt32BE(16), h = png.readUInt32BE(20), parts = [];
  if (png.readUInt32BE(0) !== 2303741511 || png[24] !== 8 || png[25] !== 6 || png[28]) throw new Error("not the kind of picture expected");
  for (let i = 8; i < png.length; i += 12 + png.readUInt32BE(i)) if (png.toString("latin1", i + 4, i + 8) === "IDAT") parts.push(png.subarray(i + 8, i + 8 + png.readUInt32BE(i)));
  const raw = inflateSync(Buffer.concat(parts)), n = w * 4, out = Buffer.alloc(n * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (n + 1)];
    for (let x = 0; x < n; x++) {
      const a = x > 3 ? out[y * n + x - 4] : 0, b = y ? out[(y - 1) * n + x] : 0, c = x > 3 && y ? out[(y - 1) * n + x - 4] : 0;
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      out[y * n + x] = raw[y * (n + 1) + 1 + x] + [0, a, b, a + b >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][f];
    }
  }
  return { w, h, out };
}
function nearestFlash(png, box) {
  const { w, h, out } = rgba(png);
  let best = null;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (out[(y * w + x) * 4 + 3] > 127) {
    const lat = box.north - (y + 0.5) / h * (box.north - box.south), lon = box.west + (x + 0.5) / w * (box.east - box.west), a = away(lat, lon);
    if (a.m <= FLASH_M && (!best || a.m < best.m)) best = { lat, lon, ...a };
  }
  return best;
}
var lightning_default = defineAdapter({
  id: "eumetsat-li",
  intervalMs: 18e4,
  async poll(ctx) {
    const last = Date.parse(/<Dimension name="time"[^>]*>[^<]*\/([^/<]+)\/PT5M</.exec(await ctx.text(LI + "&version=1.3.0&request=GetCapabilities"))?.[1] ?? ""), now = Date.now();
    if (!(now - last < 36e5)) throw new Error("no recent lightning picture");
    const c = CITY.center, dy = FLASH_M / 111e3, dx = dy / Math.cos(c.lat * Math.PI / 180), box = { south: c.lat - dy, north: c.lat + dy, west: c.lon - dx, east: c.lon + dx };
    const frame = async (ago) => {
      const t = last - ago * 6e4, png = await ctx.buffer(`${LI}&version=1.1.1&request=GetMap&layers=li_afa&styles=&srs=EPSG:4326&bbox=${box.west},${box.south},${box.east},${box.north}&width=${PX}&height=${PX}&format=image/png&transparent=true&time=${new Date(t).toISOString()}`), hit = nearestFlash(png, box);
      return hit && { ...hit, t };
    };
    const closest = (a) => a.filter(Boolean).sort((p, q) => p.m - q.m)[0];
    const frames = await Promise.all([0, 5, 10, 20, 25, 30].map(frame)), hit = closest(frames.slice(0, 3)), before = closest(frames.slice(3));
    if (!hit) return ctx.setEvents([]);
    const t = Math.max(...frames.slice(0, 3).filter(Boolean).map((f) => f.t)), trend = !before ? "" : before.m - hit.m > 5e3 ? ", πλησιάζουν" : hit.m - before.m > 5e3 ? ", απομακρύνονται" : "";
    ctx.setEvents([{
      id: `eumetsat-li:${Math.floor(t / 108e5)}`,
      kind: "lightning",
      source: "eumetsat-li",
      basis: "observed",
      title: hit.m < 6e3 ? "Κεραυνοί πάνω από τον Κόρνο ή πολύ κοντά" : `Κεραυνοί ${kilometres(hit.m)} ${hit.way} του Κόρνου${trend}`,
      detail: "Τους είδε ο δορυφόρος Meteosat. Η εικόνα του φτάνει με καθυστέρηση. Η απόσταση είναι κατά προσέγγιση.",
      ...spot(hit.lat, hit.lon),
      t,
      start: t,
      severity: hit.m < 2e4 ? 2 : 1,
      url: "https://view.eumetsat.int/productviewer?v=default",
      expires: t + 27e5,
      props: {}
    }]);
  }
});

// news about the village: headlines only, each one a link to the paper that wrote it
var NEWS_DAYS = 92; // three months
var NEWS = "https://news.google.com/rss/search?hl=el&gl=CY&ceid=CY:el&q=";
var bare = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
var words = (s) => new Set(bare(s).match(/[a-zα-ω]{4,}/g)?.map((w) => w.slice(0, 6)) ?? []);
var unxml = (s) => plain(plain((s ?? "").replace(/<!\[CDATA\[|\]\]>/g, ""), 400), 220);
function headlines(xml, now = Date.now()) {
  const out = [];
  for (const [, it] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const tag = (k) => new RegExp(`<${k}[^>]*>([\\s\\S]*?)</${k}>`).exec(it)?.[1] ?? "";
    const from = unxml(tag("source")), t = Date.parse(tag("pubDate")), url = plain(tag("link"), 4000), full = unxml(tag("title"));
    const title = from && full.endsWith(" - " + from) ? full.slice(0, -from.length - 3) : full;
    if (/Κ[οό]ρνο[ςυ]?(?![α-ωά-ώ])|ΚΟΡΝΟ/.test(title) && now - t < NEWS_DAYS * 864e5 && t < now + 36e5 && /^https:\/\//.test(url)) out.push({ title, from: from.replace(/^https?:\/\/(www\.)?|\/$/g, ""), t, url });
  }
  return out;
}
// the same story from many papers is told once, by the first that wrote it
function stories(list) {
  const kept = [];
  for (const n of [...list].sort((a, b) => a.t - b.t)) {
    const w = words(n.title), same = kept.find((k) => Math.abs(k.t - n.t) < 2 * 864e5 && [...w].filter((x) => k.w.has(x)).length >= 0.4 * Math.min(w.size, k.w.size));
    if (same) { if (same.from !== n.from) same.also.add(n.from); } else kept.push({ ...n, w, also: new Set() });
  }
  return kept.sort((a, b) => b.t - a.t);
}
var news_default = defineAdapter({
  id: "kornos-news",
  intervalMs: 15 * 6e4,
  async poll(ctx) {
    const ask = (q) => ctx.text(NEWS + encodeURIComponent(`"${q}" when:${NEWS_DAYS}d`), { timeoutMs: 6e3 }), names = ["Κόρνος", "Κόρνο", "Κόρνου"];
    // Google at times refuses one of the three: it is asked once more, and what was found before stays
    const got = await Promise.allSettled(names.map((q, i) => ask(q).catch(() => new Promise((r) => setTimeout(r, 1500 + 700 * i)).then(() => ask(q)))));
    const ok = got.filter((g) => g.status === "fulfilled"), now = Date.now();
    if (!ok.length) throw new Error("no news feed");
    if (ok.length < names.length) ctx.note?.("part");
    const seen = new Map([...ctx.cacheGet("news:seen") ?? []].filter(([, n]) => now - n.t < NEWS_DAYS * 864e5));
    for (const n of ok.flatMap((g) => headlines(g.value))) seen.set(n.url, n);
    ctx.cacheSet("news:seen", seen);
    ctx.setEvents(stories([...seen.values()]).slice(0, 60).map((n) => ({
      // papers often give only the day: the title tells apart those of the same time
      id: `kornos-news:${n.t}:${[...n.title].reduce((h, c) => Math.imul(h, 31) + c.codePointAt(0) >>> 0, 7).toString(36)}`,
      kind: "news",
      source: "kornos-news",
      basis: "observed",
      title: n.title,
      place: n.from,
      ...n.also.size ? { detail: `Το έγραψαν επίσης: ${[...n.also].slice(0, 5).join(", ")}.` } : {},
      t: n.t,
      severity: 1,
      url: n.url,
      expires: Date.now() + 2 * 36e5,
      props: { league: "Ειδήσεις" }
    })));
  }
});
// what the municipality of Lefkara announces: what names Kornos, in its title or its text, and what is for the whole municipality
var DIMOS = "https://lefkara.org.cy/el/news";
function announcements(html) {
  return html.split('<article class="news-list-item"').slice(1).map((a) => {
    const d = /class="news-date">\s*(\d\d)-(\d\d)-(\d{4})/.exec(a), url = /href="\s*(https:\/\/lefkara\.org\.cy\/el\/news-details\/[^"]+)"/.exec(a)?.[1].trim(), title = plain(/class="news-title">([\s\S]*?)<\/h4>/.exec(a)?.[1], 220);
    return d && url && title ? { title, url, t: localTime(`${d[3]}-${d[2]}-${d[1]}T09:00`) } : null;
  }).filter(Boolean);
}
var namesKornos = (s) => /(^|[^α-ω])κορνο/.test(bare(s));
var elsewhere = (title) => /(^|[^α-ω])δ\.?\s?δ\.?([^α-ω]|$)|λευκαρα/.test(bare(title));
var dimos_default = defineAdapter({
  id: "dimos-lefkaron",
  intervalMs: 15 * 6e4,
  async poll(ctx) {
    const list = announcements(await ctx.text(DIMOS, { timeoutMs: 8e3 })), now = Date.now();
    if (!list.length) throw new Error("no announcements");
    const kept = await Promise.all(list.filter((n) => now - n.t < 45 * 864e5 && n.t < now + 864e5).map(async (n) => {
      if (namesKornos(n.title)) return n;
      let text = ctx.cacheGet(n.url);
      if (text === void 0) try {
        const page = await ctx.text(n.url, { timeoutMs: 6e3 });
        text = plain(page.replace(/<(nav|header|footer)[\s\S]*?<\/\1>/gi, " "), 2e4);
        ctx.cacheSet(n.url, text);
      } catch {
        text = "";
      }
      return namesKornos(text) || !elsewhere(n.title) ? n : null;
    }));
    ctx.setEvents(kept.filter(Boolean).map((n) => ({
      id: `dimos-lefkaron:${n.url.slice(n.url.lastIndexOf("/") + 1)}`,
      kind: "news",
      source: "dimos-lefkaron",
      basis: "observed",
      title: n.title,
      t: Math.min(n.t, now),
      severity: 1,
      url: encodeURI(n.url),
      expires: now + 3 * 36e5,
      props: { league: "Ανακοίνωση" }
    })));
  }
});
// the posts of the Facebook pages of Kornos, through a service that makes a feed of each; the setting FACEBOOK_RSS on Vercel has their addresses, with a space or a comma between them
var FACEBOOK = (globalThis.process?.env?.FACEBOOK_RSS ?? "").split(/[\s,]+/).filter((u) => /^https?:\/\//.test(u));
function facebookPosts(xml, now) {
  if (!/<(rss|feed)\b/.test(xml)) throw new Error("not a feed");
  const head = xml.split(/<item\b/)[0], page = unxml(/<title[^>]*>([\s\S]*?)<\/title>/.exec(head)?.[1]).replace(/\s*[-|–·]\s*Facebook.*$/i, "").trim(), out = [];
  for (const [, it] of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/g)) {
    const tag = (k) => new RegExp(`<${k}[^>]*>([\\s\\S]*?)</${k}>`).exec(it)?.[1] ?? "", t = Date.parse(tag("pubDate")), url = plain(tag("link").replace(/<!\[CDATA\[|\]\]>/g, ""), 4000), title = unxml(tag("title")) || unxml(tag("description"));
    if (!title || !/^https:\/\//.test(url) || !(now - t < 45 * 864e5) || t > now + 36e5) continue;
    out.push({ id: `kornos-facebook:${url}`, kind: "news", source: "kornos-facebook", basis: "observed", title: title.length > 160 ? title.slice(0, 159).trimEnd() + "…" : title, ...page ? { place: page } : {}, t, severity: 1, url, expires: now + 2 * 36e5, props: { league: "Ανάρτηση" } });
  }
  return out.sort((a, b) => b.t - a.t).slice(0, 8);
}
var facebook_default = defineAdapter({
  id: "kornos-facebook",
  intervalMs: 30 * 6e4,
  async poll(ctx) {
    const now = Date.now(), got = await Promise.allSettled(FACEBOOK.map(async (u) => facebookPosts(await ctx.text(u, { timeoutMs: 8e3 }), now)));
    got.forEach((g, i) => { if (g.status === "rejected") console.warn(`Facebook feed ${i + 1} of ${got.length} could not be read: ${g.reason?.message}`); });
    const ok = got.filter((g) => g.status === "fulfilled");
    if (!ok.length) throw new Error("no Facebook feed");
    const ev = new Map(ok.flatMap((g) => g.value).map((e) => [e.url, e]));
    ctx.setEvents([...ev.values()].sort((a, b) => b.t - a.t).slice(0, 24));
  }
});
// the matches of the rural league of Nicosia that are played at the stadium of Kornos
var CLUBS = { apop: "ΑΠΟΠ Παλαιχωρίου", aris: "Άρης Πέρα Ορεινής", "ate-pek": "ΑΤΕ-ΠΕΚ Εργατών", doxa: "Δόξα Παλαιομετόχου", enab: "ΕΝΑΒ Αγίας Βαρβάρας", ethnikos: "Εθνικός Δευτεράς", evagoras: "Ευαγόρας Αγίων Τριμιθιάς", kormakitis: "Κορμακίτης", lenas: "Λένας Χανδριών", parthenonas: "Παρθενώνας Λατσιών", stavraetos: "Σταυραετός Κλήρου", thoi: "ΘΟΙ Καπέδων" };
function fixtures(html) {
  const s = [...html.matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)].map((m) => JSON.parse(m[1])).join("");
  return [...s.matchAll(/\{"id":"[^"]+","season":[^{}]*\}/g)].map((m) => JSON.parse(m[0]));
}
var epopl_default = defineAdapter({
  id: "epopl",
  intervalMs: 15 * 6e4,
  async poll(ctx) {
    const all = fixtures(await ctx.text("https://epopl.org.cy/agones", { timeoutMs: 6e3 })), now = Date.now(), ev = [];
    if (!all.length) throw new Error("no fixtures");
    for (const m of all) {
      if (!/Κόρνο/.test(m.venue ?? "") || !/^\d\d:\d\d$/.test(m.kickoff ?? "")) continue;
      const start = localTime(`${m.date}T${m.kickoff}`), end = start + 110 * 6e4, home = CLUBS[m.homeId] ?? m.homeId, away = CLUBS[m.awayId] ?? m.awayId, done = typeof m.homeGoals === "number" && typeof m.awayGoals === "number";
      if (!start || start > now + 8 * 864e5 || now > end + 5 * 864e5) continue;
      const base = { source: "epopl", basis: "observed", ...spot(34.91734, 33.40426), place: "Δημοτικό Στάδιο Κόρνου", severity: 1, url: "https://epopl.org.cy/agones", expires: now + 2 * 36e5 };
      const props = { league: "Πρωτάθλημα ΕΠΟΠΛ", home, away, ...done ? { score: `${m.homeGoals} – ${m.awayGoals}` } : {} };
      if (now < end) ev.push({ ...base, id: `epopl:${m.id}`, kind: "sports", title: `${home} – ${away}`, t: start, start, end, props });
      if (now < start) ev.push({ ...base, id: `epopl:${m.id}:soon`, kind: "news", title: `Αγώνας στο γήπεδο Κόρνου: ${home} – ${away}, ${new Date(start).toLocaleDateString("el-GR", { timeZone: CITY.tz, weekday: "long", day: "numeric", month: "long" })} στις ${m.kickoff}`, t: now - now % 36e5, props });
      else if (done && now >= end) ev.push({ ...base, id: `epopl:${m.id}:result`, kind: "news", title: `Στο γήπεδο Κόρνου: ${home} – ${away} ${m.homeGoals}-${m.awayGoals}`, t: end, props });
    }
    ctx.setEvents(ev);
  }
});

// tools/kornos-live.mjs
var feeds = [cyprus_buses_default, aircraft_default, ...cynap_default.filter((a) => ["cynap-speeds", "cynap-events"].includes(a.id)), local_default.find((a) => a.id === "dom-stations"), firms_default, lightning_default, news_default, epopl_default, dimos_default, ...FACEBOOK.length ? [facebook_default] : []];
var references = /* @__PURE__ */ new Map();
var cache = /* @__PURE__ */ new Map();
var pending = /* @__PURE__ */ new Map();
async function request(url, options) {
  const r = await fetch(url, { signal: AbortSignal.timeout(Math.min(options?.timeoutMs || 1e4, 15e3)), headers: options?.headers });
  if (!r.ok) throw Error(String(r.status));
  return r;
}
async function load2(a) {
  const id = a.id, now = Date.now(), old = cache.get(id);
  if (old && now < old.next) return old;
  if (pending.has(id)) return pending.get(id);
  const job = (async () => {
    const row = { up: [], ev: [], health: { id, intervalMs: a.intervalMs, state: "starting", failures: 0, lastAttempt: now } };
    try {
      await a.poll({
        text: async (...args) => (await request(...args)).text(),
        json: async (...args) => (await request(...args)).json(),
        buffer: async (...args) => Buffer.from(await (await request(...args)).arrayBuffer()),
        setEntities: (items) => row.up = items,
        setEvents: (items) => row.ev = items,
        note: (v) => row.health.note = v,
        cacheGet: (k) => references.get(k),
        cacheSet: (k, v) => references.set(k, v),
        env: () => {
        },
        secret: () => void 0,
        log: () => {
        },
        signal: AbortSignal.timeout(6e4)
      });
      Object.assign(row.health, { state: "ok", lastSuccess: Date.now(), latencyMs: Date.now() - now });
    } catch {
      row.health.state = "error";
      row.health.failures = 1;
      // one failed read does not empty the map: what was there stays for a while
      const ok = old?.health.lastSuccess;
      if (ok && now - ok < Math.max(6e5, 2 * a.intervalMs)) {
        row.up = old.up.filter((e) => !(e.expires < now));
        row.ev = old.ev.filter((e) => !(e.expires < now));
        row.health.lastSuccess = ok;
      }
    }
    row.health.entities = row.up.length;
    row.health.events = row.ev.length;
    row.next = Date.now() + (row.health.failures ? 3e4 : row.health.note === "part" ? 12e4 : Math.max(a.minMs ?? 15e3, a.intervalMs));
    cache.set(id, row);
    return row;
  })();
  pending.set(id, job);
  try {
    return await job;
  } finally {
    pending.delete(id);
  }
}
async function once(ids) {
  const rows = await Promise.all(feeds.filter((a) => ids.includes(a.id)).map(load2));
  return { now: Date.now(), up: rows.flatMap((r) => r.up), ev: rows.flatMap((r) => r.ev), health: rows.map((r) => r.health) };
}
// a slow source does not hold up the buses: after a moment its last answer goes out, and the new one with the next
var later = (p) => globalThis[Symbol.for("@vercel/request-context")]?.get?.()?.waitUntil?.(p);
function soon(a) {
  const old = cache.get(a.id), job = load2(a);
  if (!old) return job;
  later(job);
  let timer;
  return Promise.race([job, new Promise((r) => timer = setTimeout(r, 1200, old))]).finally(() => clearTimeout(timer));
}
async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method !== "GET") {
    res.statusCode = 405;
    res.end();
    return;
  }
  const rows = await Promise.all(feeds.map(soon));
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=8");
  res.end(JSON.stringify({ now: Date.now(), up: rows.flatMap((r) => r.up), ev: rows.flatMap((r) => r.ev), health: rows.map((r) => r.health) }));
}
export {
  handler as default,
  once
};
