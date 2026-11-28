self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Biarkan semua request langsung ke jaringan agar status selalu real-time
  event.respondWith(fetch(event.request));
});
