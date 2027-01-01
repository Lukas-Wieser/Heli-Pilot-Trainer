// Offline-Betrieb. Die App kommt sofort aus dem Cache; eine neue Version wird im
// Hintergrund geholt und gilt ab dem nächsten Start oder, sobald die App sie
// bemerkt (src/update.ts), nach dem Neuladen auf der Startseite.
const APP = 'pilot-app'
const CDN = 'pilot-cdn' // onnxruntime für die lokale Stimme, feste Version in der Adresse
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'logo.svg',
  'datenschutz.html', 'nutzungsbedingungen.html', 'rechtliches.css']

self.addEventListener('install', e => {
  self.skipWaiting()
  e.waitUntil(caches.open(APP).then(c => c.addAll(SHELL)))
})
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))

// Nur echte Antworten behalten, keine Fehler und keine Umleitung auf eine Anmeldeseite
async function store(name, key, res) {
  if (res.ok && !res.redirected) await (await caches.open(name)).put(key, res.clone())
  return res
}

self.addEventListener('fetch', e => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(caches.match(req.url).then(hit => hit || fetch(req).then(res => store(CDN, req.url, res))))
    return
  }
  if (url.origin !== location.origin) return // Modell-Downloads speichert die App selbst
  // Update-Prüfung (src/update.ts): am Cache vorbei
  if (req.mode !== 'navigate' && (req.cache === 'no-store' || req.cache === 'reload')) return
  // Nur die App selbst unter './' ablegen, nicht die Seiten mit Datenschutz und Nutzungsbedingungen
  const isApp = req.mode === 'navigate' && /\/(index\.html)?$/.test(url.pathname)
  const key = isApp ? './' : req
  const fresh = fetch(req).then(res => store(APP, key, res))
  e.waitUntil(fresh.catch(() => {}))
  e.respondWith(caches.match(key, { cacheName: APP }).then(hit => hit || fresh))
})
