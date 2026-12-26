// © 2026 Marios S. Kyriakou. All rights reserved.
// Certificates of the Kouza Hunt: every shared one gets a page, whose picture Facebook and LinkedIn show in the post.
// The page is a free one of the site (pages.py), so that the post shows its address; when none is free, one of this worker.
//   POST /        the picture (PNG, 1200 × 630) → { url }
//   GET  /k/el/N.png  the picture of the site's page N
//   GET  /c/ID    the worker's own page: Facebook and LinkedIn read its picture, people are taken on to the site
//   GET  /c/ID.png  its picture
// /push and the look at the sky every minute: push.js
// /play, many players at once: play.js
// /score, the best scores of the games: score.js
import { look, passed, push, Push } from './push.js';
import { play, Play } from './play.js';
import { score, Score } from './score.js';
export { Push, Play, Score };
const SITE = 'https://mariosmsk.github.io/kornos/';
const ORIGINS = ['https://mariosmsk.github.io', 'https://kornos.live', 'https://www.kornos.live', 'http://127.0.0.1:8731', 'http://localhost:8731'];
const PAGES = { el: 500, en: 100 };
const WIDTH = 1200, HEIGHT = 630, MOST = 400_000, KEEP = 365 * 24 * 3600; // bytes, seconds
const TEXT = {
  el: ['Κυνήγι Κούζας · mariosmsk.github.io/kornos', 'Μάζεψα κουζάκια στον τρισδιάστατο χάρτη του Κόρνου. Μπορείς καλύτερα;', 'Πιστοποιητικό', 'Παίξε κι εσύ'],
  en: ['Kouza Hunt · mariosmsk.github.io/kornos', 'I gathered little jars on the 3D map of Kornos. Can you beat me?', 'Certificate', 'Play too'],
};

const say = (status, text, head = {}) => new Response(text, { status, headers: { 'content-type': 'text/plain; charset=utf-8', ...head } });

// a PNG of exactly the size the game makes
function isPicture(b) {
  if (b.byteLength < 100 || b.byteLength > MOST) return false;
  const v = new DataView(b);
  return v.getUint32(0) === 0x89504e47 && v.getUint32(4) === 0x0d0a1a0a && v.getUint32(12) === 0x49484452 && v.getUint32(16) === WIDTH && v.getUint32(20) === HEIGHT;
}

// a page of the site that shows no certificate now. The mark has a key of its own: a picture looked for before it is there can stay missing for a minute
async function free(env, lang) {
  for (let i = 0; i < 12; i++) {
    const at = `${lang}/${1 + Math.floor(Math.random() * PAGES[lang])}`;
    if (!await env.CERTS.get('taken/' + at)) return at;
  }
}

async function add(req, env, url, head) {
  if (Number(req.headers.get('content-length')) > MOST) return say(413, 'Too large', head);
  const { success } = await env.LIMIT.limit({ key: req.headers.get('cf-connecting-ip') ?? 'local' });
  if (!success) return say(429, 'Too many certificates, try again in a minute', head);
  const b = await req.arrayBuffer();
  if (!isPicture(b)) return say(400, 'Not a certificate', head);
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'el', at = await free(env, lang);
  if (at) {
    await env.CERTS.put('taken/' + at, '1', { expirationTtl: KEEP });
    await env.CERTS.put('k/' + at, b, { expirationTtl: KEEP });
    return Response.json({ url: `${SITE}k/${at}.html` }, { headers: head });
  }
  const id = crypto.randomUUID().replaceAll('-', '').slice(0, 20);
  await env.CERTS.put(id, b, { expirationTtl: KEEP, metadata: { lang } });
  return Response.json({ url: `${url.origin}/c/${id}` }, { headers: head });
}

function page(link, lang) {
  const [title, text, alt, play] = TEXT[lang];
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${title}</title><meta name="description" content="${text}">
<meta property="og:type" content="website"><meta property="og:url" content="${link}"><meta property="og:site_name" content="Living Kornos"><meta property="og:title" content="${title}"><meta property="og:description" content="${text}">
<meta property="og:image" content="${link}.png"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="${WIDTH}"><meta property="og:image:height" content="${HEIGHT}"><meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('${SITE}')</script>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:24px;padding:20px;box-sizing:border-box;background:#2a1208;font:600 18px system-ui,sans-serif}img{width:min(100%,900px);height:auto;border-radius:8px}a{background:#b04a26;color:#fff;text-decoration:none;padding:14px 26px;border-radius:8px}</style>
</head><body><img src="${link}.png" width="${WIDTH}" height="${HEIGHT}" alt="${alt}"><a href="${SITE}">${play}</a></body></html>`;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), from = req.headers.get('origin');
    if (url.pathname === '/') {
      if (!ORIGINS.includes(from)) return req.method === 'GET' ? Response.redirect(SITE, 302) : say(403, 'Not allowed');
      const head = { 'access-control-allow-origin': from, vary: 'origin' };
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...head, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });
      return req.method === 'POST' ? add(req, env, url, head) : say(405, 'Not allowed', head);
    }
    if (url.pathname === '/push') {
      if (!ORIGINS.includes(from)) return say(403, 'Not allowed');
      const head = { 'access-control-allow-origin': from, vary: 'origin' };
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...head, 'access-control-allow-methods': 'GET, POST, DELETE', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });
      return ['GET', 'POST', 'DELETE'].includes(req.method) ? push(req, env, say, head) : say(405, 'Not allowed', head);
    }
    if (url.pathname === '/passed') return !ORIGINS.includes(from) ? say(403, 'Not allowed') : req.method === 'GET' ? passed(env, { 'access-control-allow-origin': from, vary: 'origin' }) : say(405, 'Not allowed', { 'access-control-allow-origin': from, vary: 'origin' });
    if (url.pathname === '/score') {
      if (!ORIGINS.includes(from)) return say(403, 'Not allowed');
      const head = { 'access-control-allow-origin': from, vary: 'origin' };
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...head, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });
      return ['GET', 'POST', 'DELETE'].includes(req.method) ? score(req, env, say, head) : say(405, 'Not allowed', head);
    }
    if (url.pathname === '/play') return ORIGINS.includes(from) ? play(req, env, say) : say(403, 'Not allowed');
    const k = url.pathname.match(/^\/(k\/(?:el|en)\/\d{1,4})\.png$/);
    if (k && ['GET', 'HEAD'].includes(req.method)) {
      const b = await env.CERTS.get(k[1], 'arrayBuffer');
      return b ? new Response(b, { headers: { 'content-type': 'image/png', 'x-content-type-options': 'nosniff', 'cache-control': 'public, max-age=3600' } }) : say(404, 'Not found', { 'cache-control': 'no-store' });
    }
    const m = url.pathname.match(/^\/c\/([0-9a-f]{20})(\.png)?$/);
    if (!m || !['GET', 'HEAD'].includes(req.method)) return say(404, 'Not found');
    const { value, metadata } = await env.CERTS.getWithMetadata(m[1], 'arrayBuffer');
    if (!value) return say(404, 'Not found');
    const safe = { 'x-content-type-options': 'nosniff', 'cache-control': 'public, max-age=86400' };
    if (m[2]) return new Response(value, { headers: { 'content-type': 'image/png', ...safe } });
    return new Response(page(`${url.origin}/c/${m[1]}`, metadata?.lang === 'en' ? 'en' : 'el'), { headers: { 'content-type': 'text/html; charset=utf-8', 'content-security-policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'", ...safe } });
  },
  async scheduled(_, env) { await look(env); },
};
