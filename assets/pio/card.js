/* Pioneer lesson cards: draws one card from its data, and makes its Word and PDF files in the browser (no library).
   S = set {sub,lv,fr}, x = lesson {t title, l label, p pills[], g goals[], o tools, s steps[[title,min,[topics],[lines]]], h [heading, lines[]]} */
window.FAECard=(function(){
var COL=['#1F5F8B','#2E7D3A','#B5741B','#7A1145','#A3262A','#4B3F8F','#0F766E','#8A4B08'];
var NUM='\\(*\\d[\\d ]*(?:,\\d+)?(?:\\/\\d+)?\\)*',MATH=new RegExp(NUM+'(?:(?:\\s*[<>+=×÷−-]\\s*|\\s+:\\s*|:)(?:'+NUM+'|\\(*\\?\\)*))+|\\d+\\/\\d+|\\d+,\\d+|\\d{1,3}(?: \\d{3})+','g');
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function nb(t){return String(t).replace(/ (?=[?!:;»])/g,'\u00a0').replace(/« /g,'«\u00a0')}
function parts(t,fr){var r=[],i=0,m;if(fr)return[[nb(t),0]];MATH.lastIndex=0;while((m=MATH.exec(t))){var a=m[0].replace(/\s+$/,'');if(m.index>i)r.push([t.slice(i,m.index),0]);r.push([a.replace(/([\d)]) ?- ?(?=[\d(?])/g,'$1 − '),1]);i=m.index+a.length}if(i<t.length)r.push([t.slice(i),0]);return r}
function tx(t,fr){return parts(t,fr).map(function(p){return p[1]?'<bdi dir="ltr">'+esc(p[0])+'</bdi>':esc(p[0])}).join('')}
function weight(s){return 3.2+s[2].join(' · ').length/46+s[3].reduce(function(a,y){return a+Math.ceil(y.length/50)},0)}
function split(L){var n=L.length,w=L.map(weight),T=w.reduce(function(a,b){return a+b},0),b=1,d=1e9,c=0;for(var i=1;i<n;i++){c+=w[i-1];if(Math.abs(T-2*c)<d-.01){d=Math.abs(T-2*c);b=i}}return b}
function goals(x,fr){var o='',g=x.g||[];if(!g.length)return'';for(var i=0;i<g.length;i++)o+=(i?' ':'')+(g[i][0]==='§'?'<b>'+esc(g[i].slice(1))+(fr?' : ':': ')+'</b>':tx(g[i],fr)+(fr&&!/[.!?]$/.test(g[i])?'.':''));return o}
function recall(L,fr){return L.map(function(y){var c=y.slice(0,2),z=y.slice(2),m;
  if(c==='# ')return'<div class="h">'+tx(z,fr)+'</div>';if(c==='- ')return'<div class="l"><i></i><span>'+tx(z,fr)+'</span></div>';
  if(c==='= ')return'<div class="c">'+z.split(' | ').map(function(w){return'<span>'+tx(w,fr)+'</span>'}).join('')+'</div>';
  if(c==='? ')return'<div class="q">'+tx(z,fr)+'</div>';if(c==='> ')return'<div class="a">'+tx(z,fr)+'</div>';
  if((m=/^(\d+)\. (.*)/.exec(y)))return'<div class="l"><em>'+m[1]+'.</em><span>'+tx(m[2],fr)+'</span></div>';return'<div>'+tx(y,fr)+'</div>'}).join('')}
function W(fr){return fr?{k:'Carte mentale',g:'Objectifs :',o:'Matériel :',m:' min'}:{k:'خطاطة ذهنية',g:'الأهداف:',o:'الوسائل:',m:' د'}}
/* col = other step colours, used by the record books (mudhakkira/rb-card.js) */
function html(S,x,col){var fr=S.fr,w=W(fr),k=split(x.s),C=col||COL;
  function bx(s,i){return'<section class="cd-b" style="--c:'+C[i%C.length]+';flex-grow:'+(weight(s)).toFixed(1)+'"><h2><i>'+(i+1)+'</i><span>'+tx(s[0],fr)+'</span>'+(s[1]?'<em>'+s[1]+w.m+'</em>':'')+'</h2>'+(s[2].length?'<div class="cd-t">'+tx(s[2].join(' · '),fr)+'</div>':'')+(s[3].length?'<div class="cd-u">'+s[3].map(function(y){var e=y.slice(0,2)==='- ';return'<div class="cd-l'+(e?' e':'')+'"><i></i><span>'+tx(e?y.slice(2):y,fr)+'</span></div>'}).join('')+'</div>':'')+'</section>'}
  var b=x.s.map(bx);
  return'<div class="cd" dir="'+(fr?'ltr':'rtl')+'" lang="'+(fr?'fr':'ar')+'"><svg width="1697" height="1200" fill="none" stroke-width="6" aria-hidden="true"></svg><div class="cd-p"><span class="k">'+w.k+'</span>'+x.p.map(function(p,i){return'<span'+(i<2?' class="s"':'')+'>'+esc(p)+'</span>'}).join('')+'</div>'+
  '<div class="cd-o"><div><b>'+w.g+'</b> '+goals(x,fr)+'</div><div><b>'+w.o+'</b> '+tx(x.o,fr)+'</div></div>'+
  '<div class="cd-m"><div class="cd-s">'+b.slice(0,k).join('')+'</div><div class="cd-h"><small>'+esc(x.l)+'</small><h1>'+x.t.split(' · ').map(function(t){return tx(t,fr)}).join('<br>')+'</h1>'+(x.h[1].length?'<div class="cd-r"><b>'+esc(x.h[0])+'</b>'+recall(x.h[1],fr)+'</div>':'')+'</div><div class="cd-s">'+b.slice(k).join('')+'</div></div></div>'}
/* biggest text that still fits: --k steps, --h centre, --o top boxes; then the connectors */
function fit(c){var q=function(s){return c.querySelector(s)},m=q('.cd-m'),h=q('.cd-h'),sd=[].slice.call(c.querySelectorAll('.cd-s')),z=c.getBoundingClientRect().width/1697||1,o=q('.cd-o');
  function best(v,hi,lo,ok){var k=hi;c.style.setProperty(v,k);while(k>lo&&!ok()){k=Math.round((k-.02)*100)/100;c.style.setProperty(v,k)}return k}
  function H(e){return e.getBoundingClientRect().height/z}
  var r={o:best('--o',1.08,.62,function(){return H(o)<=132})};
  var mh=m.clientHeight;
  function hf(){r.h=best('--h',1.1,.5,function(){return H(h)<=mh-14&&h.scrollWidth<=h.clientWidth+1&&(!q('.cd-r')||q('.cd-r').scrollWidth<=q('.cd-r').clientWidth+1)});}
  hf();if(r.h<.86){c.style.setProperty('--w','540px');hf()}if(r.h<.72&&q('.cd-r')){c.style.setProperty('--w','640px');q('.cd-r').classList.add('two');hf()}
  function kf(){r.k=best('--k',1.3,.5,function(){return sd.every(function(s){var t=0,a=s.children;for(var i=0;i<a.length;i++){t+=0}return s.scrollHeight<=mh+1&&s.scrollWidth<=s.clientWidth+1&&[].every.call(a,function(y){return y.scrollWidth<=y.clientWidth+1})})});}
  kf();if(r.k<.8&&r.h>.9){c.style.setProperty('--w','330px');hf();if(r.h<.8){c.style.setProperty('--w','400px');hf()}else kf()}
  r.over=sd.some(function(s){return s.scrollHeight>mh+1})||H(h)>mh-8||H(o)>140||[].some.call(c.querySelectorAll('.cd-b'),function(y){return y.scrollWidth>y.clientWidth+1})||q('.cd-p').scrollWidth>1620;
  sd.forEach(function(s){var a=[].slice.call(s.children),g=a.map(function(b){var v=b.style.flexGrow;b.style.flexGrow=0;return v}),n=a.map(H);a.forEach(function(b,i){b.style.flexGrow=g[i];b.style.maxHeight=(n[i]*1.5+50)+'px'})});
  var R=c.getBoundingClientRect(),X=function(v){return(v-R.left)/z},Y=function(v){return(v-R.top)/z},hr=h.getBoundingClientRect(),p='';
  sd.forEach(function(s,si){var n=s.children.length;[].forEach.call(s.children,function(b,i){var br=b.getBoundingClientRect(),left=br.left<hr.left,x1=X(left?hr.left:hr.right)+(left?-4:4),x2=X(left?br.right:br.left),hh=(hr.bottom-hr.top)/z,y1=Y(hr.top)+hh*(.5+(i-(n-1)/2)*Math.min(.24,.7/n)),y2=Math.min(Y(br.top)+42,Y(br.bottom)-10),d=(x2-x1)*.55;
    p+='<path d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+'C'+(x1+d).toFixed(1)+' '+y1.toFixed(1)+' '+(x2-d).toFixed(1)+' '+y2.toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1)+'" stroke="'+b.style.getPropertyValue('--c')+'"/>'})});
  q('svg').innerHTML=p;return r}
/* ---- PDF: the card painted on a canvas (word by word, so Arabic stays right), wrapped in a one-page landscape A4 file ---- */
/* th = a record book's own look: transparent page, frames read from the styles, th.ring(g,box) fills the frame of the middle box */
function paint(c,tile,th){var K=2,R=c.getBoundingClientRect(),z=R.width/1697,cv=document.createElement('canvas');cv.width=1697*K;cv.height=1200*K;var g=cv.getContext('2d');g.scale(K,K);
  function box(e){var r=e.getBoundingClientRect();return{x:(r.left-R.left)/z,y:(r.top-R.top)/z,w:r.width/z,h:r.height/z}}
  function rr(b,r){r=Math.min(r,b.h/2,b.w/2);g.beginPath();g.moveTo(b.x+r,b.y);g.arcTo(b.x+b.w,b.y,b.x+b.w,b.y+b.h,r);g.arcTo(b.x+b.w,b.y+b.h,b.x,b.y+b.h,r);g.arcTo(b.x,b.y+b.h,b.x,b.y,r);g.arcTo(b.x,b.y,b.x+b.w,b.y,r);g.closePath()}
  function grow(b,n){return{x:b.x-n,y:b.y-n,w:b.w+2*n,h:b.h+2*n}}
  function r4(b,s,d){var q=['TopLeft','TopRight','BottomRight','BottomLeft'].map(function(n){return Math.max(0,Math.min((parseFloat(s['border'+n+'Radius'])||0)*(/%/.test(s['border'+n+'Radius'])?b.w/100:1)-(d||0),b.h/2,b.w/2))}),x=b.x,y=b.y,X=x+b.w,Y=y+b.h;g.beginPath();g.moveTo(x+q[0],y);g.arcTo(X,y,X,Y,q[1]);g.arcTo(X,Y,x,Y,q[2]);g.arcTo(x,Y,x,y,q[3]);g.arcTo(x,y,X,y,q[0]);g.closePath()}
  if(!th){g.fillStyle='#FDF6F9';g.fillRect(0,0,1697,1200)}g.lineWidth=6;
  [].forEach.call(c.querySelectorAll('path'),function(p){if(th){var s=getComputedStyle(p),d=s.strokeDasharray;g.lineWidth=parseFloat(s.strokeWidth);g.strokeStyle=s.stroke;g.setLineDash(d==='none'?[]:d.split(/[ ,]+/).map(parseFloat));g.stroke(new Path2D(p.getAttribute('d')));g.setLineDash([]);return}g.strokeStyle=p.getAttribute('stroke');g.stroke(new Path2D(p.getAttribute('d')))});
  [].forEach.call(c.querySelectorAll('*'),function(e){if(e.closest('svg'))return;var s=getComputedStyle(e),b=box(e),rad=s.borderTopLeftRadius,r=/%/.test(rad)?b.h/2:parseFloat(rad)||0;
    if(th){var q=['Top','Right','Bottom','Left'].map(function(n){return parseFloat(s['border'+n+'Width'])||0}),no=/^rgba.*, 0\)$|transparent/,mid=e.classList.contains('cd-h'),n={x:b.x+q[3],y:b.y+q[0],w:b.w-q[1]-q[3],h:b.h-q[0]-q[2]},B0=s.backgroundColor;
      if(q[0]||q[1]||q[2]||q[3]){g.save();r4(b,s);g.clip();if(mid)th.ring(g,b);else if(/dashed/.test(s.borderLeftStyle)||no.test(B0)){g.restore();g.save();g.fillStyle=B0;r4(b,s);g.fill();g.lineWidth=q[3];g.strokeStyle=s.borderLeftColor;if(/dashed/.test(s.borderLeftStyle))g.setLineDash([q[3]*3,q[3]*2.4]);r4({x:b.x+q[3]/2,y:b.y+q[3]/2,w:b.w-q[3],h:b.h-q[3]},s,q[3]/2);g.stroke();g.restore();return}
        else{[['Top',b.x,b.y,b.w,q[0]],['Bottom',b.x,b.y+b.h-q[2],b.w,q[2]],['Left',b.x,b.y,q[3],b.h],['Right',b.x+b.w-q[1],b.y,q[1],b.h]].forEach(function(o){if(o[3]&&o[4]){g.fillStyle=s['border'+o[0]+'Color'];g.fillRect(o[1],o[2],o[3],o[4])}});if(q[3]&&q[0]){g.fillStyle=s.borderLeftColor;g.fillRect(b.x,b.y,b.w,b.h);g.fillStyle=s.borderTopColor;g.fillRect(b.x,b.y,b.w,q[0]+(q[0]>q[3]?4:0))}}g.restore()}
      if(mid||!no.test(B0)){g.fillStyle=mid?th.fill:B0;r4(n,s,Math.max(q[3],q[0]>q[3]+2?q[3]:q[0]));g.fill()}return}
    if(e.classList.contains('cd-h')){g.fillStyle='#E2A72B';rr(grow(b,10),54);g.fill();g.fillStyle='#FDF6F9';rr(grow(b,5),49);g.fill();var a=g.createLinearGradient(b.x,b.y,b.x+b.w*.6,b.y+b.h);a.addColorStop(0,'#8E1752');a.addColorStop(1,'#540A2F');g.save();rr(b,44);g.clip();g.fillStyle=a;g.fillRect(b.x,b.y,b.w,b.h);if(tile)for(var x=b.x+b.w/2-30-60*Math.ceil(b.w/120);x<b.x+b.w;x+=60)for(var y=b.y+b.h/2-30-60*Math.ceil(b.h/120);y<b.y+b.h;y+=60)g.drawImage(tile,x,y,60,60);g.restore();return}
    var bg=s.backgroundColor,bw=parseFloat(s.borderLeftWidth)||0,bt=parseFloat(s.borderTopWidth)||0;
    if(bw||bt){g.save();rr(b,r);g.clip();g.fillStyle=s.borderLeftColor;g.fillRect(b.x,b.y,b.w,b.h);if(bt>bw){g.fillStyle=s.borderTopColor;g.fillRect(b.x,b.y,b.w,bt+3)}g.restore();
      if(!/, 0\)$|transparent/.test(bg)||1){g.fillStyle=/, 0\)$|transparent/.test(bg)?'#fff':bg;rr({x:b.x+bw,y:b.y+bt,w:b.w-2*bw,h:b.h-bw-bt},Math.max(0,r-bw));g.fill()}}
    else if(!/, 0\)$|transparent/.test(bg)&&!e.classList.contains('cd')){g.fillStyle=bg;rr(b,r);g.fill()}});
  var tw=document.createTreeWalker(c,NodeFilter.SHOW_TEXT),n,rg=document.createRange();g.textAlign='left';g.textBaseline='alphabetic';
  while((n=tw.nextNode())){if(!n.data.trim()||n.parentNode.closest('svg'))continue;var s=getComputedStyle(n.parentNode),re=/\S+/g,m;g.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;g.fillStyle=s.color;g.direction=s.direction;
    while((m=re.exec(n.data))){rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);var L=rg.getClientRects();if(!L.length)continue;
      var one=L[0],same=[].every.call(L,function(q){return Math.abs(q.top-one.top)<3*z});
      if(same){var l=1e9;[].forEach.call(L,function(q){l=Math.min(l,q.left)});put(m[0],l,one)}else for(var i=0;i<m[0].length;i++){rg.setStart(n,m.index+i);rg.setEnd(n,m.index+i+1);put(m[0][i],rg.getBoundingClientRect().left,rg.getBoundingClientRect())}}}
  function put(t,left,q){var M=g.measureText(t),A=M.fontBoundingBoxAscent,D=M.fontBoundingBoxDescent,h=q.height/z;g.fillText(t,(left-R.left)/z,(q.top-R.top)/z+(h-A-D)/2+A)}
  return cv}
function u16(t){var h='FEFF';for(var i=0;i<t.length;i++)h+=('000'+t.charCodeAt(i).toString(16)).slice(-4);return h.toUpperCase()}
function pdf(c,title,tile){var cv=paint(c,tile),j=atob(cv.toDataURL('image/jpeg',.9).split(',')[1]),o=[],f='%PDF-1.4\n',P=[];
  var cs='q 841.89 0 0 595.28 0 0 cm /I Do Q';o.push('<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>','<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>','<</Type/XObject/Subtype/Image/Width '+cv.width+'/Height '+cv.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+j.length+'>>\nstream\n'+j+'\nendstream','<</Length '+cs.length+'>>\nstream\n'+cs+'\nendstream','<</Title<'+u16(title)+'>>>');
  o.forEach(function(b,i){P.push(f.length);f+=(i+1)+' 0 obj\n'+b+'\nendobj\n'});var x=f.length;f+='xref\n0 '+(o.length+1)+'\n0000000000 65535 f \n'+P.map(function(p){return('000000000'+p).slice(-10)+' 00000 n \n'}).join('')+'trailer\n<</Size '+(o.length+1)+'/Root 1 0 R/Info 6 0 R>>\nstartxref\n'+x+'\n%%EOF';
  var u=new Uint8Array(f.length);for(var i=0;i<f.length;i++)u[i]=f.charCodeAt(i);return new Blob([u],{type:'application/pdf'})}
/* ---- Word: real text in tables, landscape A4, same order as the card ---- */
var T=null;function crc(b){if(!T){T=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0}}var r=-1;for(var i=0;i<b.length;i++)r=T[(r^b[i])&255]^(r>>>8);return(r^-1)>>>0}
function zip(F){var e=new TextEncoder(),o=[],cd=[],p=0;F.forEach(function(f){var n=e.encode(f[0]),d=typeof f[1]==='string'?e.encode(f[1]):f[1],c=crc(d),h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(12,33,true);h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,n.length,true);
    var q=new DataView(new ArrayBuffer(46));q.setUint32(0,0x02014b50,true);q.setUint16(4,20,true);q.setUint16(6,20,true);q.setUint16(8,0x800,true);q.setUint16(14,33,true);q.setUint32(16,c,true);q.setUint32(20,d.length,true);q.setUint32(24,d.length,true);q.setUint16(28,n.length,true);q.setUint32(42,p,true);o.push(h.buffer,n,d);cd.push(q.buffer,n);p+=30+n.length+d.length});
  var s=0;cd.forEach(function(b){s+=b.byteLength});var z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,F.length,true);z.setUint16(10,F.length,true);z.setUint32(12,s,true);z.setUint32(16,p,true);return new Blob(o.concat(cd,[z.buffer]),{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})}
