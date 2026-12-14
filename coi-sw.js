// Service Worker เติม header COOP/COEP ให้หน้าเว็บ เพื่อเปิดใช้ WebAssembly หลายเธรด (เร็วขึ้นหลายเท่า)
// ใช้ได้กับ GitHub Pages ซึ่งตั้ง header เองไม่ได้ ถ้าไม่รองรับ เว็บจะกลับไปใช้ 1 เธรดตามปกติ
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.cache === "only-if-cached" && r.mode !== "same-origin") return;
  e.respondWith(fetch(r).then((res) => {
    if (res.status === 0) return res;                       // คำขอข้ามโดเมนแบบ opaque ปล่อยผ่าน
    const h = new Headers(res.headers);
    h.set("Cross-Origin-Embedder-Policy", "require-corp");
    h.set("Cross-Origin-Opener-Policy", "same-origin");
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  }).catch((err) => { console.error(err); return Response.error(); }));
});
