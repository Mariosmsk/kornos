// © 2026 Marios S. Kyriakou. All rights reserved.
// Many players at once: who walks or drives in the village now, and the Kouza Hunt that they play together.
//   GET /play?k=KEY&n=NUMBER   a WebSocket. Every player is a number, «Bot 4821», or the name they chose; it is forgotten when they leave.
// Who only looks at the map from above sees the players, and is not one: in and out change that.
// From the page: in, out · s (where I am) · join, spots, got, leave (the hunt) · say (a ready phrase, by its number: no text goes through) · horn · hit (my car ran into that one) · name · ping
// To the page: hi, p (where they are), bye, full · need, round, got, over, racing (the hunt) · say, horn, hit, name, noname (it was not taken: bad, used)
import { DurableObject } from 'cloudflare:workers';
const MOST = 60, ALL = 400, TICK = 150, SILENT = 150_000, ROUND = 30 * 60_000, JARS = 10, SAYS = 40, PAUSE = 1000, FAR = 5000; // players; pages, with those who only look; ms; ms; ms; jars; phrases; ms between two of them; metres
const num = (v, most) => Number.isFinite(v) && Math.abs(v) <= most;

// a name: letters of one alphabet, so that none looks like another, digits and spaces; no bad words that a list can catch
const BAD = /μαλακ|γαμω|γαμη|γαμι[σε]|μουνι|πουτσ|πουταν|πουστ|καριολ|σκατ[αο]|αρχιδ|κωλο|ψωλ|χιτλερ|ναζι|malak|gamo|gami[es]|gamhs|mouni|pouts|putsa|poutan|putan|poust|kariol|skata|arxid|arhid|kolo[st]|psol|fuck|shit|cunt|nigg|bitch|whore|slut|porn|penis|dick|cock|pussy|sex|fag|hitler|nazi|admin/;
export function named(v) {
  if (typeof v !== 'string') return null;
  const s = v.normalize('NFC').replace(/\s+/g, ' ').trim();
  if (!s) return '';
  if (s.length < 2 || s.length > 16 || !/^[\p{Script=Latin}\p{Script=Greek}0-9 _-]+$/u.test(s) || !/\p{L}/u.test(s) || /\p{Script=Latin}/u.test(s) && /\p{Script=Greek}/u.test(s) || /^bot\b/i.test(s)) return null;
  const bare = s.normalize('NFD').toLowerCase().replace(/ς/g, 'σ').replace(/[013457]/g, c => ({ 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't' })[c]).replace(/[^a-zα-ω]/g, '');
  return BAD.test(bare) || BAD.test(bare.replace(/(.)\1+/g, '$1')) ? null : s;
}
export const same = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[ _-]/g, '');

export class Play extends DurableObject {
  moved = new Set(); speed = new WeakMap(); cache = new WeakMap(); timer = null; round = null;

