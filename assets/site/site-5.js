
/* sideways swipe rows (.swr): arrows on computers, dots under the row (user 2026-12-22: swipe instead of «show more») */
(function(){
  var NX='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  var PV='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>';
  function lab(ar,fr){return document.documentElement.lang==='fr'?fr:ar}
  document.querySelectorAll('.swr').forEach(function(w){var t=w.querySelector('.swr-track');if(!t)return;
    var p=document.createElement('button'),n=document.createElement('button'),d=document.createElement('div');
    p.type=n.type='button';p.className='swr-btn swr-prev';n.className='swr-btn swr-next';p.innerHTML=PV;n.innerHTML=NX;d.className='swr-dots';d.setAttribute('aria-hidden','true');
    w.appendChild(p);w.appendChild(n);w.appendChild(d);
    function rtl(){return getComputedStyle(t).direction==='rtl'}
    function pos(){return Math.abs(t.scrollLeft)}
    function step(k){var c=t.firstElementChild;var wd=c?c.getBoundingClientRect().width+16:t.clientWidth;var per=Math.max(1,Math.floor((t.clientWidth+16)/wd));t.scrollBy({left:(rtl()?-1:1)*k*wd*per,behavior:'smooth'})}
    p.addEventListener('click',function(){step(-1)});n.addEventListener('click',function(){step(1)});
    function upd(){var max=t.scrollWidth-t.clientWidth,x=pos();p.disabled=x<4;n.disabled=x>max-4;
      p.setAttribute('aria-label',lab('السابق','Précédent'));n.setAttribute('aria-label',lab('التالي','Suivant'));
      var c=t.children.length,show=c>1&&max>4;d.hidden=!show;if(!show){d.innerHTML='';return}
      var wd=(t.firstElementChild.getBoundingClientRect().width+16)||1,pages=Math.min(c,Math.round(max/wd)+1),cur=Math.min(pages-1,Math.round(x/wd));
      if(d.children.length!==pages)d.innerHTML=new Array(pages+1).join('<i></i>');
      [].forEach.call(d.children,function(i,k){i.className=k===cur?'on':''})}
    t.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});window.addEventListener('resize',upd);
    new MutationObserver(function(){setTimeout(upd,30)}).observe(t,{childList:true});
    document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setTimeout(upd,60)})});
    upd();setTimeout(upd,400)})})();
