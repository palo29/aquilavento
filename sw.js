// chi aveva aperto il sito con la password ha ancora il vecchio service worker: questo lo toglie
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(registration.unregister().then(()=>caches.delete('gioco'))));
