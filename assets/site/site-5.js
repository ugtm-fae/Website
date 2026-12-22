
/* Visitor stats (GoatCounter, dashboard: https://ugtmfae.goatcounter.com). Page views are automatic; these are per-post events.
   Click listeners sit on window (capture) so they run before the viewers' handlers, which stop propagation. */
(function(){
  /* count.js loads async (slow on phones): keep retrying for up to 20 s so an early event (arrival from a shared link) is never lost */
  function ev(path,title){var tries=0,go=function(){if(window.goatcounter&&window.goatcounter.count){window.goatcounter.count({path:path.slice(0,250),title:(title||path).slice(0,250),event:true});return}
      if(++tries<50)setTimeout(go,400)};go()}
  window.faeEv=ev;
  var q=new URLSearchParams(location.search),from=q.get('from');
  if(from){ev('وصول من رابط مشارك/'+from.replace(/^s-/,''),'Arrivée via lien partagé');try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}}
  function name(el){return (el.dataset.title||el.getAttribute('aria-label')||el.textContent||'').trim().replace(/\s+/g,' ').slice(0,120)}
  window.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('a,button');if(!t)return;
    if(t.dataset.arcfile)return ev('فتح بلاغ/'+(t.dataset.title||t.dataset.arcfile.split('/').pop()));
    if(t.dataset.preview)return ev('معاينة وثيقة/'+(t.dataset.fname||t.dataset.preview.split('/').pop()));
    if(t.hasAttribute('download'))return ev('تحميل/'+decodeURIComponent((t.getAttribute('href')||'').split('/').pop()));
    if(t.dataset.gal)return ev('ألبوم نشاط/'+t.dataset.gal);
    if(t.dataset.repimg)return ev('تقرير نشاط/'+(t.dataset.reptitle||''));
    if(t.dataset.read)return ev('قراءة مقال/'+t.dataset.read);
    if(t.classList.contains('sh'))return ev('مشاركة/'+(t.dataset.net||'share')+'/'+(t.dataset.share||t.dataset.doc||''));
    if(t.dataset.link==='whatsapp')return ev('نقرة/واتساب');
    if(t.dataset.link==='facebook')return ev('نقرة/فيسبوك');
    if(t.dataset.link==='channel')return ev('نقرة/قناة واتساب');
  },true);

  /* Live view counts on every post: a view = opening/clicking a post, or arriving on the site from its share link (s/<id>.html → ?from=s-<id>) or a #doc-/#act-/#article- link, even if the visitor never opens the post
     (once per post per visit), stored as event "مشاهدة/<id>" and read back from GoatCounter's public counter. */
  var GC='https://ugtmfae.goatcounter.com/counter/',SEL='article[id^="doc-"],article[id^="act-"],article[id^="article-"],article[id^="akh-"]',cnt={},asked={};
  var fresh={};/* views sent from this page load: GoatCounter stores hits a few seconds late, so add them to the count it returns */
  var seen={};try{seen=JSON.parse(sessionStorage.getItem('fae-seen')||'{}')}catch(e){}
  function pid(el){return el.id.replace(/^doc-/,'')}
  function view(id){if(!id||seen[id])return;seen[id]=1;try{sessionStorage.setItem('fae-seen',JSON.stringify(seen))}catch(e){}
    fresh[id]=1;ev('مشاهدة/'+id,'Vue');if(id in cnt){cnt[id]++;paint()}}
  function word(n,ar){if(!ar)return n+(n>1?' vues':' vue');return n===1?'مشاهدة واحدة':n===2?'مشاهدتان':(n%100>=3&&n%100<=10)?n+' مشاهدات':n+' مشاهدة'}
  var EYE='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  function paint(){var ar=document.documentElement.lang!=='fr';
    document.querySelectorAll('.vw[data-views]').forEach(function(b){var n=cnt[b.dataset.views];
      if(!n){b.hidden=true;return}b.hidden=false;b.title=ar?'عدد المشاهدات':'Nombre de vues';b.innerHTML=EYE+'<span>'+word(n,ar)+'</span>'})}
  /* the ~20 view-count requests wait until the page has loaded (they used to start during loading and slowed Chrome's refresh) */
  var gcReady=document.readyState==='complete',gcQ=[];
  if(!gcReady)window.addEventListener('load',function(){setTimeout(function(){gcReady=true;gcQ.splice(0).forEach(function(f){f()})},1200)});
  function load(id){if(asked[id])return;if(!gcReady){gcQ.push(function(){load(id)});return}asked[id]=1;
    fetch(GC+encodeURIComponent('مشاهدة/'+id)+'.json').then(function(r){return r.ok?r.json():{count:'0'}}).then(function(j){
      var n=parseInt(String(j.count||'0').replace(/\D/g,''),10)||0;if(fresh[id])n++;else if(seen[id]&&n<1)n=1;cnt[id]=n;paint()}).catch(function(){})}
  /* view counts are counted but NOT shown to visitors (user 2026-12-22) */
  var SHOW_VIEWS=false;
  function decorate(){if(!SHOW_VIEWS)return;document.querySelectorAll(SEL).forEach(function(a){if(a.querySelector('.vw'))return;var id=pid(a);
      var spot=a.querySelector('.act')||a.querySelector('.mt')||a.querySelector('.ac-f > span');if(!spot)return;
      var b=document.createElement('span');b.className='vw';b.hidden=true;b.dataset.views=id;
      if(spot.classList.contains('act'))spot.insertBefore(b,spot.firstChild);else{spot.appendChild(document.createTextNode(' '));spot.appendChild(b)}
      load(id)});paint()}
  var dt;new MutationObserver(function(){clearTimeout(dt);dt=setTimeout(decorate,80)}).observe(document.body,{childList:true,subtree:true});
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setTimeout(paint,50)})});
  decorate();
  window.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('a,button');if(!t)return;
    var box=t.closest(SEL);if(box)return view(pid(box));
    if(t.dataset.gal)return view('act-'+t.dataset.gal);
    if(t.dataset.read)return view('article-'+t.dataset.read);
    if(t.dataset.akh)return view('akh-'+t.dataset.akh);
    if(t.dataset.repimg){var c=document.querySelector('article[id^="act-"] [data-repimg="'+t.dataset.repimg.replace(/"/g,'\\"')+'"]');if(c)return view(pid(c.closest(SEL)))}
    if(t.dataset.arcfile&&window.FAE_DOCS){var d=FAE_DOCS.filter(function(x){return x.file===t.dataset.arcfile})[0];if(d)return view(d.id)}
  },true);
  if(from)view(from.replace(/^s-/,'').replace(/^doc-/,''));
  else{var h=location.hash.match(/^#(doc-|act-|article-|akh-)(.+)$/);if(h)view(h[1]==='doc-'?h[2]:h[1]+h[2])}
})();
