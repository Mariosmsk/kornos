// © 2026 Marios S. Kyriakou. All rights reserved.
// Shows the messages of worker/push.js, also when the map is closed. It keeps no files: the map is always the newest.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch { /* shown all the same: iPhones ask for it */ }
  e.waitUntil(self.registration.showNotification(d.title || 'Κόρνος', { body: d.body || '', tag: d.tag || 'kornos', icon: 'icons/192.png', badge: 'icons/badge.png', data: { id: d.tag, title: d.title, at: Date.now(), spot: Array.isArray(d.spot) ? d.spot.join() : '' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const at = self.registration.scope, { id, title = '', at: told = 0, spot = '' } = e.notification.data ?? {}, open = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find(c => { const u = c.url.split(/[?#]/)[0]; return u === at || u === at + 'index.html'; });
    // a map that opens now reads from its address what to show (Pwa.start)
    if (!open) return self.clients.openWindow(id ? at + '?' + new URLSearchParams({ open: id, title, told, ...spot && { spot } }) : at);
    open.postMessage({ open: id, title, told, spot });
    return open.focus();
  })());
});
