/* Offline shell only; no solar or location requests leave the application. */
const CACHE="zimzdaylight-shell-v0.1.1";
const SHELL=["./","./index.html","./style.css","./solar.js","./daylight.js","./manifest.webmanifest","./docs/SOLAR-METHODOLOGY.md","./icons/sun.svg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("zimzdaylight-shell-")&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request).catch(async()=>await caches.match(e.request)||new Response("Offline: page unavailable",{status:503})));});
