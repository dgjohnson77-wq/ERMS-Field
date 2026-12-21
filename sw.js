// ERMS Field offline cache. Bump V when the app changes so iPads pick up the new version.
const V = "erms-field-v15";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
const LIBS = ["https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then(async (c) => { await c.addAll(SHELL); await Promise.all(LIBS.map((u) => c.add(u).catch(() => {}))); }).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.hostname.endsWith("supabase.co")) return;          // ERMS data: always live
  if (u.origin === location.origin) {                                                      // the app: fresh when online, cached when not
    e.respondWith((async () => { const c = await caches.open(V);
      try { const r = await Promise.race([fetch(e.request, { cache: "no-cache" }), new Promise((_, no) => setTimeout(() => no(new Error("slow")), 5000))]); if (r.ok) c.put(e.request, r.clone()); return r; }
      catch (x) { return (await c.match(e.request, { ignoreSearch: true })) || (await c.match("./index.html")) || Response.error(); } })());
    return; }
  if (u.hostname === "cdnjs.cloudflare.com") e.respondWith(caches.open(V).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; })));
});
