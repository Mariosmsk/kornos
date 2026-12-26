// © 2026 Marios S. Kyriakou. All rights reserved.
// What is worth a message: aircraft about to pass over Kornos, lightning and official warnings, fires.
// And the announcements of city/posts.json that say "notify": true.
// Each is { id, kind: air|weather|fire|notice, until, el: [title, text], en: [title, text] }.
const HOME = { lat: 34.9226, lon: 33.393 }, AREA = [34.4, 32.1, 35.85, 34.75]; // as in the map (headsUp)
const R = 6371e3, RAD = Math.PI / 180;
const NEAR = 2000, OVER = 2500, SOON = 300, SURE = 120; // metres, metres, seconds, seconds
const WAYS = { el: ['τα βόρεια', 'τα βορειοανατολικά', 'τα ανατολικά', 'τα νοτιοανατολικά', 'τα νότια', 'τα νοτιοδυτικά', 'τα δυτικά', 'τα βορειοδυτικά'], en: ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'] };

export const night = t => { const h = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Nicosia', hour: '2-digit', hourCycle: 'h23' }).format(t); return h >= 22 || h < 7; };

// how near its straight way passes (m), in how many seconds, and how far it is now
export function pass(p, heading, speed) {
  const a = Math.sin((HOME.lat - p.lat) * RAD / 2) ** 2 + Math.cos(p.lat * RAD) * Math.cos(HOME.lat * RAD) * Math.sin((HOME.lon - p.lon) * RAD / 2) ** 2, dist = 2 * R * Math.asin(Math.sqrt(a));
  const to = Math.atan2(Math.sin((HOME.lon - p.lon) * RAD) * Math.cos(HOME.lat * RAD), Math.cos(p.lat * RAD) * Math.sin(HOME.lat * RAD) - Math.sin(p.lat * RAD) * Math.cos(HOME.lat * RAD) * Math.cos((HOME.lon - p.lon) * RAD));
  const off = to - heading * RAD, miss = Math.asin(Math.sin(dist / R) * Math.sin(off)), along = Math.acos(Math.min(1, Math.cos(dist / R) / Math.cos(miss))) * Math.sign(Math.cos(off));
  return { miss: Math.abs(miss) * R, eta: along * R / speed, dist };
}

// aimed: the aircraft that were coming a minute ago. One that only turns this way is told when it is seen twice, or when it is close
export function planes(up, now, aimed) {
  const out = [], aim = new Set;
  for (const e of up) {
    if (e.kind !== 'aircraft' && e.kind !== 'helicopter' || e.props?.onGround || e.heading == null || !(e.speed > 20) || e.lat < AREA[0] || e.lon < AREA[1] || e.lat > AREA[2] || e.lon > AREA[3]) continue;
    const age = (now - e.t) / 1e3, { miss, eta, dist } = pass(e, e.heading, e.speed), left = eta - age;
    if (age > 120 || (e.alt ?? 9e3) < 1500 && dist > 9e3) continue;
    const over = dist < OVER && age < 30;
    if (!over) {
      if (miss > NEAR || left < 15) continue;
      aim.add(e.id);
      if (left > SOON || left > SURE && !aimed.has(e.id)) continue;
    }
    const min = Math.max(1, Math.round(left / 60)), from = Math.round((e.heading + 180) % 360 / 45) % 8, up_ = e.alt ? Math.round(e.alt / 100) * 100 : 0, way = e.props?.from && e.props?.to ? `${e.props.from} → ${e.props.to}` : '';
    const who = e.label || (e.kind === 'helicopter' ? 'Helicopter' : 'Aircraft');
    const text = (soon, high) => [over ? '' : soon, up_ ? high : '', e.props?.typeName !== who ? e.props?.typeName : '', way].filter(Boolean).join(' · ');
    out.push({
      id: e.id, kind: 'air', until: now + Math.max(60, left + 30) * 1e3,
      el: [over ? `✈ ${who}: πάνω από τον Κόρνο τώρα` : `✈ ${who}: θα περάσει πάνω από τον Κόρνο`, text(`σε περίπου ${min} λεπτ${min === 1 ? 'ό' : 'ά'}, από ${WAYS.el[from]}`, `${up_} μ. ύψος`)],
      en: [over ? `✈ ${who} is over Kornos now` : `✈ ${who} will pass over Kornos`, text(`in about ${min} min, from the ${WAYS.en[from]}`, `${up_} m up`)],
    });
  }
  return { out, aim };
}

// the satellites: lightning within 20 km, and fires of the last hours. The texts of the map are Greek; only the titles are told in English
export function events(ev, now) {
  return ev.filter(e => e.severity >= 2 && (e.expires ?? Infinity) > now && (e.kind === 'lightning' || e.kind === 'wildfire')).map(e => {
    const fire = e.kind === 'wildfire', icon = fire ? '🔥' : '⚡', p = e.props;
    // where it is: about which village, and the spot itself for the map that opens
    if (fire && p?.area && p.from) return {
      id: e.id, kind: 'fire', until: now + 6 * 36e5, spot: p.at,
      el: [`🔥 Πιθανή φωτιά: ${p.area.el}`, `${p.from.el}${p.near ? `, ${p.near.el}` : ''}. Πάτησε για το σημείο στον χάρτη. ${e.detail ?? ''}`],
      en: [`🔥 Possible fire: ${p.area.en}`, `${p.from.en}${p.near ? `, ${p.near.en}` : ''}. Tap for the spot on the map. A satellite saw something very hot. It may be branches being burnt. This is not an official warning. If you see a fire, call 112 or 1407.`],
    };
    return {
      id: e.id, kind: fire ? 'fire' : 'weather', until: now + (fire ? 6 * 36e5 : 18e5), el: [`${icon} ${e.title}`, e.detail ?? ''],
      en: fire ? [`${icon} Possible fire near Kornos`, 'A satellite saw something very hot. It may be branches being burnt. This is not an official warning. If you see a fire, call 112 or 1407.'] : [`${icon} Lightning near Kornos`, 'Seen by the Meteosat satellite, with some delay.'],
    };
  });
}

// the announcements written down by hand: only those with "notify": true, on their own day; one of something that will take place also the day after
const date = t => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Nicosia', year: 'numeric', month: '2-digit', day: '2-digit' }).format(t);
export function notices(posts, now) {
  const today = date(now), before = date(now - 864e5);
  return (Array.isArray(posts) ? posts : []).filter(p => p?.notify === true && typeof p.title === 'string' && p.title.trim() && (String(p.date).slice(0, 10) === today || p.start && String(p.date).slice(0, 10) === before && String(p.start).slice(0, 10) >= today)).map(p => {
    let h = 2166136261; for (const c of String(p.url ?? p.title.trim())) h = Math.imul(h ^ c.codePointAt(0), 16777619);
    const [head, ...rest] = p.title.trim().split(/(?<=[!;])\s+|:\s+/), text = [p.short || head, rest.join(' ') || String(p.page ?? '')].map(s => s.slice(0, 300));
    return { id: `notice:${(h >>> 0).toString(36)}`, kind: 'notice', until: now + 6 * 36e5, el: text, en: text };
  });
}

// MeteoAlarm, the official warnings of the Department of Meteorology: orange and red
const KINDS = [[/wind/i, 'άνεμος', 'wind'], [/snow|ice/i, 'χιόνι ή πάγος', 'snow or ice'], [/thunder/i, 'καταιγίδα', 'thunderstorm'], [/fog/i, 'ομίχλη', 'fog'], [/high.?temp|heat/i, 'υψηλή θερμοκρασία', 'high temperature'], [/low.?temp|cold/i, 'χαμηλή θερμοκρασία', 'low temperature'], [/coast/i, 'θάλασσα και ακτές', 'coastal event'], [/fire/i, 'κίνδυνος πυρκαγιάς', 'forest fire danger'], [/flood/i, 'πλημμύρα', 'flood'], [/rain/i, 'βροχή', 'rain']];
const plain = s => s.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
export function warnings(xml, now) {
  const out = new Map;
  for (const [, x] of xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/g)) {
    const one = n => plain(x.match(new RegExp(`<(?:cap:)?${n}\\b[^>]*>([\\s\\S]*?)</(?:cap:)?${n}>`))?.[1] ?? '');
    const level = one('severity'), start = Date.parse(one('onset') || one('effective')), end = Date.parse(one('expires'));
    if (!/^(Severe|Extreme)$/.test(level) || /cancel/i.test(one('message_type')) || /^(test|exercise|draft)$/i.test(one('status')) || !(end > now) || start > now + 864e5) continue;
    const red = level === 'Extreme', event = one('event') || one('title'), what = KINDS.find(k => k[0].test(event)), area = one('areaDesc');
    const at = lang => { const f = new Intl.DateTimeFormat(lang, { timeZone: 'Asia/Nicosia', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); return `${start ? f.format(start) : ''} – ${f.format(end)}`; };
    const id = `meteoalarm:${level}:${what?.[2] ?? event}:${new Date(end).toISOString().slice(0, 10)}`, old = out.get(id);
    if (old) { if (area && !old.areas.includes(area)) old.areas.push(area); continue; }
    out.set(id, { id, kind: 'weather', until: Math.min(end, now + 6 * 36e5), red, what, event, areas: area ? [area] : [], at });
  }
  return [...out.values()].map(({ red, what, event, areas, at, ...n }) => ({
    ...n,
    el: [`${red ? '🔴 Κόκκινη' : '🟠 Πορτοκαλί'} προειδοποίηση: ${what?.[1] ?? event}`, [at('el-GR'), areas.join(', '), 'Τμήμα Μετεωρολογίας, MeteoAlarm'].filter(Boolean).join(' · ')],
    en: [`${red ? '🔴 Red' : '🟠 Orange'} warning: ${what?.[2] ?? event}`, [at('en-GB'), areas.join(', '), 'Department of Meteorology, MeteoAlarm'].filter(Boolean).join(' · ')],
  }));
}
