// © 2026 Marios S. Kyriakou. All rights reserved.
// Where a fire is: a small map around Kornos, as most of them are farther than the map of the village goes
const LAT = 34.9226, LON = 33.393, safe = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const km = ([lat, lon]) => [(lon - LON) * 91.374, (LAT - lat) * 110.939];
// the villages around, with their district: N Nicosia, L Larnaca (the same list as in api/live.mjs)
const VILLAGES = [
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
// the spot of a fire: told with it, or read from its name (firms:35.073,33.488:…)
const at_ = e => { const p = e.props?.at ?? /^firms:(\d+\.\d+),(\d+\.\d+):/.exec(e.id ?? '')?.slice(1).map(Number); return Array.isArray(p) && p.length === 2 && p.every(Number.isFinite) ? p : null; };
const by = at => { const f = km(at); return VILLAGES.map(v => { const q = km([v[2], v[3]]); return { v, p: q, d: Math.hypot(q[0] - f[0], q[1] - f[1]) }; }).sort((a, b) => a.d - b.d); };
const named = (v, en) => en ? `${v[1]}, ${v[4] === 'N' ? 'Nicosia' : 'Larnaca'} district` : `${v[0]}, επαρχία ${v[4] === 'N' ? 'Λευκωσίας' : 'Λάρνακας'}`;
export const placeOf = (e, en) => { const at = e.kind === 'wildfire' && at_(e); return at ? named(by(at)[0].v, en) : ''; };
const WAY = [['βόρεια', 'north'], ['βορειοανατολικά', 'north-east'], ['ανατολικά', 'east'], ['νοτιοανατολικά', 'south-east'], ['νότια', 'south'], ['νοτιοδυτικά', 'south-west'], ['δυτικά', 'west'], ['βορειοδυτικά', 'north-west']];
const way = (p, q, en) => { const x = p[0] - q[0], y = q[1] - p[1], n = Math.max(1, Math.round(Math.hypot(x, y))), w = WAY[(Math.round(Math.atan2(x, y) / (Math.PI / 4)) + 8) % 8][en ? 1 : 0]; return en ? `${n} km ${w} of` : `${n} χλμ. ${w}`; };
export function spot(X, en, e) {
  const at = at_(e); if (!at) return null;
  const f = km(at), list = by(at), first = list[0], near = list.filter(q => q.v[0] !== 'Κόρνος').slice(0, 5).map(q => ({ n: q.v[en ? 1 : 0], p: q.p })), all = [[0, 0], f, ...near.map(q => q.p)];
  const lo = [0, 1].map(i => Math.min(...all.map(p => p[i]))), hi = [0, 1].map(i => Math.max(...all.map(p => p[i]))), W = 300, H = 210, k = Math.min((W - 96) / Math.max(4, hi[0] - lo[0]), (H - 52) / Math.max(4, hi[1] - lo[1]));
  const to = p => [W / 2 + (p[0] - (lo[0] + hi[0]) / 2) * k, H / 2 + (p[1] - (lo[1] + hi[1]) / 2) * k].map(v => +v.toFixed(1)), [cx, cy] = to([0, 0]), [fx, fy] = to(f);
  const taken = [[fx, fy - 4, 9]], text = (x, y, s, how) => { // a name that would cover another one is left out
    const w = s.length * 3.1, spots = [[x, y - 8], [x, y + 15]].map(([a, b]) => [Math.min(W - w - 3, Math.max(w + 3, a)), b]), free = spots.find(([a, b]) => b > 10 && b < H - 4 && !taken.some(t => Math.abs(t[0] - a) < t[2] + w + 2 && Math.abs(t[1] - b) < 11));
    if (!free) return ''; taken.push([...free, w]); return `<text x="${free[0]}" y="${free[1]}" ${how}>${safe(s)}</text>`; };
  const rings = [5, 10, 15, 20].filter(r => r * k > 26).map(r => `<circle cx="${cx}" cy="${cy}" r="${(r * k).toFixed(1)}" fill="none" stroke="#b9a88f" stroke-dasharray="3 4"/>`).join('');
  const dot = q => { const [x, y] = to(q.p); return `<circle cx="${x}" cy="${y}" r="3" fill="#6d5a48"/>`; };
  const home = text(cx, cy, en ? 'Kornos' : 'Κόρνος', 'font-weight="700" fill="#a8431f"'), names = near.map(q => text(...to(q.p), q.n, 'fill="#4a3a2c"')).join('');
  const fig = X('figure', { class: 'firemap' }); fig.style.margin = '10px 0';
  fig.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${en ? 'The place of the fire around Kornos' : 'Το σημείο της φωτιάς γύρω από τον Κόρνο'}" style="display:block;width:100%;height:auto;border-radius:8px;background:#efe5d3" font-size="10.5" font-family="inherit" text-anchor="middle"><g style="stroke:none">${rings}<line x1="${cx}" y1="${cy}" x2="${fx}" y2="${fy}" stroke="#d9481f" stroke-dasharray="2 4"/>${near.map(dot).join('')}<circle cx="${cx}" cy="${cy}" r="4.5" fill="#a8431f"/><circle cx="${fx}" cy="${fy}" r="13" fill="#d9481f" opacity=".22"/><circle cx="${fx}" cy="${fy}" r="6" fill="#d9481f" stroke="#fff" stroke-width="1.5"/>${home}${names}<path d="M${W - 14} 24V9m-4 5 4-5 4 5" fill="none" stroke="#6d5a48" stroke-width="1.4"/><text x="${W - 14}" y="35" fill="#6d5a48">${en ? 'N' : 'Β'}</text></g></svg>`;
  const go = X('a', { href: `https://www.google.com/maps/search/?api=1&query=${at[0]},${at[1]}`, target: '_blank', rel: 'noopener noreferrer' }); go.textContent = en ? 'On Google Maps ↗' : 'Στο Google Maps ↗';
  const nasa = X('a', { href: `https://firms.modaps.eosdis.nasa.gov/map/#d:24hrs;@${at[1]},${at[0]},13.0z`, target: '_blank', rel: 'noopener noreferrer' }); nasa.textContent = en ? 'On the NASA map (FIRMS) ↗' : 'Στον χάρτη της NASA (FIRMS) ↗';
  // in words first: the village and its district, how far, and why the map did not go there
  const line = (t, css) => { const p = X('p', {}); p.textContent = t; p.style.cssText = css; return p; }, out = !(at[0] > 34.8417 && at[0] < 35.0035 && at[1] > 33.2944 && at[1] < 33.4916);
  const far = Math.hypot(...f) < 1.5 ? en ? 'In or beside Kornos' : 'Μέσα ή δίπλα στον Κόρνο' : en ? `${way(f, [0, 0], en)} Kornos` : `${way(f, [0, 0], en)} του Κόρνου`, beside = first.d < 1.2 || first.v[0] === 'Κόρνος' ? '' : en ? `, ${way(f, first.p, en)} ${first.v[1]}` : `, ${way(f, first.p, en)} από: ${first.v[0]}`;
  const told = /\d+ (χιλιόμετρ|χλμ|km)|Κόρνο$|Kornos$/.test(e.title ?? '') ? '' : far; // the title may have said it already
  return [line(`📍 ${named(first.v, en)}`, 'font-weight:700;font-size:1.12em;margin:6px 0 2px'), told || beside ? line((told + beside).replace(/^, /, '') + '.', 'margin:0') : null, out ? line(en ? 'It is outside the 3D map, so the spot is shown here:' : 'Είναι έξω από τον τρισδιάστατο χάρτη, γι’ αυτό το σημείο φαίνεται εδώ:', 'margin:6px 0 0;opacity:.75') : null, fig, X('div', { class: 'acts' }, nasa, go)];
}
