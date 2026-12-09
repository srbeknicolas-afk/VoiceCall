// Jednoduchý service worker: vždy bere čerstvou verzi ze sítě (aby fungovaly aktualizace).
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ e.respondWith(fetch(e.request)); });
