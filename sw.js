// يفتح من الجوال أولًا، ويجيب أحدث نسخة في الخلفية للمرة الجاية
const C='meals-e0185fce',FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/BalooBhaijaan2-arabic.woff2", "fonts/BalooBhaijaan2-latin.woff2", "fonts/ReadexPro-arabic.woff2", "fonts/ReadexPro-latin.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('meals-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(registration.scope))return;
  if(r.url.startsWith(registration.scope+'ocr/')){ // قارئ الفواتير: بينزل مرة واحدة ويفضل بعد التحديثات
    e.respondWith(caches.open('ocr-1').then(async c=>{const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok)await c.put(r,x.clone());return x}));return}
  if(r.url.startsWith(registration.scope+'ocr/')){ // قارئ الفواتير: بينزل مرة واحدة ويفضل بعد التحديثات
    e.respondWith(caches.open('ocr-1').then(async c=>{const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok)await c.put(r,x.clone());return x}));return}
  if(r.url.startsWith(registration.scope+'ocr/')){ // قارئ الفواتير: بينزل مرة واحدة ويفضل بعد التحديثات
    e.respondWith(caches.open('ocr-1').then(async c=>{const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok)await c.put(r,x.clone());return x}));return}
  const key=r.mode==='navigate'?registration.scope:r;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(key,{ignoreSearch:true});
    const net=fetch(r).then(async x=>{if(x.ok)await c.put(key,x.clone());return x}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}return(await net)||Response.error()}))});
