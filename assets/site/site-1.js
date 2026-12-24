/* special-day greetings + golden reading line (CLAUDE.md §8). GREET: d = 'MM-DD' every year or 'YYYY-MM-DD' (religious days: set once the ministry of Habous announces the date), n = days shown. ?greet=<k> previews one. */
(function(){
var CR='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.5 3.2A8.8 8.8 0 1 0 20.8 15 7 7 0 1 1 14.5 3.2z"/></svg>',
ST='<svg viewBox="-1.5 -1 27 27" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 2.8l2.7 8.2H23l-6.7 4.9 2.6 8.2L12 19l-6.9 5.1 2.6-8.2L1 11h8.3z"/></svg>',
BK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10 5 7 4.5 3.5 4.8v13C7 17.5 10 18 12 19.5c2-1.5 5-2 8.5-1.7v-13C17 4.5 14 5 12 6.5zM12 6.5v13"/></svg>',
TR='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5c1.8 2.2 3.2 3.9 3.2 6a3.2 3.2 0 0 1-6.4 0c0-1.2.5-2.2 1.3-3.2.2 1.2.9 1.9 1.6 2 .3-1.6.1-3.1.3-4.8zM8.5 11.5h7l-1.4 2.2h-4.2zM10.4 14.5h3.2L13 22.5h-2z"/></svg>';
var GREET_ON=true;/* special-day ribbon waits for his yes: true = shown on the day; ?greet=<k> previews one anyway */
var GREET=[
 {k:'newyear',d:'01-01',n:1,ic:ST,ar:'<b>سنة ميلادية سعيدة</b> · كل عام وأنتم بخير، ونتمنى لنساء ورجال التعليم سنة من الصحة والعطاء والإنصاف',fr:'<b>Bonne année</b> · Santé, engagement et équité aux enseignantes et aux enseignants'},
 {k:'manifesto',d:'01-11',n:1,ic:ST,ar:'<b>ذكرى تقديم وثيقة المطالبة بالاستقلال</b> · كل عام والوطن بخير',fr:'<b>Anniversaire du Manifeste de l\'Indépendance</b> · Bonne fête au Maroc'},
 {k:'yennayer',d:'01-14',n:1,ic:ST,ar:'<b>السنة الأمازيغية الجديدة</b> · أسكاس أماينو أمباركي، كل عام ونساء ورجال التعليم بخير',fr:'<b>Nouvel An amazigh</b> · Assegas ameggaz à toutes et à tous'},
 {k:'ugtm',d:'03-20',n:1,ic:TR,ar:'<b>ذكرى تأسيس الاتحاد العام للشغالين بالمغرب</b> (20 مارس 1960) · وحدة، نضال، كرامة',fr:'<b>Anniversaire de la fondation de l\'UGTM</b> (20 mars 1960) · Unité, lutte, dignité'},
 {k:'may1',d:'05-01',n:1,ic:TR,ar:'<b>عيد الشغل</b> · تحية نضالية لنساء ورجال التعليم ولكل الشغيلة المغربية',fr:'<b>Fête du Travail</b> · Salut militant aux enseignantes, aux enseignants et à tous les travailleurs'},
 {k:'throne',d:'07-30',n:1,ic:ST,ar:'<b>عيد العرش المجيد</b> · كل عام والوطن بخير',fr:'<b>Fête du Trône</b> · Bonne fête au Maroc'},
 {k:'oued',d:'08-14',n:1,ic:ST,ar:'<b>ذكرى استرجاع إقليم وادي الذهب</b> · كل عام والوطن بخير',fr:'<b>Anniversaire de la récupération d\'Oued Eddahab</b> · Bonne fête au Maroc'},
 {k:'revolution',d:'08-20',n:1,ic:ST,ar:'<b>ذكرى ثورة الملك والشعب</b> · كل عام والوطن بخير',fr:'<b>Anniversaire de la Révolution du Roi et du Peuple</b> · Bonne fête au Maroc'},
 {k:'youth',d:'08-21',n:1,ic:ST,ar:'<b>عيد الشباب</b> · كل عام والوطن بخير',fr:'<b>Fête de la Jeunesse</b> · Bonne fête au Maroc'},
 {k:'teachers',d:'10-05',n:1,ic:BK,ar:'<b>اليوم العالمي للمدرس</b> · تحية تقدير لنساء ورجال التعليم على عطائهم اليومي',fr:'<b>Journée mondiale des enseignants</b> · Hommage aux enseignantes et aux enseignants pour leur engagement quotidien'},
 {k:'unity',d:'10-31',n:1,ic:ST,ar:'<b>عيد الوحدة</b> · كل عام والوطن بخير',fr:'<b>Fête de l\'Unité</b> · Bonne fête au Maroc'},
 {k:'march',d:'11-06',n:1,ic:ST,ar:'<b>ذكرى المسيرة الخضراء</b> · كل عام والوطن بخير',fr:'<b>Anniversaire de la Marche verte</b> · Bonne fête au Maroc'},
 {k:'independence',d:'11-18',n:1,ic:ST,ar:'<b>عيد الاستقلال</b> · كل عام والوطن بخير',fr:'<b>Fête de l\'Indépendance</b> · Bonne fête au Maroc'},
 {k:'fitr',d:'',n:3,ic:CR,ar:'<b>عيد فطر مبارك سعيد</b> · أعاده الله على نساء ورجال التعليم وأسرهم باليمن والبركات',fr:'<b>Aïd Moubarak</b> · Bonne fête de l\'Aïd al-Fitr aux enseignantes, aux enseignants et à leurs familles'},
 {k:'adha',d:'',n:3,ic:CR,ar:'<b>عيد أضحى مبارك سعيد</b> · أعاده الله على نساء ورجال التعليم وأسرهم باليمن والبركات',fr:'<b>Aïd Moubarak</b> · Bonne fête de l\'Aïd al-Adha aux enseignantes, aux enseignants et à leurs familles'},
 {k:'hijri',d:'',n:1,ic:CR,ar:'<b>سنة هجرية سعيدة</b> · كل عام ونساء ورجال التعليم وأسرهم بخير',fr:'<b>Bonne année de l\'Hégire</b> aux enseignantes, aux enseignants et à leurs familles'},
 {k:'mawlid',d:'',n:1,ic:CR,ar:'<b>ذكرى المولد النبوي الشريف</b> · كل عام ونساء ورجال التعليم وأسرهم بخير',fr:'<b>Aïd al-Mawlid</b> · Bonne fête aux enseignantes, aux enseignants et à leurs familles'}
];
var el=document.getElementById('greet');
if(el){
 var pv=(location.search.match(/[?&]greet=([a-z0-9]+)/)||[])[1],g=null;
 var now=new Date(Date.now()+3600e3),Y=now.getUTCFullYear();/* Morocco time, UTC+1 */
 function day(s){var a=s.split('-');return Date.UTC(+a[0],+a[1]-1,+a[2])}
 var today=Date.UTC(Y,now.getUTCMonth(),now.getUTCDate());
 GREET.forEach(function(x){if(pv?x.k===pv:x.d&&(function(){var s=x.d.length===5?Y+'-'+x.d:x.d,t=day(s);return today>=t&&today<t+x.n*864e5})())g=x});
 var shut;try{shut=sessionStorage.getItem('fae-greet')}catch(e){}
 if(g&&(pv||(GREET_ON&&shut!==g.k))){
  var sp=function(t){return t.replace('</b> · ','</b><i class="gr-s"> · </i>')};
  var SX=[[4,25,14],[12,70,9],[22,20,8],[30,78,12],[70,22,10],[78,72,13],[88,30,9],[95,70,15],[50,12,7],[45,85,8]];
  el.innerHTML='<div class="gsx" aria-hidden="true">'+SX.map(function(q,i){return '<i style="left:'+q[0]+'%;top:'+q[1]+'%;--z:'+q[2]+'px;--d:'+((i*.37)%2.6).toFixed(2)+'s"></i>'}).join('')+'</div><div class="wrap"><span class="gr-ic" aria-hidden="true">'+g.ic+'</span><p class="gr-t"><span class="ar">'+sp(g.ar)+'</span><span class="fr">'+sp(g.fr)+'</span></p><button type="button" class="gr-x" aria-label="إغلاق">×</button></div>';
  el.hidden=false;
  el.querySelector('.gr-x').addEventListener('click',function(){el.hidden=true;try{sessionStorage.setItem('fae-greet',g.k)}catch(e){}});
 }
}
/* golden reading line: every post in the viewer (his request 2026-12-23, replaces the news/articles-only rule), only when it scrolls clearly past one screen */
var vb=document.getElementById('vBody'),vp=document.getElementById('vProg');
if(vb&&vp){var raf=0;function upd(){raf=0;var m=vb.scrollHeight-vb.clientHeight;if(m<Math.max(120,vb.clientHeight*.25)){vp.classList.remove('on');return}vp.classList.add('on');vp.style.setProperty('--p',Math.min(100,Math.max(0,vb.scrollTop/m*100))+'%')}
 vb.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(upd)},{passive:true});
 new MutationObserver(function(){setTimeout(upd,400)}).observe(vb,{childList:true,subtree:true});window.addEventListener('resize',upd);vb.addEventListener('load',function(){if(!raf)raf=requestAnimationFrame(upd)},true);if(window.ResizeObserver)new ResizeObserver(function(){if(!raf)raf=requestAnimationFrame(upd)}).observe(vb)}
})();
