// © 2026 Marios S. Kyriakou. All rights reserved.
// A message to a phone or a browser: encrypted for it alone (RFC 8291, aes128gcm) and signed by us (VAPID, RFC 8292).
const utf = s => new TextEncoder().encode(s), EC = { name: 'ECDH', namedCurve: 'P-256' }, SIGN = { name: 'ECDSA', namedCurve: 'P-256' };
export const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
export const unb64 = s => Uint8Array.from(atob(s.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
const join = (...a) => { const r = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { r.set(x, i); i += x.length; } return r; };

// our own pair of keys: { pub, jwk }
export async function newKeys() {
  const k = await crypto.subtle.generateKey(SIGN, true, ['sign', 'verify']);
  return { pub: b64(await crypto.subtle.exportKey('raw', k.publicKey)), jwk: await crypto.subtle.exportKey('jwk', k.privateKey) };
}

async function hkdf(salt, key, info, length) {
  const k = await crypto.subtle.importKey('raw', key, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, length * 8));
}

export async function encrypt(text, p256dh, auth) {
  const theirs = unb64(p256dh), salt = crypto.getRandomValues(new Uint8Array(16)), pair = await crypto.subtle.generateKey(EC, true, ['deriveBits']);
  const ours = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', theirs, EC, false, []) }, pair.privateKey, 256));
  const ikm = await hkdf(unb64(auth), shared, join(utf('WebPush: info\0'), theirs, ours), 32);
  const key = await crypto.subtle.importKey('raw', await hkdf(salt, ikm, utf('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']);
  const body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: await hkdf(salt, ikm, utf('Content-Encoding: nonce\0'), 12) }, key, join(utf(text), new Uint8Array([2]))));
  return join(salt, new Uint8Array([0, 0, 16, 0, ours.length]), ours, body); // records of 4096 bytes
}

async function vapid(endpoint, keys, subject) {
  const part = o => b64(utf(JSON.stringify(o))), head = `${part({ typ: 'JWT', alg: 'ES256' })}.${part({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1e3) + 12 * 3600, sub: subject })}`;
  const key = await crypto.subtle.importKey('jwk', keys.jwk, SIGN, false, ['sign']);
  return `vapid t=${head}.${b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, utf(head)))}, k=${keys.pub}`;
}

// the status of the push service: 201 sent, 404 or 410 the phone is gone
export async function send(sub, note, { keys, subject, ttl }) {
  const r = await fetch(sub.endpoint, {
    method: 'POST', redirect: 'manual', signal: AbortSignal.timeout(10_000), body: await encrypt(JSON.stringify(note), sub.p256dh, sub.auth),
    headers: { authorization: await vapid(sub.endpoint, keys, subject), 'content-encoding': 'aes128gcm', 'content-type': 'application/octet-stream', ttl: String(Math.max(0, Math.round(ttl))), urgency: 'high' },
  });
  await r.body?.cancel();
  return r.status;
}