  constructor(ctx, env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); // does not wake the object
    ctx.blockConcurrencyWhile(async () => { this.round = await ctx.storage.get('round') ?? null; });
  }
  // a player: { n, k, t, s, race, gone, name, in }, kept with the connection, so that it is there after a sleep too
  who(ws) { let p = this.cache.get(ws); if (!p) this.cache.set(ws, p = ws.deserializeAttachment() ?? { gone: true }); return p; }
  keep(ws) { ws.serializeAttachment(this.who(ws)); }
  live() { return this.ctx.getWebSockets().filter(ws => !this.who(ws).gone); }
  send(ws, d) { try { ws.send(typeof d === 'string' ? d : JSON.stringify(d)); } catch { /* it is closing */ } }
  tell(d, to = this.live()) { const s = JSON.stringify(d); for (const ws of to) this.send(ws, s); }
  players() { return this.live().filter(ws => this.who(ws).in); }
  racers() { return this.round ? this.live().filter(ws => this.who(ws).race === this.round.id) : []; }
  async save() { this.round ? await this.ctx.storage.put('round', this.round) : await this.ctx.storage.delete('round'); }
  racing() { this.tell({ t: 'racing', c: this.racers().length }); }

  drop(ws, code = 1000, why = '') {
    const p = this.who(ws);
    if (!p.gone) {
      const raced = p.race && p.race === this.round?.id;
      p.gone = true; this.moved.delete(ws); try { this.keep(ws); } catch { /* closed */ }
      if (p.in) this.tell({ t: 'bye', n: p.n });
      if (raced) this.racing();
    }
    try { ws.close(code, why); } catch { /* closed */ }
  }
  // who has said nothing for long, not even a ping, is away
  sweep() {
    const now = Date.now();
    for (const ws of this.live()) if (now - Math.max(this.who(ws).t, this.ctx.getWebSocketAutoResponseTimestamp(ws)?.getTime() ?? 0) > SILENT) this.drop(ws, 1001, 'silent');
  }
  async alarm() { this.sweep(); if (this.live().length) await this.ctx.storage.setAlarm(Date.now() + 60_000); }

  async fetch(req) {
    const q = new URL(req.url).searchParams, k = q.get('k') ?? '', want = Number(q.get('n'));
    if (!/^[\w-]{16,40}$/.test(k)) return new Response('Bad key', { status: 400 });
    this.sweep();
    for (const ws of this.live()) if (this.who(ws).k === k) this.drop(ws, 1000, 'again'); // the same page, back after a cut
    const all = this.live();
    if (all.length >= ALL) return new Response('Full', { status: 503 });
    // a number that nobody has, and that took no part in this round as someone else
    const used = new Set(all.map(ws => this.who(ws).n)), free = n => !used.has(n) && (!this.round?.who[n] || this.round.who[n] === k);
    let n = Number.isInteger(want) && want >= 1000 && want <= 9999 && free(want) ? want : 0;
    while (!n) { const r = 1000 + Math.floor(Math.random() * 9000); if (free(r)) n = r; }
    const { 0: page, 1: ws } = new WebSocketPair();
    this.ctx.acceptWebSocket(ws);
    this.cache.set(ws, { n, k, t: Date.now(), s: null, race: null, gone: false, in: false }); this.keep(ws);
    const inside = all.filter(o => this.who(o).in);
    this.send(ws, { t: 'hi', n, all: inside.map(o => [this.who(o).n, ...this.who(o).s ?? [0, 0, 0, 0, 0, 0]]), names: inside.filter(o => this.who(o).name).map(o => [this.who(o).n, this.who(o).name]), c: this.racers().length });
    if (await this.ctx.storage.getAlarm() === null) await this.ctx.storage.setAlarm(Date.now() + 60_000);
    return new Response(null, { status: 101, webSocket: page });
  }

  async webSocketMessage(ws, text) {
    const p = this.who(ws), now = Date.now();
    if (p.gone) return;
    // at most 20 a second, with some to spare
    const b = this.speed.get(ws) ?? { left: 40, at: now }; b.left = Math.min(40, b.left + (now - b.at) / 50) - 1; b.at = now; this.speed.set(ws, b);
    if (b.left < 0 || typeof text !== 'string' || text.length > 1500) return this.drop(ws, 1008, 'too much');
    let d; try { d = JSON.parse(text); } catch { return; }
    if (d?.t === 'in' && !p.in) {
      if (this.players().length >= MOST) return this.send(ws, { t: 'full' });
      p.in = true; p.s = null; this.keep(ws);
      return this.tell({ t: 'p', p: [[p.n, 0, 0, 0, 0, 0, 0]] }, this.live().filter(o => o !== ws));
    }
    if (!p.in) return;
    if (d?.t === 'out') {
      const raced = p.race; p.in = false; p.race = p.s = null; p.name = ''; this.moved.delete(ws); this.keep(ws);
      this.tell({ t: 'bye', n: p.n }); if (raced) this.racing(); return;
    }
    if (d?.t === 's') return this.move(ws, p, d.s);
    if (d?.t === 'join') return this.join(ws, p);
    if (d?.t === 'spots') return this.begin(ws, p, d.spots);
    if (d?.t === 'got') return this.got(ws, p, d.i);
    if (d?.t === 'say') {
      if (!Number.isInteger(d.i) || d.i < 0 || d.i >= SAYS || now - (b.said ?? 0) < PAUSE) return;
      b.said = now; return this.tell({ t: 'say', n: p.n, i: d.i });
    }
    if (d?.t === 'horn') {
      if (p.s?.[0] !== 2 || now - (b.horn ?? 0) < 400) return;
      b.horn = now; return this.tell({ t: 'horn', n: p.n }, this.live().filter(o => o !== ws));
    }
    if (d?.t === 'hit') { // only for the one who was hit, and only from a car beside theirs
      if (p.s?.[0] !== 2 || now - (b.hit ?? 0) < 400 || !num(d.x, 12) || !num(d.z, 12)) return;
      const to = this.live().find(o => this.who(o).n === d.n), s = to && this.who(to).s;
      if (!s || to === ws || s[0] !== 2 || Math.hypot(s[1] - p.s[1], s[2] - p.s[2]) > 15) return;
      b.hit = now; return this.send(to, { t: 'hit', n: p.n, x: d.x, z: d.z });
    }
    if (d?.t === 'name') {
      if (now - (b.named ?? 0) < PAUSE) return this.send(ws, { t: 'noname', why: 'soon' });
      b.named = now; const name = named(d.name);
      if (name === null) return this.send(ws, { t: 'noname', why: 'bad' });
      if (name && this.live().some(o => o !== ws && this.who(o).name && same(this.who(o).name) === same(name))) return this.send(ws, { t: 'noname', why: 'used' });
      p.name = name; this.keep(ws); return this.tell({ t: 'name', n: p.n, name });
    }
    if (d?.t === 'leave' && p.race) { p.race = null; this.keep(ws); this.racing(); }
  }
  webSocketClose(ws) { this.drop(ws); }
  webSocketError(ws) { this.drop(ws); }

  // [0 in the air, 1 on foot, 2 in a car, 3 on a chair; x, z, y; the way they face; which car, or what they ordered, and forty times the person they chose]. All who moved are told together
  move(ws, p, s) {
    if (!Array.isArray(s) || s.length !== 6 || ![0, 1, 2, 3].includes(s[0]) || !num(s[1], FAR) || !num(s[2], FAR) || !num(s[3], FAR) || !num(s[4], 360) || !Number.isInteger(s[5]) || s[5] < 0 || s[5] > 3999) return;
    p.s = s; this.keep(ws); this.moved.add(ws);
    this.timer ??= setTimeout(() => {
      this.timer = null;
      const rows = new Map([...this.moved].map(o => [o, [this.who(o).n, ...this.who(o).s]])); this.moved.clear();
      for (const to of this.live()) { const list = [...rows].filter(([o]) => o !== to).map(e => e[1]); if (list.length) this.send(to, { t: 'p', p: list }); }
    }, TICK);
  }

  // --- the hunt: one round at a time, the same jars for all; each jar is of whoever gets there first
  async join(ws, p) {
    const r = this.round;
    if (r && (Date.now() - r.t > ROUND || !this.racers().length && r.who[p.n] !== p.k)) { this.round = null; await this.save(); }
    return this.round ? this.enter(ws, p) : this.send(ws, { t: 'need' }); // only the page knows the roads: it hides them
  }
  async begin(ws, p, spots) {
    if (!this.round) {
      if (!Array.isArray(spots) || spots.length !== JARS || !spots.every(s => Array.isArray(s) && s.length === 5 && s.every(v => num(v, FAR)))) return;
      this.round = { id: crypto.randomUUID().slice(0, 8), t: Date.now(), spots, got: Array(JARS).fill(0), who: {} };
    }
    return this.enter(ws, p);
  }
  async enter(ws, p) {
    const r = this.round; r.who[p.n] = p.k; p.race = r.id; this.keep(ws);
    this.send(ws, { t: 'round', id: r.id, spots: r.spots, got: r.got }); this.racing();
    await this.save();
  }
  async got(ws, p, i) {
    const r = this.round;
    if (!r || p.race !== r.id || !Number.isInteger(i) || r.got[i] !== 0 || !p.s?.[0] || Math.hypot(p.s[1] - r.spots[i][0], p.s[2] - r.spots[i][1]) > 15) return;
    r.got[i] = p.n;
    const all = this.racers(); this.tell({ t: 'got', i, n: p.n }, all);
    if (r.got.every(Boolean)) {
      this.tell({ t: 'over', got: r.got }, all); this.round = null;
      for (const o of all) { this.who(o).race = null; this.keep(o); }
      this.racing();
    }
    await this.save();
  }
}

export async function play(req, env, say) {
  if (req.headers.get('upgrade') !== 'websocket') return say(426, 'WebSocket only');
  const { success } = await env.LIMIT.limit({ key: 'play ' + (req.headers.get('cf-connecting-ip') ?? 'local') });
  if (!success) return say(429, 'Too many, try again in a minute');
  return env.PLAY.get(env.PLAY.idFromName('kornos')).fetch(req);
}
