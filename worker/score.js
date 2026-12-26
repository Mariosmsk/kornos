// © 2026 Marios S. Kyriakou. All rights reserved.
// The best scores of the games. Kept: a nickname, the result and when; nothing else about who played.
//   GET    /score              every list: { foot: { week: [[name, a, b], …], all: […] }, … }
//   POST   /score              { g, name, a, b } → { lists, g, name, week, all } with the places it took
//   DELETE /score?name=&g=     for the owner, with the SCORE_KEY of the worker: takes a name off (from one list, or from all)
// Lists: foot, car (the hunt alone: a seconds, b jars found with help) · easy, normal, hard (against the bot: a seconds, b jars) · match (a – b goals)
import { DurableObject } from 'cloudflare:workers';
import { named, same } from './play.js';
const WEEK = 7 * 864e5, TOP = 10, MOST = 20_000, DAY = 86_400, HELP = 60; // ms; rows of a list; rows in all; s; s that a help costs
const whole = (v, from, to) => Number.isInteger(v) && v >= from && v <= to;
// how each list is put in order, the smallest first; null when no game can end like that
const alone = (a, b) => whole(a, 60, DAY) && whole(b, 0, 10) ? a + b * HELP : null;
const bot = (a, b) => whole(a, 20, DAY) && whole(b, 5, 10) ? a - b * 1e6 : null;
const LISTS = { foot: alone, car: alone, easy: bot, normal: bot, hard: bot, match: (a, b) => whole(a, 1, 40) && whole(b, 0, 40) && a > b ? -((a - b) * 100 + a) : null };

export class Score extends DurableObject {
  kept = null; keptAt = 0;
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS score (g TEXT, who TEXT, name TEXT, a INTEGER, b INTEGER, s INTEGER, at INTEGER); CREATE INDEX IF NOT EXISTS score_g ON score (g, who, s)');
  }
  rows(q, ...a) { return this.sql.exec(q, ...a).toArray(); }
  // everyone once in each list, with their best
  lists() {
    const now = Date.now();
    if (this.kept && now - this.keptAt < 60_000) return this.kept;
    const best = (g, since) => this.rows('SELECT name, a, b, min(s) AS s, at FROM score WHERE g = ? AND at > ? GROUP BY who ORDER BY s, at LIMIT ?', g, since, TOP).map(r => [r.name, r.a, r.b]);
    this.keptAt = now;
    return this.kept = Object.fromEntries(Object.keys(LISTS).map(g => [g, { week: best(g, now - WEEK), all: best(g, 0) }]));
  }
  add(g, name, a, b, s) {
    const now = Date.now(), who = same(name), old = now - WEEK;
    if (this.rows('SELECT count(*) AS n FROM score')[0].n >= MOST) return null;
    this.sql.exec('INSERT INTO score VALUES (?, ?, ?, ?, ?, ?, ?)', g, who, name, a, b, s, now);
    // what is older than a week stays only if it is still their best
    this.sql.exec('DELETE FROM score WHERE g = ?1 AND who = ?2 AND at <= ?3 AND s > (SELECT min(s) FROM score WHERE g = ?1 AND who = ?2)', g, who, old);
    this.kept = null;
    const place = since => 1 + this.rows('SELECT count(DISTINCT who) AS n FROM score WHERE g = ?1 AND at > ?2 AND who <> ?3 AND s < (SELECT min(s) FROM score WHERE g = ?1 AND at > ?2 AND who = ?3)', g, since, who)[0].n;
    // of two with the same score, the one who made it first stands higher, as in the list
    const lists = this.lists(), at = (span, since) => 1 + lists[g][span].findIndex(r => same(r[0]) === who) || place(since);
    return { lists, g, name, week: at('week', old), all: at('all', 0) };
  }
  off(name, g) { this.kept = null; return this.rows('DELETE FROM score WHERE who = ?1 AND (?2 = \'\' OR g = ?2) RETURNING g', same(name), g).length; }
}

export async function score(req, env, say, head) {
  const box = env.SCORE.get(env.SCORE.idFromName('kornos')), json = (d, status = 200) => Response.json(d, { status, headers: { ...head, 'cache-control': 'no-store' } });
  if (req.method === 'GET') return json(await box.lists());
  const { success } = await env.LIMIT.limit({ key: 'score ' + (req.headers.get('cf-connecting-ip') ?? 'local') });
  if (!success) return say(429, 'Too many, try again in a minute', head);
  if (req.method === 'DELETE') {
    const q = new URL(req.url).searchParams, name = q.get('name');
    if (!env.SCORE_KEY || req.headers.get('authorization') !== 'Bearer ' + env.SCORE_KEY) return say(403, 'Not allowed', head);
    return name ? json({ gone: await box.off(name, q.get('g') ?? '') }) : say(400, 'Whose?', head);
  }
  if (Number(req.headers.get('content-length')) > 500) return say(413, 'Too large', head);
  const d = await req.json().catch(() => null), s = Object.hasOwn(LISTS, d?.g ?? '') ? LISTS[d.g](d.a, d.b) : null;
  if (s === null) return say(400, 'Not a score', head);
  const name = named(d.name);
  if (!name) return say(422, 'Not a name', head);
  const r = await box.add(d.g, name, d.a, d.b, s);
  return r ? json(r) : say(503, 'Full', head);
}
