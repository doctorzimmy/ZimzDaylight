/* Offline shell only; no solar or location requests leave the application. */
const CACHE="zimzdaylight-shell-v0.1.3";
const SHELL=["./","./index.html","./style.css?v=0.1.3","./solar.js?v=0.1.3","./daylight.js?v=0.1.3","./manifest.webmanifest?v=0.1.3","./docs/SOLAR-METHODOLOGY.md","./icons/sun.svg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("zimzdaylight-shell-")&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(async()=>await caches.match(e.request)||new Response("Offline: page unavailable",{status:503})));});
