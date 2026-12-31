/* The daily record book (المذكرة اليومية) for Pioneer-school teachers: written on the site, saved only on the visitor's device.
   Page: mudhakkira.html#<set>/<section>. Lessons come from assets/pio/<set>.json (tools/mental-card/pack.py).
   Saved in localStorage: fae-rb (teacher's information, list of books) and fae-rb:<set> (only what the teacher changed). */
(function(){
var $=function(i){return document.getElementById(i)},root=document.documentElement,UA=true;try{UA=sessionStorage.getItem('fae-lang')!=='fr'}catch(e){}
function L(a,f){return UA?a:f}
root.lang=UA?'ar':'fr';root.dir=UA?'rtl':'ltr';
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* ---- storage ---- */
var OK=true;
function get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v));OK=true}catch(e){OK=false}said()}
function drop(k){try{localStorage.removeItem(k)}catch(e){}}
var G=get('fae-rb')||{};G.info=G.info||{};G.books=G.books||{};
var B=null,K='',D=null,SEC=[],cur='',back=null,tm=0;
function save(){if(!B)return;B.at=Date.now();G.books[K]={at:B.at,n:Object.keys(B.ed).filter(function(p){return /^l-|^x/.test(p)&&B.ed[p].date}).length,look:B.look};clearTimeout(tm);tm=setTimeout(flush,250);var s=$('sv');s.textContent=L('جارٍ الحفظ…','Enregistrement…')}
function flush(){clearTimeout(tm);tm=0;if(B)put('fae-rb:'+K,B);put('fae-rb',G)}
function said(){var s=$('sv');if(!s)return;s.className=OK?'':'bad';s.textContent=OK?L('محفوظ على جهازك','Enregistré sur votre appareil'):L('تعذّر الحفظ: ذاكرة المتصفح ممتلئة أو مغلقة','Échec : mémoire du navigateur pleine ou bloquée')}
addEventListener('pagehide',function(){if(tm)flush()});document.addEventListener('visibilitychange',function(){if(document.hidden&&tm)flush()});
addEventListener('storage',function(e){if(K&&e.key==='fae-rb:'+K&&e.newValue&&!tm){B=JSON.parse(e.newValue);G=get('fae-rb')||G;draw()}});
/* ---- words ---- */
var MO=['يناير','فبراير','مارس','أبريل','ماي','يونيو','يوليوز','غشت','شتنبر','أكتوبر','نونبر','دجنبر'],DY=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],
 MF=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],DF=['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
function W(fr){return fr?{book:'Cahier journal',pio:'Écoles pionnières',goal:'Objectif',tool:'Matériel',date:'Date',min:'min',mins:'minutes',g:'Groupe',from:'De',to:'à',abs:'Absents',mas:'Maîtrise',note:'Remarque',dif:'Difficultés observées et ce que je vais faire',dir:'Directeur (Directrice)',ins:'Inspecteur (Inspectrice)',st:'étapes',st1:'étape',
  wk:'Bilan de la semaine',pa:'Bilan du parcours',ps:'Bilan de la période',ses:'Séance',day:'Jour',les:'Leçon',avg:'Moyenne',good:'Ce qui a réussi',need:'Élèves à soutenir',next:'Pour la suite',week:'Semaine',card:'Fiche de l’enseignant(e)',tt:'Emploi du temps',days:['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'],
  i:{name:'Enseignant(e)',school:'Établissement',com:'Commune',dirp:'Direction provinciale',year:'Année scolaire',cls:'Classe',pp:'Nombre d’élèves'},hour:'Horaire',blank:'Titre de la leçon',step:'Nom de l’étape',sub:'Matière',lev:'Niveau',per:'Période'}
 :{book:'المذكرة اليومية',pio:'مدارس الريادة',goal:'الهدف',tool:'الوسائل',date:'التاريخ',min:'د',mins:'دقيقة',g:'الفوج',from:'من',to:'إلى',abs:'الغائبون',mas:'نسبة التحكم',note:'ملاحظة',dif:'تعثرات لاحظتها وما سأفعله',dir:'السيد(ة) المدير(ة)',ins:'السيد(ة) المفتش(ة)',st:'مراحل',st1:'مرحلة',
  wk:'حصيلة الأسبوع',pa:'حصيلة المسار',ps:'حصيلة المرحلة',ses:'الحصة',day:'اليوم',les:'الدرس',avg:'المعدل',good:'ما نجح',need:'متعلمون يحتاجون إلى الدعم',next:'ما سأفعله لاحقا',week:'الأسبوع',card:'بطاقة الأستاذ(ة)',tt:'استعمال الزمن',days:['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],
  i:{name:'الأستاذ(ة)',school:'المؤسسة',com:'الجماعة',dirp:'المديرية الإقليمية',year:'السنة الدراسية',cls:'القسم',pp:'عدد المتعلمين'},hour:'التوقيت',blank:'عنوان الدرس',step:'اسم المرحلة',sub:'المادة',lev:'المستوى',per:'المرحلة'}}
var T=W(0),FR=0;
function dt(s){var m=/^(\d+)-(\d+)-(\d+)$/.exec(s||'');if(!m)return'';var d=new Date(+m[1],m[2]-1,+m[3]);return FR?DF[d.getDay()]+' '+(+m[3]===1?'1er':+m[3])+' '+MF[m[2]-1]+' '+m[1]:DY[d.getDay()]+' '+ +m[3]+' '+MO[m[2]-1]+' '+m[1]}
/* sums inside Arabic text keep their left-to-right order: invisible marks, added when shown and removed when read */
var NUM='\\(*\\d[\\d ]*(?:,\\d+)?(?:\\/\\d+)?\\)*',MATH=new RegExp(NUM+'(?:(?:\\s*[<>+=×÷−-]\\s*|\\s+:\\s*|:)(?:'+NUM+'|\\(*\\?\\)*))+|\\d+\\/\\d+|\\d+,\\d+|\\d{1,3}(?: \\d{3})+','g');
function vis(t){t=String(t==null?'':t);return FR?t.replace(/ (?=[?!:;»])/g,'\u00a0').replace(/« /g,'«\u00a0'):t.replace(MATH,function(m){var a=m.replace(/\s+$/,'');return'\u200e'+a.replace(/ /g,'\u00a0')+'\u200e'+m.slice(a.length)})}
function raw(t){return t.replace(/[\u200e\u200b]/g,'').replace(/\u00a0/g,' ').replace(/[ \t]+/g,' ').trim()}
/* ---- the book's pages ---- */
function head(y){return y.replace(/^(- |§)/,'').replace(/\s*[:.]?\s*$/,FR?' :':':')}
function lines(a){return a.map(function(y){return /^(- |§)/.test(y)?head(y):y}).join('\n')}
var LES={};
function base(id){var x=LES[id];if(!x)return{t:'',g:'',o:'',s:[['','',''],['','',''],['','','']]};
  return x.B||(x.B={t:x.t,g:lines(x.g||[]),o:x.o||'',s:x.s.map(function(s){var all=s[3].join(' '),top=s[2].filter(function(y){return all.indexOf(y)<0});return[s[0],s[1]?String(s[1]):'',lines((top.length?[top.join(' · ')]:[]).concat(s[3]))]})})}
function ed(p){return B.ed[p]||{}}
function val(p,k){var e=ed(p),b=base(src(p));if(e[k]!=null)return e[k];return b[k]!=null&&k!=='s'?b[k]:''}
function steps(p){return ed(p).s||base(src(p)).s}
function src(p){return B.dup&&B.dup[p]||p}
function set(p,k,v){var m=/^s\.(\d+)\.(\d)$/.exec(k),e=B.ed[p]||(B.ed[p]={});
  if(m){var s=JSON.parse(JSON.stringify(steps(p)));if(!s[m[1]])return;s[m[1]][m[2]]=v;if(JSON.stringify(s)===JSON.stringify(base(src(p)).s))delete e.s;else e.s=s}
  else{var b=base(src(p))[k];if(v===(b==null?'':b))delete e[k];else e[k]=v}
  if(!Object.keys(e).length)delete B.ed[p];save()}
function info(k){return (B&&B.info[k]!=null?B.info[k]:G.info[k])||''}
var MINE={name:1,school:1,com:1,dirp:1,year:1};
function setInfo(k,v){if(MINE[k])G.info[k]=v;else B.info[k]=v;save()}
function num(v){var m=/(\d+(?:[.,]\d+)?)/.exec(v||'');if(!m)return null;var n=parseFloat(m[1].replace(',','.'));return n>=0&&n<=100?n:null}
function mean(a){a=a.filter(function(v){return v!=null});return a.length?Math.round(a.reduce(function(x,y){return x+y},0)/a.length):null}
function groups(){return +info('ng')===1?[1]:[1,2]}
var SUP=false,DAY=false;
function build(){LES={};SEC=[{id:'start',n:L('البداية','Début'),pages:['cover','card']}];SUP=K.indexOf('sup')===0;DAY=SUP&&!/-es-/.test(K);
  var seen={},st=0,last=null,add=function(s){SEC.push(s);return s};
  function close(){if(!st)return;if(SUP){if(last)last.pages.push('w-'+st)}else add({id:'s-'+st,n:L('الحصيلة','Bilan'),st:st,pages:['s-'+st]})}
  D.l.forEach(function(x){var id='l-'+x.i;LES[id]=x;x.k=id;var key,n;
    if(x.w[0]!==st){close();st=x.w[0];last=null}
    if(SUP){var c=Math.floor((x.n-1)/6);key=x.w[0]+'-'+c;n=c}else{key=x.w.join('-')}
    if(!seen[key]){last=seen[key]=add({id:key,st:x.w[0],pages:[],a:x.n,wk:x.w[1]})}
    seen[key].pages.push(id);seen[key].b=x.n});close();
  SEC.forEach(function(s){if(s.n)return;s.n=SUP?(DAY?L('الأيام ','Jours '):L('الحصص ','Séances '))+(s.a===s.b?s.a:s.a+'-'+s.b):L('الأسبوع ','Semaine ')+s.wk;if(!SUP)s.pages.push('w-'+s.id)});
  B.add.forEach(function(a){SEC.some(function(s){var i=s.pages.indexOf(a[1]);if(i<0)return false;s.pages.splice(i+1,0,a[0]);return true})})}
function shown(s){return s.pages.filter(function(p){return !B.hide[p]})}
function isLesson(p){return /^[lx]/.test(p)}
function lessonsOf(p){/* the lessons a summary page counts */var m=p.split('-');return [].concat.apply([],SEC.filter(function(s){return m.length>2?s.id===m[1]+'-'+m[2]:String(s.st)===m[1]}).map(shown)).filter(isLesson)}
function xof(p){return LES[src(p)]}
function crumb(p){var x=xof(p),s=SEC.filter(function(s){return s.pages.indexOf(p)>=0})[0];if(x)return x.p.slice(2);return !s?[]:SUP?[(FR?'Parcours ':'المسار ')+s.st]:[T.per+' '+s.st,T.week+' '+s.wk]}
function title(p){if(p==='cover')return L('الغلاف','Couverture');if(p==='card')return L('بطاقة الأستاذ(ة)','Fiche de l’enseignant(e)');if(p[0]==='w')return SUP?L('حصيلة المسار','Bilan du parcours'):L('حصيلة الأسبوع','Bilan de la semaine');if(p[0]==='s')return L('حصيلة المرحلة','Bilan de la période');
  var x=xof(p);return x?(DAY?L('اليوم ','Jour '):L('الحصة ','Séance '))+x.n+(p[0]==='x'?L(' (نسخة)',' (copie)'):''):L('صفحة مضافة','Page ajoutée')}
/* ---- looks ---- */
var LOOK={1:{n:['الدفتر','Le cahier'],f:'rbPen',c:['#D6456B','#C9730B','#1F857A','#3F6FD8','#8A56C6','#B8456B','#2C7DA0','#6B8E23']},2:{n:['الطريق','La route'],f:'rbMar',c:['#FB8B24']},3:{n:['الساعة','L’horloge'],f:'rbAlx',c:['#2F5DFF','#F2A900','#00A889','#FF5A5F','#8E5BFF','#00A3C4','#E0559B','#6B7280']},4:{n:['الأبواب','Les portes'],f:'rbMes',c:['#1D4E9E','#1B8A6B','#B8720A','#1B8A6B','#1D4E9E','#B8720A','#1B8A6B','#1D4E9E']}};
function star(cx,cy,r,f){var a=[];for(var i=0;i<16;i++){var q=i%2?r*.765:r;a.push((cx+q*Math.sin(Math.PI*i/8)).toFixed(1)+','+(cy-q*Math.cos(Math.PI*i/8)).toFixed(1))}return'<polygon points="'+a.join(' ')+'" fill="'+f+'"/>'}
var ZEL=(function(){var s=66,C=['#1D4E9E','#1B8A6B','#1D4E9E','#E9A21F'],z='';for(var y=0;y<2;y++)for(var x=0;x<=4;x++){var cx=x*s,cy=y*s+33;z+=star(cx,cy,33,'#fff')+star(cx,cy,30,C[(x+2*y)%4])+star(cx,cy,16.5,'#fff')+star(cx,cy,11.2,C[(x+2*y+1)%4])}
  for(y=0;y<=2;y++)for(x=0;x<4;x++)z+='<rect x="'+(x*s+22)+'" y="'+(y*s-11)+'" width="22" height="22" transform="rotate(45 '+(x*s+33)+' '+y*s+')" fill="#E9A21F"/>';
  return'<svg xmlns="http://www.w3.org/2000/svg" width="264" height="132" viewBox="0 0 264 132"><rect width="264" height="132" fill="#0F2E5F"/>'+z+'</svg>'})();
root.style.setProperty('--zel','url("data:image/svg+xml,'+encodeURIComponent(ZEL)+'")');
function seg(cx,cy,r1,r2,a,b){var g=b-a>.999?.0005:.004,p=function(r,t){return(cx+r*Math.sin(t)).toFixed(1)+' '+(cy-r*Math.cos(t)).toFixed(1)},u=2*Math.PI*(a+g),v=2*Math.PI*(b-g),l=b-a>.5?1:0;return'M'+p(r2,u)+'A'+r2+' '+r2+' 0 '+l+' 1 '+p(r2,v)+'L'+p(r1,v)+'A'+r1+' '+r1+' 0 '+l+' 0 '+p(r1,u)+'Z'}
/* the clock: slices follow the minutes when every step has them; otherwise equal slices and the number of steps */
function clock(st){var C=LOOK[3].c,m=st.map(function(s){return num(s[1])||0}),all=m.length&&m.every(Boolean),sum=all?m.reduce(function(a,b){return a+b}):m.length,a=0,o='';if(!sum)return{o:'',all:0,sum:0,seg:[]};
  var sg=[];m.forEach(function(v,i){var w=(all?v:1)/sum,q=2*Math.PI*(a+w/2);o+='<path d="'+seg(130,130,72,122,a,a+w)+'" fill="'+C[i%8]+'"/>';if(w>.045)o+='<text x="'+(130+97*Math.sin(q)).toFixed(0)+'" y="'+(136.5-97*Math.cos(q)).toFixed(0)+'" text-anchor="middle" font-weight="700" font-size="18" fill="#fff">'+(all?v:i+1)+'</text>';sg.push([a,a+w,C[i%8],all?v:i+1]);a+=w});
  var lab=all?T.mins:st.length===1?T.st1:st.length===2&&!FR?'مرحلتان':T.st;
  return{all:all,sum:sum,seg:sg,lab:lab,o:'<svg viewBox="0 0 260 260" aria-hidden="true">'+o+'<text x="130" y="'+(lab==='مرحلتان'?137:138)+'" text-anchor="middle" font-weight="700" font-size="'+(lab==='مرحلتان'?24:44)+'" fill="#1C1C1E">'+(lab==='مرحلتان'?lab:sum)+'</text>'+(lab==='مرحلتان'?'':'<text x="130" y="162" text-anchor="middle" font-size="16" fill="#77777d">'+lab+'</text>')+'</svg>'}}
/* ---- fields ---- */
function att(k,l,ph,o){return' data-k="'+k+'" data-l="'+esc(l)+'" data-ph="'+esc(ph||'')+'"'+(o||'')+' role="textbox" tabindex="0" aria-label="'+esc(l)+'"'}
function F(p,k,l,o){o=o||{};var v=o.v!=null?o.v:val(p,k);return'<span class="e '+(o.c||'')+'"'+att(k,l,o.ph,o.i?' data-i="1"':'')+'>'+esc(vis(v))+'</span>'}
function kids(v){return String(v).split('\n').filter(function(y){return y.trim()}).map(function(y){return'<div'+(/:$/.test(y.trim())&&y.length<60?' class="hh"':'')+'>'+esc(vis(y))+'</div>'}).join('')}
function M(p,k,l,o){o=o||{};var v=o.v!=null?o.v:val(p,k);return'<div class="e ln '+(o.c||'')+'"'+att(k,l,o.ph,' data-ln="1" aria-multiline="true"')+'>'+kids(v)+'</div>'}
function DT(p){var v=val(p,'date');return'<span class="dt"><i>'+T.date+(FR?' :':':')+'</i> <button type="button" class="e dte" data-k="date" data-l="'+esc(T.date)+'">'+esc(dt(v))+'</button></span>'}
function I(k,c){return F('',k,T.i[k]||k,{v:info(k),i:1,c:c})}
function meta(p,x){return'<div class="mt"><span class="cr">'+(x||crumb(p)).map(esc).join(' <i>·</i> ')+'</span>'+(isLesson(p)?DT(p):'')+'</div>'}
var pc=FR?' :':':';
/* a long lesson takes two sheets: where to cut its steps */
function cutAt(st){var w=st.map(function(s){return 60+s[2].length+30*s[2].split('\n').length}),t=w.reduce(function(a,b){return a+b},0),c=0,b=1e9,k=1;for(var i=1;i<w.length;i++){c+=w[i-1];if(Math.abs(t-2*c)<b){b=Math.abs(t-2*c);k=i}}return k}
function lesson(p,part){var c=FR?' :':':',look=B.look,C=LOOK[look].c,st=steps(p),n=st.length,cut=part?cutAt(st):0,on=function(s,i){return !part||(part===1?i<cut:i>=cut)};
  var h='<header class="hd">'+meta(p)+'<h1>'+F(p,'t',T.les,{ph:T.blank})+'</h1>'+(part===2?'':'<div class="go"><b>'+T.goal+c+'</b>'+M(p,'g',T.goal)+'</div><div class="go to"><b>'+T.tool+c+'</b>'+M(p,'o',T.tool)+'</div>')+'</header>';
  h+='<section class="st n'+n+'">'+(look===3&&part!==2?'<div class="ck"></div>':'')+(look===2?'<div class="rd"></div>':'')+'<div class="sl">'+st.map(function(s,i){return !on(s,i)?'':'<div class="s" data-s="'+i+'" style="--c:'+C[i%C.length]+'"><div class="dr"></div><span class="n">'+(i+1)+'</span><div class="sb"><div class="sh"><h3>'+F(p,'s.'+i+'.0',T.step,{v:s[0],ph:T.step})+'</h3><span class="m'+(s[1]?'':' no')+'">'+F(p,'s.'+i+'.1',T.mins,{v:s[1],ph:'..'})+' '+T.min+'</span></div>'+M(p,'s.'+i+'.2',s[0]||T.step,{v:s[2]})+'</div><span class="tl ui"><button type="button" data-a="sup" title="'+L('إلى أعلى','Monter')+'">↑</button><button type="button" data-a="sdn" title="'+L('إلى أسفل','Descendre')+'">↓</button><button type="button" data-a="sadd" title="'+L('مرحلة جديدة بعدها','Ajouter une étape après')+'">+</button><button type="button" data-a="sdel" title="'+L('حذف المرحلة','Supprimer l’étape')+'">✕</button></span></div>'}).join('')+'</div></section>';
  if(part===1)return h+'<p class="nx">'+(FR?'Suite à la page suivante':'التتمة في الصفحة الموالية')+'</p>';
  h+='<section class="gr">'+groups().map(function(g){var f=val(p,'f'+g)||info('f'+g),t=val(p,'e'+g)||info('e'+g);return'<div class="g g'+g+'"><div class="gn"><small>'+T.g+'</small> <b>'+esc(info('g'+g)||g)+'</b></div><div class="gb"><p>'+T.from+' '+F(p,'f'+g,T.from,{v:f,c:'w1'})+' '+T.to+' '+F(p,'e'+g,T.to,{v:t,c:'w1'})+'</p><p>'+T.abs+c+' '+F(p,'a'+g,T.abs,{c:'w2'})+'</p><p class="ma">'+T.mas+c+' '+F(p,'m'+g,T.mas,{c:'w3'})+' %</p><p>'+T.note+c+' '+F(p,'n'+g,T.note,{c:'w4'})+'</p></div></div>'}).join('')+'</section>';
  h+='<section class="df"><b>'+T.dif+'</b>'+M(p,'d',T.dif,{c:'ru'})+'</section>';
  return h+'<section class="sg"><div>'+T.dir+'</div><div>'+T.ins+'</div></section>'}
function pct(v){return v==null?'<i class="bl"></i>':v+'%'}
function avgs(ps){return groups().map(function(g){return mean(ps.map(function(q){return num(val(q,'m'+g))}))})}
function gname(g){return T.g+' '+(info('g'+g)||g)}
function recap(p){var m=p.split('-'),path=m.length<3,ls=lessonsOf(p),c=crumbW(m);
  return'<header class="hd">'+meta(p,c)+'<h1>'+(path?T.pa:T.wk)+'</h1></header><section class="tb'+(ls.length>12?' tight':'')+'"><table><thead><tr><th>'+(DAY?T.day:T.ses)+'</th><th>'+T.les+'</th><th>'+T.date+'</th>'+groups().map(function(g){return'<th>'+T.mas+'<br>'+esc(gname(g))+'</th>'}).join('')+'</tr></thead><tbody>'+ls.map(function(q){var x=xof(q),d=val(q,'date');return'<tr><td>'+(x?x.n:'+')+'</td><td class="ti">'+esc(vis(val(q,'t')))+'</td><td>'+(d?esc(d.slice(8)+'/'+d.slice(5,7)):'<i class="bl"></i>')+'</td>'+groups().map(function(g){return'<td><b>'+pct(num(val(q,'m'+g)))+'</b></td>'}).join('')+'</tr>'}).join('')+'</tbody><tfoot><tr><td colspan="3">'+T.avg+'</td>'+avgs(ls).map(function(v){return'<td>'+pct(v)+'</td>'}).join('')+'</tr></tfoot></table></section>'+boxes(p)}
function crumbW(m){return SUP?[(FR?'Parcours ':'المسار ')+m[1]]:[T.per+' '+m[1]].concat(m[2]?[T.week+' '+m[2]]:[])}
function boxes(p){return'<div class="bxr">'+['good','need','next'].map(function(k,i){return'<section class="df b'+i+'"><b>'+T[k]+'</b>'+M(p,k,T[k],{c:'ru'})+'</section>'}).join('')+'</div><section class="sg"><div>'+T.dir+'</div><div>'+T.ins+'</div></section>'}
function weeksOf(st){return SEC.filter(function(s){return String(s.st)===String(st)&&s.id[0]!=='s'}).map(function(s){return[s.wk,avgs(shown(s).filter(isLesson)),shown(s).filter(isLesson).length]})}
function stage(p){var st=p.split('-')[1],w=weeksOf(st),all=avgs(lessonsOf(p));
  return'<header class="hd">'+meta(p,[T.per+' '+st])+'<h1>'+T.ps+'</h1></header><section class="ch">'+w.map(function(x){return'<div class="wk"><div class="ba">'+x[1].map(function(v,i){return'<span class="q'+(i+1)+(v==null?' no':'')+'" style="height:'+(v==null?100:Math.max(v,4))+'%"><em>'+(v==null?'%':v+'%')+'</em></span>'}).join('')+'</div><small>'+T.week+'</small><b>'+x[0]+'</b></div>'}).join('')+'</section><section class="lg">'+groups().map(function(g,i){return'<span class="q'+g+'"><i></i>'+esc(gname(g))+' · '+T.avg+(FR?' : ':': ')+'<b>'+pct(all[i])+'</b></span>'}).join('')+'</section>'+boxes(p)}
function cover(){var i=['name','school','com','dirp','year','cls'];return'<div class="cv"><div class="art">'+({2:'<svg viewBox="0 0 794 1123" preserveAspectRatio="none"><path d="M150 1160C150 960 660 1010 660 850S130 760 130 610 560 520 560 420 397 330 397 270" fill="none" stroke="#0A3642" stroke-width="96"/><path d="M150 1160C150 960 660 1010 660 850S130 760 130 610 560 520 560 420 397 330 397 270" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="26 22"/></svg>',3:clock([['',15],['',5],['',20],['',15],['',5]]).o.replace(/<text[\s\S]*?<\/text>/g,'')}[B.look]||'')+'</div><div class="lb"><small>'+T.pio+'</small><h1>'+T.book+'</h1><h2>'+esc(D.sub)+'</h2><h3>'+(/\+/.test(D.lv)?(FR?'Niveaux ':'المستويان '):T.lev+' ')+'<bdi>'+esc(D.lv.replace('+',FR?' et ':' و'))+'</bdi></h3><dl>'+i.map(function(k){return'<div><dt>'+T.i[k]+'</dt><dd>'+I(k)+'</dd></div>'}).join('')+'</dl></div></div>'}
function card(){var p='card',r=[1,2,3,4,5];return'<header class="hd"><div class="mt"><span class="cr">'+esc(D.sub)+' <i>·</i> '+T.lev+' '+esc(D.lv)+'</span></div><h1>'+T.card+'</h1></header><section class="nf">'+['name','school','com','dirp','year','cls'].map(function(k){return'<div><small>'+T.i[k]+'</small>'+I(k)+'</div>'}).join('')+groups().map(function(g){return'<div><small>'+esc(gname(g))+' · '+T.i.pp+'</small>'+F('','p'+g,T.i.pp,{v:info('p'+g),i:1})+'</div>'}).join('')+'</section><section class="tb tt"><h2>'+T.tt+'</h2><table><thead><tr><th>'+T.hour+'</th>'+T.days.map(function(d){return'<th>'+d+'</th>'}).join('')+'</tr></thead><tbody>'+r.map(function(y){return'<tr>'+[0,1,2,3,4,5,6].map(function(x){return'<td>'+M(p,'t'+y+x,x?T.days[x-1]:T.hour)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></section><section class="df"><b>'+T.note+'</b>'+M(p,'d',T.note,{c:'ru'})+'</section>'}
function page(p,part){var t=p==='cover'?cover():p==='card'?card():p[0]==='w'?recap(p):p[0]==='s'?stage(p):lesson(p,part);
  return'<article class="pg k'+B.look+' '+(p==='cover'?'pc':isLesson(p)?'pl'+(part?' p'+part:''):'pr')+'" data-p="'+p+'" dir="'+(FR?'ltr':'rtl')+'" lang="'+(FR?'fr':'ar')+'"><div class="bg"></div><div class="bd">'+t+'</div></article>'}
/* ---- size the text so that the page holds in one sheet ---- */
function bx(h){return'<div class="bx">'+h+'</div>'}
function mount(h,p,w){w=w||bx;h.innerHTML=w(page(p));var a=h.querySelector('.pg');if(!fit(a)&&isLesson(p)&&steps(p).length>1){h.innerHTML=w(page(p,1))+w(page(p,2));h.querySelectorAll('.pg').forEach(fit)}return h}
function fit(a){if(a.classList.contains('pc')){a.style.setProperty('--z',1);return true}var low=/ p[12]\b/.test(a.className)||!a.classList.contains('pl')?.64:.72;var b=a.querySelector('.bd'),les=a.classList.contains('pl'),z,ok=function(){return b.scrollHeight<=b.clientHeight+1};
  function run(max,min){for(z=max;z>=min-.001;z-=.04){a.style.setProperty('--z',z.toFixed(2));if(ok())return true}return false}
  a.classList.remove('rows','small');var good;
  if(B.look===4&&les){var n=a.querySelectorAll('.s').length;good=n>1&&n<6&&run(1.12,.88);if(!good){a.classList.add('rows');good=run(1.12,low)}}
  else if(B.look===3&&les){good=run(1.12,.88);if(!good){a.classList.add('small');good=run(1.08,low)}}
  else good=run(1.12,low);
  a.dataset.z=z.toFixed(2);deco(a);a.classList.toggle('over',!good);return good}
function deco(a){var p=a.dataset.p,c=a.querySelector('.ck'),r=a.querySelector('.rd');if(c)c.innerHTML=clock(steps(p)).o;
  if(r){var H=r.offsetHeight,q=[].map.call(a.querySelectorAll('.s .n'),function(n,i){var s=n.parentNode;return[i%2?32:88,s.offsetTop+n.offsetTop+n.offsetHeight/2]}),d='M60 -14',y0=-14,x0=60;q.concat([[60,H+6]]).forEach(function(t){var k=(t[1]-y0)*.5;d+='C'+x0+' '+(y0+k)+' '+t[0]+' '+(t[1]-k)+' '+t[0]+' '+t[1];x0=t[0];y0=t[1]});
    r.innerHTML='<svg width="120" height="'+(H+20)+'" viewBox="0 0 120 '+(H+20)+'" aria-hidden="true"><path d="'+d+'" fill="none" stroke="#17404A" stroke-width="34" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="11 10"/>'+q.map(function(t,i){return'<circle cx="'+t[0]+'" cy="'+t[1]+'" r="22" fill="#FB8B24" stroke="#fff" stroke-width="4"/><text x="'+t[0]+'" y="'+(t[1]+7.5)+'" text-anchor="middle" font-weight="700" font-size="21" fill="#fff">'+(i+1)+'</text>'}).join('')+'</svg>'}
  if(B.look===4)a.querySelectorAll('.dr').forEach(function(x){if(a.classList.contains('rows')){x.innerHTML='';return}var s=x.parentNode,w=s.offsetWidth,h=s.offsetHeight,m=w/2,k=m-3,co=s.style.getPropertyValue('--c');x.innerHTML='<svg width="'+w+'" height="'+h+'" aria-hidden="true"><path d="M3 '+(h-3)+'V'+(k*1.12).toFixed(0)+'C3 '+(k*.45).toFixed(0)+' '+(m-k*.42).toFixed(0)+' '+(k*.28).toFixed(0)+' '+m+' 4C'+(m+k*.42).toFixed(0)+' '+(k*.28).toFixed(0)+' '+(w-3)+' '+(k*.45).toFixed(0)+' '+(w-3)+' '+(k*1.12).toFixed(0)+'V'+(h-3)+'Z" fill="#fff" stroke="'+co+'" stroke-width="3.5"/></svg>'})}
function fonts(k){var f=LOOK[k||B.look].f,t='ابت abé 12';if(!document.fonts)return Promise.resolve();return Promise.race([Promise.all(['400','700'].map(function(w){return document.fonts.load(w+' 20px '+f,t)})),new Promise(function(r){setTimeout(r,6000)})]).catch(function(){})}
/* ---- screen ---- */
var M_=$('main'),turn=0;
function scale(){var c=getComputedStyle(M_),w=M_.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);return Math.min(1,w/794)}
function phone(){return scale()<.72}
function size(){var k=scale();root.style.setProperty('--k',k);var ph=phone();document.body.classList.toggle('phone',ph);M_.querySelectorAll('.pg .e:not(.dte)').forEach(function(e){if(ph)e.removeAttribute('contenteditable');else e.contentEditable='true'})}
function draw(top){var s=SEC.filter(function(x){return x.id===cur})[0]||SEC[0],me=++turn;cur=s.id;B.last=cur;nav();
  var ps=shown(s),hid=s.pages.length-ps.length;
  M_.innerHTML='';size();M_.innerHTML='<div class="ttl"><h2>'+esc(name(K))+'</h2><p>'+(s.st?(SUP?L('المسار ','Parcours '):L('المرحلة ','Période '))+s.st+' · ':'')+esc(s.n)+'</p><p class="hint">'+L('اضغط على أي نص لتعدّله.','Touchez un texte pour le modifier.')+'</p></div>'+ps.map(function(p){return'<section class="wr"><div class="ba_"><b>'+esc(title(p))+'</b><button type="button" class="op" data-a="opt" data-p="'+p+'">'+L('خيارات الصفحة','Options de la page')+'</button></div><div class="bxs" data-w="'+p+'"></div><p class="wn" role="status">'+L('النص أطول من الصفحة: اختصره، أو وزّعه على صفحة ثانية.','Le texte dépasse la page : raccourcissez-le ou répartissez-le sur une deuxième page.')+'</p></section>'}).join('')+(hid?'<p class="hid"><button type="button" data-a="unhide">'+L('أرجع الصفحات المحذوفة من هنا','Rétablir les pages supprimées ici')+' ('+hid+')</button></p>':'')+foot(s);
  size();var hs=M_.querySelectorAll('.bxs');try{history.replaceState(null,'','#'+K+'/'+cur)}catch(e){}
  fonts().then(function(){if(me!==turn)return;hs.forEach(function(h){mount(h,h.dataset.w)});size()});if(top)scrollTo(0,0)}
function foot(s){var i=SEC.indexOf(s),a=SEC[i-1],b=SEC[i+1],f=function(x,t){return x?'<button type="button" data-go="'+x.id+'">'+t+'<b>'+esc(x.n)+'</b></button>':'<span></span>'};return'<div class="fo">'+f(a,L('السابق','Précédent'))+f(b,L('التالي','Suivant'))+'</div>'}
function nav(){var h='',st=null;SEC.forEach(function(s){if((s.st||0)!==st){if(st!==null)h+='</div>';st=s.st||0;h+='<div class="sg_">'+(st?'<small>'+(SUP?L('المسار ','Parcours '):L('المرحلة ','Période '))+st+'</small>':'')}h+='<button type="button" data-go="'+s.id+'"'+(s.id===cur?' aria-current="true"':'')+'>'+esc(s.n)+'</button>'});$('nav').innerHTML=h+'</div>';
  var c=$('nav').querySelector('[aria-current]');if(c){var n=$('nav'),r=c.getBoundingClientRect(),q=n.getBoundingClientRect();n.scrollLeft+=r.left+r.width/2-q.left-q.width/2}
  $('looks').innerHTML=[1,2,3,4].map(function(k){return'<button type="button" class="lk l'+k+'" data-look="'+k+'" aria-pressed="'+(B.look===k)+'"><i></i>'+LOOK[k].n[UA?0:1]+'</button>'}).join('')}
var SN={ar:['اللغة العربية','Arabe'],fr:['اللغة الفرنسية','Français'],math:['الرياضيات','Mathématiques'],ma:['الرياضيات','Mathématiques'],es:['النشاط العلمي','Éveil scientifique']};
function name(k){var m=/^(sup-)?(\w+)-n(.*)$/.exec(k);return m?(m[1]?L('دعم ','Soutien '):'')+SN[m[2]][UA?0:1]+' · '+L('المستوى ','Niveau ')+m[3].replace('-','+'):k}
/* reading a field back */
function read(e){if(e.dataset.ln){var o=[];(function go(n){[].forEach.call(n.childNodes,function(c){if(c.nodeType===3){if(!go.o)o.push('');o[o.length-1]+=c.data;go.o=1}else if(c.nodeName==='BR')go.o=0;else if(/DIV|P/.test(c.nodeName)){go.o=0;go(c);go.o=0}else go(c)})})(e);var x=o.map(raw).filter(Boolean).join('\n');return x}return raw(e.textContent)}
function store(e){var p=e.closest('.pg').dataset.p,k=e.dataset.k,v=read(e);if(e.dataset.i){setInfo(k,v)}else set(p,k,v);return p}
function twins(e){/* the same information elsewhere on screen, and the summary pages */var a=e.closest('.pg');
  if(e.dataset.i)M_.querySelectorAll('.e[data-i][data-k="'+e.dataset.k+'"]').forEach(function(x){if(x!==e)x.textContent=vis(info(e.dataset.k))});
  if(/^(t|date|m\d)$/.test(e.dataset.k))M_.querySelectorAll('.pr[data-p^="w-"]').forEach(redo)}
function redo(a){var h=typeof a==='string'?M_.querySelector('.bxs[data-w="'+a+'"]'):a.closest('.bxs');if(!h)return;mount(h,h.dataset.w);size();return h}
M_.addEventListener('input',function(e){var f=e.target.closest('.e');if(!f)return;store(f);if(/\.1$/.test(f.dataset.k)&&f.dataset.k[0]==='s')f.parentNode.classList.toggle('no',!read(f));clearTimeout(f._t);f._t=setTimeout(function(){fit(f.closest('.pg'))},180)});
M_.addEventListener('focusout',function(e){var f=e.target.closest&&e.target.closest('.e');if(!f||f.classList.contains('dte')||!f.isConnected||phone())return;var v=read(f);f.dataset.ln?f.innerHTML=kids(v):f.textContent=vis(v);twins(f);var a=f.closest('.pg');if(!fit(a)&&a.classList.contains('pl')){var to=e.relatedTarget&&e.relatedTarget.closest&&a.contains(e.relatedTarget)&&e.relatedTarget.dataset.k,h=redo(a),g=to&&h.querySelector('.e[data-k="'+to+'"]');if(g)g.focus()}});
M_.addEventListener('keydown',function(e){var f=e.target.closest('.e');if(!f)return;if(f.classList.contains('dte'))return;if(e.key==='Escape')f.blur();if(e.key==='Enter'){if(phone()){e.preventDefault();sheet(f)}else if(!f.dataset.ln){e.preventDefault();var a=[].slice.call(f.closest('.pg').querySelectorAll('.e')),n=a[a.indexOf(f)+1];if(n)n.focus()}}});
M_.addEventListener('paste',function(e){var f=e.target.closest('.e');if(!f)return;e.preventDefault();var t=(e.clipboardData||window.clipboardData).getData('text/plain').replace(/\r/g,'');document.execCommand('insertText',false,f.dataset.ln?t:t.replace(/\s*\n\s*/g,' '))});
M_.addEventListener('drop',function(e){if(e.target.closest('.e'))e.preventDefault()});
/* ---- writing panel (phone), dates ---- */
var SH=$('sheet'),now=null;
function sheet(f){now=f;var k=f.dataset.k,p=f.closest('.pg').dataset.p,date=k==='date',s=/^s\.(\d+)/.exec(k),v=f.dataset.i?info(k):date?val(p,k):s?steps(p)[s[1]][k.slice(-1)]:val(p,k)||read(f),num_=/^(m\d|s\.\d+\.1|p\d)$/.test(k);
  $('shT').textContent=f.dataset.l;$('shD').hidden=!date;$('shX').hidden=date;$('shN').hidden=date;$('shS').hidden=!s;$('shC').hidden=!date;
  if(date)$('shD').value=v;else{var x=$('shX');x.value=v;x.dir=FR&&!f.dataset.i?'ltr':'auto';x.inputMode=num_?'numeric':'text';x.rows=f.dataset.ln?7:1;x.classList.toggle('one',!f.dataset.ln);x.placeholder=f.dataset.ln?L('كل سطر هنا سطر في الصفحة','Une ligne ici = une ligne sur la page'):''}
  if(!SH.open)SH.showModal();(date?$('shD'):$('shX')).focus()}
function shSave(){if(!now)return;var a=now.closest('.pg'),p=a.dataset.p,k=now.dataset.k,date=k==='date',v=date?$('shD').value:$('shX').value.split('\n').map(raw).filter(Boolean).join(now.dataset.ln?'\n':' ');
  if(now.dataset.i)setInfo(k,v);else set(p,k,v);var n=redo(a);now=n.querySelector('.e[data-k="'+k+'"]');twins(now)}
$('shO').onclick=function(){shSave();now=null;SH.close()};
$('shN').onclick=function(){shSave();var a=[].slice.call(now.closest('.bxs').querySelectorAll('.e')),n=a[a.indexOf(now)+1];if(n){sheet(n);n.scrollIntoView({block:'center'})}else{now=null;SH.close()}};
$('shC').onclick=function(){$('shD').value='';shSave();now=null;SH.close()};
SH.addEventListener('close',function(){if(now){shSave();now=null}});
$('shS').addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;shSave();var i=+/^s\.(\d+)/.exec(now.dataset.k)[1],p=now.closest('.pg').dataset.p;now=null;SH.close();stepDo(p,i,b.dataset.a)});
function stepDo(p,i,a){var s=JSON.parse(JSON.stringify(steps(p))),x;keepOld();
  if(a==='sdel'){if(s.length<2)return;s.splice(i,1)}else if(a==='sadd'){if(s.length>9)return;s.splice(i+1,0,['','',''])}else{var j=a==='sup'?i-1:i+1;if(j<0||j>=s.length)return;x=s[i];s[i]=s[j];s[j]=x}
  var e=B.ed[p]||(B.ed[p]={});if(JSON.stringify(s)===JSON.stringify(base(src(p)).s))delete e.s;else e.s=s;if(!Object.keys(e).length)delete B.ed[p];save();var n=redo(p);if(a==='sdel')toast(L('حُذفت المرحلة','Étape supprimée'),1);if(a==='sadd'){var f=n.querySelector('.e[data-k="s.'+(i+1)+'.0"]');phone()?sheet(f):f.focus()}}
/* ---- undo and messages ---- */
function keepOld(){back=JSON.stringify(B)}
function toast(t,u){var o=$('toast');o.innerHTML='<span>'+esc(t)+'</span>'+(u?'<button type="button">'+L('تراجع','Annuler')+'</button>':'');o.classList.add('on');if(u)o.querySelector('button').onclick=function(){B=JSON.parse(back);save();build();draw();o.classList.remove('on')};clearTimeout(toast.t);toast.t=setTimeout(function(){o.classList.remove('on')},u?7000:3500)}
function ask(t,h,btns){var d=$('ask');d.innerHTML='<h2>'+esc(t)+'</h2>'+h+'<div class="bt">'+btns.map(function(b,i){return'<button type="button" class="'+(b[2]||'')+'" data-i="'+i+'">'+esc(b[0])+'</button>'}).join('')+'</div>';
  d.onclick=function(e){var b=e.target.closest('.bt button');if(e.target===d){d.close();return}if(!b)return;var f=btns[+b.dataset.i][1];if(!f||f()!==false)d.close()};d.showModal()}
var NO=[L('إغلاق','Fermer'),null];
/* ---- clicks ---- */
document.addEventListener('click',function(e){var t=e.target,b;
  if((b=t.closest('.pg .e'))&&M_.contains(b)){if(b.classList.contains('dte')||phone())sheet(b);return}
  if((b=t.closest('[data-go]'))){cur=b.dataset.go;save();draw(1);return}
  if((b=t.closest('[data-look]'))){B.look=+b.dataset.look;save();draw();return}
  if((b=t.closest('[data-open]'))){location.hash=b.dataset.open;return}
  if((b=t.closest('[data-del]'))){var k=b.dataset.del;ask(L('حذف هذه المذكرة؟','Supprimer ce cahier ?'),'<p>'+esc(name(k))+'</p><p>'+L('يُحذف كل ما كتبته فيها من هذا الجهاز، ولا يمكن استرجاعه إلا من نسخة احتياطية.','Tout ce que vous y avez écrit sera effacé de cet appareil. Seule une copie de sauvegarde permet de le retrouver.')+'</p>',[[L('حذف','Supprimer'),function(){delete G.books[k];drop('fae-rb:'+k);put('fae-rb',G);home()},'dg'],NO]);return}
  b=t.closest('[data-a]');if(!b)return;var a=b.dataset.a;
  if(/^s(up|dn|add|del)$/.test(a)&&b.closest('.s'))stepDo(b.closest('.pg').dataset.p,+b.closest('.s').dataset.s,a);
  else if(a==='opt')opts(b.dataset.p);
  else if(a==='unhide'){keepOld();SEC.filter(function(s){return s.id===cur})[0].pages.forEach(function(p){delete B.hide[p]});save();draw();toast(L('عادت الصفحات','Pages rétablies'),1)}
  else if(a==='info')mine();else if(a==='down')down();else if(a==='home'){flush();location.hash=''}else if(a==='bak')backup();else if(a==='imp')$('file').click()});
function opts(p){var les=isLesson(p),x=xof(p),o=[],go=function(f){return function(){keepOld();f();save();build();draw()}};
  function nid(){return'x'+Date.now().toString(36)}
  var sec=SEC.filter(function(s){return s.pages.indexOf(p)>=0})[0],i=sec.pages.indexOf(p),at=les?p:sec.pages[i-1];
  o.push([L('حمّل هذه الصفحة','Télécharger cette page'),function(){$('ask').close();down(p);return false},'p']);
  if(les)o.push([L('كرّر الصفحة','Dupliquer la page'),go(function(){var n=nid();B.add.unshift([n,p]);B.dup[n]=src(p);if(B.ed[p]){var c=JSON.parse(JSON.stringify(B.ed[p]));['date','m1','m2','a1','a2','n1','n2','d'].forEach(function(k){delete c[k]});B.ed[n]=c}})]);
  if(les)o.push([L('أضف صفحة فارغة بعدها','Ajouter une page vide après'),go(function(){B.add.unshift([nid(),p])})]);
  if(B.ed[p]&&p[0]!=='x')o.push([L('أرجع النص الأصلي','Rétablir le texte d’origine'),function(){go(function(){delete B.ed[p]})();toast(L('عادت الصفحة كما كانت','Page rétablie'),1)}]);
  o.push([L('احذف الصفحة','Supprimer la page'),function(){go(function(){B.hide[p]=1})();toast(L('حُذفت الصفحة','Page supprimée'),1)},'dg']);o.push(NO);
  ask(title(p)+(les?' · '+(val(p,'t')||T.blank):''),'',o);$('ask').classList.add('col');$('ask').addEventListener('close',function(){this.classList.remove('col')},{once:true})}
/* ---- my information ---- */
function mine(){var f=function(k,l,o){return'<label>'+esc(l)+'<input data-f="'+k+'" value="'+esc(info(k))+'"'+(o||'')+'></label>'},H=W(!UA).i;
  ask(L('معلوماتي','Mes informations'),'<p class="hint">'+L('اكتبها مرة واحدة، فتظهر في كل صفحات المذكرة. تبقى على جهازك ولا تُرسَل إلى الموقع.','Écrivez-les une fois : elles remplissent toutes les pages. Elles restent sur votre appareil et ne sont pas envoyées au site.')+'</p><div class="fm">'+['name','school','com','dirp','year','cls'].map(function(k){return f(k,H[k],k==='year'?' placeholder="2026/2027"':'')}).join('')+'<label>'+L('عدد الأفواج','Nombre de groupes')+'<select data-f="ng"><option value="2">2</option><option value="1"'+(+info('ng')===1?' selected':'')+'>1</option></select></label></div>'+[1,2].map(function(g){return'<fieldset class="fm" data-g="'+g+'"><legend>'+L('الفوج ','Groupe ')+g+'</legend>'+f('g'+g,L('الاسم (اختياري)','Nom (facultatif)'),' placeholder="'+g+'"')+f('p'+g,H.pp,' inputmode="numeric"')+f('f'+g,L('من (الساعة)','De (heure)'),' type="time"')+f('e'+g,L('إلى (الساعة)','À (heure)'),' type="time"')+'</fieldset>'}).join(''),[[L('حفظ','Enregistrer'),function(){$('ask').querySelectorAll('[data-f]').forEach(function(x){setInfo(x.dataset.f,raw(x.value))});draw()},'p'],NO]);
  var s=$('ask').querySelector('select'),h=function(){$('ask').querySelector('[data-g="2"]').hidden=s.value==='1'};s.onchange=h;h()}
/* ---- downloads ---- */
function pagesFor(w,p){var s=SEC.filter(function(x){return x.id===cur})[0];if(w==='page')return[p];if(w==='sec')return shown(s);if(w==='st')return[].concat.apply([],SEC.filter(function(x){return x.st===s.st}).map(shown));return[].concat.apply([],SEC.map(shown))}
function fname(w,p){var n='mudhakkira-'+K;return w==='page'?n+'-'+p.replace(/^l-/,''):w==='sec'?n+'-'+cur:w==='st'?n+'-'+(SUP?'parcours-':'marhala-')+SEC.filter(function(x){return x.id===cur})[0].st:n}
function down(p){var s=SEC.filter(function(x){return x.id===cur})[0],o=[];if(p)o.push(['page',title(p)]);o.push(['sec',(s.st?(SUP?L('المسار ','Parcours '):L('المرحلة ','Période '))+s.st+' · ':'')+s.n]);if(s.st)o.push(['st',(SUP?L('المسار ','Parcours '):L('المرحلة ','Période '))+s.st+L(' كاملا',' en entier').replace('كاملا',SUP?'كاملا':'كاملة')]);o.push(['all',L('المذكرة كاملة','Tout le cahier')]);
  var pick=function(){return $('ask').querySelector('input:checked').value};
  ask(L('تحميل أو طباعة','Télécharger ou imprimer'),'<div class="rad">'+o.map(function(x,i){return'<label><input type="radio" name="wh" value="'+x[0]+'"'+(i?'':' checked')+'><span>'+esc(x[1])+'<small>'+cnt(pagesFor(x[0],p).length)+'</small></span></label>'}).join('')+'</div><p class="hint">'+L('PDF: في نافذة الطباعة، اختر «حفظ بتنسيق PDF».','PDF : dans la fenêtre d’impression, choisissez « Enregistrer au format PDF ».')+'</p>',[[L('PDF أو طباعة','PDF ou impression'),function(){var w=pick();setTimeout(function(){print_(pagesFor(w,p),fname(w,p))},60)},'p'],['Word',function(){var w=pick();setTimeout(function(){word_(pagesFor(w,p),fname(w,p))},60)},'p'],NO])}
function cnt(n){return UA?(n===1?'صفحة واحدة':n===2?'صفحتان':n<11?n+' صفحات':n+' صفحة'):n+(n>1?' pages':' page')}
function busy(t){$('busy').hidden=!t;$('busy').textContent=t||''}
function print_(ps,nm){busy(L('جارٍ تحضير الصفحات…','Préparation des pages…'));fonts().then(function(){var h=$('print');h.innerHTML='';ps.forEach(function(p){var d=document.createElement('div');h.appendChild(d);mount(d,p,function(x){return x})});var o=document.title;document.title=nm;busy('');
  var end=function(){document.title=o;h.innerHTML='';removeEventListener('afterprint',end)};addEventListener('afterprint',end);setTimeout(function(){window.print()},150)})}
function give(blob,n){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},60000)}
function word_(ps,nm){busy(L('جارٍ تحضير ملف Word…','Préparation du fichier Word…'));var k={1:'pen',2:'mar',3:'alx',4:'mes'}[B.look],g=function(t){return fetch('assets/mudhakkira/f/'+k+'-'+t+'.ttf').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()})};
  Promise.all([g('r'),g('b'),fonts()]).then(function(f){return RBWord({look:B.look,fr:FR,T:T,C:LOOK[B.look].c,font:LOOK[B.look].f,F:f,clock:clock,ZEL:ZEL,vis:vis,title:nm},ps.map(model))}).then(function(b){give(b,nm+'.docx');busy('')}).catch(function(e){if(window.console)console.error(e);busy('');toast(L('تعذّر تحضير الملف. تحقق من الاتصال بالإنترنت ثم أعد المحاولة.','Échec. Vérifiez votre connexion et réessayez.'))})}
