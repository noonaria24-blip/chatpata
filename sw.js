self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request).catch(() => new Response("<meta charset=utf-8><h2>Internet band hai. Net on karke dobara kholein.</h2>", { headers: { "content-type": "text/html; charset=utf-8" } })));
});
