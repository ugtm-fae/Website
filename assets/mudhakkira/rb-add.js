/* Helpers of the record book: pictures kept on the visitor's device (IndexedDB), reading the teacher's own files (pictures, PDF), and making a PDF without the print window.
   Nothing here sends anything anywhere. Used by rb.js. */
window.RBX=(function(){
/* ---- pictures on this device ---- */
var db=null,mem={},U={},P=null;
function open(){return P||(P=new Promise(function(ok){try{var r=indexedDB.open('fae-rb',1);r.onupgradeneeded=function(){r.result.createObjectStore('img')};r.onsuccess=function(){db=r.result;ok()};r.onerror=r.onblocked=function(){ok()}}catch(e){ok()}}))}
function rq(mode,fn){return open().then(function(){return new Promise(function(ok){if(!db){ok(undefined);return}try{var t=db.transaction('img',mode),q=fn(t.objectStore('img'));if(mode==='readonly'){q.onsuccess=function(){ok(q.result)};q.onerror=function(){ok(undefined)}}else{t.oncomplete=function(){ok(true)};t.onerror=t.onabort=function(){ok(false)}}}catch(e){ok(mode==='readonly'?undefined:false)}})})}
function get(k){return rq('readonly',function(s){return s.get(k)}).then(function(b){return b||mem[k]})}
function set(k,b){return rq('readwrite',function(s){return s.put(b,k)}).then(function(ok){if(!ok)mem[k]=b;return!!ok})}
function keys(){return rq('readonly',function(s){return s.getAllKeys()}).then(function(a){return a||[]})}
function del(k){delete mem[k];if(U[k]){URL.revokeObjectURL(U[k]);delete U[k]}return rq('readwrite',function(s){return s['delete'](k)})}
function load(ks){return Promise.all(ks.map(function(k){return U[k]?null:get(k).then(function(b){if(b&&!U[k])U[k]=URL.createObjectURL(b)})}))}
var c_=0;function id(){return Date.now().toString(36)+(c_++).toString(36)+Math.random().toString(36).slice(2,5)}
function keep(b){try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}var k='p'+id();return set(k,b).then(function(ok){U[k]=URL.createObjectURL(b);return{k:k,ok:ok}})}
function blob(cv,q){return new Promise(function(ok,no){cv.toBlob(function(b){b?ok(b):no(new Error('blob'))},'image/jpeg',q||.88)})}
function canvas(w,h){var c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);var g=c.getContext('2d');g.imageSmoothingQuality='high';g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);return c}
function image(src){return new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){no(new Error('image'))};i.src=src})}
function put(cv,n){return blob(cv).then(keep).then(function(r){return{k:r.k,w:cv.width,h:cv.height,n:n,ok:r.ok}})}
/* one picture file -> kept as JPEG, 3000 px at most */
function pic(f){var u=URL.createObjectURL(f);return image(u).then(function(i){var w=i.naturalWidth||1200,h=i.naturalHeight||900,k=Math.min(1,3000/Math.max(w,h)),c=canvas(w*k,h*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);return put(c,name(f.name))},function(e){URL.revokeObjectURL(u);throw e})}
function name(n){return String(n||'').replace(/\.\w+$/,'').replace(/[_\s]+/g,' ').trim().slice(0,80)}
function turn(k){return get(k).then(function(b){var u=URL.createObjectURL(b);return image(u).then(function(i){var c=canvas(i.naturalHeight,i.naturalWidth),g=c.getContext('2d');g.translate(c.width,0);g.rotate(Math.PI/2);g.drawImage(i,0,0);URL.revokeObjectURL(u);return put(c,'')})})}
var J=null;function pdfjs(){return J||(J=new Promise(function(ok,no){var s=document.createElement('script');s.src='assets/vendor/pdfjs-3.11.174/pdf.min.js';s.onload=function(){pdfjsLib.GlobalWorkerOptions.workerSrc='assets/vendor/pdfjs-3.11.174/pdf.worker.min.js';ok(pdfjsLib)};s.onerror=function(){J=null;no(new Error('pdfjs'))};document.head.appendChild(s)}))}
/* files in the order of their names -> [{k,w,h,n}]; bad = names that could not be read */
function files(list,step){var a=[].slice.call(list).sort(function(x,y){return x.name.localeCompare(y.name,undefined,{numeric:true})}),out=[],bad=[],full=false,max=300;
  return a.reduce(function(p,f){return p.then(function(){if(out.length>=max)return;step&&step(out.length,f.name);
    if(/\.pdf$/i.test(f.name)||f.type==='application/pdf')return Promise.all([pdfjs(),f.arrayBuffer()]).then(function(r){return r[0].getDocument({data:new Uint8Array(r[1]),isEvalSupported:false}).promise}).then(function(d){var q=Promise.resolve();for(var i=1;i<=d.numPages&&i<=max;i++)(function(i){q=q.then(function(){return d.getPage(i)}).then(function(g){var v=g.getViewport({scale:1}),v2=g.getViewport({scale:(d.numPages>60?2300:3300)/Math.max(v.width,v.height)}),c=canvas(v2.width,v2.height);return g.render({canvasContext:c.getContext('2d'),viewport:v2}).promise.then(function(){g.cleanup();return put(c,name(f.name)+(d.numPages>1?' '+i:''))})}).then(function(o){if(!o.ok)full=true;out.push(o);step&&step(out.length,f.name)})})(i);return q.then(function(){return d.destroy()})})['catch'](function(e){if(window.console)console.warn(e);bad.push(f.name)});
    if(/^image\//.test(f.type)||/\.(jpe?g|png|webp|gif|bmp)$/i.test(f.name))return pic(f).then(function(o){if(!o.ok)full=true;out.push(o)})['catch'](function(){bad.push(f.name)});
    bad.push(f.name)})},Promise.resolve()).then(function(){return{ok:out,bad:bad,full:full}})}
/* ---- data: addresses (needed inside the picture of a sheet, and in the backup file) ---- */
function data(b){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok(r.result)};r.onerror=no;r.readAsDataURL(b)})}
function undata(s){var a=s.split(','),t=atob(a[1]),d=new Uint8Array(t.length);for(var i=0;i<t.length;i++)d[i]=t.charCodeAt(i);return new Blob([d],{type:'image/jpeg'})}
var C={};function asset(u){return C[u]||(C[u]=fetch(u).then(function(r){if(!r.ok)throw new Error(u);return r.blob()}).then(data)['catch'](function(e){delete C[u];throw e}))}
/* ---- a sheet of the book as a picture: the browser draws it itself, so it is identical to the screen ---- */
/* K = picture dots per page dot: 3.125 = 300 per inch */
function shot(a,css,vars,K){K=K||3.125;var W=a.classList.contains('la')?1123:794,H=W===794?1123:794,n=a.cloneNode(true),im=[].slice.call(n.querySelectorAll('img'));[].forEach.call(n.querySelectorAll('.ui'),function(x){x.remove()});
  [].forEach.call(n.querySelectorAll('[contenteditable]'),function(x){x.removeAttribute('contenteditable')});
  return Promise.all(im.map(function(i){var s=i.getAttribute('src')||'',k=i.getAttribute('data-k');return(k?get(k).then(function(b){return b?data(b):''}):asset(s)).then(function(d){i.setAttribute('src',d)})})).then(function(){
    var x=new XMLSerializer().serializeToString(n),s='<svg xmlns="http://www.w3.org/2000/svg" width="'+W*K+'" height="'+H*K+'" viewBox="0 0 '+W+' '+H+'"><foreignObject x="0" y="0" width="'+W+'" height="'+H+'"><div xmlns="http://www.w3.org/1999/xhtml" id="print" style="'+vars.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'"><style>'+css.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</style>'+x+'</div></foreignObject></svg>';
    return image('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s))}).then(function(i){return(i.decode?i.decode()['catch'](function(){}):Promise.resolve()).then(function(){var c=canvas(W*K,H*K);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c})})}
/* pages = [{b:Blob jpeg,w,h (px)}] -> PDF Blob. two = two pages on each landscape sheet, first page on the right when rtl */
function pdf(pages,title,two,rtl){var E=new TextEncoder(),parts=[],at=0,off=[];function add(x){var u=typeof x==='string'?E.encode(x):x;parts.push(u);at+=u.length||u.size||0}
  function obj(n,s){off[n]=at;add(n+' 0 obj\n'+s+'\nendobj\n')}
  var t='FEFF';for(var i=0;i<title.length;i++)t+=('000'+title.charCodeAt(i).toString(16)).slice(-4);
  add('%PDF-1.4\n%');add(new Uint8Array([226,227,207,211,10]));
  var S=[],n=pages.length;if(two)for(i=0;i<n;i+=2)S.push([i,i+1<n?i+1:-1]);else for(i=0;i<n;i++)S.push([i]);
  var im=function(i){return 4+i},pg=function(i){return 4+n+2*i};
  obj(1,'<</Type/Catalog/Pages 2 0 R'+(rtl?'/ViewerPreferences<</Direction/R2L>>':'')+'>>');obj(2,'<</Type/Pages/Count '+S.length+'/Kids['+S.map(function(_,i){return pg(i)+' 0 R'}).join(' ')+']>>');obj(3,'<</Title<'+t+'>>>');
  pages.forEach(function(p,i){off[im(i)]=at;add(im(i)+' 0 obj\n<</Type/XObject/Subtype/Image/Width '+p.w+'/Height '+p.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+p.b.size+'>>stream\n');parts.push(p.b);at+=p.b.size;add('\nendstream\nendobj\n')});
  S.forEach(function(s,i){var A=595.28,B=841.89,W,H,d='';if(two){W=B;H=A;s.forEach(function(q,j){if(q<0)return;var p=pages[q],k=Math.min(W/2/p.w,H/p.h),w=p.w*k,h=p.h*k,x=((rtl?1-j:j)*W/2)+(W/2-w)/2;d+='q '+w.toFixed(2)+' 0 0 '+h.toFixed(2)+' '+x.toFixed(2)+' '+((H-h)/2).toFixed(2)+' cm /I'+q+' Do Q\n'})}else{var p=pages[s[0]],la=p.w>p.h;W=la?B:A;H=la?A:B;d='q '+W+' 0 0 '+H+' 0 0 cm /I'+s[0]+' Do Q\n'}
    obj(pg(i),'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+W+' '+H+']/Resources<</XObject<<'+s.filter(function(q){return q>=0}).map(function(q){return'/I'+q+' '+im(q)+' 0 R'}).join('')+'>>>>/Contents '+(pg(i)+1)+' 0 R>>');obj(pg(i)+1,'<</Length '+d.length+'>>stream\n'+d+'endstream')});
  var x=at,N=off.length;add('xref\n0 '+N+'\n0000000000 65535 f \n');for(i=1;i<N;i++)add(('000000000'+off[i]).slice(-10)+' 00000 n \n');add('trailer<</Size '+N+'/Root 1 0 R/Info 3 0 R>>\nstartxref\n'+x+'\n%%EOF');return new Blob(parts,{type:'application/pdf'})}
return{U:U,get:get,set:set,keys:keys,del:del,load:load,id:id,pic:pic,turn:turn,files:files,data:data,undata:undata,asset:asset,image:image,canvas:canvas,blob:blob,shot:shot,pdf:pdf}})();