/* a page as plain data, for Word */
function model(p){var g=groups().map(function(i){return{n:info('g'+i)||i,f:val(p,'f'+i)||info('f'+i),e:val(p,'e'+i)||info('e'+i),a:val(p,'a'+i),m:val(p,'m'+i),o:val(p,'n'+i),p:info('p'+i)}}),o={p:p,g:g,cr:isLesson(p)?crumb(p):p==='cover'||p==='card'?[D.sub,T.lev+' '+D.lv]:crumbW(p.split('-')),d:val(p,'d')};
  o.i=['name','school','com','dirp','year','cls'].map(function(k){return[T.i[k],info(k)]});
  if(p==='cover'){o.k='cover';o.sub=D.sub;o.lv=(/\+/.test(D.lv)?(FR?'Niveaux ':'المستويان '):T.lev+' ')+D.lv.replace('+',FR?' et ':' و')}
  else if(p==='card'){o.k='card';o.tt=[1,2,3,4,5].map(function(y){return[0,1,2,3,4,5,6].map(function(x){return val(p,'t'+y+x)})})}
  else if(isLesson(p)){o.k='lesson';o.t=val(p,'t');o.go=val(p,'g');o.o=val(p,'o');o.s=steps(p);o.date=dt(val(p,'date'))}
  else{o.box=['good','need','next'].map(function(k){return[T[k],val(p,k)]});var ls=lessonsOf(p),q=function(v){return v==null?'':v+'%'};
    if(p[0]==='w'){o.k='week';o.t=p.split('-').length<3?T.pa:T.wk;o.r=ls.map(function(l){var x=xof(l),d=val(l,'date');return[x?String(x.n):'+',val(l,'t'),d?d.slice(8)+'/'+d.slice(5,7):''].concat(g.map(function(_,i){return q(num(val(l,'m'+(i+1))))}))})}
    else{o.k='stage';o.t=T.ps;o.r=weeksOf(p.split('-')[1]).map(function(w){return[T.week+' '+w[0]].concat(w[1].map(q))})}o.av=avgs(ls).map(q);o.day=DAY}
  return o}
