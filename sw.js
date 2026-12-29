const key='lexora-1798526430627'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 await c.addAll(["./index.html","./manifest.webmanifest","./start.html","./art/apple.svg","./art/bag.svg","./art/bike.svg","./art/book.svg","./art/bread.svg","./art/brush.svg","./art/carpet.svg","./art/clock.svg","./art/drum.svg","./art/gift.svg","./art/globe.svg","./art/heart.svg","./art/letter.svg","./art/lex0.svg","./art/lex1.svg","./art/lex10.svg","./art/lex11.svg","./art/lex12.svg","./art/lex2.svg","./art/lex3.svg","./art/lex4.svg","./art/lex5.svg","./art/lex6.svg","./art/lex7.svg","./art/lex8.svg","./art/lex9.svg","./art/milk.svg","./art/painting.svg","./art/pencil.svg","./art/vase.svg","./art/water.svg","./assets/index-DAUcCfgb.js","./assets/index-De-JZrid.css","./assets/plus-jakarta-sans-latin-700-normal-aUNw9DEH.woff2","./assets/vazirmatn-arabic-400-normal-p0_29uNc.woff2","./assets/vazirmatn-arabic-700-normal-Bk54OtzH.woff2","./assets/vazirmatn-arabic-900-normal-ONQlUE5W.woff2","./icons/192.png","./icons/512.png"].map(x=>new Request(x,{cache:'reload'})))
 await c.put('./',await c.match('./index.html'))
 const urls=["./clay/XP.webp","./clay/achievements.webp","./clay/champion.webp","./clay/completion.webp","./clay/conversation.webp","./clay/dictionary.webp","./clay/empty.webp","./clay/encouragement.webp","./clay/errors.webp","./clay/exams.webp","./clay/flashcards.webp","./clay/focus.webp","./clay/games.webp","./clay/grammar.webp","./clay/horizon.webp","./clay/idle.webp","./clay/missions.webp","./clay/notes.webp","./clay/offline.webp","./clay/onboarding.webp","./clay/path.webp","./clay/planner.webp","./clay/pronunciation.webp","./clay/reading-lexi.webp","./clay/reading.webp","./clay/rest.webp","./clay/scholar.webp","./clay/settings.webp","./clay/statistics.webp","./clay/streak.webp","./clay/success-lexi.webp","./clay/success.webp","./clay/thinking.webp","./clay/vocabulary.webp","./clay/welcome.webp","./clay/writing.webp"]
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
})