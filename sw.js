/* Service Worker von «3D printed by Jundt»: startet die App auch ohne Internet.
   Alle Seiten auf jundt100.github.io teilen sich den Speicher, darum nur Caches mit eigenem Präfix anfassen.
   Immer zuerst aus dem Netz, damit Besucher die neuste Fassung sehen. Fremde Adressen (Firebase, Google, FormSubmit) nie abfangen.
   Bei Änderungen die Versionsnummer erhöhen. */
const P = '3dprintedbyjundt-', C = P + 'v24', SCOPE = self.registration.scope;
const SHELL = ['./', 'manifest.webmanifest', 'logo.png', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(P) && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(SCOPE)) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const kopie = res.clone(); e.waitUntil(caches.open(C).then(c => c.put(r, kopie))); }
    return res;
  }).catch(() => caches.open(C).then(c => c.match(r, { ignoreSearch: true })).then(m => m || (r.mode === 'navigate' ? caches.open(C).then(c => c.match('./')) : undefined)).then(m => m || Response.error())));
});