/* ---- backup ---- */
function backup(){flush();var o={fae:'mudhakkira',v:1,info:G.info,books:{}};Object.keys(G.books).forEach(function(k){var b=get('fae-rb:'+k);if(b)o.books[k]=b});if(!Object.keys(o.books).length){toast(L('لا توجد مذكرة لحفظها بعد','Aucun cahier à sauvegarder'));return}
  give(new Blob([JSON.stringify(o)],{type:'application/json'}),'mudhakkira-'+new Date().toISOString().slice(0,10)+'.json');toast(L('حُمّلت النسخة الاحتياطية','Copie de sauvegarde téléchargée'))}
function good(b){return b&&typeof b==='object'&&b.ed&&typeof b.ed==='object'&&[1,2,3,4].indexOf(b.look)>=0}
$('file').onchange=function(){var f=this.files[0];this.value='';if(!f)return;var r=new FileReader();r.onload=function(){var o=null;try{o=JSON.parse(r.result)}catch(e){}
  var ks=o&&o.fae==='mudhakkira'&&o.books?Object.keys(o.books).filter(function(k){return /^(sup-)?(ar|fr|math|ma|es)-n[1-6](-[1-6])?$/.test(k)&&good(o.books[k])}):[];
  if(!ks.length){toast(L('هذا الملف ليس نسخة احتياطية للمذكرة','Ce fichier n’est pas une sauvegarde du cahier'));return}
  var old=ks.filter(function(k){return G.books[k]});
  ask(L('استرجاع نسخة احتياطية','Restaurer une sauvegarde'),'<ul>'+ks.map(function(k){return'<li>'+esc(name(k))+'</li>'}).join('')+'</ul>'+(old.length?'<p class="dgt">'+L('تُعوِّض هذه النسخة ما كتبته على هذا الجهاز في: ','Cette copie remplacera sur cet appareil : ')+old.map(name).map(esc).join(L('، ',', '))+'</p>':''),[[L('استرجع','Restaurer'),function(){ks.forEach(function(k){var b=o.books[k];put('fae-rb:'+k,b);G.books[k]={at:b.at||Date.now(),n:Object.keys(b.ed).filter(function(p){return b.ed[p]&&b.ed[p].date}).length,look:b.look}});Object.keys(o.info||{}).forEach(function(i){if(MINE[i]&&!G.info[i])G.info[i]=String(o.info[i])});put('fae-rb',G);home();toast(L('استُرجعت المذكرات','Cahiers restaurés'))},'p'],NO])};r.readAsText(f)};
