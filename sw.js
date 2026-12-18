/* DAYFLOW service worker: shows system notifications and opens the app when tapped.
   Keep this file in the SAME folder as index.html. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) {
      if ('focus' in c) {
        await c.focus();
        c.postMessage({ go: 'alerts' });
        return;
      }
    }
    if (self.clients.openWindow) return self.clients.openWindow('./');
  })());
});

/* Ready for server push later (Web Push). Does nothing unless a push server sends a message. */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: e.data ? e.data.text() : 'DAYFLOW' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'DAYFLOW', {
    body: d.body || '',
    tag: d.tag || 'dayflow',
    renotify: true,
    vibrate: [200, 100, 200],
    data: { go: 'alerts' }
  }));
});
