/* Consultation hors ligne : pages et code en reseau d'abord, images en cache d'abord */
var V = "gd-3", CORE = ["./", "index.html", "assets/css/style.css", "assets/js/data.js", "assets/js/app.js", "assets/vendor/leaflet.js", "assets/vendor/leaflet.css", "assets/fonts/urbanist-latin.woff2", "assets/fonts/manrope-latin.woff2", "manifest.webmanifest"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n !== V; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  function keep(res) { if (res.ok && res.status === 200) { var c = res.clone(); e.waitUntil(caches.open(V).then(function (s) { return s.put(r, c); })); } return res; }
  if (/\/assets\/(img|fonts)\//.test(u.pathname)) e.respondWith(caches.match(r).then(function (h) { return h || fetch(r).then(keep); }));
  else e.respondWith(fetch(r).then(keep).catch(function () { return caches.match(r, { ignoreSearch: true }).then(function (h) { return h || (r.mode === "navigate" ? caches.match("index.html") : Response.error()); }); }));
});