/* ---- start screen ---- */
var SETS=null,ch={sub:'',md:'s',lv:''},LV=['1','2','3','4','5','6','1-2','3-4','5-6'],SB=[['ar','ar'],['fr','fr'],['math','ma'],['es','es']];
function load(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()})}
function key(s,m,v){var x=SB.filter(function(y){return y[0]===s})[0];return x?(m==='d'?'sup-'+x[1]:x[0])+'-n'+v:''}
function home(){turn++;B=null;K='';D=null;document.body.classList.remove('book');document.title=L('المذكرة اليومية · مدارس الريادة','Cahier journal · Écoles pionnières');
  if(!SETS){M_.innerHTML='<p class="msg">'+L('لحظة…','Un instant…')+'</p>';load('assets/pio/sets.json').then(function(s){SETS=s;if(!K)home()}).catch(fail);return}
  var has=function(s,m){return LV.filter(function(v){return SETS[key(s,m,v)]})},c=function(a,v,t,on){return'<button type="button" class="chip" data-c="'+a+'" data-v="'+v+'" aria-pressed="'+on+'">'+t+'</button>'};
  var bs=Object.keys(G.books).filter(function(k){return SETS[k]}).sort(function(a,b){return G.books[b].at-G.books[a].at});
  M_.innerHTML='<div class="hm"><h1>'+L('المذكرة اليومية','Cahier journal')+'</h1><p class="ld">'+L('مذكرة جاهزة لأساتذة مدارس الريادة: دروس مستواك مكتوبة فيها من قبل. عدّل ما تشاء، أضف التاريخ ونسبة التحكم، ثم اطبعها أو حمّلها.','Un cahier prêt pour les enseignants des écoles pionnières : les leçons de votre niveau y sont déjà. Modifiez ce que vous voulez, ajoutez la date et le taux de maîtrise, puis imprimez ou téléchargez.')+'</p>'+
  (bs.length?'<h2>'+L('مذكراتي','Mes cahiers')+'</h2><div class="bks">'+bs.map(function(k){var g=G.books[k];return'<div class="bk"><span class="sp l'+(g.look||1)+'"></span><div><b>'+esc(name(k))+'</b><small>'+(g.n?L('حصص مؤرخة: ','Séances datées : ')+g.n+' / '+SETS[k]:L('لم تُؤرَّخ أي حصة بعد','Aucune séance datée'))+'</small></div><button type="button" class="p" data-open="'+k+'">'+L('أكمل','Continuer')+'</button><button type="button" class="x" data-del="'+k+'" aria-label="'+L('حذف المذكرة','Supprimer le cahier')+'">✕</button></div>'}).join('')+'</div>':'')+
  '<h2>'+(bs.length?L('مذكرة جديدة','Nouveau cahier'):L('ابدأ مذكرتك','Commencer'))+'</h2><div class="stp"><h3>1. '+L('المادة','Matière')+'</h3><div class="chs">'+SB.map(function(s){return c('sub',s[0],SN[s[0]][UA?0:1],ch.sub===s[0])}).join('')+'</div>'+(ch.sub?'<h3>2. '+L('النوع','Type')+'</h3><div class="chs">'+c('md','s',L('الدروس','Leçons'),ch.md==='s')+c('md','d',L('دروس الدعم','Soutien'),ch.md==='d')+'</div><h3>3. '+L('المستوى','Niveau')+'</h3><div class="chs">'+has(ch.sub,ch.md).map(function(v){return c('lv',v,'<bdi>'+v.replace('-',' + ')+'</bdi>',ch.lv===v)}).join('')+'</div>':'')+
  (ch.sub&&ch.lv&&SETS[key(ch.sub,ch.md,ch.lv)]?'<button type="button" class="p big" data-open="'+key(ch.sub,ch.md,ch.lv)+'">'+(G.books[key(ch.sub,ch.md,ch.lv)]?L('افتح مذكرتي','Ouvrir mon cahier'):L('أنشئ المذكرة','Créer le cahier'))+'<small>'+SETS[key(ch.sub,ch.md,ch.lv)]+' '+L(SETS[key(ch.sub,ch.md,ch.lv)]<11&&SETS[key(ch.sub,ch.md,ch.lv)]>1?'دروس':'درسا','leçons')+'</small></button>':'')+'</div>'+
  '<div class="bak"><h2>'+L('نسخة احتياطية','Sauvegarde')+'</h2><p>'+L('ما تكتبه يُحفظ في متصفح هذا الجهاز وحده، ولا يُرسَل إلى الموقع. لنقله إلى جهاز آخر، أو حتى لا يضيع إن مُسحت بيانات المتصفح، حمّل نسخة احتياطية.','Ce que vous écrivez est enregistré uniquement dans le navigateur de cet appareil ; rien n’est envoyé au site. Pour passer à un autre appareil, ou pour ne rien perdre si les données du navigateur sont effacées, téléchargez une copie.')+'</p><button type="button" data-a="bak">'+L('حمّل نسخة','Télécharger une copie')+'</button> <button type="button" data-a="imp">'+L('استرجع نسخة','Restaurer une copie')+'</button></div><p class="off">'+L('إعداد المكتب الإقليمي انطلاقا من عروض الدروس، وليست وثيقة رسمية للوزارة.','Préparé par le bureau provincial à partir des présentations des leçons ; document non officiel.')+'</p></div>';
  M_.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){ch[b.dataset.c]=b.dataset.v;if(b.dataset.c!=='lv'&&!SETS[key(ch.sub,ch.md,ch.lv)])ch.lv='';home()}})}
