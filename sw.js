/* FAE Taounate: offline support. Bump VERSION after each site update. */
const VERSION='fae-v242';
/* phone/computer notifications (OneSignal web push, 2026-12-21): its worker code shares this file (scope /). try: a CDN failure must never stop the offline worker from installing */
try{importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js')}catch(e){}
const SHELL=['./','index.html','assets/emblem.png','assets/emblem-tiny.png','assets/secretary-portrait.jpg','icon-192.png','favicon-48.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
/* navigation preload (2026-12-11): the page request starts at once, without waiting for this worker to wake up (Chrome on phones puts it to sleep; waking it delayed every refresh) */
self.addEventListener('activate',e=>{if(self.registration.navigationPreload)e.waitUntil(self.registration.navigationPreload.enable().catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function keep(req,res){const cp=res.clone();caches.open(VERSION).then(c=>c.put(req,cp)).catch(()=>{})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  /* weather warning data: always straight from the network */
  if(/\/weather\.json$/.test(u.pathname))return;
  /* videos and partial (Range) requests go straight to the network: iPhone needs real partial answers to play video */
  if(r.headers.has('range')||/\.(mp4|webm|mov|m4v|mp3)$/i.test(u.pathname))return;
  if(r.mode==='navigate'){
    /* the site's pages (home + one page per section, tools/build-pages.py, 2026-12-22) are saved as offline copies (not share-texts.html, s/ or p/: p/ has its own index, which must never replace the saved home page). Offline, s/ and p/ go to the saved home page at its own address */
    const sub=/\/[ps]\//.test(u.pathname),m=!sub&&/\/((index|anshita|balaghat|akhbar|dalil|sawt|khadamat|maqalat|mudhakkira)\.html)?$/.exec(u.pathname),pg=m?(m[1]||'index.html'):null;
    e.respondWith(Promise.resolve(e.preloadResponse).then(pre=>pre||fetch(r.url,{cache:'no-cache',credentials:'same-origin'})).then(res=>{if(res.ok&&pg)keep(pg,res);return res}).catch(()=>caches.match(pg||r.url,{ignoreSearch:true}).then(h=>h||(sub?Response.redirect('/',302):caches.match('index.html')))));return}
  /* bulletins, their page images and news pictures (docs/, assets/news/) can be replaced under the same name (2026-12-11):
     ask the server first (a cheap check when unchanged), use the saved copy only offline */
  if(/\/docs\/|\/assets\/news\//.test(u.pathname)){
    e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.status===200)keep(r,res);return res}).catch(()=>caches.match(r).then(h=>h||Response.error())));return}
  /* other images: saved copy first; on a miss ask the server, not the browser's own short-term copy */
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r,{cache:'no-cache'}).then(res=>{if(res.status===200&&(/\/assets\/|\.png$|\.jpg$/.test(u.pathname)))keep(r,res);return res})))});
