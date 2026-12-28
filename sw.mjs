import fs from "node:fs";
fs.copyFileSync("dist/index.html", "dist/start.html");
const assets = fs
  .readdirSync("dist", { recursive: true })
  .filter((x) => fs.statSync("dist/" + x).isFile())
  .map((x) => "./" + x);
const core = assets.filter(
  (x) => !x.includes("/speech/") && !x.includes("/clay/"),
);
const extra = assets.filter((x) => !core.includes(x));
fs.writeFileSync(
  "dist/sw.js",
  `const key='lexora-${Date.now()}'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 await c.addAll(${JSON.stringify(core)}.map(x=>new Request(x,{cache:'reload'})))
 await c.put('./',await c.match('./index.html'))
 const urls=${JSON.stringify(extra)}
 for(let i=0;i<urls.length;i+=6)await Promise.allSettled(urls.slice(i,i+6).map(u=>c.add(u)))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await clients.claim()
 const c=await caches.open(key)
 for(const k of await caches.keys())if(k.startsWith('lexora-')&&k!==key)await caches.delete(k)
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 e.respondWith((async()=>{
 const c=await caches.open(key)
 if(e.request.mode==='navigate'){
 try{return await fetch(e.request,{cache:'no-cache'})}catch{return c.match('./index.html')}
 }
 return await c.match(e.request)||fetch(e.request)
 })())
})`,
);
