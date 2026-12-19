// © 2026 Marios S. Kyriakou. All rights reserved.
// Shows the messages of worker/push.js, also when the map is closed. It keeps no files: the map is always the newest.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch { /* shown all the same: iPhones ask for it */ }
  e.waitUntil(self.registration.showNotification(d.title || 'Κόρνος', { body: d.body || '', tag: d.tag || 'kornos', icon: 'icons/192.png', badge: 'icons/badge.png', data: { id: d.tag } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const at = self.registration.scope, open = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find(c => { const u = c.url.split(/[?#]/)[0]; return u === at || u === at + 'index.html'; });
    if (!open) return self.clients.openWindow(at);
    open.postMessage({ open: e.notification.data?.id });
    return open.focus();
  })());
});