function fail(){document.body.classList.remove('book');M_.innerHTML='<p class="msg">'+L('تعذّر تحميل الدروس. تحقق من الاتصال بالإنترنت ثم أعد تحميل الصفحة.','Chargement impossible. Vérifiez votre connexion puis rechargez la page.')+'</p>'}
function open(k,sec){if(!SETS){load('assets/pio/sets.json').then(function(s){SETS=s;open(k,sec)}).catch(fail);return}
  if(!SETS[k]){location.replace('#');home();return}M_.innerHTML='<p class="msg">'+L('لحظة…','Un instant…')+'</p>';K=k;
  load('assets/pio/'+k+'.json').then(function(d){if(K!==k)return;D=d;FR=d.fr;T=W(FR);B=get('fae-rb:'+k);if(!good(B))B={look:1,ed:{}};B.add=B.add||[];B.dup=B.dup||{};B.hide=B.hide||{};B.info=B.info||{};build();cur=sec||B.last||'start';document.body.classList.add('book');document.title=T.book+' · '+name(k);said();draw(1)}).catch(fail)}
function route(){var m=/^#([a-z]+(?:-[a-z]+)?-n[1-6](?:-[1-6])?)(?:\/([\w-]+))?$/.exec(location.hash);if(!m){if(tm)flush();home();return}if(m[1]===K&&B){if(m[2]&&m[2]!==cur){cur=m[2];draw(1)}return}if(tm)flush();open(m[1],m[2])}
[['bk',L('الدليل','Le guide')],['bh',L('مذكراتي','Mes cahiers')],['bi',L('معلوماتي','Mes informations')],['bd',L('تحميل','Télécharger')],['shO',L('تم','OK')],['shN',L('التالي','Suivant')],['shC',L('امسح التاريخ','Effacer la date')],['lkT',L('الشكل','Style')]].forEach(function(x){$(x[0]).textContent=x[1]});
$('shS').innerHTML=[['sup',L('إلى أعلى','Monter')],['sdn',L('إلى أسفل','Descendre')],['sadd',L('مرحلة بعدها','Étape après')],['sdel',L('حذف المرحلة','Supprimer')]].map(function(x){return'<button type="button" data-a="'+x[0]+'">'+x[1]+'</button>'}).join('');
var rw=0;addEventListener('resize',function(){if(!B||document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.nodeName))return;if(M_.clientWidth!==rw){rw=M_.clientWidth;size()}});
addEventListener('hashchange',route);route();
window.FAERB={fit:fit,mount:mount,page:page,st:function(){return{B:B,SEC:SEC,K:K,G:G}},open:function(k,d,b){K=k;D=d;FR=d.fr;T=W(FR);B=b;build()},model:model,word:function(ps){var k={1:'pen',2:'mar',3:'alx',4:'mes'}[B.look],g=function(t){return fetch('assets/mudhakkira/f/'+k+'-'+t+'.ttf').then(function(r){return r.arrayBuffer()})};return Promise.all([g('r'),g('b'),fonts()]).then(function(f){return RBWord({look:B.look,fr:FR,T:T,C:LOOK[B.look].c,font:LOOK[B.look].f,F:f,clock:clock,ZEL:ZEL,vis:vis,title:K},ps.map(model))})},fonts:fonts};
})();