function docx(S,x){var fr=S.fr,w=W(fr),k=split(x.s),fn=fr?'Calibri':'Arial';
  function run(t,sz,col,b){return parts(t,fr).map(function(p){return'<w:r><w:rPr><w:rFonts w:ascii="'+fn+'" w:hAnsi="'+fn+'" w:cs="'+fn+'"/>'+(b?'<w:b/><w:bCs/>':'')+'<w:color w:val="'+col.replace('#','')+'"/><w:sz w:val="'+sz+'"/><w:szCs w:val="'+sz+'"/>'+(fr||p[1]?'':'<w:rtl/>')+'</w:rPr><w:t xml:space="preserve">'+(p[1]&&!fr?'\u200e'+esc(p[0]).replace(/(\d) (?=\d)/g,'$1\u00a0')+'\u200e':esc(p[0]))+'</w:t></w:r>'}).join('')}
  function par(r,o){o=o||{};return'<w:p><w:pPr>'+(fr?'':'<w:bidi/>')+'<w:spacing w:before="'+(o.a||0)+'" w:after="'+(o.z||0)+'" w:line="'+(o.n||240)+'" w:lineRule="auto"/>'+(o.i?'<w:ind w:'+(fr?'left':'start')+'="200" w:hanging="200"/>':'')+(o.c?'<w:jc w:val="center"/>':'')+'</w:pPr>'+r+'</w:p>'}
  var gap='<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="90" w:lineRule="exact"/></w:pPr></w:p>';
  function bd(c,top){var s=function(n,v,q){return'<w:'+n+' w:val="single" w:sz="'+v+'" w:space="0" w:color="'+q+'"/>'};c=c.replace('#','');return'<w:tcBorders>'+s('top',top?36:8,c)+s('left',8,top?'EBCDDA':c)+s('bottom',8,top?'EBCDDA':c)+s('right',8,top?'EBCDDA':c)+'</w:tcBorders>'}
  function cell(wd,inner,pr){return'<w:tc><w:tcPr><w:tcW w:w="'+wd+'" w:type="dxa"/>'+(pr||'')+'</w:tcPr>'+inner+'</w:tc>'}
  function tbl(ws,rows,m,c,h){return'<w:tbl><w:tblPr>'+(fr?'':'<w:bidiVisual/>')+'<w:tblW w:w="'+ws.reduce(function(a,b){return a+b})+'" w:type="dxa"/>'+(c?'<w:jc w:val="center"/>':'')+'<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="'+m+'" w:type="dxa"/><w:right w:w="'+m+'" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+ws.map(function(v){return'<w:gridCol w:w="'+v+'"/>'}).join('')+'</w:tblGrid><w:tr>'+(h?'<w:trPr><w:trHeight w:val="'+h+'" w:hRule="atLeast"/></w:trPr>':'')+rows+'</w:tr></w:tbl>'}
  function sh(c){return'<w:shd w:val="clear" w:color="auto" w:fill="'+c+'"/>'}
  /* sizes: half-points; estimate the lines and shrink until the page holds it */
  function need(L,z,wd){var cpl=wd/(z*(fr?4.9:5));return L.reduce(function(a,s){return a+(z+3)*13.5*Math.ceil(s[0].length*1.25/cpl)+(s[2].length?z*13*Math.ceil(s[2].join(' · ').length/cpl):0)+s[3].reduce(function(q,y){return q+z*13*Math.ceil((y.length+2)/cpl)},0)+330},0)}
  var gt=(x.g||[]).join(' '),oz=gt.length>420?16:gt.length>260?19:gt.length>150?22:24,oh=Math.max(Math.ceil(gt.length*oz*(fr?4.9:5)/8700),Math.ceil(x.o.length*oz*(fr?4.9:5)/5700))*oz*13+200,room=11906-900-430-oh-150,z=30;
  while(z>11&&Math.max(need(x.s.slice(0,k),z,5200),need(x.s.slice(k),z,5200))>room)z--;
  var hz=27;function hn(z){var c=3300/(z*(fr?4.9:5));return x.h[1].reduce(function(a,y){return a+z*13*Math.ceil(y.length/c)},0)+(z+8)*13.5*Math.ceil(x.t.length*1.4/c)+1300}while(hz>11&&hn(hz)>room)hz--;
  function air(a,n){var p=0;a.forEach(function(s){p+=1+(s[2].length?1:0)+s[3].length});return Math.max(0,Math.min(150,Math.floor((room-n)/(p+1)*.8)))}
  var zz=air(x.s.slice(0,k),need(x.s.slice(0,k),z,5200)),zy=air(x.s.slice(k),need(x.s.slice(k),z,5200));
  function step(s,i){var c=COL[i%8],q=i<k?zz:zy;return tbl([5400],cell(5400,par(run((i+1)+'. '+s[0]+(s[1]?'  ('+s[1]+w.m+')':''),z+3,c,1),{a:40,z:20+q})+(s[2].length?par(run(s[2].join(' · '),z,c,1),{z:10+q}):'')+s[3].map(function(y){var e=y.slice(0,2)==='- ';return par(run((e?'◆ '+y.slice(2):'• '+y),z,e?c:'#2D1421',e),{i:1,z:q})}).join(''),bd(c,1)+sh('FFFFFF')),110)+gap}
  var rc=x.h[1].map(function(y){var c=y.slice(0,2),q=y.slice(2);return c==='# '?par(run(q,hz,'#7A1145',1)):c==='- '?par(run('• '+q,hz,'#2D1421')):c==='= '?par(run(q.replace(/ \| /g,'  -  '),hz,'#7A1145',1)):c==='? '?par(run(q,hz,'#2D1421',1)):c==='> '?par(run(q,hz,'#1F5A29')):par(run(y,hz,'#2D1421'))}).join('');
  var ctr=par(run(x.l,20,'#F6CF6A',1),{c:1,a:80})+x.t.split(' · ').map(function(t){return par(run(t,hz+8,'#FFFFFF',1),{c:1})}).join('')+gap+(rc?tbl([3460],cell(3460,par(run(x.h[0],hz+1,'#7A1145',1))+rc,sh('FFFFFF')),110,1):'')+gap;
  var g=(x.g||[]).map(function(y,i){return run((i?' ':'')+(y[0]==='§'?y.slice(1)+': ':y+(fr&&!/[.!?]$/.test(y)?'.':'')),oz,y[0]==='§'?'#7A1145':'#2D1421',y[0]==='§')}).join('');
  var body=par([w.k].concat(x.p).map(function(p,i){return run((i?'   |   ':'')+p,20,i?'#7A1145':'#B5741B',1)}).join(''),{c:1,z:80})+
    tbl([9100,6100],cell(9100,par(run(w.g+' ',oz,'#7A1145',1)+g),bd('#E9CE8E')+sh('FBF1DC'))+cell(6100,par(run(w.o+' ',oz,'#7A1145',1)+run(x.o,oz,'#2D1421')),bd('#E9CE8E')+sh('FBF1DC')),120)+gap+
    tbl([5400,300,3800,300,5400],cell(5400,x.s.slice(0,k).map(step).join(''))+cell(300,gap)+cell(3800,ctr,sh('7A1145')+'<w:vAlign w:val="center"/>')+cell(300,gap)+cell(5400,x.s.slice(k).map(function(s,i){return step(s,i+k)}).join('')||gap),0,0,Math.max(3000,room-550))+gap;
  var N='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"',X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  return zip([['[Content_Types].xml',X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>'],
    ['_rels/.rels',X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>'],
    ['docProps/core.xml',X+'<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>'+esc(name(S,x))+'</dc:title></cp:coreProperties>'],
    ['word/document.xml',X+'<w:document '+N+'><w:body>'+body+'<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="450" w:right="800" w:bottom="350" w:left="800" w:header="0" w:footer="0" w:gutter="0"/>'+(fr?'':'<w:bidi/>')+'</w:sectPr></w:body></w:document>']])}
function name(S,x){return(W(S.fr).k+' - '+x.p.slice(0,2).join(' - ')+' - '+x.p.slice(2).join('، ')+' - '+x.t.replace(/ · /g,'، ')).replace(/[\\\/:*?"<>|\n«»؟]/g,' ').replace(/\s+/g,' ').trim().slice(0,140)}
return{html:html,fit:fit,paint:paint,pdf:pdf,docx:docx,name:name,zip:zip}})();
