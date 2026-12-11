/* Estatix Office – service worker: shows phone alerts and opens the record when tapped. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', event => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch { d = { title: 'Estatix', body: event.data ? event.data.text() : '' }; }
  const show = self.registration.showNotification(d.title || 'Estatix', {
    body: d.body || '',
    icon: '/icon-192.png',
    badge: '/mark-white.png',
    tag: d.tag,
    data: { url: d.url || '/notifications', id: d.id },
    requireInteraction: !!d.urgent,
  });
  const badge = 'setAppBadge' in self.navigator && d.badge ? self.navigator.setAppBadge(d.badge).catch(() => {}) : Promise.resolve();
  event.waitUntil(Promise.all([show, badge]));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || '/notifications', self.location.origin).href;
  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if (new URL(w.url).origin === self.location.origin) { await w.focus(); w.postMessage({ type: 'open', url }); return; }
    }
    await self.clients.openWindow(url);
  })());
});
