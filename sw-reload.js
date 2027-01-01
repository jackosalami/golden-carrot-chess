// Part of the offline worker. When a new version of the app takes over from an older one, every open copy
// of the app is reloaded, so no screen keeps running old code against new files.
self.addEventListener('install', () => { self.hadOlder = !!self.registration.active })
self.addEventListener('activate', event => {
  if (!self.hadOlder) return
  event.waitUntil(new Promise(done => setTimeout(done, 600))
    .then(() => self.clients.matchAll({ type: 'window', includeUncontrolled: true }))
    .then(list => Promise.all(list.map(c => c.navigate(c.url).catch(() => {})))))
})
