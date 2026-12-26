// Offline support for the installed app. Pages come from the network first, everything else from the cache first.
const V = "khetra-c6118fac", CORE = ["./", "style.css", "manifest.webmanifest", "js/data.js", "js/game.js", "js/models.js", "js/rig.js", "js/save.js", "js/scene.js", "lib/audio.js", "lib/catalogue.js", "lib/desh.js", "lib/farms.js", "lib/props.js", "lib/util.js", "vendor/RoundedBoxGeometry.js", "vendor/three.core.min.js", "vendor/three.module.min.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("khetra-") && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const keep = r => { if (r.ok) { const c = r.clone(); caches.open(V).then(q => q.put(e.request, c)); } return r; };
  e.respondWith(e.request.mode === "navigate" ? fetch(e.request).then(keep).catch(() => caches.match(e.request).then(r => r || caches.match("./"))) : caches.match(e.request).then(r => r || fetch(e.request).then(keep)));
});
