
(function(){
  var root=document.documentElement;
  try{var now=new Date(),o={weekday:'long',day:'numeric',month:'long',year:'numeric'};
    document.getElementById('dAr').textContent=now.toLocaleDateString('ar-MA-u-nu-latn',o);
    var f=now.toLocaleDateString('fr-MA',o);document.getElementById('dFr').textContent=f.charAt(0).toUpperCase()+f.slice(1);}catch(e){}
  /* French version (2026-12-31): posts with a French picture assets/thumbs/fr/<id>.jpg (tools/thumbs/specs/fr.json); a post missing here shows its Arabic picture */
  window.FAE_THF='u1227 b1222 y1221 u1218 k1213 k1211 b1209 u1207 y1204 y1203 u1124 k1120 y1119 k1115 u1021 n0101a n1231c n1231b n1231a n1230c n1230a n1230b n1229e n1229b n1229c n1228a n1227a n1226b n1226a n1224c n1224b n1224a n1223a n1219a n1218a n1215a n1212c n1212b n1212a n1211a n1211b'.split(' ');
  window.faeTh=function(x,im){return root.lang==='fr'&&FAE_THF.indexOf(x.id)>=0?'assets/thumbs/fr/'+x.id+'.jpg':im};
  var TFR={home:'Accueil',anshita:'Activités',balaghat:'Communiqués et déclarations',akhbar:'Actualités de l’éducation',dalil:'Guide de l’enseignant',sawt:'Témoignages et consultation',khadamat:'Adhésion et services',maqalat:'Articles'},tAr=document.title;
  /* labels read by screen readers and shown as tooltips: "عربي / Français", or one of these */
  var AFR={'د. محمد كنوني، الكاتب الإقليمي للجامعة الحرة للتعليم بتاونات':'Dr Mohamed Guennouni, secrétaire provincial de la FAE à Taounate','أعضاء اللجنة الجهوية للجامعة الحرة للتعليم خلال لقائهم التنظيمي بصفرو':'Les membres de la commission régionale de la FAE lors de leur réunion à Sefrou','صورة جماعية لمنخرطي الجامعة الحرة للتعليم بتاونات يحملون لافتة المكتب الإقليمي':'Photo de groupe des adhérents de la FAE à Taounate avec la banderole du bureau provincial','أعضاء المكتب المحلي المجدَّد للجامعة الحرة للتعليم بغفساي رفقة الكاتب الإقليمي':'Les membres du bureau local renouvelé de la FAE à Ghafsai avec le secrétaire provincial','صورة جماعية لأعضاء المكتب المحلي بتمزكانة':'Photo de groupe des membres du bureau local de Timezgana','الجامعة الحرة للتعليم · المكتب الإقليمي بتاونات':'Fédération Autonome de l’Enseignement · Bureau provincial de Taounate','قناة واتساب':'Chaîne WhatsApp','مشاركة على فيسبوك':'Partager sur Facebook','مشاركة على واتساب':'Partager sur WhatsApp','مشاركة أو نسخ الرابط':'Partager ou copier le lien','القائمة السفلية':'Menu du bas','القائمة':'Menu','بطاقة المنخرط':'Carte d’adhérent','إغلاق':'Fermer','تصغير':'Réduire','تكبير':'Agrandir','الحجم الأصلي':'Taille réelle','السابق':'Précédent','التالي':'Suivant','ألبوم الصور':'Album photos','تكبير الصورة':'Agrandir la photo','عرض النشاط':'Voir l’activité','تصفية':'Filtrer','آخر بلاغ':'Dernier communiqué','وصول سريع':'Accès rapide','المادة':'Matière','بحث في المقالات':'Rechercher un article','تعليقات فيسبوك':'Commentaires Facebook'};
  function frAttr(l){document.querySelectorAll('[aria-label],[title],img[alt]').forEach(function(e){['aria-label','title','alt'].forEach(function(a){var v=e.getAttribute(a),o=e['_ar'+a];
    if(l==='fr'){if(!v||o||!/[\u0600-\u06ff]/.test(v))return;var p=v.split(' / '),f=AFR[v]||(p.length===2&&/[A-Za-z]/.test(p[1])?p[1]:'');if(!f&&e.dataset.arcfile){var q=(e.closest('.stmt')||e.parentNode).querySelector('h3 .fr,h4 .fr,b .fr,b.fr');f=q?q.textContent.trim():''}if(f){e['_ar'+a]=v;e.setAttribute(a,f)}}
    else if(o){e.setAttribute(a,o);e['_ar'+a]=''}})})}
  /* French typography: no line may start with « : ; ? ! » » or cut « 60 000 DH » */
  function frTypo(n){if(n.nodeType===3){var t=n.nodeValue;if(!/ [:;?!»%]|« |\d (?:\d{3}|DH|%|h)\b|n° |[A-Za-zÀ-ÿ]'[A-Za-zÀ-ÿ]/.test(t)||/[\u0600-\u06ff]/.test(t))return;
      var u=t.replace(/ ([:;?!»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (?=(?:\d{3}|DH|h)\b)/g,'$1\u00a0').replace(/n° /g,'n°\u00a0').replace(/([A-Za-zÀ-ÿ])'(?=[A-Za-zÀ-ÿ])/g,'$1’');if(u!==t)n.nodeValue=u;return}
    if(n.nodeType!==1||/^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|DATALIST|OPTION|SVG)$/i.test(n.tagName)||n.classList.contains('ar'))return;for(var c=n.firstChild;c;c=c.nextSibling)frTypo(c)}
  var frMo=window.MutationObserver&&new MutationObserver(function(L){if(root.lang!=='fr')return;L.forEach(function(m){m.addedNodes.forEach(frTypo)});frAttr('fr')});
  function frAll(l){var pg=document.body.getAttribute('data-page');document.title=l==='fr'?(TFR[pg]&&pg!=='home'?TFR[pg]+' · ':'')+'Fédération Autonome de l’Enseignement · Taounate':tAr;
    document.querySelectorAll('img[data-thf]').forEach(function(i){if(!i._ar)i._ar=i.getAttribute('src');var u=faeTh({id:i.dataset.thf},i._ar);if(i.getAttribute('src')!==u)i.src=u});
    frAttr(l);if(l==='fr'){frTypo(document.body);if(frMo)frMo.observe(document.body,{childList:true,subtree:true})}else if(frMo)frMo.disconnect()}
  function setLang(l){
    root.lang=l; root.dir=(l==='ar')?'rtl':'ltr';
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.lang===l))});
    document.querySelectorAll('[data-ph-ar]').forEach(function(el){el.placeholder=el.getAttribute('data-ph-'+l)});
    document.querySelectorAll('option[data-ar]').forEach(function(o){o.textContent=o.getAttribute('data-'+l)});
    frAll(l);
    try{localStorage.setItem('fae-lang',l);sessionStorage.setItem('fae-lang',l)}catch(e){}
  }
  var saved='ar';
  /* a fresh visit opens in Arabic; French chosen during the visit stays on the other pages (split pages, 2026-12-22) */
  try{var qp=new URLSearchParams(location.search).get('lang'),ss=sessionStorage.getItem('fae-lang');if(qp==='fr'||qp==='ar')saved=qp;else if(ss==='fr')saved='fr'}catch(e){}
  setLang(saved);
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang)})});

  function setStyle(s){
    if(s==='asil')root.removeAttribute('data-style');else root.setAttribute('data-style',s);
    document.querySelectorAll('.styles button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.style===s))});
    try{localStorage.setItem('fae-style',s)}catch(e){}
  }
  var ss='asil';
  setStyle(ss);
  document.querySelectorAll('.styles button').forEach(function(b){b.addEventListener('click',function(){setStyle(b.dataset.style)})});
  var ca=document.getElementById('ca'), cow=document.getElementById('caOtherWrap');
  if(ca)ca.addEventListener('change',function(){cow.hidden=ca.value!=='other'; if(!cow.hidden)document.getElementById('caOther').focus()});

  var toast=document.getElementById('toast'), tt;
  function say(ar,fr){toast.textContent=root.lang==='ar'?ar:fr;toast.hidden=false;clearTimeout(tt);tt=setTimeout(function(){toast.hidden=true},2600)}
  document.querySelectorAll('.demo').forEach(function(b){b.addEventListener('click',function(){say('الوثائق ستُضاف في النسخة النهائية','Les documents seront ajoutés dans la version finale')})});

  document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){
    document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',String(x===c))});
    var f=c.dataset.f; document.querySelectorAll('#newsGrid .card').forEach(function(card){card.hidden=!(f==='all'||card.dataset.c===f)});
  })});

  var strip=document.getElementById('strip');
  function step(d){var w=strip.querySelector('figure').getBoundingClientRect().width+16;var max=strip.scrollWidth-strip.clientWidth;var cur=Math.abs(strip.scrollLeft);var t=Math.round(cur/w+d)*w;if(t>max-w*0.5)t=max;if(t<4)t=0;var rtl=getComputedStyle(strip).direction==='rtl';strip.scrollTo({left:rtl?-t:t,behavior:'smooth'})}
  if(strip){document.getElementById('gNext').addEventListener('click',function(){step(1)});
  document.getElementById('gPrev').addEventListener('click',function(){step(-1)});}
  if(strip)strip.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();strip.scrollBy({left:300,behavior:'smooth'})}if(e.key==='ArrowLeft'){e.preventDefault();strip.scrollBy({left:-300,behavior:'smooth'})}});

  /* Contact form → Formspree. Put the form ID (the part after formspree.io/f/) here. */
  /* notifications (2026-12-21): OneSignal App ID (public, not a secret; the REST API key never goes here). Empty = the bell card and button stay hidden. */
  window.FAE_PUSH_ID='9b5c5819-4156-4432-86b0-59c473a109c2';
  var FORMSPREE_ID='xjyrknan';  // تواصلwindow.FORMSPREE_ID=FORMSPREE_ID;
  var form=document.getElementById('form'), ok=document.getElementById('ok'), sendBtn=form&&form.querySelector('button[type=submit]');
  function msg(ar,fr,bad){ok.textContent=root.lang==='ar'?ar:fr;ok.style.background=bad?'color-mix(in srgb,var(--red) 14%,transparent)':'';ok.style.color=bad?'var(--red)':'';ok.hidden=false}
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!form.nom.value.trim()||!form.message.value.trim()){msg('المرجو كتابة الاسم الكامل والموضوع.','Merci d\'indiquer votre nom et votre message.',true);return}
    if(!FORMSPREE_ID){msg('خدمة الإرسال لم تُفعَّل بعد. المرجو التواصل عبر البريد الإلكتروني أو صفحة فيسبوك.','L\'envoi n\'est pas encore activé. Contactez-nous par e-mail ou sur Facebook.',true);return}
    sendBtn.disabled=true;
    var fd=new FormData(form); fd.append('_subject',(form.dataset.mtag||'')+'طلب جديد من الموقع · '+(fd.get('type_demande')||''));
    fetch('https://formspree.io/f/'+FORMSPREE_ID,{method:'POST',body:fd,headers:{'Accept':'application/json'}})
      .then(function(r){if(!r.ok)throw 0;form.reset();cow.hidden=true;msg('تم إرسال طلبك بنجاح. سنتواصل معك في أقرب الآجال.','Votre demande a bien été envoyée. Nous vous recontacterons rapidement.')})
      .catch(function(){msg('تعذّر الإرسال. المرجو المحاولة لاحقاً أو مراسلتنا عبر البريد الإلكتروني.','Échec de l\'envoi. Réessayez plus tard ou écrivez-nous par e-mail.',true)})
      .then(function(){sendBtn.disabled=false});
  });

  (function(){
    var vs=document.getElementById('vstrip');if(!vs)return;var cards=[].slice.call(vs.children), dots=document.getElementById('vdots');
    function per(){var w=cards[0].getBoundingClientRect().width;return Math.max(1,Math.round(vs.clientWidth/w))}
    function pages(){return Math.max(1,cards.length-per()+1)}
    var idx=0;
    function draw(){dots.innerHTML='';for(var i=0;i<pages();i++){var d=document.createElement('i');if(i===idx)d.className='on';dots.appendChild(d)}}
    function go(i){idx=(i+pages())%pages();var cr=cards[idx].getBoundingClientRect(),vr=vs.getBoundingClientRect(),rtl=getComputedStyle(vs).direction==='rtl';vs.scrollBy({left:rtl?cr.right-vr.right:cr.left-vr.left,behavior:'smooth'});draw()}
    document.getElementById('vNext').addEventListener('click',function(){go(idx+1)});
    document.getElementById('vPrev').addEventListener('click',function(){go(idx-1)});
    vs.addEventListener('keydown',function(e){var rtl=root.dir==='rtl';if(e.key==='ArrowLeft'){e.preventDefault();go(idx+(rtl?1:-1))}if(e.key==='ArrowRight'){e.preventDefault();go(idx+(rtl?-1:1))}});
    var paused=false;vs.addEventListener('mouseenter',function(){paused=true});vs.addEventListener('mouseleave',function(){paused=false});vs.addEventListener('focusin',function(){paused=true});vs.addEventListener('focusout',function(){paused=false});
    var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!reduce)setInterval(function(){if(!paused&&!document.hidden){var r=vs.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)go(idx+1)}},5000);
    window.addEventListener('resize',function(){if(idx>=pages())idx=0;draw()});
    var st;vs.addEventListener('scroll',function(){clearTimeout(st);st=setTimeout(function(){
      var vr=vs.getBoundingClientRect(),rtl=getComputedStyle(vs).direction==='rtl',best=0,bd=1e9;
      cards.forEach(function(c,i){var r=c.getBoundingClientRect();var d=Math.abs(rtl?(vr.right-r.right):(r.left-vr.left));if(d<bd){bd=d;best=i}});
      var p=pages(); if(vs.scrollWidth-vs.clientWidth-Math.abs(vs.scrollLeft)<4)best=p-1;
      idx=Math.min(best,p-1);draw()},120)},{passive:true});
    draw();
  })();

  /* ===== Site links: replace the placeholders with the real ones ===== */
  var LINKS={
    channel:'https://whatsapp.com/channel/0029Vb9TmzhLNSa5LWgemf2R',   // قناة الواتساب (لا رقم شخصي على الموقع)
    facebook:'https://www.facebook.com/share/17mMh5FZfk/',        // رابط صفحة فيسبوك
    email:'mailto:ugtm.fae.taounate@outlook.com'
  };
  document.querySelectorAll('[data-link]').forEach(function(a){var v=LINKS[a.dataset.link];if(v)a.href=v});

  /* ===== Video testimonials (صوت المنخرطين) =====
     Members send videos on WhatsApp (office number, only used by this button and exam signup); the office checks them, then adds a line here (newest first).
     One of: file:'assets/videos/name.mp4' (+ poster:'assets/videos/name.jpg'; keep files small, ~10 MB max),
             yt:'YouTube video id' (e.g. the part after watch?v= or shorts/),
             fb:'full Facebook video/reel URL'.
     land:1 for a horizontal video. Example:
     {name:'الاسم',nameFr:'Nom',role:'أستاذة التعليم الابتدائي، غفساي',roleFr:'Enseignante du primaire, Ghafsai',q:'جملة قصيرة من الشهادة',qFr:'Courte citation',yt:'abc123XYZ'}, */
  var VIDEOS=[
  ];
  (function(){
    var send=document.getElementById('vtSend');
    if(send){var msg='السلام عليكم، أرسل لكم شهادتي بالفيديو لموقع الجامعة الحرة للتعليم بتاونات.\nالاسم: \nالإطار والمؤسسة: \n(أرفق الفيديو بعد هذه الرسالة)';
      send.href='https://wa.me/212657446478?text='+encodeURIComponent(msg)}
    var g=document.getElementById('vtGrid'); if(!g)return;
    function esc(t){return String(t||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
    function bi(a,f){return '<span class="ar">'+esc(a)+'</span><span class="fr">'+esc(f||a)+'</span>'}
    if(!VIDEOS.length){
      g.innerHTML='<div class="vt-empty" style="grid-column:1/-1"><span class="ic" aria-hidden="true">🎬</span><b>'+bi('كن أول من يشارك شهادته','Soyez le premier à témoigner')+'</b><p>'+bi('لا توجد شهادات منشورة بعد. سجّل فيديو قصيرا وأرسله لنا عبر واتساب، وسيظهر هنا بعد مراجعته.','Aucun témoignage publié pour le moment. Enregistrez une courte vidéo et envoyez-la sur WhatsApp : elle apparaîtra ici après vérification.')+'</p></div>';
      return}
    g.innerHTML=VIDEOS.map(function(v,i){
      var poster=v.poster||(v.yt?'https://i.ytimg.com/vi/'+encodeURIComponent(v.yt)+'/hqdefault.jpg':'');
      var inner=v.file?'<video controls playsinline preload="none"'+(poster?' poster="'+esc(poster)+'"':'')+' src="'+esc(v.file)+'"></video>'
        :'<button type="button" class="vt-play" data-vi="'+i+'" aria-label="'+esc(v.name)+'"'+(poster?' style="background-image:url(\''+esc(poster)+'\')"':'')+'></button>';
      return '<figure class="vt-card"><div class="vt-frame'+(v.land?' land':'')+'">'+inner+'</div><figcaption><b>'+bi(v.name,v.nameFr)+'</b>'+(v.role?'<small>'+bi(v.role,v.roleFr)+'</small>':'')+(v.q?'<q>'+bi(v.q,v.qFr)+'</q>':'')+'</figcaption></figure>'}).join('');
    g.addEventListener('click',function(e){
      var b=e.target.closest('.vt-play'); if(!b)return; var v=VIDEOS[+b.dataset.vi]; var src='';
      if(v.yt)src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(v.yt)+'?autoplay=1&playsinline=1&rel=0';
      else if(v.fb)src='https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(v.fb)+'&show_text=false&autoplay=true';
      if(!src)return; var f=document.createElement('iframe'); f.src=src; f.title=v.name||'video';
      f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen=true; b.replaceWith(f)});
    /* only one native video plays at a time */
    g.addEventListener('play',function(e){g.querySelectorAll('video').forEach(function(x){if(x!==e.target)x.pause()})},true);
  })();

  /* ===== Documents (archive + share) ===== */
  /* To add a real bulletin: put the PDF in docs/ and add a line here with file:'docs/name.pdf' (newest first not required, it sorts by date) */
  var DOCS=[
    {th:'assets/thumbs/إخبار بشأن انعقاد دورة المجلس الوطني للجامعة الحرة للتعليم - 2 يناير 2027 - مصغرة.jpg',id:'u1227',img:'docs/إخبار بشأن انعقاد دورة المجلس الوطني للجامعة الحرة للتعليم - 2 يناير 2027.jpg',t:'k',no:'UGTM',file:'docs/إخبار بشأن انعقاد دورة المجلس الوطني للجامعة الحرة للتعليم - 2 يناير 2027.pdf',d:'2026-12-27',ar:"انعقاد دورة المجلس الوطني للجامعة الحرة للتعليم يوم السبت 2 يناير 2027",fr:"Session du Conseil national de la FAE le samedi 2 janvier 2027",sar:"دورة عادية موجهة إلى أعضاء المجلس الوطني، ابتداء من الساعة العاشرة صباحا بالرباط. في جدول الأعمال: الشأن التنظيمي، والملف المطلبي، وإطلاق المنصة التواصلية والتطبيق الرقمي للجامعة، ومختلفات.",sfr:"Session ordinaire destinée aux membres du Conseil national, à partir de 10 h à Rabat. À l’ordre du jour : questions organisationnelles, cahier revendicatif, lancement de la plateforme de communication et de l’application numérique de la FAE, divers.",place:"27 دجنبر 2026",txt:"تنهي الكتابة العامة للجامعة الحرة للتعليم إلى علم كافة أعضاء المجلس الوطني أنه، وفقا لمقتضيات القانون الأساسي للجامعة الحرة للتعليم، تقرر عقد دورة عادية للمجلس الوطني، وذلك يوم السبت 2 يناير 2027، ابتداء من الساعة العاشرة صباحا، بالمقر المركزي لحزب الاستقلال بالرباط.\nوذلك وفق جدول الأعمال التالي:\n1. الشأن التنظيمي.\n2. الملف المطلبي.\n3. إطلاق المنصة التواصلية والتطبيق الرقمي للجامعة الحرة للتعليم.\n4. مختلفات.\nعن الكتابة العامة للجامعة الحرة للتعليم."},
    {th:'assets/thumbs/دعوة إلى تحيين المعطيات في فضاء المنخرط لمؤسسة محمد السادس قبل 31 دجنبر 2026 - مصغرة.jpg',id:'b1222',img:'docs/دعوة إلى تحيين المعطيات في فضاء المنخرط لمؤسسة محمد السادس قبل 31 دجنبر 2026.jpg',t:'b',no:'تاونات',file:'docs/دعوة إلى تحيين المعطيات في فضاء المنخرط لمؤسسة محمد السادس قبل 31 دجنبر 2026.pdf',d:'2026-12-22',ar:"حيّنوا معطياتكم في «فضاء المنخرط» لمؤسسة محمد السادس قبل 31 دجنبر 2026",fr:"Mettez à jour vos données dans l’« Espace adhérent » de la Fondation Mohammed VI avant le 31 décembre 2026",sar:"ابتداء من فاتح يناير 2027 تتولى «وفا للتأمين» تدبير التغطية الصحية التكميلية ⁦AMC+⁩، بالضمانات نفسها وبلا انخراط جديد. حيّنوا الهاتف والبريد الإلكتروني ورقم الحساب البنكي (RIB) ومعطيات الزوج أو الزوجة والأبناء عبر espaceadherent.fm6education.ma بواسطة «هويتي الرقمية».",sfr:"À partir du 1er janvier 2027, Wafa Assurance gère l’AMC+, avec les mêmes garanties et sans nouvelle adhésion. Mettez à jour téléphone, e-mail, RIB, conjoint et enfants sur espaceadherent.fm6education.ma, avec « Mon e-ID ».",place:"تاونات في 22 دجنبر 2026",txt:"أطلقت مؤسسة محمد السادس للنهوض بالأعمال الاجتماعية للتربية والتكوين يوم 7 دجنبر 2026 «فضاء المنخرط» الجديد على بوابتها الإلكترونية، ودعت منخرطيها إلى تحيين معطياتهم في أقرب الآجال، ويُفضَّل قبل 31 دجنبر 2026. ويهيب المكتب الإقليمي بنساء ورجال التعليم أن يبادروا إلى ذلك، ويذكّر بما يلي: 1. لماذا الآن؟ ابتداء من فاتح يناير 2027، تتولى «وفا للتأمين» تأمين التغطية الصحية التكميلية ⁦AMC+⁩ وتدبيرها لفائدة المنخرطين وذوي حقوقهم. الضمانات تبقى كما هي، ولا حاجة إلى أي انخراط جديد. 2. ما يُحيَّن: رقم الهاتف والبريد الإلكتروني، ورقم الحساب البنكي (RIB)، ومعطيات الزوج أو الزوجة والأبناء. 3. الوثائق المطلوبة: شهادة الحساب البنكي، وشهادة مدرسية للأبناء البالغين من 21 إلى 26 سنة الذين يتابعون دراستهم. 4. الطريقة: اكتبوا بأنفسكم العنوان espaceadherent.fm6education.ma، وسجّلوا الدخول بواسطة «هويتي الرقمية»، ثم حيّنوا معطياتكم وأكّدوها. 5. الفائدة: المعطيات المحيّنة ورقم الحساب البنكي الصحيح يضمنان صرف مستحقاتكم في وقتها. 6. تنبيه (حُيِّن يوم 29 دجنبر 2026): أوضحت المؤسسة أن رسائل التحيين النصية صادرة عنها، لكنها لا تطلب معطياتكم أبدا عبر الهاتف أو الرسائل النصية أو WhatsApp. والأسلم أن تكتبوا عنوان الموقع بأنفسكم. ومن أدخل معطياته البنكية عبر رابط مشبوه، فليتصل فورا بوكالته البنكية.\nعمّموا هذه الدعوة على زميلاتكم وزملائكم."},
    {th:'assets/thumbs/بيان حول مطالب أستاذات وأساتذة التعليم الثانوي التأهيلي - مصغرة.jpg',id:'y1221',img:'docs/بيان حول مطالب أستاذات وأساتذة التعليم الثانوي التأهيلي.jpg',slides:10,slideLabel:'المطلب',all:'docs/بيان حول مطالب أستاذات وأساتذة التعليم الثانوي التأهيلي - كل الصور.pdf',t:'y',no:'تاونات',file:'docs/بيان حول مطالب أستاذات وأساتذة التعليم الثانوي التأهيلي.pdf',d:'2026-12-21',ar:"مطالب أستاذات وأساتذة التعليم الثانوي التأهيلي: عشر نقاط لإنصاف الإطار",fr:"Revendications des enseignants du secondaire qualifiant : dix points pour rendre justice au cadre",sar:"يعلن المكتب الإقليمي بتاونات تبنيه الكامل للملف المطلبي لأساتذة الثانوي التأهيلي: تعويض تكميلي لا يقل عن 3000 درهم، درجة جديدة للترقي، 16 ساعة أسبوعيا بدل 21، منحة الشهر الثالث عشر، والعودة بسن التقاعد إلى 60 سنة.",sfr:"Le bureau provincial de Taounate adopte pleinement le cahier revendicatif des enseignants du secondaire qualifiant : indemnité complémentaire d'au moins 3 000 DH, nouveau grade, 16 heures par semaine au lieu de 21, 13e mois et retour de l'âge de la retraite à 60 ans.",place:"تاونات في 21 دجنبر 2026",txt:"يتابع المكتب الإقليمي للجامعة الحرة للتعليم بتاونات، باهتمام بالغ، أوضاع أستاذات وأساتذة التعليم الثانوي التأهيلي بالإقليم، العاملين بالسلكين الإعدادي والتأهيلي، وما يتحملونه من مهام تتزايد سنة بعد أخرى: إعداد التلاميذ للامتحانات الإشهادية، والتقويم والتصحيح، والحراسة، والتأطير، ومواكبة التلاميذ نحو التعليم العالي. وهي أعباء لا يقابلها إلى اليوم إنصاف مادي ولا اعتراف مهني في مستوى ما يقدمونه للمدرسة العمومية. وانسجاما مع ما عبّرت عنه فروع الجامعة الحرة للتعليم في عدد من الأقاليم، يعلن المكتب الإقليمي تبنيه الكامل للملف المطلبي لهذه الفئة، ويطالب وزارة التربية الوطنية بالاستجابة العاجلة للمطالب التالية: 1. تعويض تكميلي منصف: الرفع من التعويض التكميلي الخاص بإطار أستاذ التعليم الثانوي التأهيلي بما لا يقل عن 3000 درهم، بما يتناسب مع حجم مهامه ومسؤولياته. 2. درجة جديدة للترقي: إحداث درجة جديدة بعد الدرجة الممتازة، تفتح آفاقا جديدة للترقي المادي والإداري وتضع حدا لانسداد الأفق المهني. 3. مراجعة الأرقام الاستدلالية: الرفع من قيمة التعويض عن كل رتبة بما لا يقل عن 500 درهم، ومن قيمة الرتبة 6 في كل درجة بما لا يقل عن 5000 درهم. 4. منحة الشهر الثالث عشر: إقرار منحة سنوية تعادل أجرة شهر إضافي، كما هو معمول به في عدد من القطاعات الأخرى. 5. تخفيف ساعات العمل: تقليص الحصة الأسبوعية من 21 إلى 16 ساعة، وتوحيد ساعات عمل أساتذة هذا الإطار أيا كان السلك الذي يدرّسون فيه، مراعاة لوقت التحضير والتصحيح والتتبع. 6. حقوق كاملة في السلك الإعدادي: تمكين أساتذة الثانوي التأهيلي العاملين بالسلك الإعدادي من كل حقوق إطارهم وامتيازاته المادية والتربوية، دون أي انتقاص بسبب مقر العمل. 7. مباريات التبريز: فتح مباريات التبريز في المواد التي ما تزال محرومة منها، ومنها علوم الحياة والأرض، أسوة بباقي التخصصات، مع تمكين الأساتذة من التحضير لها. 8. تعويض المهام الإضافية: إقرار تعويضات مجزية وعادلة عن الامتحانات الإشهادية والحراسة والتصحيح والتأطير، مع تحديد دقيق لهذه المهام. 9. إنهاء التمييز في الوضعيات: الإدماج الفعلي والنهائي للأساتذة الذين فُرض عليهم التعاقد في أسلاك الوظيفة العمومية، ورصد أجورهم في الميزانية العامة للدولة، وإنهاء كل أشكال التمييز في وضعيتهم الإدارية والمالية. 10. تقاعد كريم: مراجعة منظومة التقاعد بما يضمن معاشا كريما ومنصفا، والعودة بسن الإحالة على التقاعد إلى 60 سنة، مع تيسير شروط التقاعد النسبي وضمان الحق فيه.\nيدعو المكتب الإقليمي أستاذات وأساتذة التعليم الثانوي التأهيلي بإقليم تاونات إلى الالتفاف حول إطارهم النقابي، الجامعة الحرة للتعليم، دفاعا عن كرامتهم وانتزاعا لحقوقهم المشروعة."},
    {th:'assets/thumbs/حول مخرجات اجتماع اللجنة التقنية المشتركة - 18 دجنبر 2026 - مصغرة.jpg',id:'u1218',img:'docs/حول مخرجات اجتماع اللجنة التقنية المشتركة - 18 دجنبر 2026.jpg',slides:12,all:'docs/حول مخرجات اجتماع اللجنة التقنية المشتركة - 18 دجنبر 2026 - كل الصور.pdf',t:'b',no:'UGTM',file:'docs/حول مخرجات اجتماع اللجنة التقنية المشتركة - 18 دجنبر 2026.pdf',d:'2026-12-18',ar:"حول مخرجات اجتماع اللجنة التقنية المشتركة",fr:"Résultats de la réunion de la commission technique mixte",sar:"لقاء 18 دجنبر 2026 بالرباط بين النقابات الخمس الأكثر تمثيلية والكاتب العام للوزارة: مرسوم أجرأة التعويض التكميلي، صرف تعويض التعليم الأولي، لقاء المبرزين الاثنين المقبل، إعلان نتائج المادة 37 للدكاترة، رفع العقوبات، والحركة الانتقالية الصحية.",sfr:"Réunion du 18/12/2026 à Rabat entre les cinq syndicats les plus représentatifs et le secrétaire général du ministère : décret de l'indemnité complémentaire, indemnité du préscolaire, rencontre sur le statut des agrégés lundi prochain, résultats de l'article 37 (docteurs), levée des sanctions et mouvement pour raisons de santé.",place:"الرباط في 18 دجنبر 2026",intro:["انعقد يوم الجمعة 18 دجنبر 2026، بمركز التكوينات والملتقيات الوطنية بالرباط، لقاء بين النقابات التعليمية الخمس الأكثر تمثيلية ووزارة التربية الوطنية، ممثلة بالسيد الكاتب العام للوزارة، والسيد مدير الشؤون القانونية والمنازعات، والمكلف بمديرية الموارد البشرية، ورؤساء الأقسام.", "وتمحورت أشغال اللقاء حول: إخبارات حول مخرجات اللجنة العليا، وتحديد اللجان الموضوعاتية، وتحديد جدول أعمال محدد. وجاءت الإخبارات كما يلي:"],items:[["التعليم الأولي", "تم الشروع في اتخاذ الترتيبات اللازمة لصرف التعويض المتفق عليه باللجنة العليا، والشروع في الإجراءات اللازمة لتحسين وتطوير نموذج التعليم الأولي."], ["التعويض التكميلي", "تم إعداد مشروع مرسوم أجرأة التعويض التكميلي."], ["تعويض المناطق الصعبة والنائية", "تم تحسين القرار المشترك بين وزارة التربية الوطنية ووزارة المالية، بسبب تغيير التسميات الجديدة."], ["النظام الأساسي للمبرزين", "تمت برمجة اللقاء المشترك يوم أمس، وتعذر حضور ممثلي وزارة المالية، فبُرمج اللقاء يوم الاثنين المقبل."], ["المادة 37 المتعلقة بالدكاترة", "تم الشروع في إعلان النتائج بعد حصرها ومراجعتها."], ["مشروع تقييم مؤسسات الريادة", "تم تكليف لجنة لإعداد الترتيبات والعمليات المتعلقة بالتقييم."], ["مأسسة الحوار القطاعي", "فيما يتعلق بالمذكرة 103، تم إعداد رسالة للتوقيع من طرف السيد الوزير لتفعيل هذه المذكرة."], ["تمثيلية النقابات بالمجالس الإدارية للأكاديميات", "سيُعقد لقاء مع النقابات للبحث في الكيفية."], ["العقوبات", "إعداد مراسلة إلى الأكاديميات لرفع هذه العقوبات."], ["انتخابات اللجان الثنائية", "في انتظار صدور المرسوم المتعلق بها، وسيُعقد بعد ذلك لقاء مع النقابات في إطار الشفافية."], ["الحركة الانتقالية الصحية", "تم توقيع الرسالة وإصدارها للتنفيذ."], ["اللجان الموضوعاتية", "بعد ذلك تمت مناقشة اللجان الموضوعاتية الأساسية لمعالجة المواضيع ذات الطابع الاستعجالي والالتزامات السابقة، وتنزيل ما تبقى من النصوص التنظيمية اللازمة."]]},
    {th:'assets/thumbs/معايير التعويض عن العمل بالمناطق النائية والصعبة - مصغرة.jpg',id:'k1213',img:'docs/معايير التعويض عن العمل بالمناطق النائية والصعبة.jpg',slides:6,slideLabel:'المعيار',all:'docs/معايير التعويض عن العمل بالمناطق النائية والصعبة - كل الصور.pdf',t:'k',no:'تاونات',file:'docs/معايير التعويض عن العمل بالمناطق النائية والصعبة.pdf',d:'2026-12-13',ar:"معايير التعويض عن العمل بالمناطق النائية والصعبة: ثلاثة معايير وأوزانها",fr:"Indemnité des zones éloignées et difficiles : les trois critères et leur poids",sar:"ولوج الطريق المعبدة 45%، والبعد عن أقرب مدينة 35%، والارتفاع عن سطح البحر 20%: معايير صادقت عليها اللجنة التقنية مع النقابات الخمس الأكثر تمثيلية. 5000 درهم سنويا ابتداء من يناير 2027، لنحو 60 ألف مستفيد.",sfr:"Accès à une route goudronnée 45 %, distance de la ville la plus proche 35 %, altitude 20 % : critères validés par la commission technique avec les cinq syndicats les plus représentatifs. 5 000 DH par an à partir de janvier 2027, pour environ 60 000 bénéficiaires.",place:"تاونات في 13 دجنبر 2026",txt:"يضع المكتب الإقليمي بتاونات بين أيدي نساء ورجال التعليم المعايير التي صادقت عليها اللجنة التقنية للحوار الاجتماعي القطاعي بوزارة التربية الوطنية، بتوافق مع النقابات التعليمية الخمس الأكثر تمثيلية، لتحديد المؤسسات التي يستفيد العاملون بها من التعويض عن العمل بالمناطق النائية والصعبة. ويأخذ كل معيار نسبة محددة من التنقيط النهائي للمؤسسة. يتابع المكتب الإقليمي هذا الملف عن قرب، لما له من أهمية بالنسبة للعاملين بالمؤسسات النائية في إقليم تاونات. 1. ولوج الطريق المعبدة: وزنه 45 في المائة، ويُحتسب بالمدة التي يستغرقها التنقل بين المؤسسة التعليمية وأقرب طريق معبدة. وهو المعيار الأثقل وزنا. 2. البعد عن أقرب مدينة: وزنه 35 في المائة، ويُحتسب بالمسافة الجغرافية التي تفصل المؤسسة عن أقرب مركز حضري. 3. الارتفاع عن سطح البحر: وزنه 20 في المائة، ويراعي وعورة التضاريس وارتفاع الموقع الذي توجد فيه المؤسسة. 4. المبلغ وموعد الصرف: 5000 درهم سنويا لكل مستفيد، يبدأ صرفها ابتداء من فاتح يناير 2027، وتُحتسب ابتداء من الموسم الدراسي 2024-2025، حسب بلاغ الوزارة عن اجتماع 11 دجنبر 2026. 5. عدد المستفيدين: يُرتقب أن يستفيد من هذا التعويض نحو 60 ألفا من نساء ورجال التعليم العاملين بالمؤسسات المصنفة. 6. تحديد المؤسسات المعنية: حُددت مواقع المؤسسات بالاعتماد على مكتب دراسات وصور الأقمار الصناعية، وتُضبط اللائحة بقرار مشترك بين وزارتي التربية الوطنية والاقتصاد والمالية، مع هامش للتصحيح والتعديل."},
    {th:'assets/thumbs/مخرجات لقاء الجمعة 11 دجنبر 2026 مع وزير التربية الوطنية - مصغرة.jpg',id:'k1211',img:'docs/مخرجات لقاء الجمعة 11 دجنبر 2026 مع وزير التربية الوطنية.jpg',slides:11,all:'docs/مخرجات لقاء الجمعة 11 دجنبر 2026 مع وزير التربية الوطنية - كل الصور.pdf',t:'k',no:'تاونات',file:'docs/مخرجات لقاء الجمعة 11 دجنبر 2026 مع وزير التربية الوطنية.pdf',d:'2026-12-11',ar:"مخرجات لقاء الجمعة 11 دجنبر 2026 مع وزير التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل",fr:"Résultats de la rencontre du vendredi 11 décembre 2026 avec le ministre de l'Éducation nationale",sar:"تعويض تكميلي قدره 500 درهم لفئات جديدة وصرف التعويض عن المناطق النائية والصعبة ابتداء من يناير 2027، وزيادة شهرية بـ500 درهم لمربيات ومربي التعليم الأولي، واستكمال الترقيات، و1800 منصب للدكاترة، وإلغاء عقوبات الحراك التعليمي.",sfr:"Indemnité complémentaire de 500 DH étendue à de nouvelles catégories et indemnité des zones éloignées et difficiles à partir de janvier 2027 ; hausse mensuelle de 500 DH pour les éducatrices et éducateurs du préscolaire ; finalisation des promotions ; 1 800 postes pour les docteurs ; annulation des sanctions liées au mouvement éducatif.",place:"تاونات في 11 دجنبر 2026",txt:"نضع بين أيدي نساء ورجال التعليم أبرز ما أسفر عنه لقاء يوم الجمعة 11 دجنبر 2026 مع السيد وزير التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل، وتهم المستحقات المالية ووضعية عدد من الفئات وملفات تنظيم العمل: 1. التعويض التكميلي: 500 درهم: يُعمَّم ابتداء من فاتح يناير 2027 ليشمل أساتذة الابتدائي والإعدادي، والمختصين التربويين والاجتماعيين، والمساعدين التربويين، ومتصرفي التربية الوطنية، وأساتذة الثانوي التأهيلي الذين لا يعملون بالثانويات التأهيلية. 2. التعويض عن المناطق النائية والصعبة: يبدأ صرفه في فاتح يناير 2027، ويُحتسب ابتداء من الموسم الدراسي 2024-2025. 3. التعليم الأولي: زيادة شهرية قدرها 500 درهم لمربيات ومربي التعليم الأولي والمشرفات والمشرفين عليه ابتداء من فاتح يناير 2027، مع اشتغال الوزارة على تصور لحل نهائي لهذا الملف. 4. الترقيات: الشروع في استكمال جميع الترقيات. 5. النظام الأساسي: إتمام تفعيل مقتضيات النظام الأساسي ومراجعة بعض مواده داخل لجنة خاصة. 6. ملف الدكاترة: استكمال 1800 منصب لفائدة الدكاترة، والبت في الحالات المتبقية وعددها 4200 داخل لجنة موضوعاتية تُحدَث لهذا الغرض، مع تنظيم مباراة ثالثة وفتح حوار مع النقابات حول إمكانيات التوظيف خارج المراكز الجهوية. 7. النظام الأساسي للمبرزين: يُعرض المشروع على القطاعات الحكومية المعنية قصد الحسم فيه خلال الأسبوع المقبل، على أن يُفعَّل بمجرد التوصل بجواب وزارة المالية. 8. الزمن الدراسي وساعات العمل: تقدم اللجنة الدائمة للمناهج والبرامج، في أجل ثلاثة أشهر، تصورا شاملا لتخفيف الزمن الدراسي وضبط الإيقاعات الزمنية وتحديد ساعات العمل. 9. عقوبات الحراك التعليمي: إلغاء جميع العقوبات التأديبية المتخذة في حق نساء ورجال التعليم على خلفية مشاركتهم في الحراك التعليمي ومحوها، مع رفع كل ما ترتب عنها من آثار إدارية. 10. تعويضات موظفي الإدارة: طُرح مطلب الرفع من التعويضات الممنوحة لرؤساء المصالح والأقسام ولموظفات وموظفي المديريات الإقليمية والأكاديميات الجهوية والمصالح المركزية، والتزم السيد الوزير بدراسته بجدية. 11. مدارس الريادة: تقييم مشروع مدارس الريادة بإشراك النقابات التعليمية."},
    {th:'assets/thumbs/بلاغ حول تأسيس المكاتب الإقليمية الفئوية - مصغرة.jpg',id:'b1209',img:'docs/بلاغ حول تأسيس المكاتب الإقليمية الفئوية.jpg',t:'b',no:'تاونات',file:'docs/بلاغ حول تأسيس المكاتب الإقليمية الفئوية.pdf',d:'2026-12-09',ar:"بلاغ حول تأسيس المكاتب الإقليمية الفئوية",fr:"Communiqué sur la création des bureaux provinciaux catégoriels",sar:"بناءً على توصيات اللجنة الجهوية، تقرّر تأسيس المكاتب الإقليمية الفئوية قبل نهاية شهر يناير 2027، مع دعوة كل المناضلات والمناضلين إلى التعبئة لإنجاح هذه المحطات النضالية.",sfr:"Suite aux recommandations de la commission régionale, il a été décidé de créer les bureaux provinciaux catégoriels avant fin janvier 2027 ; appel à la mobilisation de tous les militants.",place:"تاونات في 09 دجنبر 2026",txt:"بناءً على توصيات اللجنة الجهوية للجامعة الحرة للتعليم، يسرّني أن أخبركم أنه تقرّر تأسيس المكاتب الإقليمية الفئوية قبل نهاية شهر يناير 2027.\nفالمرجو من كل المناضلات والمناضلين التعبئة من أجل إنجاح هذه المحطات النضالية الهامة. تحية نضالية للجميع.\nالكاتب الإقليمي: د. محمد كنوني."},
    {th:'assets/thumbs/تأسيس المكتب المحلي للجامعة الحرة للتعليم بتمزكانة - مصغرة.jpg',id:'k1115',img:'docs/تأسيس المكتب المحلي للجامعة الحرة للتعليم بتمزكانة.jpg',t:'k',no:'تمزكانة',file:'docs/تأسيس المكتب المحلي للجامعة الحرة للتعليم بتمزكانة.pdf',d:'2026-11-15',ar:"تأسيس المكتب المحلي للجامعة الحرة للتعليم بتمزكانة",fr:"Création du bureau local de la FAE à Timezgana",sar:"جمع عام تأسيسي يوم 15 نونبر 2026 بإشراف المكتب الإقليمي، أسفر عن انتخاب المكتب المحلي بتمزكانة، والكاتب المحلي: عماد التوزاني.",sfr:"Assemblée constitutive du 15/11/2026, supervisée par le bureau provincial : élection du bureau local de Timezgana (secrétaire local : Imad Touzani).",place:'تمزكانة في 15 نونبر 2026',intro:["في إطار استكمال تجديد وتأسيس الهياكل التنظيمية المحلية، أشرف المكتب الإقليمي للجامعة الحرة للتعليم بتاونات، يوم الأحد 15 نونبر 2026، على أشغال الجمع العام المحلي التأسيسي للمكتب المحلي بتمزكانة، بحضور السيد الكاتب الإقليمي للجامعة الحرة للتعليم، الدكتور محمد كنوني، والنائب البرلماني عن حزب الاستقلال الحاج المفضل الطاهري، وثلة من المناضلات والمناضلين.", "وقد أسفرت أشغال الجمع العام عن انتخاب المكتب المحلي، الذي جاءت تشكيلته على النحو التالي:", "ويأتي هذا الاستحقاق التنظيمي في سياق الدينامية التنظيمية التي تشهدها الجامعة الحرة للتعليم على المستوى الإقليمي، والرامية إلى تعزيز هياكلها التنظيمية وتقوية حضورها النقابي محليا، بما يسهم في توحيد الجهود وتكثيف العمل النضالي دفاعا عن قضايا الشغيلة التعليمية وصونا لحقوقها ومكتسباتها.", "وعلى إثر ذلك، تتقدم الجامعة الحرة للتعليم بتاونات بأحر التهاني لكافة أعضاء المكتب المحلي المنتخب، متمنية لهم كامل التوفيق والسداد في مهامهم النضالية والتنظيمية."],items:[["الكاتب المحلي", "عماد التوزاني (نائبه: أحمد بناية)"], ["أمين المال", "يوسف الإدريسي البوزيدي (نائبه: عدنان المحمودي)"], ["المقرر", "حمزة بناني (نائبه: طارق صهيب)"], ["المستشارون", "نور الدين أجانا، عماد بورواكة، سليم فلاح"]]},
    {th:'assets/thumbs/بيان ونداء حول ظروف اشتغال نساء ورجال التعليم بمؤسسات الريادة - مصغرة.jpg',id:'y1204',img:'docs/بيان ونداء حول ظروف اشتغال نساء ورجال التعليم بمؤسسات الريادة.jpg',t:'y',no:'تاونات',file:'docs/بيان ونداء حول ظروف اشتغال نساء ورجال التعليم بمؤسسات الريادة.pdf',d:'2026-12-04',ar:"بيان ونداء حول ظروف اشتغال نساء ورجال التعليم بمؤسسات الريادة",fr:"Déclaration et appel sur les conditions de travail dans les établissements pionniers",sar:"الضغط المهني والانعكاسات الصحية على أساتذة مؤسسات الريادة، ومطالبة الجهات الوصية بتخفيف المهام وإقرار تعويض منصف.",sfr:"Pression professionnelle et effets sur la santé des enseignants des établissements pionniers ; appel à alléger les tâches et à une indemnisation équitable.",place:"تاونات في 04 دجنبر 2026",txt:"يتابع المكتب الإقليمي للجامعة الحرة للتعليم بتاونات، باهتمام وانشغال، الأوضاع المهنية والصحية لنساء ورجال التعليم العاملين بمؤسسات الريادة، وما نقله إليه عدد منهم من معاناة متزايدة. وإذ يثمّن المكتب انخراطهم الجاد والمسؤول في إنجاح هذا الورش التربوي، فإنه يسجل ما يلي:\n- ضغط مهني متواصل بسبب كثافة المهام (تحضير، تكييف للموارد، تصحيح للروائز، تتبّع للمعطيات) يمتد إلى ما بعد ساعات العمل.\n- انعكاسات مقلقة على الصحة الجسدية والنفسية لعدد من الأساتذة، وعلى حياتهم الأسرية.\n- غياب أي تحفيز أو تعويض يوازي حجم المجهود الإضافي المبذول.\n## وعليه، فإن المكتب الإقليمي للجامعة الحرة للتعليم بتاونات:\n1. يحيّي أساتذة مؤسسات الريادة على تفانيهم وروح المسؤولية رغم صعوبة الظروف.\n2. يدعو الجهات الوصية إلى الإنصات لانشغالاتهم وتخفيف حجم المهام والوثائق المطلوبة.\n3. يطالب بإقرار تعويض منصف يوازي الأعباء الإضافية التي يتحمّلها العاملون بها.\n4. يلحّ على العناية بالصحة الجسدية والنفسية للأطر التربوية وتوفير المواكبة اللازمة.\n5. يؤكد استعداده للحوار البنّاء بما يخدم مصلحة التلميذ ويصون كرامة الأستاذ.\nوفي الختام، يؤكد المكتب أن نجاح أي إصلاح تربوي رهين بتحفيز الأستاذ وصون صحته وكرامته، باعتباره حجر الزاوية في النهوض بالمدرسة العمومية."},
    {th:'assets/thumbs/بيان تضامني مع الأستاذ م. الأزرق - مصغرة.jpg',id:'y1203',img:'docs/بيان تضامني مع الأستاذ م. الأزرق.jpg',t:'y',no:'تاونات',file:'docs/بيان تضامني مع الأستاذ م. الأزرق.pdf',d:'2026-12-03',ar:"بيان تضامني مع الأستاذ م. الأزرق",fr:"Déclaration de solidarité avec M. Lazrak",sar:"تضامن المكتب الإقليمي مع الأستاذ م. الأزرق، الحارس العام بثانوية عين عائشة التأهيلية، إثر الاعتداء عليه يوم 03 دجنبر 2026، ورفض أي مساس بحرمة العاملين بقطاع التربية.",sfr:"Solidarité du bureau provincial avec M. Lazrak, surveillant général au lycée Ain Aicha, agressé le 03/12/2026 ; refus de toute atteinte aux personnels de l'éducation.",place:"تاونات في 03 دجنبر 2026",txt:"بكثير من الغضب والاستنكار، تابع المكتب الإقليمي للجامعة الحرة للتعليم بتاونات ما شهدته ثانوية عين عائشة التأهيلية من اعتداء على أحد أطرها الإدارية، الأستاذ م. الأزرق، ويسجل في هذا الصدد ما يلي:\n- تعرّض الأستاذ م. الأزرق، الحارس العام بثانوية عين عائشة التأهيلية، لاعتداء على يد أحد التلاميذ مساء الخميس 03 دجنبر 2026.\n- سلوك دخيل على مدرستنا يضرب رسالتها التربوية في العمق، وينال من كرامة من نذروا أنفسهم لتربية الأجيال.\n- تكرار مثل هذه الحوادث لم يعد أمرًا معزولًا، بل صار ناقوس خطر يستوجب وقفة جادة من الجميع.\n## وأمام هذا الوضع، فإن المكتب الإقليمي للجامعة الحرة للتعليم بتاونات:\n1. يقف إلى جانب الأستاذ م. الأزرق ويؤازره في هذه المحنة، راجيًا له تمام الصحة والعافية.\n2. يرفض رفضًا قاطعًا أي مساس بالحرمة الجسدية أو المعنوية للعاملين بقطاع التربية.\n3. يطالب المديرية الإقليمية والسلطات المختصة بالتعامل الحازم مع هذا الملف وإنصاف المتضرر.\n4. يدعو إلى تدابير وقائية ملموسة تضمن أمن المؤسسات التعليمية ومحيطها.\n5. يحث الأسر وجمعيات الآباء وكل الفاعلين على ترسيخ ثقافة الاحترام ونبذ العنف في الوسط المدرسي.\nوفي الختام، يؤكد المكتب الإقليمي أن صون كرامة الأستاذ صونٌ لكرامة المدرسة العمومية برمّتها، وأن أمن العاملين بها واجب لا يحتمل الانتظار."},
    {th:'assets/thumbs/حول مستجدات اجتماع اللجنة التقنية مع وزارة التربية الوطنية - مصغرة.jpg',id:'u1207',img:'docs/حول مستجدات اجتماع اللجنة التقنية مع وزارة التربية الوطنية.jpg',t:'b',no:'UGTM',file:'docs/حول مستجدات اجتماع اللجنة التقنية مع وزارة التربية الوطنية.pdf',d:'2026-12-07',ar:"حول مستجدات اجتماع اللجنة التقنية مع وزارة التربية الوطنية",fr:"Point sur la réunion de la commission technique avec le ministère de l'Éducation nationale",sar:"اجتماع 07 دجنبر 2026 بالرباط بحضور الكاتب العام للوزارة: 17 ملفا، منها النظام الأساسي لهيئة المبرزين، ساعات العمل، مدارس الريادة، المباريات الداخلية، ملف الدكاترة والترقيات.",sfr:"Réunion du 07/12/2026 à Rabat avec le secrétaire général du ministère : 17 dossiers, dont le statut des agrégés, les horaires de travail, les écoles pionnières, les concours internes, le dossier des docteurs et les promotions.",place:"الرباط في 07 دجنبر 2026",intro:["انعقد يوم الاثنين 07 دجنبر 2026، بمركز الملتقيات والتكوينات بالرباط، اجتماع اللجنة التقنية مع ممثلي وزارة التربية الوطنية، بحضور السيد الكاتب العام للوزارة، والسيد مدير مديرية الشؤون القانونية والمنازعات، والسيد مدير مديرية الموارد البشرية، إلى جانب عدد من أطر الوزارة.", "وقد خصص هذا الاجتماع لتدارس ومتابعة عدد من الملفات المطلبية والقضايا العالقة، والوقوف على مستجدات معالجتها، حيث تم تقديم التوضيحات والمعطيات التالية:"],items:[["النظام الأساسي لهيئة المبرزين", "تم تحديد التكلفة المالية الخاصة بهذا الملف ورفعها إلى السيد الوزير. وقد أكد السيد الكاتب العام للوزارة أن صدور نظام أساسي خاص بهذه الهيئة التزام لا رجعة فيه."], ["التعويضات لهيئة المبرزين", "تم الانتهاء من احتساب التكلفة المالية الخاصة بهذا التعويض، ورفعها إلى السيد وزير التربية الوطنية من أجل عرضها على باقي المتدخلين."], ["تحديد ساعات العمل", "ستقدم اللجنة الدائمة المكلفة بهذا الملف تقريرها خلال شهر يناير المقبل."], ["تعميم مدارس الريادة", "لم يتم اتخاذ القرار النهائي بشأن التعميم بعد، رغم صدور المذكرة رقم 22 بتاريخ 02 دجنبر 2026 بإعمالها، فهي بيد السيد الوزير."], ["المباريات المهنية الداخلية", "سيتم الإعلان عن المباريات الداخلية المرتبطة بالمادة 45، وممارسي أطر التربية والتوجيه والتخطيط والتفتيش، وقد أوضح ممثلو الوزارة أن تأخر الإعلان عنها كان مرتبطا بضرورة استكمال مباريات التوظيفات الجديدة."], ["الهيكلة الجديدة للأكاديميات والمديريات الإقليمية", "يرتقب إرساء الهيكلة الجديدة خلال الأشهر المقبلة."], ["التأشير على الوضعيات الإدارية للمبرزين والمستبرزين في إطار التوظيفات الجديدة", "تمت إثارة موضوع التأشير على الوضعيات الإدارية للمبرزين والمستبرزين المعنيين بالتوظيفات الجديدة، والتأكيد على ضرورة تسوية وضعياتهم الإدارية واستكمال الإجراءات المرتبطة بها."], ["ضحايا الترقيات من المتصرفين التربويين", "سيتم عرض مشروع الرسالة المتعلقة بهذا الملف على النقابات في القريب العاجل، قبل إحالتها على رئاسة الحكومة."], ["الأعباء الإضافية لأطر الإدارة التربوية", "تم التأكيد على ضرورة العودة إلى محضر الاتفاق والعمل على استكمال مسطرة توقيعه بما يضمن معالجة مؤسساتية لها."], ["شروط وكيفيات شغل مناصب الإدارة التربوية", "التزم السيد الكاتب العام للوزارة بتوجيه رسالة في شأن تطبيق مقتضيات القرار بشأن شروط وكيفيات شغل مناصب الإدارة التربوية بما يوضح سبل تفعيل مقتضياته وضمان تنزيلها."], ["ملف الدكاترة", "تم التأكيد على ضرورة التجاوب مع الطعون المرتبطة بالملف، كما شددنا على التأكيد على الحركة الانتقالية، وضرورة التسوية الشاملة لهذا الملف عبر حلول دون المس بالحقوق."], ["تعديل مواد النظام الأساسي", "سيتم رفع ورش تعديل مواد النظام الأساسي إلى اللجنة العليا من أجل التداول واتخاذ القرارات اللازمة بشأنه."], ["وضعية أساتذة الوحدات التابعة لمدرسة كم", "بلغ عدد المعنيين بهذا الملف 2133 حالة. وقد تم عقد اجتماع بمقر الأمانة العامة للحكومة بتاريخ 25 نونبر 2025، بحضور ممثل النظام الجماعي لمنح رواتب التقاعد ودراسة وضعيتهم ومنحهم."], ["وضعية أساتذة سد الخصاص", "بلغ عدد المعنيين 821 حالة. وقد تم توجيه رسالة من طرف الوزارة إلى النظام الجماعي لمنح رواتب التقاعد تحت عدد 2522 بتاريخ 02 دجنبر 2025، بشأن احتساب الخدمات السابقة لصالح موظفي الوزارة، ومن ضمنهم أساتذة سد الخصاص وأساتذة الوحدات التابعة لمدرسة كم."], ["وضعية منشطي التربية غير النظامية ومحاربة الأمية والتعليم الأولي", "وصل العدد الإجمالي لهذه الفئات 2366 حالة. وقد تمت معالجة وضعية منشطي التربية غير النظامية ومحاربة الأمية والتعليم الأولي، وعددهم 1515، حيث تم إخبارنا بأن القرارات المتخذة تشمل هذه الفئات، وتم الاتفاق على منح رواتب التقاعد ضمن النظام الجماعي لمنح رواتب التقاعد، والاستمرار في معالجة هذا الملف."], ["الترقيات", "ستتم برمجة معالجة الترقية برسم سنة 2025 قريبا، على أن يتم الإعلان عن ترتيبات ترقية سنة 2026 مباشرة بعد صدور نتائج سنة 2025."], ["ضبط التراسل الإداري بشأن مؤسسات الريادة", "تم الالتزام بمراسلة جميع المصالح المركزية والجهوية والإقليمية والمؤسسات والوحدات المدرسية بشأن المراسلات خارج إطار العمل الرسمي، وتوجيه مراسلات رسمية إلى المصالح المختصة، ووضع آليات لتفعيل قنوات التواصل الرسمية والمؤسساتية، وضمان الحق في الولوج والتواصل والاتصال، والمساواة الإدارية، وحماية الحق في الحياة الخاصة."]]},
    {"th": "assets/thumbs/بيان تضامني مع الأساتذة حاملي الشهادات - مصغرة.jpg", "id": "y1119", "img": "docs/بيان تضامني مع الأساتذة حاملي الشهادات.jpg", "t": "y", "no": "تاونات", "file": "docs/بيان تضامني مع الأساتذة حاملي الشهادات.pdf", "d": "2026-11-19", "ar": "بيان تضامني مع الأساتذة حاملي الشهادات", "fr": "Déclaration de solidarité avec les enseignants titulaires de diplômes", "sar": "تضامن المكتب الإقليمي مع الأساتذة حاملي الشهادات ومساندته لمطالبهم المشروعة، بمناسبة محطتهم الوطنية ليوم 22 نونبر 2026، والدعوة إلى معالجة جادة ومسؤولة لهذا الملف عبر الحوار.", "sfr": "Solidarité du bureau provincial avec les enseignants titulaires de diplômes et soutien à leurs revendications légitimes, à l'occasion de leur journée nationale du 22/11/2026 ; appel à traiter ce dossier par le dialogue.", "place": "تاونات في 19 نونبر 2026", "txt": "تحية نضالية عالية لكل شريفات وشرفاء الشغيلة التعليمية.\nانطلاقًا من المبادئ النقابية التي تؤطر عمل الجامعة الحرة للتعليم، والمرتكزة على التضامن والتآزر والدفاع عن الحقوق والمطالب المشروعة لنساء ورجال التعليم، وإيمانًا منا بأن وحدة الصف التعليمي تشكل ركيزة أساسية لتحقيق الإنصاف وصون الكرامة، يسجل المكتب الإقليمي للجامعة الحرة للتعليم بتاونات ما يلي:\n- يتابع المكتب الإقليمي باهتمام المحطة النضالية الوطنية التي يعتزم الأساتذة حاملو الشهادات تنظيمها يوم 22 نونبر 2026.\n- يعتبر أن الاعتراف بالشهادات الجامعية المحصّل عليها أثناء الخدمة إنصافٌ لمجهود علمي ومهني بذله أصحابها، ورافعةٌ لجودة المنظومة التربوية برمتها.\n## وعليه، فإن المكتب الإقليمي للجامعة الحرة للتعليم بتاونات:\n1. يعلن تضامنه المبدئي مع الأساتذة حاملي الشهادات، ومساندته لمساعيهم المشروعة الرامية إلى تحقيق مطالبهم.\n2. يؤكد ضرورة التعاطي الجاد والمسؤول مع هذا الملف، بما يكفل إنصاف هذه الفئة والاستجابة لمطالبها العادلة دون تأخير.\n3. يدعو إلى اعتماد الحوار البنّاء سبيلًا لإيجاد حلول منصفة ودائمة لهذا الملف.\n4. يدعو مختلف مكونات الشغيلة التعليمية إلى ترسيخ قيم التضامن النقابي وتوحيد الجهود دعمًا لهذه المطالب المشروعة، باعتبارها جزءًا من الدفاع عن المدرسة العمومية وكرامة نساء ورجال التعليم.\nوفي الختام، تجدد الجامعة الحرة للتعليم بتاونات التزامها الثابت بالدفاع عن الحقوق والمكتسبات، ومساندة مختلف المبادرات الرامية إلى تحقيق الإنصاف والعدالة وصون كرامة الشغيلة التعليمية."},
    {"th": "assets/thumbs/سلسلة لقاءات تأطيرية وتكوينية لفائدة الأستاذات والأساتذة - مصغرة.jpg", "id": "k1120", "img": "docs/سلسلة لقاءات تأطيرية وتكوينية لفائدة الأستاذات والأساتذة.jpg", "t": "k", "no": "تاونات", "file": "docs/سلسلة لقاءات تأطيرية وتكوينية لفائدة الأستاذات والأساتذة.pdf", "d": "2026-11-20", "ar": "سلسلة لقاءات تأطيرية وتكوينية لفائدة الأستاذات والأساتذة", "fr": "Série de rencontres d'encadrement et de formation au profit des enseignantes et enseignants", "sar": "يستعد المكتب الإقليمي، بإشراف الكاتب الإقليمي الدكتور محمد كنوني، لتنظيم سلسلة لقاءات تأطيرية وتكوينية لفائدة الأستاذات والأساتذة، ولا سيما المنخرطين الجدد، لتعزيز الوعي النقابي وثقافة الحوار والتضامن.", "sfr": "Le bureau provincial, sous la supervision du secrétaire provincial Dr Mohamed Guennouni, prépare une série de rencontres d'encadrement et de formation pour les enseignants, notamment les nouveaux adhérents.", "place": "تاونات في 20 نونبر 2026", "txt": "في إطار حرص الجامعة الحرة للتعليم بتاونات على تعزيز التواصل والتأطير النقابي، وتفعيلًا للمبادرة التي أطلقها المكتب الإقليمي منذ أكتوبر 2026 بإشراف الكاتب الإقليمي الدكتور محمد كنوني، يخبر المكتب الإقليمي كافة نساء ورجال التعليم بأنه يستعد لتنظيم سلسلة من اللقاءات التأطيرية والتكوينية لفائدة الأستاذات والأساتذة، ولا سيما المنخرطات والمنخرطين الجدد.\nتندرج هذه المبادرة في إطار رؤية تروم تعزيز الوعي النقابي، وترسيخ ثقافة الحوار والتضامن، وتطوير الكفاءات والقدرات التنظيمية والترافعية. وتهدف إلى تقاسم الخبرات والتجارب، والتحسيس بأهمية العمل النقابي ودوره في الدفاع عن الحقوق والمطالب المشروعة للشغيلة التعليمية.\n## أهداف اللقاءات\n1. تعزيز الوعي النقابي لدى نساء ورجال التعليم.\n2. ترسيخ ثقافة الحوار والتضامن داخل الوسط التعليمي.\n3. تطوير الكفاءات والقدرات التنظيمية والترافعية.\n4. تقوية روح المسؤولية والانخراط الفاعل في العمل النقابي، بما يخدم قضايا نساء ورجال التعليم ويسهم في النهوض بالمدرسة العمومية.\nوسيُعلَن عن مواعيد هذه اللقاءات وأماكن انعقادها في حينه. فبناء نقابة قوية يبدأ بالتأطير والتكوين، وصناعة قيادات المستقبل مسؤولية اليوم."},
    {"th": "assets/thumbs/بلاغ حول اللقاء التواصلي لوفد الاتحاد العام للشغالين بالمغرب مع السيدة رئيسة الحكومة - مصغرة.jpg", "id": "u1124", "img": "docs/بلاغ حول اللقاء التواصلي لوفد الاتحاد العام للشغالين بالمغرب مع السيدة رئيسة الحكومة.jpg", "t": "b", "no": "UGTM", "file": "docs/بلاغ حول اللقاء التواصلي لوفد الاتحاد العام للشغالين بالمغرب مع السيدة رئيسة الحكومة.pdf", "d": "2026-11-24", "ar": "بلاغ حول اللقاء التواصلي لوفد الاتحاد العام للشغالين بالمغرب مع السيدة رئيسة الحكومة", "fr": "Communiqué sur la rencontre de la délégation de l'UGTM avec la Cheffe du gouvernement", "sar": "لقاء 24 نونبر 2026 بين وفد الاتحاد برئاسة الكاتب العام يوسف علاكوش والسيدة رئيسة الحكومة: الزيادة العامة في الأجور، الأنظمة الأساسية والحوارات القطاعية، تنفيذ اتفاقات التعليم والصحة، والحريات النقابية.", "sfr": "Rencontre du 24/11/2026 entre la délégation de l'UGTM, conduite par le secrétaire général Youssef Allakouch, et la Cheffe du gouvernement : hausse générale des salaires, statuts, dialogues sectoriels, accords de l'éducation et de la santé, libertés syndicales.", "place": "الرباط في 24 نونبر 2026", "txt": "بدعوة من رئيسة الحكومة السيدة فاطمة الزهراء المنصوري، عقد وفد من الاتحاد العام للشغالين بالمغرب برئاسة الكاتب العام الأخ يوسف علاكوش لقاءً تواصليًا مع السيدة رئيسة الحكومة يوم الثلاثاء 24 نونبر 2026، وقد تكوّن وفد الاتحاد من أعضاء فريق الاتحاد العام بمجلس المستشارين.\nوبعد تجديد تهنئة الاتحاد للسيدة رئيسة الحكومة، أكد الأخ الكاتب العام في كلمته على أهمية هذا اللقاء وعلى أهمية السياق الذي ينعقد فيه، والذي يتزامن مع مناقشة مشروع قانون المالية في البرلمان، وهو ما يعكس تشبث الحكومة بفضيلة الحوار مع المركزيات النقابية باعتبارها شريكًا أساسيًا.\n## أبرز ما أكده وفد الاتحاد خلال اللقاء\n1. إنصاف الشغيلة المغربية بمختلف فئاتها في القطاعين العام والخاص والقطاع الفلاحي والصيد البحري، والحاجة الماسة إلى الزيادة العامة في الأجور لمواجهة التضخم وارتفاع الأسعار وحماية القدرة الشرائية، مع التنويه بالإجراءات الاجتماعية التي تضمنها مشروع قانون المالية، ولا سيما تخفيض الضريبة على الأجور، والدعوة إلى الرفع من أجور الفئات غير المعنية بهذا التخفيض.\n2. إخراج الأنظمة الأساسية لمجموعة من القطاعات العمومية والجماعات الترابية، واستئناف الحوارات القطاعية، وتسوية الملفات الفئوية (المهندسون، المتصرفون، التقنيون، المساعدون التقنيون والإداريون، وباقي الأطر المشتركة).\n3. تنفيذ الالتزامات التي تضمنتها اتفاقات اجتماعية سابقة، كما هو الشأن بالنسبة لاتفاقات قطاعية كالتعليم والصحة، مع التأكيد على أن الملف المطلبي الذي سيقدمه الاتحاد خلال الجولة المقبلة للحوار الاجتماعي سيتضمن مطالب شاملة لجميع الفئات.\n4. إقرار حماية حقيقية للحريات النقابية، والإسراع في إخراج قانون النقابات، ومراجعة القانون التنظيمي للإضراب بما يكفل ممارسة حرة ومسؤولة لهذا الحق الدستوري، وتقوية الحوار الاجتماعي عبر قانون إطار يضمن انتظامية الجولات وتنفيذ الالتزامات.\nوبدورها، عبّرت السيدة رئيسة الحكومة عن تقديرها للعمل الوطني الذي تقوم به الحركة النقابية، مؤكدة أن الحكومة ستحرص على التقيد بالجدول الزمني لجولات الحوار الاجتماعي، وأنها ستعمل على التنفيذ الكامل لمضامين الاتفاقات الاجتماعية الموقعة، وعلى إطلاق الحوارات القطاعية، مؤكدة استعدادها لتتبع مآل كل الالتزامات."},
    {"th": "assets/thumbs/إخبار حول اجتماع بوزارة التربية الوطنية لمناقشة مستجدات ملف التعليم الأولي - مصغرة.jpg", "id": "u1021", "img": "docs/إخبار حول اجتماع بوزارة التربية الوطنية لمناقشة مستجدات ملف التعليم الأولي.jpg", "t": "k", "no": "UGTM", "file": "docs/إخبار حول اجتماع بوزارة التربية الوطنية لمناقشة مستجدات ملف التعليم الأولي.pdf", "d": "2026-10-21", "ar": "إخبار حول اجتماع بوزارة التربية الوطنية لمناقشة مستجدات ملف التعليم الأولي", "fr": "Information : réunion au ministère de l'Éducation nationale sur le dossier du préscolaire", "sar": "توصلت الجامعة الحرة للتعليم بدعوة لاجتماع بمقر وزارة التربية الوطنية يوم 21 أكتوبر 2026 لمناقشة مستجدات ملف التعليم الأولي، وتؤكد التزامها بالدفاع عن حقوق العاملات والعاملين بهذا القطاع.", "sfr": "La FAE a été invitée à une réunion au ministère de l'Éducation nationale le 21/10/2026 sur le dossier du préscolaire ; elle réaffirme son engagement pour les droits des personnels de ce secteur.", "place": "21 أكتوبر 2026", "txt": "تخبر الجامعة الحرة للتعليم، المنضوية تحت لواء الاتحاد العام للشغالين بالمغرب، أنها توصلت بدعوة لحضور اجتماع بمقر وزارة التربية الوطنية، لمناقشة مستجدات ملف التعليم الأولي، وذلك يوم الأربعاء 21 أكتوبر 2026، ابتداءً من الساعة الرابعة بعد الزوال.\nيأتي هذا اللقاء في سياق مواصلة الترافع بشأن القضايا العالقة المرتبطة بقطاع التعليم الأولي. ويشكّل مناسبة لنقل انشغالات العاملات والعاملين بهذا القطاع، الذي يضع الأسس الأولى لتعلّم الناشئة.\nوبهذه المناسبة، تؤكد الجامعة الحرة للتعليم:\n1. ضرورة إيجاد حلول منصفة تستجيب للمطالب المشروعة للشغيلة التعليمية بالتعليم الأولي، وتضمن حقوقها المهنية والاجتماعية.\n2. التزامها الثابت بالدفاع عن حقوق هذه الفئة، وحرصها على مواصلة الجهود الرامية إلى تحسين أوضاعها.\n3. أهمية تحقيق الإنصاف والاستقرار المهني، بما ينسجم مع تطلعات العاملات والعاملين بهذا القطاع الحيوي.\nوتجدد الجامعة الحرة للتعليم دعوتها إلى اعتماد الحوار الجاد والمسؤول سبيلًا لمعالجة مختلف ملفات الشغيلة التعليمية."}
  ];
  var TYPE={b:['بلاغ','Communiqué','b'],k:['إخبار','Information','y'],y:['بيان','Déclaration','y'],m:['مراسلة','Correspondance','m'],r:['تقرير','Rapport','r'],n:['موجز','Note','n']};
  var byId={};DOCS.forEach(function(x){byId[x.id]=x});window.FAE_DOCS=DOCS;
  var SITE='https://ugtm-fae-taounate.org/';  // set by tools/set-domain.py, do not edit by hand
  function base(){return SITE||location.href.split('#')[0]}
  /* share buttons: data-doc (bulletin id) or data-share (act-…, article-…) → share page s/<id>.html with its own preview */
  function SL(ar,fr){return root.lang==='ar'?ar:fr}
  function shareInfo(a){var l=root.lang,sid=a.dataset.share||a.dataset.doc||'',x=byId[a.dataset.doc];
    var t=a.dataset.title||(x?x[l]:document.title);return {url:base()+'s/'+sid+'.html',title:t+' — '+(l==='ar'?'الجامعة الحرة للتعليم بتاونات':'FAE Taounate')}}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a.sh[data-net]'); if(!a)return;var i=shareInfo(a);
    var sid=a.dataset.share||a.dataset.doc||'',tx=root.lang==='ar'&&TX[sid]&&TX[sid].wa;
    a.href=a.dataset.net==='fb'?'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(i.url):'https://wa.me/?text='+encodeURIComponent(tx||(i.title+'\n'+i.url));
  });
  /* ready-made Arabic WhatsApp texts per post, built by tools/make-share-pages.py */
  var TX={};fetch('s/texts.json').then(function(r){return r.ok?r.json():{}}).then(function(j){TX=j||{}}).catch(function(){});
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button.sh.nshare'); if(!b)return;e.preventDefault();var i=shareInfo(b);
    if(navigator.share){navigator.share({title:i.title,url:i.url}).catch(function(){});return}
    var done=function(){var o=b.getAttribute('aria-label');b.classList.add('ok');b.setAttribute('aria-label',SL('تم نسخ الرابط','Lien copié'));b.title=SL('تم نسخ الرابط','Lien copié');setTimeout(function(){b.classList.remove('ok');b.setAttribute('aria-label',o);b.title=o},1800)};
    if(navigator.clipboard)navigator.clipboard.writeText(i.url).then(done,function(){prompt('',i.url)});else prompt('',i.url)});
  /* share button in the document viewer: shows when a statement is open (opened from any list, the hero card or a #doc- link) */
  (function(){var vb=document.getElementById('vSh'),vw=document.getElementById('viewer');if(!vb||!vw)return;
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-arcfile]');if(!a||(vw.contains(a)&&!vw.open))return;
      var f=a.getAttribute('data-arcfile'),x=null;for(var i=0;i<DOCS.length;i++){if(DOCS[i].file===f){x=DOCS[i];break}}
      if(x){vb.dataset.doc=x.id;vb.hidden=false}else if(!vw.contains(a)){vb.hidden=true}},true);
    vw.addEventListener('close',function(){vb.hidden=true});
    vb.addEventListener('click',function(){var x=byId[vb.dataset.doc];if(!x)return;var i=shareInfo(vb),tx=root.lang==='ar'&&TX[x.id]&&TX[x.id].wa;
      if(navigator.share){navigator.share(tx?{text:tx}:{title:i.title,url:i.url}).catch(function(){});return}
      var t=document.getElementById('toast'),ok=function(){if(!t)return;t.textContent=SL('تم نسخ رابط البلاغ، الصقه في واتساب أو فيسبوك','Lien copié : collez-le dans WhatsApp ou Facebook');t.hidden=false;setTimeout(function(){t.hidden=true},2800)};
      if(navigator.clipboard)navigator.clipboard.writeText(i.url).then(ok,function(){prompt('',i.url)});else prompt('',i.url)})})();
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[ً-ٰٟـ]/g,'').replace(/[̀-ͯ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي')}
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function hl(s,q){if(!q)return esc(s);var n=norm(s),i=n.indexOf(q);if(i<0||n.length!==s.length)return esc(s);return esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length))}
  var aq=document.getElementById('aq'),at=document.getElementById('at'),ay=document.getElementById('ay'),al=document.getElementById('alist'),ac=document.getElementById('acount'),am=null;
  if(ay)DOCS.map(function(d){return d.d.slice(0,4)}).filter(function(y,i,a){return a.indexOf(y)===i}).sort().reverse().forEach(function(y){ay.add(new Option(y,y))});
  var shown=1e9;
  var SHARE_HTML=function(id){return '<span class="share"><a class="sh wa" href="#" target="_blank" rel="noopener" data-net="wa" data-doc="'+id+'" aria-label="'+SL('مشاركة على واتساب','Partager sur WhatsApp')+'"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg></a><a class="sh fb" href="#" target="_blank" rel="noopener" data-net="fb" data-doc="'+id+'" aria-label="'+SL('مشاركة على فيسبوك','Partager sur Facebook')+'"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.2-.6.6-.6z"/></svg></a><button type="button" class="sh nshare" data-doc="'+id+'" aria-label="'+SL('مشاركة أو نسخ الرابط','Partager / copier le lien')+'" title="'+SL('مشاركة أو نسخ الرابط','Partager / copier le lien')+'"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg></button></span>'};
  window.SHARE_HTML=SHARE_HTML;
  function renderArc(){
    if(!al)return;
    var q=norm(aq.value.trim()),t=at.value,y=ay.value,l=root.lang;
    var res=DOCS.filter(function(x){if(t&&x.t!==t)return false;if(y&&x.d.slice(0,4)!==y)return false;if(!q)return true;return norm([x.ar,x.fr,x.sar,x.sfr,x.no,(x.items?(x.intro||[]).join(' ')+' '+x.items.map(function(i){return i.join(' ')}).join(' '):''),TYPE[x.t][0],TYPE[x.t][1]].join(' ')).indexOf(q)>=0});
    res.sort(function(a,b){return a.d<b.d?1:-1});
    ac.textContent=l==='ar'?(res.length+' وثيقة'):(res.length+' document'+(res.length>1?'s':''));
    if(!res.length){al.innerHTML='<div class="arc-empty">'+(l==='ar'?'لا توجد نتائج. جرّب كلمة أخرى أو أزل التصفية.':'Aucun résultat. Essayez un autre mot ou retirez les filtres.')+'</div>';return}
    al.innerHTML=res.slice(0,shown).map(function(x){var ty=TYPE[x.t],dt=x.d.split('-').reverse().join('.');
      return '<article class="arc'+(x.th?' has-th':'')+'" id="doc-'+x.id+'">'+(x.th?'<button class="sth" type="button" data-arcfile="'+x.file+'" data-title="'+esc(x.ar)+'" aria-label="'+esc(x[l])+'"><img src="'+faeTh(x,x.th)+'" alt="" width="800" height="500" loading="lazy" decoding="async"></button>':'')+'<div class="no"><b>'+hl(l==='fr'?({'تاونات':'Taounate','تمزكانة':'Timezgana'}[x.no]||x.no):x.no,q)+'</b>'+dt+'</div><div><h3>'+hl(x[l],q)+'</h3><p>'+hl(l==='ar'?x.sar:x.sfr,q)+'</p></div><div class="act"><span class="pill '+ty[2]+'">'+(l==='ar'?ty[0]:ty[1])+'</span>'+(x.demo?'<span class="ph-tag">'+(l==='ar'?'محتوى مؤقت':'Contenu provisoire')+'</span>':'')+(x.file?'<button class="lnk" type="button" data-arcfile="'+x.file+'" data-title="'+esc(x[l])+'">PDF ↓</button>':'<button class="lnk demo" type="button">PDF ↓</button>')+SHARE_HTML(x.id)+'</div></article>'}).join('');
  }
  if(al){[aq,at,ay].forEach(function(el){el.addEventListener('input',function(){renderArc();al.scrollLeft=0})});
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',renderArc)});}
  renderArc();
  function docHash(){if(!/^#doc-/.test(location.hash))return;/* the latest bulletin (hero card): open it over the front page, no jump to the list (user 2026-12-13) */var hm=document.querySelector('article.doc a.more[href="'+location.hash+'"]');if(hm){window.scrollTo(0,0);setTimeout(function(){window.scrollTo(0,0);hm.click()},400);addEventListener('load',function(){setTimeout(function(){window.scrollTo(0,0)},0)},{once:true});return}var tgt=document.getElementById(location.hash.slice(1));if(!tgt){shown=1e9;renderArc();tgt=document.getElementById(location.hash.slice(1))}if(tgt){tgt.scrollIntoView({block:'center'});/* a shared link (#doc-<id>, s/<id>.html) opens the bulletin itself, like #akh- and #article- */setTimeout(function(){var b=tgt.querySelector('[data-arcfile]');if(b)b.click()},400)}}
  docHash();window.addEventListener('hashchange',docHash); /* also when the installed app is already open and the link only changes the hash */


  /* ===== Teacher guide: documents ===== */
  var ORGS=[['all','الكل','Tout'],['cnops','CNOPS / AMO','CNOPS / AMO'],['fm6','مؤسسة محمد السادس','Fondation Mohammed VI'],['mgen','التعاضدية العامة (MGEN)','Mutuelle (MGEN)'],['cmr','الصندوق المغربي للتقاعد','CMR'],['adm','الإدارة والمديرية','Administration']];
  var DOCSG=[
    {o:'cnops',f:'PDF',file:'docs/استمارة معلومات حول المؤمن وذوي حقوقه - CNOPS.pdf',kb:670,ar:'استمارة التسجيل في CNOPS (معلومات حول المؤمن وذوي حقوقه)',fr:'Formulaire d’inscription CNOPS (fiche de renseignement sur l’assuré et ses ayants droit)',dar:'للتسجيل في التأمين الإجباري عن المرض وإضافة الزوج(ة) والأبناء.',dfr:'Immatriculation à l’AMO et ajout du conjoint et des enfants.'},
    {o:'cnops',f:'PDF',file:'docs/ورقة العلاجات المتعلقة بالمرض - CNOPS.pdf',kb:4383,ar:'ورقة العلاجات المتعلقة بالمرض',fr:'Feuille de soins maladie',dar:'لاسترجاع مصاريف الفحص والأدوية والتحاليل؛ تُملأ من طرف الطبيب وتُرفق بالوصفات والفواتير.',dfr:'Remboursement des consultations, médicaments et analyses ; à remplir par le médecin, avec ordonnances et factures.'},
    {o:'cnops',f:'PDF',file:'docs/ورقة العلاجات المتعلقة بالأسنان - CNOPS.pdf',kb:4408,ar:'ورقة العلاجات المتعلقة بالأسنان',fr:'Feuille de soins dentaires',dar:'لاسترجاع مصاريف علاجات الأسنان؛ يملؤها طبيب الأسنان.',dfr:'Remboursement des soins dentaires ; à remplir par le dentiste.'},
    {o:'cnops',f:'PDF',file:'docs/ملف طلب التحمل - الاستشفاء والعمليات بالقطاع الخاص - CNOPS.pdf',kb:707,ar:'ملف طلب التحمل (الاستشفاء والعمليات بالقطاع الخاص)',fr:'Prise en charge : hospitalisation et actes (secteur privé)',dar:'للاستشفاء والعمليات الجراحية والفحوص المكلفة بالمصحات الخاصة.',dfr:'Hospitalisation, interventions et actes coûteux en clinique privée.'},
    {o:'cnops',f:'PDF',file:'docs/طلب التحمل - الأدوية - CNOPS.pdf',kb:677,ar:'طلب التحمل: الأدوية',fr:'Demande de prise en charge : médicaments',dar:'للأدوية الباهظة الثمن أو أدوية الأمراض المزمنة عبر الصيدلية.',dfr:'Médicaments coûteux ou de maladies chroniques, via la pharmacie.'},
    {o:'cnops',f:'PDF',file:'docs/استمارة طلب تغيير العنوان - CNOPS.pdf',kb:581,ar:'استمارة طلب تغيير العنوان',fr:'Formulaire de changement d’adresse',dar:'لتحيين عنوانك لدى الصندوق حتى تصلك المراسلات والتعويضات.',dfr:'Mettre à jour votre adresse auprès de la caisse.'},
    {o:'fm6',f:'PDF',file:'docs/استمارة الحصول على بطائق الانخراط - مؤسسة محمد السادس.pdf',kb:139,ar:'استمارة الانخراط والحصول على البطائق',fr:'Formulaire d’adhésion et demande des cartes',dar:'بطائق المنخرط(ة) والزوج(ة) والأبناء، للمزاولين والمتقاعدين والملحقين وذوي الحقوق.',dfr:'Cartes de l’adhérent, du conjoint et des enfants (en fonction, retraités, détachés, ayants droit).'},
    {o:'fm6',f:'PDF',file:'docs/دليل الخدمات الاجتماعية لمؤسسة محمد السادس - نونبر 2026.pdf',kb:1394,ar:'دليل الخدمات الاجتماعية لمؤسسة محمد السادس (نونبر 2026)',fr:'Guide des prestations sociales de la Fondation Mohammed VI (nov. 2026)',dar:'كل خدمات المؤسسة: الصحة والتغطية التكميلية، السكن والتمويل، التعليم، الترفيه.',dfr:'Toutes les prestations : santé et AMC+, logement et financement, éducation, loisirs.'},
    {o:'fm6',f:'PDF',file:'docs/انخراط ذوي الحقوق - مؤسسة محمد السادس.pdf',kb:390,ar:'طلب الانخراط: ذوو الحقوق',fr:'Demande d’adhésion : ayants droit',dar:'لائحة الوثائق المطلوبة + استمارة الانخراط + التصريح بالشرف.',dfr:'Pièces requises, formulaire d’adhésion et déclaration sur l’honneur.'},
    {o:'fm6',f:'PDF',file:'docs/انخراط المتقاعدين - مؤسسة محمد السادس.pdf',kb:392,ar:'طلب الانخراط: المتقاعدون',fr:'Demande d’adhésion : retraités',dar:'لائحة الوثائق المطلوبة + استمارة الانخراط + التصريح بالشرف.',dfr:'Pièces requises, formulaire d’adhésion et déclaration sur l’honneur.'},
    {o:'fm6',f:'PDF',file:'docs/انخراط الملحقين - مؤسسة محمد السادس.pdf',kb:397,ar:'طلب الانخراط: الموظفون الملحقون',fr:'Demande d’adhésion : fonctionnaires détachés',dar:'لائحة الوثائق المطلوبة + استمارة الانخراط + التصريح بالشرف.',dfr:'Pièces requises, formulaire d’adhésion et déclaration sur l’honneur.'},
    {o:'fm6',f:'PDF',file:'docs/دليل تفعيل التعريفة المخفضة على تطبيق ONCF - مؤسسة محمد السادس.pdf',kb:4663,ar:'دليل تفعيل التعريفة المخفضة في القطار (ONCF)',fr:'Guide : activer la réduction ONCF',dar:'خطوات تفعيل تخفيض أسعار القطار لمنخرطي المؤسسة عبر تطبيق ONCF VOYAGES، مع الصور.',dfr:'Étapes illustrées pour activer le tarif réduit des adhérents dans l’application ONCF VOYAGES.'},
    {o:'fm6',f:'PDF',file:'docs/طلب الاستفادة من منحة أداء فريضة الحج 1448هـ - 2027م - مؤسسة محمد السادس.pdf',kb:1050,ar:'طلب الاستفادة من منحة أداء فريضة الحج (1448هـ / 2027م)',fr:'Demande de la prime du pèlerinage (1448 H / 2027)',dar:'استمارة طلب منحة الحج مع لائحة الوثائق المطلوبة.',dfr:'Formulaire de demande de la prime du Hajj, avec les pièces à fournir.'},
    {o:'fm6',f:'PDF',file:'docs/طلب تجديد المساعدة الجزافية للطفل التوحدي - مؤسسة محمد السادس - 2026.pdf',kb:752,ar:'طلب تجديد المساعدة الجزافية للطفل التوحدي (2026)',fr:'Renouvellement de l’aide forfaitaire pour enfant autiste (2026)',dar:'لتجديد المساعدة الجزافية لفائدة أبناء المنخرطين المصابين بالتوحد. الاستمارة بالفرنسية.',dfr:'Renouvellement de l’aide aux enfants autistes des adhérents.'},
    {o:'mgen',f:'PDF',file:'docs/طلب الانخراط في التعاضدية العامة للتربية الوطنية - القطاع التكميلي.pdf',kb:531,ar:'طلب الانخراط في التعاضدية العامة للتربية الوطنية (القطاع التكميلي)',fr:'Adhésion à la MGEN (secteur complémentaire)',dar:'الوثائق المطلوبة للانخراط ولاستفادة الأبناء والزوج(ة) + الاستمارات. نسخة ممسوحة غير رسمية (2022).',dfr:'Pièces requises (adhérent, enfants, conjoint) et formulaires. Copie scannée non officielle (2022).'},
    {o:'cmr',f:'PDF',file:'docs/طلب تغيير العنوان - CMR.pdf',kb:347,ar:'طلب تغيير العنوان',fr:'Demande de changement d’adresse',dar:'لتحيين عنوانك لدى الصندوق المغربي للتقاعد.',dfr:'Mettre à jour votre adresse auprès de la CMR.'},
    {o:'cmr',f:'PDF',file:'docs/طلب تغيير المعطيات البنكية - CMR.pdf',kb:371,ar:'طلب تغيير المعطيات البنكية',fr:'Demande de changement de coordonnées bancaires',dar:'لتغيير الحساب البنكي الذي يُصرف فيه المعاش.',dfr:'Changer le compte bancaire de versement de la pension.'},
    {o:'cmr',f:'PDF',file:'docs/طلب وساطة - CMR.pdf',kb:450,ar:'طلب وساطة',fr:'Demande de médiation',dar:'للجوء إلى وسيط الصندوق، بعد شكاية مكتوبة سابقة لم تجد حلا.',dfr:'Saisir le médiateur de la CMR, après une réclamation écrite restée sans solution.'},
    {o:'cmr',f:'PDF',file:'docs/تصريح بالشرف - CMR.pdf',kb:420,ar:'تصريح بالشرف',fr:'Déclaration sur l’honneur',dar:'نموذج التصريح بالشرف الذي يطلبه الصندوق في بعض الملفات.',dfr:'Modèle de déclaration sur l’honneur demandé dans certains dossiers.'},
    {o:'cmr',f:'PDF',file:'docs/تصريح بالشرف بعدم مزاولة أي عمل - CMR.pdf',kb:1067,ar:'تصريح بالشرف بعدم مزاولة أي عمل',fr:'Déclaration sur l’honneur de non emploi',dar:'تصريح يطلبه الصندوق لإثبات عدم مزاولة أي عمل.',dfr:'Déclaration attestant l’absence d’activité professionnelle.'},
    {o:'cmr',f:'PDF',file:'docs/تصريح بالشرف بعدم إعادة الزواج - CMR.pdf',kb:748,ar:'تصريح بالشرف بعدم إعادة الزواج',fr:'Déclaration sur l’honneur de non remariage',dar:'للأرامل المستفيدين من معاش ذوي الحقوق.',dfr:'Pour les veufs et veuves bénéficiaires d’une pension d’ayants cause.'},
    {o:'cmr',f:'PDF',file:'docs/تصريح بالشرف بالعزوبة - CMR.pdf',kb:514,ar:'تصريح بالشرف بالعزوبة',fr:'Déclaration sur l’honneur du célibat',dar:'تصريح يطلبه الصندوق من بعض المستفيدين من معاش ذوي الحقوق.',dfr:'Demandée à certains bénéficiaires d’une pension d’ayants cause.'},
    {o:'cmr',f:'PDF',file:'docs/ملف العاهة - CMR.pdf',kb:783,ar:'ملف العاهة',fr:'Dossier d’infirmité',dar:'للطفل أو اليتيم في وضعية إعاقة: الاستفادة من التعويضات العائلية أو المعاش.',dfr:'Enfant ou orphelin en situation de handicap : allocations familiales ou pension.'},
    {o:'cmr',f:'PDF',file:'docs/البطاقة الفردية للانخراط في نظام التقاعد التكميلي - CMR.pdf',kb:520,ar:'البطاقة الفردية للانخراط في «التكميلي»',fr:'Bulletin individuel d’affiliation à Attakmili',dar:'للانخراط في نظام التقاعد التكميلي والاختياري «التكميلي».',dfr:'Adhésion au régime de retraite complémentaire et facultatif Attakmili.'},
    {o:'cmr',f:'PDF',file:'docs/ترخيص بالاقتطاع - التقاعد التكميلي - CMR.pdf',kb:536,ar:'ترخيص بالاقتطاع («التكميلي»)',fr:'Autorisation de précompte (Attakmili)',dar:'لاقتطاع اشتراك «التكميلي» مباشرة من الأجرة.',dfr:'Prélèvement de la cotisation Attakmili à la source.'},
    {o:'cmr',f:'PDF',file:'docs/طلب التغيير - التقاعد التكميلي - CMR.pdf',kb:494,ar:'طلب التغيير («التكميلي»)',fr:'Demande de modification (Attakmili)',dar:'لتغيير الاشتراك أو المعطيات في نظام «التكميلي».',dfr:'Modifier la cotisation ou les informations dans Attakmili.'},
    {o:'cmr',f:'PDF',file:'docs/طلب التوقف أو استئناف أداء الاشتراكات - التقاعد التكميلي - CMR.pdf',kb:473,ar:'طلب التوقف أو استئناف أداء الاشتراكات («التكميلي»)',fr:'Suspension / reprise des cotisations (Attakmili)',dar:'لإيقاف أداء اشتراكات «التكميلي» مؤقتا أو استئنافها.',dfr:'Suspendre ou reprendre les cotisations Attakmili.'},
    {o:'cmr',f:'PDF',file:'docs/دفعة استثنائية - التقاعد التكميلي - CMR.pdf',kb:904,ar:'دفعة استثنائية («التكميلي»)',fr:'Versement exceptionnel (Attakmili)',dar:'لإضافة مبلغ إلى رصيدك في «التكميلي» في أي وقت.',dfr:'Ajouter un montant à votre épargne Attakmili à tout moment.'},
    {o:'cmr',f:'PDF',file:'docs/طلب الاسترداد الجزئي - التقاعد التكميلي - CMR.pdf',kb:681,ar:'طلب الاسترداد الجزئي («التكميلي»)',fr:'Demande de rachat partiel (Attakmili)',dar:'لسحب جزء من رصيدك في «التكميلي» قبل التقاعد.',dfr:'Retirer une partie de votre épargne Attakmili avant la retraite.'},
    {o:'cmr',f:'PDF',file:'docs/طلب الاسترداد الكلي - التقاعد التكميلي - CMR.pdf',kb:456,ar:'طلب الاسترداد الكلي («التكميلي»)',fr:'Demande de rachat intégral (Attakmili)',dar:'لسحب كامل رصيدك في «التكميلي».',dfr:'Retirer la totalité de votre épargne Attakmili.'},
    {o:'cmr',f:'PDF',file:'docs/طلب تصفية التقاعد - التقاعد التكميلي - CMR.pdf',kb:475,ar:'طلب تصفية التقاعد («التكميلي»)',fr:'Demande de liquidation de la retraite (Attakmili)',dar:'عند الإحالة على التقاعد: لصرف معاش أو رأسمال «التكميلي».',dfr:'À la retraite : versement de la rente ou du capital Attakmili.'},
    {o:'cmr',f:'PDF',file:'docs/طلب مراجعة تصفية التقاعد - التقاعد التكميلي - CMR.pdf',kb:471,ar:'طلب مراجعة تصفية التقاعد («التكميلي»)',fr:'Demande de révision de la liquidation (Attakmili)',dar:'لمراجعة تصفية معاش «التكميلي» بعد صرفه.',dfr:'Faire réviser la liquidation de la retraite Attakmili.'},
    {o:'cmr',f:'PDF',file:'docs/طلب تصفية الرصيد في حالة الوفاة - التقاعد التكميلي - CMR.pdf',kb:525,ar:'طلب تصفية الرصيد في حالة الوفاة («التكميلي»)',fr:'Liquidation du capital en cas de décès (Attakmili)',dar:'لذوي حقوق المنخرط المتوفى: صرف رصيده في «التكميلي».',dfr:'Pour les ayants droit d’un affilié décédé : versement de son épargne.'},
    {o:'cmr',f:'PDF',file:'docs/دليل المنخرط في نظام المعاشات المدنية - CMR.pdf',kb:326,ar:'دليل المنخرط في نظام المعاشات المدنية',fr:'Guide de l’affilié : Régime des pensions civiles',dar:'الانخراط والاشتراكات وشروط الإحالة على التقاعد وحساب المعاش. الدليل بالفرنسية.',dfr:'Affiliation, cotisations, conditions de départ et calcul de la pension.'},
    {o:'cmr',f:'PDF',file:'docs/دليل المتقاعد في نظام المعاشات المدنية - CMR.pdf',kb:386,ar:'دليل المتقاعد في نظام المعاشات المدنية',fr:'Guide du pensionné : Régime des pensions civiles',dar:'حقوق المتقاعد: صرف المعاش والتعويضات وذوو الحقوق. الدليل بالفرنسية.',dfr:'Droits du pensionné : paiement, allocations et ayants cause.'},
    {o:'cmr',f:'PDF',file:'docs/الأسئلة المتداولة بالنسبة للمتقاعدين الجدد - CMR.pdf',kb:3232,ar:'الأسئلة المتداولة بالنسبة للمتقاعدين الجدد',fr:'Questions fréquentes des nouveaux retraités',dar:'أجوبة الصندوق عن أكثر أسئلة المتقاعدين الجدد: تتبع الملف، التعويضات العائلية، الصرف.',dfr:'Réponses de la CMR : suivi du dossier, allocations familiales, paiement.'},
    {o:'cmr',f:'PDF',file:'docs/12 توجيها للمتقاعد الجديد - CMR.pdf',kb:5934,ar:'12 توجيها للمتقاعد الجديد',fr:'12 conseils pratiques pour un nouveau retraité',dar:'نصائح عملية من الصندوق لمن أحيل حديثا على التقاعد. المنشور بالفرنسية.',dfr:'Conseils pratiques de la CMR pour les nouveaux retraités.'},
    {o:'cmr',f:'PDF',file:'docs/ميثاق الخدمات - CMR.pdf',kb:214,ar:'ميثاق الخدمات للصندوق المغربي للتقاعد',fr:'Charte des services de la CMR',dar:'التزامات الصندوق تجاه المنخرطين والمتقاعدين وقنوات التواصل معه. بالفرنسية.',dfr:'Engagements de la CMR envers affiliés et pensionnés, et canaux de contact.'},
    {o:'cmr',f:'PDF',file:'docs/تعريف الصندوق المغربي للتقاعد - CMR.pdf',kb:2432,ar:'تعريف الصندوق المغربي للتقاعد',fr:'Présentation de la Caisse Marocaine des Retraites',dar:'تقديم الصندوق: أنظمة التقاعد التي يدبرها وخدماته.',dfr:'Présentation de la CMR : régimes gérés et services.'},
    {o:'cmr',f:'PDF',file:'docs/منشور التقاعد التكميلي - CMR.pdf',kb:260,ar:'منشور نظام «التكميلي»',fr:'Dépliant Attakmili',dar:'كيف يعمل نظام «التكميلي»: الاشتراك، الامتياز الضريبي، الاسترداد والتصفية. بالفرنسية.',dfr:'Fonctionnement d’Attakmili : cotisation, avantage fiscal, rachat et liquidation.'},
  ];
  /* «الوثائق المطلوبة» لكل طلب في دليل الأستاذ (2026-12-24، طلب المستخدم). من المواقع الرسمية فقط، أو من لائحة المرفقات المطبوعة على الاستمارة نفسها.
     سطر يبدأ بـ # = عنوان فرعي، بـ ! = ملاحظة (بلا خانة)، وغيره = وثيقة بخانة. src = [عربي، فرنسي، رابط أو ''] */
  var DQS={
    cnopsReg:['موقع CNOPS: «التسجيل لأول مرة» و«التصريح بذوي الحقوق»','Site de la CNOPS : immatriculation et déclaration des ayants droit','https://www.cnops.org.ma/ar/immatriculation'],
    cnopsUpd:['موقع CNOPS: «تحيين الوضعية الإدارية»','Site de la CNOPS : mise à jour de la situation administrative','https://www.cnops.org.ma/ar/immatriculation'],
    cnopsRemb:['موقع CNOPS: «الوثائق الضرورية - العلاجات العادية»','Site de la CNOPS : pièces nécessaires, soins ambulatoires','https://www.cnops.org.ma/ar/dossierem'],
    cnopsTp:['موقع CNOPS: «كيفية الاستفادة من الثالث المؤدي»','Site de la CNOPS : bénéficier du tiers payant','https://www.cnops.org.ma/beneficiertiersp?r=261'],
    cnopsInfo:['موقع CNOPS: «كيفيات التعويض والتحمل» و«الآجال»','Site de la CNOPS : remboursement, prise en charge et délais','https://www.cnops.org.ma/ar/infopratiques'],
    form:['اللائحة أو التعليمات المطبوعة على الاستمارة نفسها','Liste ou instructions imprimées sur le formulaire lui-même',''],
    fm6Card:['موقع مؤسسة محمد السادس: «بطاقة الانخراط»','Site de la Fondation Mohammed VI : carte d’adhésion','https://www.fm6education.ma/les-adherents/carte-dadhesion/'],
    fm6Adh:['موقع مؤسسة محمد السادس: «طلب الانخراط»','Site de la Fondation Mohammed VI : demande d’adhésion','https://www.fm6education.ma/les-adherents/demande-adhesion-fondation/'],
    fm6Hajj:['موقع مؤسسة محمد السادس: «الحج»، شروط الأهلية وملف الترشيح','Site de la Fondation Mohammed VI : pèlerinage','https://www.fm6education.ma/ar/%D8%A7%D9%84%D8%AE%D8%AF%D9%85%D8%A7%D8%AA-2/%D8%A7%D9%84%D8%AD%D8%AC%D8%8C-%D8%A7%D9%84%D8%B3%D9%81%D8%B1-%D9%88%D8%A7%D9%84%D8%AA%D8%B1%D9%81%D9%8A%D9%87/%D8%A7%D9%84%D8%AD%D8%AC/'],
    mgen:['موقع التعاضدية العامة للتربية الوطنية: «الانخراط»','Site de la MGEN : adhésion','https://www.mgen.ma/document'],
    cmr:['موقع الصندوق المغربي للتقاعد: «الوثائق المطلوبة»','Site de la CMR : pièces à fournir','https://www.cmr.gov.ma/Portal/cmr/pieces']
  };
  var DQR={
    'docs/استمارة معلومات حول المؤمن وذوي حقوقه - CNOPS.pdf':{src:['cnopsReg'],
      ar:['#التسجيل لأول مرة (موظف جديد)','هذه الاستمارة معبأة ومؤشر عليها من طرف الإدارة المشغلة','نسخة من البطاقة الوطنية للتعريف الإلكترونية','صورة شمسية','شيك ملغى باسمك، أو شهادة أصلية لبيان الهوية البنكية (RIB)','!خلال الأشهر الثلاثة الأولى من التوظيف (فترة التدريب) لا يمكن طلب التحمل ولا إيداع ملف التعويض، إلا لمن كان مؤمنا في نظام إجباري آخر.','!يمكن للإدارة المشغلة أن تطلب تسجيلك لدى CNOPS إلكترونيا: اتصل بها أولا لمعرفة الطريقة المتبعة.',
        '#التصريح بالزوجة','نسخة من شهادة (أو بطاقة) تسجيل المؤمن','نسخة من عقد الزواج','نسخة من البطاقة الوطنية للتعريف الإلكترونية للزوجة',
        '#التصريح بالزوج (حين تكون المؤمنة هي الأستاذة)','نسخة من شهادة (أو بطاقة) تسجيل المؤمنة','نسخة من البطاقة الوطنية للتعريف الإلكترونية للزوج','نسخة من عقد الزواج','شهادة عدم أداء الضريبة (تُجدَّد كل سنة)','شهادة عدم التقييد في الباتانتا أو في السجل التجاري (تُجدَّد كل سنة)',
        '#التصريح بالأبناء','نسخة من شهادة (أو بطاقة) تسجيل المؤمن(ة)','عقد ازدياد كل ابن، أو نسخة من بطاقته الوطنية إن توفرت','ابن يفوق 21 سنة: نسخة من بطاقته الوطنية وشهادة متابعة الدراسات العليا (تُجدَّد كل سنة حتى 26 سنة، ولا تُطلب إذا أمكن للصندوق الحصول عليها من الجهات المختصة)','المؤمنة تضيف: نسخة من بطاقتها الوطنية، وشهادة التكفل العائلي إن لم يكن الزوج مصرحا به من ذوي حقوقها','طفل مكفول: عقد الكفالة، ونسخة من عقد ازدياده أو من بطاقته الوطنية إن توفرت','!إذا كان الزوجان مؤمَّنَين معا، يُصرَّح بالأبناء لدى الهيئة التي ينتمي إليها الأب.','!المولود الجديد يستفيد بشهادة الازدياد في انتظار عقد الازدياد، الذي يُدلى به داخل 30 يوما.',
        '#التصريح بالطلاق والحضانة','نسخة من شهادة (أو بطاقة) تسجيل المؤمن(ة)','نسخة من عقد الطلاق','الأم الحاضنة التي تصرح بأبنائها تضيف: شهادة الحضانة إن لم تكن مدونة في عقد الطلاق، ونسخة من عقد ازدياد كل ابن أو من بطاقته الوطنية إن توفرت (ومن يفوق 21 سنة: وثائقه المذكورة أعلاه)','!يستمر الزوج السابق أو الزوجة السابقة في الاستفادة من التغطية سنة واحدة بعد الطلاق، ما لم يستفد من نظام أساسي آخر للتغطية الصحية.',
        '#أين يُودَع الملف؟','!التسجيل لأول مرة: لدى الإدارة المشغلة أو التعاضدية أو المندوبية الجهوية للصندوق.','!التصريح بالزوج(ة) أو الأبناء: لدى التعاضدية أو المندوبية الجهوية للصندوق، أو عن بعد من الفضاء الخاص على موقع CNOPS.','!قبل الإيداع، تأكد من اللائحة لدى التعاضدية.'],
      fr:['#Première immatriculation (nouveau fonctionnaire)','Ce formulaire rempli et visé par l’administration employeur','Copie de la CNIE','Photo d’identité','Chèque annulé à votre nom ou attestation originale de RIB','!Pendant les 3 premiers mois après le recrutement (stage), aucune prise en charge ni demande de remboursement, sauf pour ceux qui étaient déjà couverts par un autre régime obligatoire.','!L’administration employeur peut demander votre immatriculation à la CNOPS en ligne : contactez-la d’abord pour connaître la démarche suivie.',
        '#Déclarer l’épouse','Copie du certificat (ou de la carte) d’immatriculation de l’assuré','Copie de l’acte de mariage','Copie de la CNIE de l’épouse',
        '#Déclarer l’époux (assurée enseignante)','Copie du certificat (ou de la carte) d’immatriculation de l’assurée','Copie de la CNIE de l’époux','Copie de l’acte de mariage','Attestation de non-imposition (renouvelée chaque année)','Attestation de non-inscription à la patente ou au registre du commerce (renouvelée chaque année)',
        '#Déclarer les enfants','Copie du certificat (ou de la carte) d’immatriculation','Acte de naissance de chaque enfant, ou copie de sa CNIE s’il en a une','Enfant de plus de 21 ans : copie de sa CNIE et attestation d’études supérieures (renouvelée chaque année jusqu’à 26 ans ; non exigée si la CNOPS peut l’obtenir auprès des organismes compétents)','L’assurée ajoute : copie de sa CNIE, et attestation de prise en charge familiale si l’époux n’est pas déclaré comme son ayant droit','Enfant en kafala : acte de kafala, et copie de son acte de naissance ou de sa CNIE s’il en a une','!Si les deux époux sont assurés, les enfants sont déclarés auprès de l’organisme dont relève le père.','!Un nouveau-né est couvert sur présentation du certificat de naissance, en attendant l’acte de naissance à fournir sous 30 jours.',
        '#Divorce et garde des enfants','Copie du certificat (ou de la carte) d’immatriculation','Copie de l’acte de divorce','La mère qui a la garde et déclare ses enfants ajoute : attestation de garde si elle n’est pas mentionnée dans l’acte de divorce, et copie de l’acte de naissance de chaque enfant ou de sa CNIE s’il en a une (plus de 21 ans : les pièces indiquées plus haut)','!L’ex-conjoint reste couvert un an après le divorce, sauf s’il bénéficie d’un autre régime de couverture médicale de base.',
        '#Où déposer ?','!Première immatriculation : auprès de l’employeur, de la mutuelle ou de la délégation régionale de la CNOPS.','!Conjoint ou enfants : auprès de la mutuelle ou de la délégation régionale de la CNOPS, ou en ligne depuis l’espace personnel du site de la CNOPS.','!Avant le dépôt, vérifiez la liste auprès de la mutuelle.']},
    'docs/ورقة العلاجات المتعلقة بالمرض - CNOPS.pdf':{src:['cnopsRemb','form'],
      ar:['#عند الطبيب','ورقة العلاج معبأة كاملة: هويتك وهوية المستفيد، هوية الطبيب ورمزه المهني الاستدلالي (INPE) وتوقيعه وختمه، تاريخ العلاج ومبلغ الأتعاب','الوصفة الطبية الأصلية باسم المستفيد، عليها اسم الطبيب وتخصصه وختمه وتوقيعه',
        '#الأدوية','بيانات الصيدلي على ورقة العلاج: رمزه وتوقيعه وختمه، تاريخ الشراء والمبلغ المؤدى','الرقم التسلسلي للأدوية (أو علبة الدواء إن لم يتوفر)','الفاتورة الأصلية المؤرخة والمرقمة','مريض مزمن: نسخة من قرار الإعفاء من الحصة المتبقية',
        '#التحاليل والأشعة والترويض','ورقة العلاج معبأة من طرف المختبر أو مركز الأشعة أو المروض','الوصفة التي تحدد الفحوص المطلوبة، موقعة ومختومة من الطبيب المعالج','الفاتورة الأصلية المؤرخة والمرقمة','الترويض الطبي: جدول حصص العلاج',
        '!نتائج التحاليل البيولوجية غير مطلوبة عند إيداع الملف لدى التعاضدية، ولا نتائج الفحوص الإشعاعية إلا في بعض الحالات الخاصة.','!الأجل: أودِع الملف لدى التعاضدية التي تنتمي إليها خلال الشهرين المواليين لأول عمل طبي. وفي حالة العلاج المستمر، تُحتسب 60 يوما من تاريخ انتهاء العلاج المدون على الوصفة الطبية، وفي الترويض الطبي شهران من تاريخ آخر حصة.'],
      fr:['#Chez le médecin','Feuille de soins entièrement remplie : identité de l’assuré et du bénéficiaire, identité du médecin, son INPE, sa signature et son cachet, date des soins et honoraires','Ordonnance originale au nom du bénéficiaire, avec le nom, la spécialité, le cachet et la signature du médecin',
        '#Médicaments','Partie pharmacien de la feuille de soins : INPE, signature, cachet, date d’achat et montant payé','Vignettes des médicaments (ou la boîte, à défaut)','Facture originale datée et numérotée','Maladie chronique : copie de la décision d’exonération du ticket modérateur',
        '#Analyses, radiologie, rééducation','Feuille de soins remplie par le laboratoire, le centre de radiologie ou le kinésithérapeute','Prescription des examens, signée et cachetée par le médecin traitant','Facture originale datée et numérotée','Rééducation : tableau des séances',
        '!Les résultats des analyses biologiques ne sont pas exigés au dépôt du dossier à la mutuelle, ni ceux des examens radiologiques, sauf dans certains cas particuliers.','!Délai : déposer le dossier à votre mutuelle dans les deux mois qui suivent le premier acte médical. Pour un traitement continu, 60 jours à partir de la fin du traitement indiquée sur l’ordonnance ; pour la rééducation, deux mois à partir de la dernière séance.']},
    'docs/ورقة العلاجات المتعلقة بالأسنان - CNOPS.pdf':{src:['cnopsRemb','form'],
      ar:['ورقة العلاجات معبأة: هوية المستفيد، رمز طبيب الأسنان (INPE) وتوقيعه وختمه، تاريخ العلاج ومبلغ الأتعاب، والأسنان التي عولجت','ورقة الأتعاب (لتقويم الأسنان) أو الفاتورة الأصلية المرقمة والمؤرخة باسم المستفيد؛ وفي القطاع الخاص تحمل الرمز الضريبي والمعرف الموحد للمقاولة (ICE)','الوصفة الطبية والرقم التسلسلي للأدوية، إن وُصفت لك أدوية','الصور الإشعاعية قبل العلاج وبعده، حسب الحالات','#علاجات تتطلب موافقة مسبقة قبل بدئها','!الأسدس الأول من تقويم الأسنان، وتيجان السيراميك والمعدن لأكثر من 3 أسنان، وتجديد هذه التيجان بعد مضي 5 سنوات، وبعض أطقم الأسنان المعدنية المتحركة (stellites) حسب عدد الأسنان: اسأل التعاضدية.','استمارة طلب الموافقة المسبقة، أو ورقة علاجات الأسنان معبأة','صورة إشعاعية حديثة (أقل من 6 أشهر)، للتيجان والأطقم','تجديد التيجان: تقرير طبي يبرر سبب التجديد','تقويم الأسنان: تقدير الأتعاب (devis)، وكشف تقويم الأسنان (bilan orthodontique) بصوره، وطريقة العلاج ومدته','#أجل إيداع ملف التعويض','!خلال الشهرين المواليين لأول عمل طبي. وفي تقويم الأسنان، 60 يوما من تاريخ انتهاء كل أسدس من العلاج.'],
      fr:['Feuille de soins dentaires remplie : identité du bénéficiaire, INPE, signature et cachet du dentiste, date des soins, honoraires et dents traitées','Note d’honoraires (orthodontie) ou facture originale numérotée et datée au nom du bénéficiaire ; dans le privé, avec l’identifiant fiscal et l’ICE','Ordonnance et vignettes des médicaments, si des médicaments ont été prescrits','Radiographies avant et après les soins, selon les cas','#Soins à faire accepter avant de commencer (entente préalable)','!Premier semestre d’orthodontie, couronnes céramo-métalliques sur plus de 3 dents, renouvellement de ces couronnes après 5 ans, et certains stellites selon le nombre de dents : demandez à la mutuelle.','Formulaire d’entente préalable, ou feuille de soins dentaires remplie','Radiographie récente (moins de 6 mois), pour les couronnes et les stellites','Renouvellement de couronnes : rapport médical justifiant le renouvellement','Orthodontie : devis, bilan orthodontique avec ses clichés, méthode et durée du traitement','#Délai de dépôt du dossier de remboursement','!Dans les deux mois qui suivent le premier acte médical. Pour l’orthodontie, 60 jours après la fin de chaque semestre de traitement.']},
    'docs/ملف طلب التحمل - الاستشفاء والعمليات بالقطاع الخاص - CNOPS.pdf':{src:['form','cnopsTp','cnopsInfo'],
      ar:['ملف طلب التحمل معبأ من طرف المصحة والطبيب المعالج، وموقع منك','نسخة من البطاقة الوطنية للتعريف','نسخة من شهادة (أو بطاقة) تسجيل المؤمن','الفحوص التي تؤكد التشخيص','المذكرة السرية للطبيب (Note confidentielle)','في حالة إصابة ناتجة عن حادث: تصريح بالشرف من المستفيد يصف ظروفها','!الحالات الاستعجالية معفاة من طلب التحمل القبلي.','!من يؤدي مصاريف الاستشفاء أو الجراحة بنفسه ثم يطلب التعويض، بلا طلب تحمل، يحتاج إلى موافقة مسبقة.'],
      fr:['Dossier de prise en charge rempli par la clinique et le médecin traitant, signé par l’assuré','Copie de la CNIE','Copie du certificat (ou de la carte) d’immatriculation de l’assuré','Bilan confirmant le diagnostic','Note confidentielle du médecin','En traumatologie : déclaration sur l’honneur du bénéficiaire décrivant les circonstances','!Les urgences sont dispensées de la demande préalable de prise en charge.','!Si vous payez vous-même l’hospitalisation ou la chirurgie pour être remboursé ensuite, sans prise en charge, une entente préalable est nécessaire.']},
    'docs/طلب التحمل - الأدوية - CNOPS.pdf':{src:['form','cnopsTp'],
      ar:['#قبل الطلب، تأكد من ثلاثة شروط','!الدواء ضمن لائحة الأدوية المكلفة التي يتحملها الصندوق لدى الصيدليات.','!الصيدلية مقبولة لدى الصندوق في نظام الثالث المؤدي.','!لديك شهادة الإعفاء من الحصة المتبقية (مرض مزمن أو مكلف) سارية الصلاحية، وتقدمها إلى الصيدلي.','#وثائق الملف','الطلب معبأ من طرف الصيدلية، مع ملصقة الرمز المهني الاستدلالي (INPE) والرقم التسلسلي','نسخة من شهادة (أو بطاقة) تسجيل المؤمن','نسخة من البطاقة الوطنية للمستفيد','الوصفة الطبية','وثائق التشخيص (التحاليل البيولوجية وغيرها)، في حالة طلب القبول (en cas d’admission)','!يُودَع لدى أقرب مندوبية جهوية للصندوق، أو يُرسَل بالفاكس أو بالبريد إلى قسم المراقبة الطبية أو إلى المندوبيات الجهوية.'],
      fr:['#Avant la demande, vérifiez trois conditions','!Le médicament figure sur la liste des médicaments coûteux pris en charge en pharmacie.','!La pharmacie est admise par la CNOPS au tiers payant.','!Vous avez une attestation d’exonération du ticket modérateur (maladie chronique ou coûteuse) en cours de validité, à présenter au pharmacien.','#Pièces du dossier','Demande remplie par la pharmacie, avec l’étiquette INPE et le code à barres','Copie de la carte (ou du certificat) d’immatriculation de l’assuré','Copie de la CIN du bénéficiaire','Ordonnance médicale','Documents de diagnostic (bilan biologique, etc.), en cas d’admission','!Dépôt à la délégation régionale la plus proche, ou transmission par fax ou par courrier au Département du contrôle médical ou aux délégations régionales.']},
    'docs/استمارة طلب تغيير العنوان - CNOPS.pdf':{src:['cnopsUpd'],
      ar:['طلب تغيير محل السكنى (هذه الاستمارة) موقع منك','نسخة من شهادة (أو بطاقة) تسجيل المؤمن','!يُودع لدى التعاضدية أو مصالح الصندوق، ويمكن التحيين أيضا عن بعد من الفضاء الخاص على موقع CNOPS. وقبل الإيداع، تأكد من الوثائق لدى التعاضدية.'],
      fr:['Demande de changement d’adresse (ce formulaire) signée','Copie du certificat (ou de la carte) d’immatriculation de l’assuré','!Dépôt à la mutuelle ou à la CNOPS ; la mise à jour est aussi possible en ligne depuis l’espace personnel. Avant le dépôt, vérifiez les pièces auprès de la mutuelle.']},
    'docs/استمارة الحصول على بطائق الانخراط - مؤسسة محمد السادس.pdf':{src:['fm6Card','form'],
      ar:['!الموظف المزاول منخرط في المؤسسة تلقائيا. الطريقة الأولى هي المنصة الرقمية على موقع المؤسسة: تحيين المعطيات، التصريح بالزوج(ة) والأبناء مع نسخ رقمية لعقد الزواج ورسوم ولادة الأبناء، ثم طلب البطاقات واختيار طريقة الاستلام.',
        '#الإيداع الورقي (بالبريد أو بالوحدة الإدارية الجهوية)','تحيين معطياتك ومعطيات أسرتك على المنصة أولا','هذه الاستمارة معبأة وموقعة','نسخة من البطاقة الوطنية للمنخرط(ة)، من الوجهين','نسخة من البطاقة الوطنية للزوج(ة)، من الوجهين','نسخة من عقد الزواج','نسخة من صفحة كل طفل في الدفتر العائلي (لائحة موقع المؤسسة)، وعقد ازدياده (اللائحة المطبوعة على الاستمارة)','نسخة من بيان الأجرة (اللائحة المطبوعة على الاستمارة)','صور شمسية حديثة للمنخرط(ة) والزوج(ة) والأطفال بحجم صورة البطاقة الوطنية، على ظهر كل صورة اسم صاحبها ورقم تأجير المنخرط(ة)','ظرف متنبر يحمل عنوانك','!هذه لائحة المزاولين للعمل. لائحة المتقاعدين والملحقين وذوي الحقوق مطبوعة أسفل الاستمارة.',
        '#طفل مكفول أو في وضعية إعاقة','طفل مكفول: نسخة من قرار إسناد الكفالة، مؤشر عليه من وزارة العدل','طفل في وضعية إعاقة: نسخة من شهادة توضح طبيعة الإعاقة من مؤسسة صحية عمومية، أو تقرير فحص طبي مضاد',
        '#تجديد بطاقة ضائعة أو تالفة','تحيين معطياتك على المنصة أولا','هذه الاستمارة معبأة وموقعة','نسخة من شهادة ضياع البطاقة، في حالة الضياع','نسخة من عقد الزواج (بطاقة الزوج(ة)) أو من صفحة الطفل في الدفتر العائلي (بطاقة الطفل)','صورة شمسية حديثة لصاحب البطاقة','ظرف متنبر يحمل عنوانك'],
      fr:['!Le fonctionnaire en activité est adhérent d’office. La voie principale est la plateforme du site de la Fondation : mise à jour des données, déclaration du conjoint et des enfants avec l’acte de mariage et les actes de naissance scannés, puis demande des cartes et choix du mode de réception.',
        '#Dépôt papier (par poste ou à la cellule régionale)','Mettre d’abord à jour vos données et celles de votre famille sur la plateforme','Ce formulaire rempli et signé','Copie de la CIN de l’adhérent(e), recto verso','Copie de la CIN du conjoint, recto verso','Copie de l’acte de mariage','Copie de la page de chaque enfant dans le livret de famille (liste du site de la Fondation) et son acte de naissance (liste imprimée sur le formulaire)','Copie du bulletin de paie (liste imprimée sur le formulaire)','Photos récentes de l’adhérent(e), du conjoint et des enfants, au format de la CIN, avec au verso le nom de chacun et le n° PPR de l’adhérent(e)','Enveloppe timbrée à votre adresse','!Liste valable pour les adhérents en activité. Celle des retraités, des détachés et des ayants droit est imprimée au bas du formulaire.',
        '#Enfant en kafala ou en situation de handicap','Enfant en kafala : copie de la décision de kafala visée par le Ministère de la Justice','Enfant en situation de handicap : copie de l’attestation de la nature du handicap délivrée par un établissement de santé public, ou rapport de contre-visite médicale',
        '#Renouvellement (perte ou détérioration)','Mettre d’abord à jour vos données sur la plateforme','Ce formulaire rempli et signé','Copie de la déclaration de perte, en cas de perte','Copie de l’acte de mariage (carte du conjoint) ou de la page de l’enfant dans le livret de famille (carte de l’enfant)','Photo récente du titulaire de la carte','Enveloppe timbrée à votre adresse']},
    'docs/انخراط ذوي الحقوق - مؤسسة محمد السادس.pdf':{src:['fm6Adh'],
      ar:['استمارة طلب الانخراط معبأة بالكامل وموقعة','نسختان من التصريح بالشرف، معبأتان وموقعتان','نسخة من شهادة المعاش','نسخة من البطاقة الوطنية للأرمل(ة)','نسخة من البطاقة الوطنية للمنخرط المتوفى','نسخة من عقد الزواج','نسخة من صفحة الطفل في الدفتر العائلي','!تُحيَّن المعطيات أولا على المنصة الرقمية للمؤسسة، ثم يُرسَل الملف إلى البريد الإلكتروني للوحدة الإدارية الجهوية، أو بالبريد المضمون إلى مقر المؤسسة، أو يُودَع مباشرة.'],
      fr:['Formulaire de demande d’adhésion entièrement rempli et signé','Deux exemplaires de la déclaration sur l’honneur, remplis et signés','Copie de l’attestation de pension','Copie de la CIN du veuf ou de la veuve','Copie de la CIN de l’adhérent décédé','Copie de l’acte de mariage','Copie de la page de l’enfant dans le livret de famille','!Mettre d’abord à jour les données sur la plateforme de la Fondation, puis envoyer le dossier par e-mail à la cellule régionale, par courrier recommandé au siège, ou le déposer directement.']},
    'docs/انخراط المتقاعدين - مؤسسة محمد السادس.pdf':{src:['fm6Adh'],
      ar:['استمارة طلب الانخراط معبأة بالكامل وموقعة','نسختان من التصريح بالشرف، معبأتان وموقعتان','نسخة من البطاقة الوطنية للمنخرط(ة) المتقاعد(ة)','نسخة من شهادة المعاش ومن قرار الإحالة على التقاعد (وثائق تكميلية تُطلب عند الاقتضاء)','!يهم المحالين على التقاعد ومن سيُحالون عليه خلال السنة الجارية. تُحيَّن المعطيات أولا على المنصة الرقمية للمؤسسة.'],
      fr:['Formulaire de demande d’adhésion entièrement rempli et signé','Deux exemplaires de la déclaration sur l’honneur, remplis et signés','Copie de la CIN de l’adhérent(e) retraité(e)','Copie de l’attestation de pension et de la décision de mise à la retraite (pièces complémentaires demandées au besoin)','!Concerne les retraités et ceux qui partent à la retraite dans l’année. Mettre d’abord à jour les données sur la plateforme de la Fondation.']},
    'docs/انخراط الملحقين - مؤسسة محمد السادس.pdf':{src:['fm6Adh','form'],
      ar:['استمارة طلب الانخراط معبأة بالكامل وموقعة','نسختان من التصريح بالشرف، معبأتان وموقعتان','نسخة من البطاقة الوطنية للتعريف','قرار الإلحاق','نسخة من شهادة الأجرة تتضمن وضعيتك المالية الحالية','شهادة الأجرة الخاصة بآخر راتب قبل الإلحاق','!تُحيَّن المعطيات أولا على المنصة الرقمية للمؤسسة.'],
      fr:['Formulaire de demande d’adhésion entièrement rempli et signé','Deux exemplaires de la déclaration sur l’honneur, remplis et signés','Copie de la CIN','Décision de détachement','Copie de l’attestation de salaire indiquant votre situation financière actuelle','Attestation de salaire du dernier traitement perçu avant le détachement','!Mettre d’abord à jour les données sur la plateforme de la Fondation.']},
    'docs/طلب الاستفادة من منحة أداء فريضة الحج 1448هـ - 2027م - مؤسسة محمد السادس.pdf':{src:['fm6Hajj'],
      ar:['#قبل الحج (التنظيم الرسمي)','هذه الاستمارة معبأة وموقعة','نسخة من البطاقة الوطنية للتعريف','شهادة الأجرة أو المعاش، لا يتعدى تاريخها 3 أشهر','شهادة الانتقاء لأداء الحج برسم 1448هـ مسلمة من السلطات المختصة (عبر التنظيم الرسمي أو تنظيم الوكالات)، أو ما يفيد الاستفادة من إحدى المساعدات الإدارية','!يُطلب قبل انتهاء فترة أداء واجبات الحج التي تحددها وزارة الأوقاف والشؤون الإسلامية.',
        '#بعد الرجوع من الحج (آخر أجل 31 أكتوبر 2027)','!لمن سيحج مع وكالة أسفار، ولمن تعذر عليه الإيداع قبل الحج أو كان ملفه غير مكتمل.','هذه الاستمارة معبأة وموقعة','نسخة من البطاقة الوطنية للتعريف','شهادة الأجرة أو المعاش، لا يتعدى تاريخها 3 أشهر','نسخة من الصفحة الأولى لجواز السفر والصفحات التي تحمل تأشيرة الدخول إلى السعودية أو الخروج منها','نسخة من وصل الأداء','!من شروطها: 5 سنوات من الانخراط على الأقل، السلم 1 إلى 9 (أو السلم 10 مع 64 سنة على الأقل يوم 10 ماي 2027)، وعدم الاستفادة منها من قبل.'],
      fr:['#Avant le Hajj (circuit officiel)','Ce formulaire rempli et signé','Copie de la CIN','Attestation de salaire ou de pension de moins de 3 mois','Attestation de sélection pour le Hajj 1448 délivrée par les autorités compétentes (circuit officiel ou agences), ou justificatif d’une aide administrative','!À déposer avant la fin de la période de paiement des frais du Hajj fixée par le Ministère des Habous.',
        '#Après le retour (au plus tard le 31 octobre 2027)','!Pour ceux qui partent avec une agence de voyages, qui n’ont pas pu déposer leur dossier avant le Hajj ou dont le dossier était incomplet.','Ce formulaire rempli et signé','Copie de la CIN','Attestation de salaire ou de pension de moins de 3 mois','Copie de la 1re page du passeport et des pages portant les visas d’entrée ou de sortie d’Arabie saoudite','Copie du reçu de paiement','!Conditions : au moins 5 ans d’adhésion, échelle 1 à 9 (ou échelle 10 et 64 ans au 10 mai 2027), ne pas en avoir déjà bénéficié.']},
    'docs/طلب تجديد المساعدة الجزافية للطفل التوحدي - مؤسسة محمد السادس - 2026.pdf':{src:['form'],
      ar:['الاستمارة معبأة وموقعة منك، وموقعة ومصادق على توقيعها من مرافق(ة) الحياة المدرسية، ومعبأة وموقعة ومختومة من المختص في الحركية النفسية أو تقويم النطق','إذا كان المرافق أحد الوالدين: تصريح بالشرف بعدم مزاولة أي نشاط مهني وبالتفرغ لمرافقة الطفل','نسخة من البطاقة الوطنية لمرافق(ة) الحياة المدرسية','شهادة طبية حديثة (أقل من 3 أشهر) من طبيب نفسي للأطفال أو طبيب نفسي، تحدد حاجة الطفل إلى التتبع','شهادة التمدرس أو شهادة التتبع لدى جمعية متخصصة برسم السنة الدراسية','نموذج شيك أو شهادة RIB أصلية باسم المنخرط(ة)','!ملف لكل طفل. الاستمارة المنشورة هنا خاصة بسنة 2026 (الإيداع من 2 يناير إلى 31 مارس 2026)؛ انتظر استمارة السنة الجديدة على موقع المؤسسة.'],
      fr:['Le formulaire rempli et signé par l’adhérent, signé et légalisé par l’AVS, rempli, signé et cacheté par les praticiens (psychomotricien, orthophoniste)','Si l’AVS est l’un des parents : déclaration sur l’honneur de ne pas exercer d’activité professionnelle et de se consacrer à l’accompagnement de l’enfant','Copie de la CIN de l’AVS','Certificat médical récent (moins de 3 mois) du pédopsychiatre ou du psychiatre précisant le suivi nécessaire','Attestation de scolarisation ou de suivi par une association spécialisée pour l’année scolaire','Spécimen de chèque ou attestation de RIB originale de l’adhérent(e)','!Un dossier par enfant. Le formulaire publié ici est celui de 2026 (dépôt du 02/01 au 31/03/2026) ; attendez celui de la nouvelle année sur le site de la Fondation.']},
    'docs/طلب الانخراط في التعاضدية العامة للتربية الوطنية - القطاع التكميلي.pdf':{src:['mgen'],
      ar:['#المنخرط(ة)','مطبوع القطاع التكميلي ومطبوع التأمين الإجباري عن المرض، معبآن وعليهما توقيع المشغل وطابعه','4 صور للمنخرط(ة)','نسختان من البطاقة الوطنية للتعريف','شهادتان للأجرة (أو شهادتان للمعاش بالنسبة للمتقاعد)','نسخة من بطاقة الانخراط في التعاضدية',
        '#الأبناء','أقل من 16 سنة: عقد ازدياد كل طفل','من 16 إلى 21 سنة: عقد الازدياد، شهادة مدرسية حديثة، نسخة من بطاقته الوطنية','21 سنة فما فوق: شهادة مدرسية حديثة، نسخة من بطاقته الوطنية، شهادة العزوبة','المنخرطة تضيف: شهادة الكفالة العدلية ونسخة من البطاقة الوطنية للزوج؛ والأرملة تضيف شهادة المعاش',
        '#الزوجة','نسخة من البطاقة الوطنية','صورتان فوتوغرافيتان','نسخة من عقد الزواج','شهادة عدم الشغل',
        '#الزوج','نسخة من البطاقة الوطنية','صورتان فوتوغرافيتان','شهادة عدم الملكية من مصلحة الضرائب','شهادة عدم الشغل','شهادة عدم التوفر على الباتانتا من المحكمة التجارية','نسخة من عقد الزواج'],
      fr:['#Adhérent(e)','Imprimé du secteur complémentaire et imprimé de l’AMO, remplis, signés et cachetés par l’employeur','4 photos de l’adhérent(e)','Deux copies de la CIN','Deux attestations de salaire (ou deux attestations de pension pour le retraité)','Copie de la carte d’adhésion à la mutuelle',
        '#Enfants','Moins de 16 ans : acte de naissance de chaque enfant','De 16 à 21 ans : acte de naissance, certificat de scolarité récent, copie de sa CIN','21 ans et plus : certificat de scolarité récent, copie de sa CIN, attestation de célibat','L’adhérente ajoute : certificat adoulaire de kafala (prise en charge) et copie de la CIN de l’époux ; la veuve ajoute l’attestation de pension',
        '#Épouse','Copie de la CIN','2 photos','Copie de l’acte de mariage','Attestation de non-emploi',
        '#Époux','Copie de la CIN','2 photos','Attestation de non-propriété délivrée par les impôts','Attestation de non-emploi','Attestation de non-inscription à la patente (tribunal de commerce)','Copie de l’acte de mariage']},
    'docs/طلب تغيير العنوان - CMR.pdf':{src:['cmr'],
      ar:['طلب تغيير العنوان (هذه الاستمارة)، إذا أرسلته بالبريد الإلكتروني أو عبر مكتب الضبط الرقمي','نسخة من البطاقة الوطنية للتعريف أو شهادة السكنى'],
      fr:['Demande de changement d’adresse (ce formulaire), en cas d’envoi par e-mail ou par le bureau d’ordre digital','Copie de la CNIE ou certificat de résidence']},
    'docs/طلب تغيير المعطيات البنكية - CMR.pdf':{src:['cmr'],
      ar:['طلب تغيير المعطيات البنكية (هذه الاستمارة)','نسخة من البطاقة الوطنية للتعريف (إذا أُرسل الطلب بالبريد أو عبر مكتب الضبط الرقمي)','شهادة التعريف البنكي (RIB) أو شيك ملغى','!يُنفَّذ التحويل إلى الحساب الجديد في أجل أقصاه الدفعة الثانية التي تلي تاريخ الطلب.'],
      fr:['Demande de changement de coordonnées bancaires (ce formulaire)','Copie de la CNIE (en cas d’envoi par courrier ou par le bureau d’ordre digital)','Attestation de RIB ou chèque annulé','!Le virement sur le nouveau compte prend effet au plus tard à la deuxième échéance qui suit la demande.']},
    'docs/طلب وساطة - CMR.pdf':{src:['form'],
      ar:['هذه الاستمارة معبأة وموقعة','نسخة من الشكاية المكتوبة التي سبق أن وجهتها إلى مصالح الصندوق (لا يُقبل طلب الوساطة بدونها)','نسخ المراسلات المتبادلة مع الصندوق ومع المؤسسات الأخرى (يُستحسن إرفاقها لتسريع معالجة الطلب)'],
      fr:['Ce formulaire rempli et signé','Copie de la réclamation écrite adressée auparavant aux services de la CMR (sans elle, la médiation n’est pas recevable)','Copies des courriers échangés avec la CMR et les autres institutions (souhaitables pour accélérer le traitement)']},
    'docs/ملف العاهة - CMR.pdf':{src:['cmr','form'],
      ar:['#التعويضات العائلية عن ابن في وضعية إعاقة (لصاحب المعاش)','طلب خطي مؤرخ، عليه توقيعك ورقم المعاش ورقم الهاتف','عقد ازدياد الطفل أو نسخة من بطاقته الوطنية','ملف العاهة (هذه الاستمارة) وعليه صورة الطفل والتصريح بالشرف موقعا: يملأ الطبيب المعالج إطاره، وتصادق عليه اللجنة الطبية الإقليمية','نسخة من عقد الزواج (إذا كان الابن متزوجا)','شهادة RIB أو شيك ملغى، للأطفال المصابين بعاهة غير ذهنية والبالغين أكثر من 18 سنة'],
      fr:['#Allocations familiales pour un enfant en situation de handicap (pensionné)','Demande manuscrite datée, avec votre signature, le n° de pension et le téléphone','Acte de naissance de l’enfant ou copie de sa CNIE','Dossier d’infirmité (ce formulaire), avec la photo de l’enfant et la déclaration sur l’honneur signée : cadre du médecin traitant et visa de la commission médicale provinciale','Copie de l’acte de mariage (si l’enfant est marié)','RIB ou chèque barré, pour les enfants de plus de 18 ans atteints d’une infirmité autre que mentale']},
    'docs/البطاقة الفردية للانخراط في نظام التقاعد التكميلي - CMR.pdf':{src:['cmr'],
      ar:['البطاقة الفردية للانخراط (هذه الاستمارة)','الترخيص بالاقتطاع (استمارة «ترخيص بالاقتطاع» في نفس التبويب)'],
      fr:['Bulletin individuel d’adhésion (ce formulaire)','Autorisation de précompte (formulaire du même onglet)']},
    'docs/طلب تصفية التقاعد - التقاعد التكميلي - CMR.pdf':{src:['cmr'],
      ar:['طلب تصفية المعاش «التكميلي» (هذه الاستمارة)','طلب التوقف عن أداء الاشتراكات (استمارة في نفس التبويب)','شهادة RIB أو شيك ملغى'],
      fr:['Demande de liquidation de la pension Attakmili (ce formulaire)','Demande d’interruption des cotisations (formulaire du même onglet)','RIB ou chèque barré']},
    'docs/طلب الاسترداد الجزئي - التقاعد التكميلي - CMR.pdf':{src:['form'],
      ar:['هذه الاستمارة معبأة وموقعة','شهادة التوطين البنكي (RIB) أو شيك ملغى، مطابق للحساب المكتوب في الطلب'],
      fr:['Ce formulaire rempli et signé','Attestation de RIB ou chèque annulé, correspondant au compte indiqué']}
  };
  /* smooth swap of a grid's content: dir 1 = next page, -1 = previous, 0 = plain fade */
  function swapAnim(el,dir,render){var rtl=root.dir!=='ltr',x=dir?((dir>0)!==rtl?-28:28):0;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){render();return}
    el.style.setProperty('--pgx',x+'px');el.classList.remove('pg-in');el.classList.add('pg-out');
    setTimeout(function(){render();el.classList.remove('pg-out');el.style.setProperty('--pgx',(-x)+'px');void el.offsetWidth;el.classList.add('pg-in');
      setTimeout(function(){el.classList.remove('pg-in')},320)},160)}
  var org='all',dpage=0,docsH={};
  var orgsEl=document.getElementById('orgs'),docsEl=document.getElementById('docs'),dq=document.getElementById('dq');
  function renderDocs(){if(!docsEl)return;var l=root.lang,q=norm(dq.value.trim());
    orgsEl.innerHTML=ORGS.filter(function(o){return o[0]==='all'||DOCSG.some(function(d){return d.o===o[0]})}).map(function(o){return '<button type="button" class="chip" data-o="'+o[0]+'" aria-pressed="'+(o[0]===org)+'">'+(l==='ar'?o[1]:o[2])+'</button>'}).join('');
    var on={};ORGS.forEach(function(o){on[o[0]]=o});
    var res=DOCSG.filter(function(d){return (org==='all'||d.o===org)&&(!q||norm([d.ar,d.fr,d.dar,d.dfr,on[d.o][1],on[d.o][2]].concat(DQR[d.file]?DQR[d.file].ar.concat(DQR[d.file].fr):[]).join(' ')).indexOf(q)>=0)});
    var per=window.matchMedia('(max-width:640px)').matches?6:9,pages=Math.max(1,Math.ceil(res.length/per));if(dpage>=pages)dpage=pages-1;if(dpage<0)dpage=0;var all=res;res=res.slice(dpage*per,dpage*per+per);
    docsEl.innerHTML=res.length?res.map(function(d){return '<article class="dc"><div class="top"><span class="org">'+(l==='ar'?on[d.o][1]:on[d.o][2])+'</span>'+(d.file?'':'<span class="ph-tag">'+(l==='ar'?'محتوى مؤقت':'Contenu provisoire')+'</span>')+'<span class="fmt">'+d.f+'</span></div><h3>'+esc(d[l])+'</h3><p>'+esc(l==='ar'?d.dar:d.dfr)+'</p>'+(DQR[d.file]?'<button type="button" class="dqr-b" data-dqr="'+esc(d.file)+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/></svg>'+(l==='ar'?'الوثائق المطلوبة':'Pièces à fournir')+'<b>'+DQR[d.file][l].filter(function(x){return x[0]!=='#'&&x[0]!=='!'}).length+'</b></button>':'')+'<div class="ft"><span class="size">PDF · '+((d.kb||76)>=1024?(l==='fr'?((d.kb/1024).toFixed(1).replace('.',',')+' Mo'):((d.kb/1024).toFixed(1)+' MB')):((d.kb||76)+(l==='fr'?' Ko':' KB')))+'</span><span class="btns"><button class="pv" type="button" data-preview="'+d.file+'" data-title="'+esc(d[l])+'" data-fname="'+(d.file.split('/').pop())+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>'+(l==='ar'?'معاينة':'Aperçu')+'</button><a class="dl" href="'+d.file+'" download><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>'+(l==='ar'?'تحميل':'Télécharger')+'</a></span></div></article>'}).join(''):'<div class="arc-empty">'+(l==='ar'?'لا توجد وثيقة بهذا الاسم.':'Aucun document trouvé.')+'</div>';
    /* keep the grid as tall as a full page, so a short last page doesn't pull the sections below upwards */
    docsEl.style.minHeight='';if(all.length>per){if(res.length===per)docsH[per]=docsEl.offsetHeight;if(docsH[per])docsEl.style.minHeight=docsH[per]+'px'}
    var pg=document.getElementById('docsPg');if(all.length<=per){pg.hidden=true}else{pg.hidden=false;
      pg.innerHTML='<button type="button" class="pg-b" data-pg="-1"'+(dpage===0?' disabled':'')+' aria-label="'+(l==='ar'?'السابق':'Précédent')+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>'+
        '<span class="pg-n">'+(l==='ar'?'صفحة ':'Page ')+(dpage+1)+' / '+pages+'<small>'+all.length+(l==='ar'?' وثيقة':' documents')+'</small></span>'+
        '<button type="button" class="pg-b" data-pg="1"'+(dpage>=pages-1?' disabled':'')+' aria-label="'+(l==='ar'?'التالي':'Suivant')+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>'}
  }
  if(docsEl){orgsEl.addEventListener('click',function(e){var b=e.target.closest('[data-o]');if(b&&b.dataset.o!==org){org=b.dataset.o;dpage=0;swapAnim(docsEl,0,renderDocs)}});
  dq.addEventListener('input',function(){dpage=0;renderDocs()});
  document.getElementById('docsPg').addEventListener('click',function(e){var b=e.target.closest('[data-pg]');if(!b||b.disabled)return;var d=+b.dataset.pg;dpage+=d;swapAnim(docsEl,d,renderDocs);var t=document.getElementById('orgs').getBoundingClientRect().top;if(t<0||t>innerHeight)document.getElementById('orgs').scrollIntoView({behavior:'smooth',block:'start'})});
  window.matchMedia('(max-width:640px)').addEventListener('change',function(){docsH={};renderDocs()});}

  /* ===== Teacher guide: useful official links (checked 2026-12-09, additions 2026-12-18; outbound only, open in a new tab) ===== */
  var ULCAT=[['all','الكل','Tous'],['men','وزارة التربية الوطنية','Ministère de l’Éducation'],['pay','الأجرة والتقاعد','Salaire et retraite'],['health','الصحة والتغطية','Santé et couverture'],['social','الأعمال الاجتماعية','Œuvres sociales'],['law','الوظيفة العمومية والقوانين','Fonction publique et textes'],['citizen','خدمات إدارية عامة','Démarches administratives']];
  var ULINKS=[
    {c:'men',u:'https://www.men.gov.ma',ar:'وزارة التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل',fr:'Ministère de l’Éducation nationale',dar:'الموقع الرسمي: المذكرات والمستجدات والمباريات والنتائج.',dfr:'Site officiel : notes ministérielles, actualités, concours, résultats.'},
    {c:'men',u:'https://massar.men.gov.ma',ar:'مسار: فضاء الأستاذ',fr:'Massar : espace enseignant',dar:'مسك النقط والغياب واستعمال الزمن (الدخول بحساب الوزارة).',dfr:'Saisie des notes, absences, emplois du temps (compte MEN).'},
    {c:'men',u:'https://massarservice.men.gov.ma/moutamadris/Account',ar:'مسار متمدرس: فضاء التلميذ',fr:'Massar Moutamadris : espace élève',dar:'حساب التلميذ على منظومة مسار: النقط ونتائج الامتحانات.',dfr:'Compte élève Massar : notes et résultats des examens.'},
    {c:'men',u:'https://massarservice.men.gov.ma/waliye/Account',ar:'مسار ولي: فضاء ولي الأمر',fr:'Massar Waliye : espace parents',dar:'حساب ولي الأمر لتتبع تمدرس الأبناء ونقطهم وغيابهم.',dfr:'Compte parent : suivi de la scolarité, des notes et des absences.'},
    {c:'men',u:'https://notifrh.men.gov.ma',ar:'تبليغ: الوضعية الإدارية والمالية',fr:'NotifRH : situation administrative',dar:'الاطلاع على القرارات الإدارية ووضعيتك الإدارية والمالية.',dfr:'Décisions et situation administrative et financière.'},
    {c:'men',u:'https://haraka.men.gov.ma',ar:'الحركة الانتقالية',fr:'Haraka : mouvement',dar:'المشاركة في الحركة الانتقالية وتتبع نتائجها.',dfr:'Participer au mouvement et suivre les résultats.'},
    {c:'men',u:'https://telmidtice.men.gov.ma',ar:'تلميذ تيس',fr:'TelmidTICE',dar:'دروس وموارد رقمية للقسم.',dfr:'Cours et ressources numériques pour la classe.'},
    {c:'men',u:'https://www.csefrs.ma',ar:'المجلس الأعلى للتربية والتكوين',fr:'Conseil Supérieur de l’Éducation (CSEFRS)',dar:'التقارير والآراء والدراسات حول المنظومة التربوية.',dfr:'Rapports, avis et études sur le système éducatif.'},
    {c:'pay',u:'https://www.tgr.gov.ma',ar:'الخزينة العامة للمملكة',fr:'Trésorerie Générale du Royaume (TGR)',dar:'معلومات حول أجور الموظفين.',dfr:'Informations sur la paie des fonctionnaires.'},
    {c:'pay',u:'https://eservices.tgr.gov.ma/my/auth/login',ar:'الخدمات الإلكترونية للخزينة',fr:'TGR e-services',dar:'تحميل بيان الأجرة وشهادة الأجرة.',dfr:'Bulletin de paie et attestation de salaire.'},
    {c:'pay',u:'https://www.cmr.gov.ma',ar:'الصندوق المغربي للتقاعد',fr:'Caisse Marocaine des Retraites (CMR)',dar:'تقاعد الموظفين الرسميين: الأدلة والخدمات.',dfr:'Retraite des fonctionnaires titulaires : guides et services.'},
    {c:'pay',u:'https://www.cmr.gov.ma/Portal/cmr/formulaires',ar:'مطبوعات الصندوق المغربي للتقاعد',fr:'Formulaires de la CMR',dar:'كل مطبوعات الصندوق: المعاش، التكميلي، التصريحات.',dfr:'Tous les formulaires : pension, Attakmili, déclarations.'},
    {c:'pay',u:'https://www.rcar.ma',ar:'النظام الجماعي لمنح رواتب التقاعد',fr:'RCAR',dar:'تقاعد الأعوان المتعاقدين والمؤقتين بالدولة والجماعات الترابية، ومستخدمي المؤسسات العمومية.',dfr:'Retraite des agents contractuels et temporaires de l’État et des collectivités territoriales, et du personnel des établissements publics.'},
    {c:'health',u:'https://www.mgen.ma',ar:'التعاضدية العامة للتربية الوطنية',fr:'MGEN',dar:'تعاضدية نساء ورجال التعليم: الانخراط والخدمات والمستجدات.',dfr:'Mutuelle des enseignants : adhésion, services, actualités.'},
    {c:'health',u:'https://www.mgen.ma/login/adherent',ar:'فضاء المنخرط: التعاضدية',fr:'MGEN : espace adhérent',dar:'تتبع ملفات المرض.',dfr:'Suivi des dossiers maladie.'},
    {c:'health',u:'https://www.mgen.ma/document',ar:'وثائق الانخراط في التعاضدية',fr:'MGEN : pièces d’adhésion',dar:'الوثائق المطلوبة للانخراط وإضافة الزوج(ة) والأبناء.',dfr:'Pièces pour adhérer et ajouter conjoint et enfants.'},
    {c:'health',u:'https://www.wafaassurance.ma',ar:'وفا للتأمين',fr:'Wafa Assurance',dar:'تدبّر التغطية الصحية التكميلية ⁦AMC+⁩ لمنخرطي مؤسسة محمد السادس ابتداء من 1 يناير 2027.',dfr:'Gère la couverture complémentaire AMC+ des adhérents de la Fondation Mohammed VI dès le 1er janvier 2027.'},
    {c:'health',u:'https://www.cnops.org.ma/ar',ar:'الصندوق الوطني لمنظمات الاحتياط الاجتماعي',fr:'CNOPS',dar:'التأمين الإجباري عن المرض للموظفين: الملفات والتعويضات (إلى أن ينتقل إلى CNSS يوم 1 فبراير 2027).',dfr:'AMO des fonctionnaires : dossiers et remboursements (jusqu’au transfert à la CNSS le 1er février 2027).'},
    {c:'health',u:'https://www.cnss.ma',ar:'الصندوق الوطني للضمان الاجتماعي',fr:'CNSS',dar:'التأمين الإجباري عن المرض والضمان الاجتماعي.',dfr:'Assurance maladie obligatoire et sécurité sociale.'},
    {c:'health',u:'https://www.macnss.ma/ar/',ar:'MACNSS: فضاء المؤمَّن',fr:'MACNSS : espace assuré',dar:'حسابك في CNSS: تتبع ملفات المرض والتعويضات.',dfr:'Votre compte CNSS : suivi des dossiers maladie et des remboursements.'},
    {c:'social',u:'https://www.fm6education.ma',ar:'مؤسسة محمد السادس للنهوض بالأعمال الاجتماعية للتربية والتكوين',fr:'Fondation Mohammed VI (FM6 Éducation)',dar:'الخدمات الاجتماعية: السكن، القروض، الأسفار، المنح.',dfr:'Prestations : logement, crédits, voyages, bourses.'},
    {c:'social',u:'https://espaceadherent.fm6education.ma',ar:'فضاء المنخرط: مؤسسة محمد السادس',fr:'FM6 : espace adhérent',dar:'طلب البطاقة، التصريح بالزوج(ة) والأبناء، التغطية التكميلية.',dfr:'Carte, déclaration conjoint et enfants, AMC+.'},
    {c:'social',u:'https://www.fm6education.ma/les-adherents/carte-dadhesion/',ar:'بطاقة الانخراط: مؤسسة محمد السادس',fr:'FM6 : carte d’adhésion',dar:'طريقة الحصول على بطاقة الانخراط.',dfr:'Procédure pour obtenir la carte d’adhésion.'},
    {c:'social',u:'https://zephyr.ma',ar:'زفير: مؤسسات الاصطياف',fr:'Zephyr : séjours',dar:'حجز الإقامات والعطل بمؤسسات زفير التابعة للمؤسسة.',dfr:'Réservation de séjours dans les établissements Zephyr de la Fondation.'},
    {c:'social',u:'https://www.oncf-voyages.ma',ar:'حجز تذاكر القطار',fr:'ONCF Voyages',dar:'شراء تذاكر القطار (تخفيض لمنخرطي المؤسسة).',dfr:'Billets de train (réduction pour les adhérents FM6).'},
    {c:'law',u:'https://www.mmsp.gov.ma',ar:'وزارة الذكاء الاصطناعي والتحول الرقمي وإصلاح الإدارة',fr:'Ministère chargé de la Transition numérique et de la Réforme de l’administration',dar:'النظام الأساسي للوظيفة العمومية والمناشير.',dfr:'Statut de la fonction publique et circulaires.'},
    {c:'law',u:'https://www.emploi-public.ma',ar:'بوابة التشغيل العمومي',fr:'Emploi public',dar:'كل مباريات الوظيفة العمومية.',dfr:'Tous les concours de la fonction publique.'},
    {c:'law',u:'https://adala.justice.gov.ma',ar:'بوابة عدالة: النصوص القانونية',fr:'Adala : textes juridiques',dar:'القوانين والمراسيم (النظام الأساسي، التقاعد…).',dfr:'Lois et décrets (statut, retraite…).'},
    {c:'law',u:'https://www.sgg.gov.ma',ar:'الأمانة العامة للحكومة',fr:'Secrétariat Général du Gouvernement',dar:'الجريدة الرسمية.',dfr:'Bulletin officiel.'},
    {c:'citizen',u:'https://www.idarati.ma',ar:'إدارتي: بوابة المساطر الإدارية',fr:'Idarati : démarches administratives',dar:'الوثائق المطلوبة لكل مسطرة إدارية.',dfr:'Pièces à fournir pour chaque démarche.'},
    {c:'citizen',u:'https://www.chikaya.ma',ar:'البوابة الوطنية للشكايات',fr:'Chikaya : réclamations',dar:'تقديم شكاية إلى الإدارة وتتبعها.',dfr:'Déposer et suivre une réclamation auprès de l’administration.'},
    {c:'citizen',u:'https://bodigital.gov.ma',ar:'مكتب الضبط الرقمي',fr:'Bureau d’ordre digital',dar:'إرسال مراسلة رسمية إلى إدارة عبر الإنترنت.',dfr:'Envoyer un courrier officiel à une administration en ligne.'},
    {c:'citizen',u:'https://www.cnie.ma',ar:'البطاقة الوطنية للتعريف الإلكترونية',fr:'CNIE : carte nationale',dar:'المواعيد وتتبع طلب البطاقة الوطنية.',dfr:'Rendez-vous et suivi de la CNIE.'},
    {c:'citizen',u:'https://www.passeport.ma',ar:'جواز السفر البيومتري',fr:'Passeport biométrique',dar:'الوثائق المطلوبة وطلب جواز السفر وتتبعه.',dfr:'Pièces à fournir, demande et suivi du passeport.'},
    {c:'citizen',u:'https://www.tax.gov.ma',ar:'المديرية العامة للضرائب',fr:'Direction Générale des Impôts',dar:'الشواهد الجبائية والتصريحات.',dfr:'Attestations fiscales et déclarations.'},
    {c:'citizen',u:'https://www.asd.ma',ar:'الدعم الاجتماعي المباشر',fr:'Aide sociale directe',dar:'طلب الدعم الاجتماعي المباشر.',dfr:'Demande d’aide sociale directe.'},
    {c:'citizen',u:'https://www.marocmeteo.ma/ar',ar:'المديرية العامة للأرصاد الجوية',fr:'Météo Maroc (DGM)',dar:'خريطة اليقظة والنشرات الإنذارية والتوقعات، مفيدة قبل التنقل إلى المؤسسات البعيدة.',dfr:'Carte de vigilance, bulletins d’alerte et prévisions, utiles avant de rejoindre les écoles éloignées.'}
  ];
  var ulcat='all',ulCatsEl=document.getElementById('ulCats'),ulListEl=document.getElementById('ulList'),lq=document.getElementById('lq');
  function ulHost(u){return u.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'')}
  function renderLinks(){if(!ulListEl)return;var l=root.lang,q=norm(lq.value.trim()),cn={};ULCAT.forEach(function(c){cn[c[0]]=c});
    ulCatsEl.innerHTML=ULCAT.map(function(c){return '<button type="button" class="chip" data-uc="'+c[0]+'" aria-pressed="'+(c[0]===ulcat)+'">'+(l==='ar'?c[1]:c[2])+'</button>'}).join('');
    var res=ULINKS.filter(function(x){return (ulcat==='all'||x.c===ulcat)&&(!q||norm([x.ar,x.fr,x.dar,x.dfr,x.u,cn[x.c][1],cn[x.c][2]].join(' ')).indexOf(q)>=0)}),html='',last='';
    res.forEach(function(x){if(ulcat==='all'&&x.c!==last){last=x.c;html+='<h3 class="ul-g">'+(l==='ar'?cn[x.c][1]:cn[x.c][2])+'</h3>'}
      html+='<a class="ulc" href="'+x.u+'" target="_blank" rel="noopener" data-ev="رابط/'+esc(ulHost(x.u))+'"><h3>'+esc(x[l])+'</h3><p>'+esc(l==='ar'?x.dar:x.dfr)+'</p><span class="ul-u"><bdi dir="ltr">'+esc(ulHost(x.u))+'</bdi><span class="ul-go">'+(l==='ar'?'فتح ↗':'Ouvrir ↗')+'</span></span></a>'});
    ulListEl.innerHTML=html||'<p class="arc-count">'+(l==='ar'?'لا توجد نتائج.':'Aucun résultat.')+'</p>'}
  if(ulListEl){ulCatsEl.addEventListener('click',function(e){var b=e.target.closest('[data-uc]');if(b&&b.dataset.uc!==ulcat){ulcat=b.dataset.uc;swapAnim(ulListEl,0,renderLinks)}});
  lq.addEventListener('input',renderLinks);
  ulListEl.addEventListener('click',function(e){var a=e.target.closest('a.ulc');if(a&&window.faeEv)window.faeEv(a.dataset.ev)});
  renderLinks();}
  /* direct link to this tab: #liens */
  function ulHash(){if(location.hash==='#liens'){var b=document.getElementById('tabLinks');if(b){b.click();setTimeout(function(){document.getElementById('guide').scrollIntoView({block:'start'})},60)}}}
  setTimeout(ulHash,80);window.addEventListener('hashchange',ulHash);
  /* ===== Teacher guide: career calculators (tenure average #tarsim, retirement date and rate #taqaud, transfer points #haraka).
     Rules: decision 1074.24 art. 5 · law 72.14 art. 1, law 011.71 art. 4, 5, 6, 9, 12 (consolidated to 11 Dec 2025) · ministerial note 030X26 (11 March 2026) §3. Nothing is stored or sent ===== */
  (function(){
    function $(i){return document.getElementById(i)}
    function B(a,f){return '<span class="ar">'+a+'</span><span class="fr">'+f+'</span>'}
    function P(c,a,f){return '<p class="'+c+'">'+B(a,f)+'</p>'}
    function D(d){return '<bdi dir="ltr">'+('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear()+'</bdi>'}
    function N(x,l){return '<bdi dir="ltr">'+(Math.round(x*100)/100+'').replace('.',',')+(l||'')+'</bdi>'}
    function yrs(n,f){return f?N(n)+(n<2?' an':' ans'):(n===1?'سنة واحدة':n===2?'سنتين':N(n)+(n%1===0&&n>=3&&n<=10?' سنوات':' سنة'))}
    /* --- tenure average --- */
    if($('tenCalc'))(function(){
      function val(id){var v=$(id).value;if(v==='')return null;v=+v;return v>=0&&v<=20?v:NaN}
      function run(){var l=val('tcL'),p=val('tcP'),a=val('tcA'),o=$('tcOut');
        if([l,p,a].some(function(x){return x!==x})){o.innerHTML=P('gc-w1','كل نقطة تكون بين 0 و20.','Chaque note est comprise entre 0 et 20.');return}
        if(l===null||p===null||a===null){o.innerHTML='';return}
        var m=l*.5+p*.3+a*.2,h='<div class="gc-big"><b>'+N(m)+'</b><small>'+B('من 20','sur 20')+'</small></div>',ok=true;
        if(l<10){ok=false;h+=P('gc-w1','نقطة الدرس أقل من 10: تستفيد من استدراك في تقديم الدرس ومناقشته، لمرة واحدة وأخيرة.','Note de la leçon inférieure à 10 : vous avez droit à un rattrapage de cette épreuve, une seule et dernière fois.')}
        if(l<5||p<5||a<5){ok=false;h+=P('gc-w1','إحدى النقط أقل من 5: نقطة إقصائية.','L’une des notes est inférieure à 5 : note éliminatoire.')}
        if(m<10){ok=false;h+=P('gc-w1','المعدل أقل من 10: لا يستوفي شرط اقتراح الترسيم.','Moyenne inférieure à 10 : la condition de proposition n’est pas remplie.')}
        if(ok)h+=P('gc-ok','المعدل يستوفي شرط اقتراح الترسيم.','La moyenne remplit la condition de proposition de titularisation.');
        o.innerHTML=h}
      ['tcL','tcP','tcA'].forEach(function(i){$(i).addEventListener('input',run)})})();
    /* --- retirement --- */
    if($('retCalc'))(function(){
      function dt(id){var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec($(id).value);return m&&+m[1]>1900?new Date(+m[1],m[2]-1,+m[3]):null}
      function add(d,y){var r=new Date(d.getFullYear()+y,d.getMonth(),d.getDate());if(r.getMonth()!==d.getMonth())r=new Date(d.getFullYear()+y,d.getMonth()+1,0);return r}
      function mon(a,b){if(b<=a)return 0;var n=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth();return n+(b.getDate()-a.getDate())/30}
      function run(){var o=$('rcOut'),early=$('rcM2').checked,b=dt('rcB'),s=dt('rcS'),d=dt('rcD'),h='';$('rcEarly').hidden=!early;
        if(!b){o.innerHTML='';return}
        if(b.getFullYear()<1962){o.innerHTML=P('gc-w1','الحاسبة تخص من وُلد ابتداء من سنة 1962، عدا الأساتذة الباحثين.','Le calcul concerne les personnes nées à partir de 1962, hors enseignants-chercheurs.');return}
        var lim=add(b,63);
        h='<div class="gc-big"><small>'+B('حد السن (63 سنة)','Limite d’âge (63 ans)')+'</small><b>'+D(lim)+'</b></div>'+P('gc-i','يمكن تمديده إلى متم السنة الدراسية بقرار.','Elle peut être prolongée jusqu’à la fin de l’année scolaire, par décision.');
        if(!s){o.innerHTML=h;return}
        var a18=add(b,18);if(s<a18)s=a18;
        var end=lim;
        if(early){if(!d){o.innerHTML=h+P('gc-i','أدخل تاريخ المغادرة لحساب النسبة.','Indiquez la date de départ pour obtenir le taux.');return}
          if(d>=lim){o.innerHTML=h+P('gc-w1','تاريخ المغادرة يوافق حد السن أو يتجاوزه: اختر «عند بلوغ حد السن».','La date de départ atteint ou dépasse la limite d’âge : choisissez « À la limite d’âge ».');return}end=d}
        var tot=mon(s,end);if(tot<=0){o.innerHTML=h+P('gc-w1','تاريخ بداية الخدمة يجب أن يسبق تاريخ المغادرة.','Le début des services doit précéder le départ.');return}
        /* art. 9: a part of six months counts as six months from three months up, otherwise not at all */
        var sem=Math.floor(tot/6),r=tot-sem*6;var Y=(sem+(r>=3?1:0))/2,c=new Date(2017,0,1),pre=Math.min(Y,mon(s,end<c?end:c)/12),post=Y-pre;
        var aca=s.getTime()===new Date(2021,7,2).getTime(),hi=!early||Y>=41,pct=pre*(hi?2.5:2)+post*(hi?2:1.5);
        h+='<div class="gc-big"><small>'+B('النسبة من الأجر المرجعي','Taux appliqué au salaire de référence')+'</small><b>≈ '+N(Math.round(pct*10)/10,'%')+'</b></div>';
        h+=P('gc-i','مدة الخدمة المحتسبة: '+yrs(Y,0)+' ('+N(Math.round(pre*10)/10)+' قبل 2017، و'+N(Math.round(post*10)/10)+' ابتداء من 2017).','Services pris en compte : '+yrs(Y,1)+' ('+N(Math.round(pre*10)/10)+' avant 2017 et '+N(Math.round(post*10)/10)+' à partir de 2017).');
        if(pct>=90)h+=P('gc-i','المعاش بعد خصم الضريبة على الدخل لا يمكن أن يتجاوز آخر أجرة نظامية صافية من هذه الضريبة.','La pension, impôt déduit, ne peut dépasser la dernière rémunération statutaire nette de cet impôt.');
        if(aca)h+=P('gc-i','هذه نسبة معاش CMR وحده. يضاف إليه معاش RCAR عن المدة السابقة، وتُجمع المدتان لاستيفاء شروط الاستحقاق.','Ce taux ne concerne que la pension CMR. S’y ajoute celle du RCAR pour la période antérieure ; les deux périodes s’additionnent pour l’ouverture du droit.');
        if(early){if(tot>=360)h+=P('gc-ok','شرط 30 سنة من الخدمة الفعلية مستوفى في هذا التاريخ. ويُشترط أيضا أن تكون مرسما(ة).','La condition de 30 ans de services effectifs est remplie à cette date. Il faut aussi être titulaire.');
          else h+=P('gc-w1','شرط 30 سنة من الخدمة الفعلية للاستفادة من التقاعد النسبي غير مستوفى في هذا التاريخ'+(aca?' باحتساب مدة CMR وحدها.':'.'),'La condition de 30 ans de services effectifs pour la retraite proportionnelle n’est pas remplie à cette date'+(aca?', en comptant la seule période CMR.':'.'))}
        o.innerHTML=h}
      $('retCalc').addEventListener('input',run);$('retCalc').addEventListener('change',run);
      $('rcAca').addEventListener('click',function(){$('rcS').value='2021-08-02';run()})})();
    /* --- transfer points (note 030X26). Two or more bonus cases: total shown without bonus points (the note sets no rule on adding them) --- */
    if($('harCalc'))(function(){
      function n(id){var v=Math.floor(+$(id).value||0);return v<0?0:v>45?45:v}
      function run(){var s=n('hcS'),d=n('hcD'),a=n('hcA'),g=n('hcG'),k=n('hcK'),dis=n('hcH'),j=$('hcJ').checked,o=$('hcOut');
        var ps=[].slice.call(document.querySelectorAll('#hcP input:checked')).map(function(x){return +x.dataset.p});
        $('hcK').disabled=!j;if(!j)k=0;
        if(!(s||d||a||g||k||dis||j||ps.length)){o.innerHTML='';return}
        var rows=[],w='';function row(p,A,F){if(p)rows.push('<li><span>'+B(A,F)+'</span><b>'+p+'</b></li>')}
        var gp=Math.min(g,5)+Math.max(0,g-5)*2,st=s*2+d*2+a*2+gp,ch=k+dis*4,mx=ps.length?Math.max.apply(null,ps):0;
        row(s*2,'المؤسسة','Établissement');row(d*2,'المديرية الإقليمية','Direction provinciale');row(a*2,'الأكاديمية','Académie');row(gp,'المجموعة المدرسية','Groupe scolaire');row(k,'الأبناء (الالتحاق بالزوج)','Enfants (rapprochement)');row(dis*4,'أبناء في وضعية إعاقة','Enfants en situation de handicap');
        var many=ps.length>1,tot=st+ch+(many?0:mx);
        if(ps.length===1)row(mx,'نقط الامتياز','Bonification');
        if(many)w+=P('gc-w1','هذا المجموع دون نقط الامتياز. اختر حالة امتياز واحدة لإضافة نقطها.','Ce total ne comprend pas les bonifications. Cochez un seul cas pour ajouter ses points.');
        if(j)w+=P('gc-ok','طلب الالتحاق بالزوج(ة) تُمنح له الأولوية، زيادة على النقط.','La demande de rapprochement de conjoint est prioritaire, en plus des points.');
        if(s>=12)w+=P('gc-ok','12 سنة أو أكثر في المنصب الحالي: تُمنح الأولوية.','12 ans ou plus dans le poste actuel : priorité accordée.');
        if(j&&ps.length&&document.querySelector('#hcP input[value=m15]:checked'))w+=P('gc-w1','امتياز 15 نقطة للمتزوج(ة) يخص من لا يستوفي شروط طلب الالتحاق بالزوج(ة)، فلا يجتمع مع هذا الطلب.','La bonification de 15 points des enseignants mariés vise ceux qui ne remplissent pas les conditions du rapprochement : elle ne va pas avec cette demande.');
        if(s>d)w+=P('gc-w1','تحقق: سنوات المؤسسة أكثر من سنوات المديرية.','À vérifier : plus d’années dans l’établissement que dans la direction.');
        if(d>a&&a<24)w+=P('gc-w1','تحقق: سنوات المديرية أكثر من سنوات الأكاديمية.','À vérifier : plus d’années dans la direction que dans l’académie.');
        if(s&&s<2)w+=P('gc-w1','الحركة الوطنية تشترط سنتين دراسيتين في المنصب الحالي. أما الحركتان الجهوية والإقليمية فتشترطان سنة واحدة على الأقل.','Le mouvement national exige deux années scolaires dans le poste actuel ; les mouvements régional et provincial, au moins un an.');
        o.innerHTML='<div class="gc-big"><small>'+(many?B('مجموع نقطك دون نقط الامتياز','Votre total hors bonifications'):B('مجموع نقطك','Votre total'))+'</small><b>'+tot+'</b><small>'+B('نقطة','points')+'</small></div><ul class="gc-rows">'+rows.join('')+'</ul>'+w}
      $('harCalc').addEventListener('input',run);$('harCalc').addEventListener('change',run);run()})();
    /* direct links: #tarsim, #taqaud, #haraka, and #tarsim-<key>… opens that card */
    var H={tarsim:'tabTen',taqaud:'tabRet',haraka:'tabHar'};
    function go(){var h=location.hash.slice(1),b=$(H[h.split('-')[0]]);if(b){b.click();var d=h.indexOf('-')>0?$(h):null;if(d)d.open=true;setTimeout(function(){(d||$('guide')).scrollIntoView({block:'start'})},60)}}
    setTimeout(go,80);window.addEventListener('hashchange',go);
  })();
  /* net salary calculator #ajr (tab «الأجرة الصافية»): official texts only, see the sources list under the form */
  (function(){
    var f=document.getElementById('ajForm');if(!f)return;
    var $=function(id){return document.getElementById(id)};
    /* decree 2.24.140 art. 66: indices by grade; 'e' = exceptional step (other cadres) */
    var IDX={'2':[275,300,326,351,377,402,428,456,484,512],
      '1':[336,369,403,436,472,509,542,574,606,639],'x':[704,746,779,812,840,870,900,930]};
    var G13=[675,690,704],EXC={'2':564,'1':704};
    function steps(c,g){var a=IDX[g].map(function(v,i){return{n:i+1,i:v}});
      if(g==='1'&&c==='p')G13.forEach(function(v,i){a.push({n:11+i,i:v})});
      else if(c==='l'&&EXC[g])a.push({n:'e',i:EXC[g]});
      else if(c==='p'&&g==='2')a.push({n:'e',i:EXC[g]});
      return a}
    /* decree 2.73.723 art. 2: annual base pay by index brackets */
    function base(i){var y=Math.min(i,100)*98.85+Math.max(0,Math.min(i,150)-100)*79.62+Math.max(0,i-150)*50.92;return y/12}
    /* decree 2.24.140 art. 59 (from 1 Jan 2025): [teaching, charges, supervision] */
    function allow(c,g,n){var hi=n==='e'||n>=6;
      if(g==='2')return[hi?5928:5741,1000,hi?700:0];
      if(g==='1'){if(!hi)return[7475,1000,950];if(c==='p'&&n>=11)return[9475,1000,3600];return[9060,1000,3600]}
      return[n>=3?12677:10758,1000,5500]}
    /* decree 2.02.860 as amended by 2.24.141: complementary allowance, qualifying teachers working in a lycée */
    function compl(c,g){if(c!=='l'||!f.querySelector('[name=ajw]:checked')||f.querySelector('[name=ajw]:checked').value!=='1')return 0;return{'2':646,'1':758,'x':807}[g]||0}
    var ZONE={A:.25,B:.15,C:.10};
    /* fm6education.ma, contributions page (law 79.19) */
    var FM6={'2':40,'1':45,'x':50};
    /* finance law 60-26 (2027, BO 7568 bis, art. 247-XXXXVII): annual brackets [upper, rate, deduction] */
    var IR27=[[60000,0,0],[80000,.10,6000],[100000,.20,14000],[180000,.34,28000],[Infinity,.37,33400]];
    /* 2026: art. 73-I as set by finance law 2025 (BO 7362) */
    var IR26=[[40000,0,0],[60000,.10,4000],[80000,.20,10000],[100000,.30,18000],[180000,.34,22000],[Infinity,.37,27400]];
    function ir(y,T){for(var k=0;k<T.length;k++)if(y<=T[k][0])return Math.max(0,y*T[k][1]-T[k][2]);return 0}
    /* professional expenses (art. 59-I) and family reduction (art. 74-I), annual amounts */
    var TAX={'27':{T:IR27,fp:function(g){return Math.min(.45*g,35000)},per:700,cap:4200},
      '26':{T:IR26,fp:function(g){return g<=78000?.35*g:Math.min(.25*g,35000)},per:600,cap:3600}};
    function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
    function calc(c,g,n,i,o){
      var B=base(i),R=B*ZONE[o.z],A=allow(c,g,n),At=A[0]+A[1]+A[2],C=compl(c,g);
      var kids=Math.min(o.k,6),F=Math.min(kids,3)*300+Math.max(0,kids-3)*100;
      var S=B+R+At+C;                                   /* taxable gross (family allowances are exempt) */
      var pb=B+B*.10+At;                                /* law 011.71 art. 11 and annex: residence at zone C rate; the complementary allowance (decree 2.02.860) is not in the annex */
      var cmr=.14*pb;
      var amo=clamp(.025*pb,70,400);                    /* law 65.00 art. 106: same base as the pension deduction */
      var mc=o.m?clamp(.018*B,6,50):0,ma=o.m?clamp(.02*S,54,125):0;
      var X=TAX[o.y],fp=X.fp(S*12)/12;
      var nt=(S-fp-cmr-amo-mc-ma)*12;                   /* tax code art. 59-II and III: pension, AMO and mutual fund contributions */
      var pers=Math.min(kids+(o.s?1:0),6),tax=Math.max(0,ir(Math.max(0,nt),X.T)-Math.min(pers*X.per,X.cap))/12;
      var fm=FM6[g];                                    /* FM6 monthly contribution, grade 2 = scale 10, grade 1 = scale 11; taken after tax */
      var gross=S+F,net=gross-cmr-amo-mc-ma-fm-tax;
      return{B:B,R:R,A:A,C:C,F:F,gross:gross,cmr:cmr,amo:amo,mc:mc,ma:ma,fm:fm,tax:tax,net:net}}
    var nf=function(v){return '<bdi dir="ltr">'+Math.round(v).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g,' ')+'</bdi>'},pc=function(t){return '<bdi dir="ltr">'+t+'</bdi>'};
    var B2=function(a,fr){return '<span class="ar">'+a+'</span><span class="fr">'+fr+'</span>'};
    function stepName(n){return n==='e'?B2('الرتبة الاستثنائية','Échelon exceptionnel'):B2('الرتبة '+n,'Échelon '+n)}
    var gSel=$('ajd'),eSel=$('aje');
    function cadre(){return f.querySelector('[name=ajc]:checked').value}
    function fillE(){var c=cadre(),g=gSel.value,v=eSel.value,st=steps(c,g);
      eSel.innerHTML=st.map(function(s){var t=' ('+s.i+')',a=(s.n==='e'?'الاستثنائية':s.n)+t,b=(s.n==='e'?'Exceptionnel':s.n)+t;return '<option value="'+s.n+'" data-ar="'+a+'" data-fr="'+b+'">'+(document.documentElement.lang==='fr'?b:a)+'</option>'}).join('');
      if([].some.call(eSel.options,function(x){return x.value===v}))eSel.value=v}
    function opts(){return{y:f.querySelector('[name=ajy]:checked').value,z:$('ajz').value,k:+$('ajk').value,s:$('ajs').checked,m:$('ajm').checked}}
    function run(){
      var c=cadre(),g=gSel.value;$('ajLyW').hidden=c!=='l';
      var st=steps(c,g),cur=st.filter(function(s){return String(s.n)===eSel.value})[0]||st[0],n=cur.n==='e'?'e':+cur.n;
      var o=opts(),r=calc(c,g,n,cur.i,o);
      var li=function(a,fr,v,cls){return '<li'+(cls?' class="'+cls+'"':'')+'><span>'+B2(a,fr)+'</span><b>'+v+'</b></li>'};
      var h='<div class="aj-net"><small>'+(o.y==='26'?B2('أجرتك الشهرية الصافية التقديرية لشهر دجنبر 2026','Votre salaire mensuel net estimé pour décembre 2026'):B2('أجرتك الشهرية الصافية التقديرية لسنة 2027','Votre salaire mensuel net estimé pour 2027'))+'</small><strong>'+nf(r.net)+' <span>'+B2('درهم','DH')+'</span></strong><em>'+B2('الرقم الاستدلالي '+cur.i+' · ','Indice '+cur.i+' · ')+stepName(n)+'</em></div>';
      h+='<div class="aj-cols"><div class="aj-card"><h4>'+B2('المستحقات الشهرية','Éléments bruts mensuels')+'</h4><ul class="aj-tl">'+
        li('الراتب الأساسي','Traitement de base',nf(r.B))+
        li('التعويض عن الإقامة '+pc(Math.round(ZONE[o.z]*100)+'%'),'Indemnité de résidence '+pc(Math.round(ZONE[o.z]*100)+' %'),nf(r.R))+
        li('التعويض عن التعليم','Allocation d’enseignement',nf(r.A[0]))+
        li('التعويض عن الأعباء','Indemnité de sujétion',nf(r.A[1]))+
        (r.A[2]?li('التعويض عن التأطير','Indemnité d’encadrement',nf(r.A[2])):'')+
        (r.C?li('التعويض التكميلي','Indemnité complémentaire',nf(r.C)):'')+
        (r.F?li('التعويضات العائلية','Allocations familiales',nf(r.F)):'')+
        li('المجموع الخام','Total brut',nf(r.gross),'tot')+'</ul></div>';
      h+='<div class="aj-card"><h4>'+B2('الاقتطاعات الشهرية','Retenues mensuelles')+'</h4><ul class="aj-tl">'+
        li('التقاعد (CMR) '+pc('14%'),'Retraite (CMR) '+pc('14 %'),nf(r.cmr))+
        li('التأمين الإجباري عن المرض '+pc('2.5%'),'Assurance maladie (AMO) '+pc('2,5 %'),nf(r.amo))+
        (o.m?li('التعاضدية (MGEN)','Mutuelle (MGEN)',nf(r.mc+r.ma)):'')+
        li('مؤسسة محمد السادس (الاشتراك)','Fondation Mohammed VI (cotisation)',nf(r.fm))+
        li('الضريبة على الدخل','Impôt sur le revenu',nf(r.tax))+
        li('مجموع الاقتطاعات','Total des retenues',nf(r.cmr+r.amo+r.mc+r.ma+r.fm+r.tax),'tot')+'</ul></div></div>';
      /* next step, same grade */
      var k=st.indexOf(cur),nx=st[k+1];
      if(nx){var n2=nx.n==='e'?'e':+nx.n,r2=calc(c,g,n2,nx.i,o),d=r2.net-r.net;
        h+='<div class="aj-card aj-next"><h4>'+B2('ماذا لو انتقلت إلى الرتبة الموالية؟','Et si vous passiez à l’échelon suivant ?')+'</h4><p>'+stepName(n2)+B2(' (الرقم الاستدلالي '+nx.i+'): ',' (indice '+nx.i+') : ')+'<b>'+nf(r2.net)+' '+B2('درهم','DH')+'</b> <span class="aj-up">'+pc((d>=0?'+':'−')+Math.round(Math.abs(d)).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g,' '))+' '+B2('درهم شهريا','DH par mois')+'</span></p></div>'}
      h+='<p class="aj-warn">'+B2('هذا تقدير وليس وثيقة رسمية، ولا يشمل إلا البنود الظاهرة أعلاه: لا تدخل فيه الساعات الإضافية ولا الاقتطاعات الخاصة بكل موظف، كالقروض. ورقة الأداء هي المرجع النهائي.','Ceci est une estimation, pas un document officiel. Elle ne couvre que les lignes affichées ci-dessus, sans les heures supplémentaires ni les retenues propres à chacun, comme les prêts. Seul le bulletin de paie fait foi.')+'</p>';
      $('ajOut').innerHTML=h}
    gSel.addEventListener('change',function(){fillE();run()});
    f.querySelectorAll('[name=ajc]').forEach(function(x){x.addEventListener('change',function(){fillE();run()})});
    f.addEventListener('change',run);
    fillE();eSel.value=eSel.options[Math.min(4,eSel.options.length-1)].value;run();
    function ajHash(){if(location.hash==='#ajr'){var b=$('tabPay');if(b){b.click();setTimeout(function(){document.getElementById('guide').scrollIntoView({block:'start'})},60)}}}
    setTimeout(ajHash,80);window.addEventListener('hashchange',ajHash);
  })();
  /* direct link to the leave guide: #rukhas, and #rukhsa-<key> opens that leave */
  function lvHash(){var h=location.hash.slice(1);if(h==='rukhas'||/^rukhsa-/.test(h)){var b=document.getElementById('tabLeave');if(b){b.click();var d=h==='rukhas'?null:document.getElementById(h);if(d)d.open=true;setTimeout(function(){(d||document.getElementById('guide')).scrollIntoView({block:'start'})},60)}}}
  setTimeout(lvHash,80);window.addEventListener('hashchange',lvHash);
  /* direct link to the strike-law guide: #idrab */
  function skHash(){if(location.hash==='#idrab'){var b=document.getElementById('tabStrike');if(b){b.click();setTimeout(function(){document.getElementById('guide').scrollIntoView({block:'start'})},60)}}}
  setTimeout(skHash,80);window.addEventListener('hashchange',skHash);
  /* «ماذا أفعل إذا…؟» (tabWhat): #madha opens the tab, #madha-<key> also opens that situation */
  function mfHash(){var h=decodeURIComponent(location.hash.slice(1));if(h!=='madha'&&!/^madha-/.test(h))return;var b=document.getElementById('tabWhat');if(!b)return;b.click();
    var d=h==='madha'?null:document.getElementById(h);if(d&&d.tagName==='DETAILS')d.open=true;setTimeout(function(){(d||document.getElementById('guide')).scrollIntoView({block:'start'})},60)}
  setTimeout(mfHash,80);window.addEventListener('hashchange',mfHash);
  /* «أرسل هذه البطاقة إلى زميل(ة)» (2026-12-30, his pick): every guide card with an id, except the strike law (a single card there loses its neutral context).
     Link = s/<id>.html, built with its picture by tools/build-cards.py */
  (function(){var S={rukhsa:['دليل الرخص','Guide des congés'],madha:['ماذا أفعل إذا…؟','Que faire si… ?'],tarsim:['الترسيم','Titularisation'],haraka:['الحركة الانتقالية (مذكرة 2026)','Mouvement (note 2026)'],taqaud:['التقاعد','Retraite']};
    document.querySelectorAll('#guide details.lv[id],#guide details.mf[id]').forEach(function(d){if(!S[d.id.split('-')[0]])return;
      var p=document.createElement('p');p.className='cshare';p.innerHTML='<button type="button" data-cshare="'+d.id+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg><span class="ar">أرسل هذه البطاقة إلى زميل(ة)</span><span class="fr">Envoyer cette fiche à un(e) collègue</span></button>';d.appendChild(p)});
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-cshare]');if(!b)return;var id=b.dataset.cshare,d=document.getElementById(id),ar=root.lang==='ar',c=ar?'.ar':'.fr',k=id.split('-')[0];
      var T=function(el){return el?el.textContent.trim().replace(/\s+/g,' '):''},u=base()+'s/'+id+'.html'+(ar?'':'?lang=fr');
      var t=(k==='madha'?(ar?'إذا ':'Si '):'')+T(d.querySelector('summary b '+c));if(k==='madha'&&!ar)t=t.charAt(0)+t.slice(1,3)+t.charAt(3).toLowerCase()+t.slice(4);
      var ch=[].map.call(d.querySelectorAll('summary i '+c),T).join(' · ');
      var tx='📘 '+t+'\n'+S[k][ar?0:1]+(ch?'\n✅ '+ch:'')+'\n\n'+(ar?'البطاقة كاملة مع سندها القانوني:':'La fiche complète et ses références :')+'\n'+u;
      if(window.faeEv)faeEv('مشاركة/بطاقة/'+id);
      if(navigator.share&&matchMedia('(hover:none)').matches){navigator.share({text:tx}).catch(function(){});return}
      var o=document.getElementById('toast'),ok=function(){o.textContent=SL('تم نسخ البطاقة ورابطها، ألصقها في واتساب','Fiche et lien copiés : collez-les dans WhatsApp');o.hidden=false;setTimeout(function(){o.hidden=true},2800)};
      if(navigator.clipboard)navigator.clipboard.writeText(tx).then(ok,function(){prompt('',u)});else prompt('',u)})})();

  /* ===== Teacher guide: schools (real data; source: etenma.com directory of MEN codes, Facebook pages found online) ===== */
  var COMMUNES=[["تاونات", "Taounate"], ["قرية بامحمد", "Karia Ba Mohamed"], ["غفساي", "Ghafsai"], ["طهر السوق", "Tahar Souk"], ["تيسة", "Tissa"], ["بوشابل", "Bouchabel"], ["اجبابرة", "Jbabra"], ["سيدي العابد", "Sidi El Abed"], ["الولجة", "El Oulja"], ["مولاي عبد الكريم", "Moulay Abdelkrim"], ["بني سنوس", "Bni Snous"], ["مولاي بوشتى", "Moulay Bouchta"], ["المكانسة", "Mkansa"], ["الغوازي", "Ghouazi"], ["كلاز", "Galaz"], ["اورتزاغ", "Ourtzagh"], ["سيدي الحاج امحمد", "Sidi El Haj M'hamed"], ["الرتبة", "Rtiba"], ["البيبان", "Bibane"], ["ودكة", "Oudka"], ["سيدي يحيى بني زروال", "Sidi Yahya Bni Zeroual"], ["سيدي يحيى المخفي", "Sidi Mokhfi"], ["تمزكانة", "Timezgana"], ["كيسان", "Kissane"], ["تبودة", "Tabouda"], ["تافرانت", "Tafrant"], ["عين مديونة", "Ain Mediouna"], ["بني وليد", "Bni Oulid"], ["بوعادل", "Bouadel"], ["بوهودة", "Bouhouda"], ["الزريزر", "Zrizer"], ["الخلالفة", "Khlalfa"], ["ارغيوة", "Rghioua"], ["مزراوة", "Mezraoua"], ["تمضيت", "Tamedit"], ["بني ونجل تافراوت", "Bni Ounjel Tafraout"], ["فناسة باب الحيط", "Fennassa Bab El Hit"], ["البسابسا", "Bsabsa"], ["واد جمعة", "Oued Jemaa"], ["راس الواد", "Ras El Oued"], ["سيدي امحمد بن لحسن", "Sidi M'hamed Ben Lahcen"], ["عين معطوف", "Ain Maatouf"], ["عين عائشة", "Ain Aicha"], ["اولاد داود", "Ouled Daoud"], ["بوعروس", "Bouarous"], ["عين لكدح", "Ain Legdah"], ["اولاد عياد", "Ouled Ayad"], ["مساسة", "Messassa"], ["اوطا بوعبان", "Outa Bouabane"]];
  var CYC={p:['ابتدائي','Primaire'],c:['إعدادي','Collège'],l:['تأهيلي','Lycée']};
  /* [cycle, commune index, code, Arabic name, French name, Facebook, photo path (assets/schools/), photo source]. Source: etenma.com (directorate 555). No photo = the coloured cycle thumbnail. */
  var SCH=[["p", 0, "65523P05", "مدرسة المغرب العربي", "École Al Maghrib Al Arabi", ""],["p", 0, "65523P06", "مدرسة الشريف الإدريسي", "", ""],["p", 0, "65523P07", "مدرسة موسى بن نصير", "", ""],["p", 0, "65523P08", "مجموعة مدارس العشايش", "", ""],["p", 0, "65523P10", "مجموعة مدارس غصن الزيتون", "", ""],["p", 0, "65523P11", "مدرسة حي الأمل", "", ""],["p", 0, "65523P12", "مدرسة الشهداء", "", ""],["c", 0, "65523S02", "ثانوية النهضة الإعدادية", "", "", "assets/schools/ثانوية النهضة الإعدادية - تاونات.jpg", "Google Maps"],["c", 0, "65523S03", "ثانوية علال الفاسي الإعدادية", "Collège Allal El Fassi", ""],["c", 0, "65523S04", "ثانوية للا مريم الإعدادية", "", ""],["l", 0, "65523S01", "ثانوية الوحدة التأهيلية", "Lycée Al Wahda", ""],["l", 0, "65523S05", "ثانوية ابن سينا التأهيلية", "", "", "assets/schools/ثانوية ابن سينا التأهيلية - تاونات.jpg", ""],["l", 0, "Ly96380A10", "ثانوية عثمان بن عفان التأهيلية", "", ""],["p", 1, "65109P01", "المدرسة الجديدة", "", "", "assets/schools/المدرسة الجديدة - قرية بامحمد.jpg", "Google Maps"],["p", 1, "65109P02", "مجموعة مدارس سيدي محمد المغراوي", "", "", "assets/schools/مجموعة مدارس سيدي محمد المغراوي - قرية بامحمد.jpg", "Google Maps"],["p", 1, "65109P03", "مدرسة الغابة", "", ""],["p", 1, "65109P07", "مدرسة الفرابي", "", "", "assets/schools/مدرسة الفرابي - قرية بامحمد.jpg", "Google Maps"],["c", 1, "65109S03", "ثانوية سيدي محمد المغراوي الإعدادية", "", ""],["l", 1, "65109S01", "ثانوية ابن خلدون التأهيلية", "", "", "assets/schools/ثانوية ابن خلدون التأهيلية - قرية بامحمد.jpg", "Google Maps"],["p", 2, "65313P05", "مدرسة المسيرة", "École Al Massira", ""],["p", 2, "65313P06", "مدرسة أحمد الشريف", "", ""],["c", 2, "65313S02", "ثانوية 20 غشت الإعدادية", "", ""],["c", 2, "65313S03", "ثانوية الإمام علي الإعدادية", "", ""],["l", 2, "65313S01", "ثانوية الإمام الشطيبي التأهيلية", "Lycée Imam Chotaibi", "", "assets/schools/ثانوية الإمام الشطيبي التأهيلية - غفساي.jpg", "Google Maps"],["p", 3, "65529P01", "مجموعة مدارس كعب بن زهير", "", "", "assets/schools/مجموعة مدارس كعب بن زهير - طهر السوق.jpg", "Google Maps"],["c", 3, "65529S01", "ثانوية أنوال الإعدادية", "", ""],["l", 3, "65529S02", "ثانوية عبد الكريم الخطابي التأهيلية", "", ""],["p", 4, "65725P02", "مدرسة إدريس الأول", "", ""],["p", 4, "65725P04", "مدرسة ابن رشد", "", ""],["p", 4, "Pr87990N66", "مدرسة الداخلة", "", ""],["c", 4, "65725S01", "ثانوية المسيرة الإعدادية", "", "", "assets/schools/ثانوية المسيرة الإعدادية - تيسة.jpg", "Google Maps"],["c", 4, "65725S03", "ثانوية 11 يناير الإعدادية", "", ""],["l", 4, "65725S02", "ثانوية المنصور الذهبي التأهيلية", "", "", "assets/schools/ثانوية المنصور الذهبي التأهيلية - تيسة.jpg", "Google Maps"],["p", 5, "65105P01", "مجموعة مدارس بوشابل", "", ""],["p", 5, "65105P02", "مجموعة مدارس السمونيين", "", ""],["p", 5, "65105P05", "مجموعة مدارس اولاد الحاج محمد", "", ""],["p", 5, "65105P07", "مدرسة فج النادر", "", ""],["p", 5, "65105P08", "مجموعة مدارس اولاد اعنيزة", "", ""],["c", 5, "Co57771L16", "إعدادية بوشابل", "", "", "assets/schools/إعدادية بوشابل - بوشابل.jpg", "Google Maps"],["p", 6, "65105P03", "مجموعة مدارس جبابرة", "", ""],["p", 6, "65105P04", "مجموعة مدارس البطيمية", "", ""],["p", 6, "Pr34571S43", "مجموعة مدارس اولاد بلكعاب", "", ""],["c", 6, "65049S01", "ثانوية الجبابرة الإعدادية", "", ""],["p", 7, "65111P02", "مجموعة مدارس القريشين", "", ""],["p", 7, "65111P04", "مجموعة مدارس سيدي عثمان", "", ""],["p", 7, "65111P05", "مجموعة مدارس هوارة", "", ""],["p", 7, "Pr95833L38", "مجموعة مدارس بني مطرف", "", ""],["p", 8, "65111P01", "مجموعة مدارس الولجة", "", ""],["p", 8, "65111P03", "مجموعة مدارس اولاد سليمان", "", ""],["p", 8, "65111P06", "مجموعة مدارس الحركاويين", "", ""],["p", 8, "65111P07", "مجموعة مدارس اولاد بن الطاهر", "", ""],["c", 8, "65009S01", "ثانوية الولجة الإعدادية", "", ""],["p", 9, "65109P05", "مجموعة مدارس الكعدة الحمراء", "", ""],["p", 9, "69109P08", "مجموعة مدارس الصيابرة", "", ""],["p", 10, "65109P04", "مدرسة الشقوبيين", "", ""],["p", 10, "65109P06", "مجموعة مدارس اولاد أحمد", "", ""],["p", 11, "65115P01", "مجموعة مدارس مولاي بوشتى", "", ""],["p", 11, "65115P02", "مجموعة مدارس البريدية", "", ""],["p", 11, "65115P03", "مجموعة مدارس الشوقر", "", ""],["p", 11, "65115P04", "مجموعة مدارس ازور", "", ""],["p", 11, "Pr47189Y42", "مدرسة البويض", "", ""],["c", 11, "65512S01", "ثانوية عبد العزيز الفشتالي الإعدادية", "", ""],["l", 11, "Ly52094P90", "ثانوية مولاي بوشتى التأهيلية", "", ""],["p", 12, "65113P01", "مجموعة مدارس عبد المالك السعدي", "", ""],["p", 12, "65113P02", "مجموعة مدارس اولاد بولهوان", "", ""],["p", 12, "65113P03", "مجموعة مدارس عمارات", "", ""],["p", 12, "65113P04", "مجموعة مدارس العجاجرة", "", ""],["p", 12, "65113P05", "مجموعة مدارس قلابة", "", ""],["p", 12, "Pr25643U69", "مدرسة اولاد بلغالي", "", ""],["p", 12, "Pr47710A65", "مجموعة مدارس محمد عابد الجابري", "", ""],["c", 12, "65113S01", "ثانوية الحسن الثاني الإعدادية", "", ""],["l", 12, "Ly69294X74", "ثانوية الإمام البخاري التأهيلية", "", ""],["p", 13, "65117P01", "مجموعة مدارس الغوازي", "", ""],["p", 13, "65117P02", "مجموعة مدارس الدبيشات", "", ""],["p", 13, "65117P03", "مجموعة مدارس اهل القاضي", "", ""],["p", 13, "65117P04", "مجموعة مدارس الرصمة", "", ""],["p", 13, "65117P05", "مجموعة مدارس الخلط", "", ""],["c", 13, "65014S01", "ثانوية الغوازي الإعدادية", "", "", "assets/schools/ثانوية الغوازي الإعدادية - الغوازي.jpg", "Google Maps"],["p", 14, "65305P02", "مجموعة مدارس بني امحمد", "", ""],["p", 14, "65305P03", "مجموعة مدارس اولاد قرون", "", "", "assets/schools/مجموعة مدارس اولاد قرون - كلاز.jpg", "Google Maps"],["p", 14, "65305P04", "مجموعة مدارس عين زمزم", "", ""],["p", 14, "65305P05", "مجموعة مدارس اوكسات", "", ""],["p", 14, "65305P06", "مجموعة مدارس بني بزولات", "", ""],["c", 14, "65015S01", "ثانوية كلاز الإعدادية", "", ""],["l", 14, "Ly31282W80", "ثانوية العهد الجديد التأهيلية", "", ""],["p", 15, "65309P01", "مجموعة مدارس الوردزاغ", "", ""],["p", 15, "65309P02", "مجموعة مدارس غانس", "", "", "assets/schools/مجموعة مدارس غانس - اورتزاغ.jpg", "Google Maps"],["p", 15, "65309P03", "مجموعة مدارس ايزارة", "", ""],["p", 15, "65309P05", "مجموعة مدارس عين قشير", "", ""],["p", 15, "65309P06", "مجموعة مدارس باب زريبة", "", ""],["p", 15, "65309P07", "مجموعة مدارس العزيب", "", ""],["c", 15, "65309S02", "ثانوية سلاس الإعدادية", "", ""],["l", 15, "65309S01", "ثانوية محمد السادس التأهيلية", "", ""],["p", 16, "65726P01", "مجموعة مدارس باب منصورة", "", ""],["p", 16, "65726P02", "مجموعة مدارس شهريرة", "", ""],["p", 17, "65311P01", "مجموعة مدارس الرتبة", "", "", "assets/schools/مجموعة مدارس الرتبة - الرتبة.jpg", "Google Maps"],["p", 17, "65311P02", "مجموعة مدارس المكمل", "", ""],["p", 17, "65311P03", "مجموعة مدارس تاينزة", "", ""],["p", 17, "Pr60130V94", "مجموعة مدارس الزغاريين", "", ""],["c", 17, "65018S01", "ثانوية الرتبة الإعدادية", "", "", "assets/schools/ثانوية الرتبة الإعدادية - الرتبة.jpg", "Google Maps"],["l", 17, "Ly56421W93", "ثانوية الرتبة التأهيلية", "", ""],["p", 18, "65313P04", "مجموعة مدارس عين باردة", "", ""],["p", 18, "Pr22649Q28", "مجموعة مدارس الركيبة", "", ""],["c", 18, "65019S01", "ثانوية البيبان الإعدادية", "", ""],["p", 19, "65313P02", "مجموعة مدارس القلايع", "", ""],["p", 19, "65313P07", "مجموعة مدارس النقلة", "", ""],["p", 20, "65313P01", "مجموعة مدارس اولاد صالح", "", ""],["p", 20, "65313P03", "مجموعة مدارس الدكان", "", ""],["p", 20, "65313P08", "مجموعة مدارس اغرود", "", ""],["c", 20, "Co70171T96", "ثانوية سيدي يحيى بني زروال الإعدادية", "", ""],["p", 21, "65315P01", "مجموعة مدارس سيدي المخفي", "", ""],["p", 21, "65315P04", "مجموعة مدارس السنتية", "", ""],["c", 21, "65022S01", "ثانوية سيدي المخفي الإعدادية", "", ""],["p", 22, "65315P02", "مجموعة مدارس أحمد الحجامي", "", ""],["p", 22, "65315P03", "مجموعة مدارس لفريشة", "", ""],["p", 22, "65315P05", "مجموعة مدارس قلعة بني قاسم", "", ""],["c", 22, "Co33557L89", "إعدادية تمزكانة", "", ""],["p", 23, "65307P01", "مجموعة مدارس كيسان", "", ""],["p", 23, "65307P02", "مجموعة مدارس بلبالة", "", ""],["p", 23, "65307P04", "مجموعة مدارس تزران", "", ""],["c", 23, "Co86945E97", "إعدادية كيسان", "", ""],["p", 24, "65319P01", "مجموعة مدارس اثنين تبودة", "", ""],["p", 24, "65319P02", "مجموعة مدارس عين بياضة", "", ""],["p", 24, "65319P03", "مجموعة مدارس البابا", "", ""],["p", 24, "Pr77919D69", "مجموعة مدارس بني عبد الله", "", ""],["c", 24, "65025S01", "ثانوية تبودة الإعدادية", "", ""],["p", 25, "65325P02", "مجموعة مدارس عبد الوارث العثماني", "", ""],["p", 25, "65325P03", "مجموعة مدارس زكورة", "", ""],["p", 25, "65325P04", "مجموعة مدارس الوحدة", "", ""],["c", 25, "65325S01", "ثانوية 16 نونبر الإعدادية", "", ""],["l", 25, "Ly36259B95", "ثانوية الإمام الغزالي التأهيلية", "", ""],["p", 26, "65505P01", "مجموعة مدارس عين مديونة", "", ""],["p", 26, "65505P02", "مجموعة مدارس بني سلمان", "", ""],["p", 26, "65505P03", "مدرسة بوكنالة", "", "", "assets/schools/مدرسة بوكنالة - عين مديونة.jpg", "Google Maps"],["p", 26, "65505P04", "مجموعة مدارس الفقيه القري", "", ""],["c", 26, "Co14060C48", "ثانوية عين مديونة الإعدادية", "", ""],["l", 26, "65027S02", "ثانوية طه حسين التأهيلية", "", ""],["c", 26, "65505S01", "ثانوية أبي الشتاء الصنهاجي الإعدادية", "", ""],["p", 27, "65511P01", "مجموعة مدارس بني وليد", "", ""],["p", 27, "65511P02", "مجموعة مدارس القلعة", "", ""],["p", 27, "65511P04", "مجموعة مدارس تمدغاس", "", ""],["c", 27, "65511S01", "ثانوية الأمير مولاي رشيد الإعدادية", "", ""],["l", 27, "65511S02", "ثانوية خالد بن الوليد التأهيلية", "", "", "assets/schools/ثانوية خالد بن الوليد التأهيلية - بني وليد.jpg", "Google Maps"],["p", 28, "65517P01", "مجموعة مدارس بوعادل", "", ""],["p", 28, "65517P02", "مجموعة مدارس بني قرة", "", ""],["p", 28, "65517P03", "مجموعة مدارس عين اجنان", "", ""],["c", 28, "Co39295I13", "ثانوية بوعادل الإعدادية", "", "", "assets/schools/ثانوية بوعادل الإعدادية - بوعادل.jpg", "Google Maps"],["p", 29, "65519P01", "مجموعة مدارس الإمام مالك", "", ""],["p", 29, "65519P02", "مجموعة مدارس اولاد احساين", "", ""],["p", 29, "65519P03", "مجموعة مدارس اسمل", "", ""],["p", 29, "65519P04", "مجموعة مدارس ايشتوم", "", ""],["p", 29, "65519P05", "مجموعة مدارس بني بربر", "", ""],["p", 29, "Pr35578O91", "مجموعة مدارس قلعة بوهودة", "", ""],["l", 29, "Ly55959J44", "ثانوية الخوارزمي التأهيلية", "", "", "assets/schools/ثانوية الخوارزمي التأهيلية - بوهودة.jpg", "Google Maps"],["p", 30, "65531P01", "مجموعة مدارس خميس زريزر", "", ""],["p", 30, "65531P02", "مجموعة مدارس حدادة", "", ""],["p", 30, "65531P05", "مجموعة مدارس سد السهلية", "", ""],["c", 30, "65031S01", "ثانوية الزريزر الإعدادية", "", ""],["p", 31, "65531P03", "مجموعة مدارس خلالفة", "", ""],["p", 31, "65531P06", "مجموعة مدارس تاونات لقشور", "", ""],["c", 31, "65032S02", "ثانوية خلالفة الإعدادية", "", "", "assets/schools/ثانوية خلالفة الإعدادية - الخلالفة.jpg", "Google Maps"],["l", 31, "Ly56558V85", "الثانوية التأهيلية اخلالفة", "", ""],["p", 32, "65523P01", "مجموعة مدارس طارق بن زياد", "", ""],["p", 32, "65523P02", "مجموعة مدارس علال بن عبد الله", "", "", "assets/schools/مجموعة مدارس علال بن عبد الله - ارغيوة.jpg", "Google Maps"],["p", 33, "65523P03", "مجموعة مدارس ساحل بوطاهر", "", ""],["p", 33, "65523P09", "مجموعة مدارس القاضي عياض", "", ""],["c", 33, "Co26348C62", "إعدادية مزراوة", "", "", "assets/schools/إعدادية مزراوة - مزراوة.jpg", "Google Maps"],["p", 34, "65529P02", "مجموعة مدارس المهدي بن تومرت", "", ""],["p", 34, "65529P03", "مجموعة مدارس سيدي علي ابن داود", "", ""],["p", 34, "65529P04", "مجموعة مدارس حسان بن ثابت", "", ""],["p", 34, "65529P05", "مجموعة مدارس عبد السلام الراضي", "", ""],["p", 34, "65529P06", "مجموعة مدارس علي بن أبي طالب", "", ""],["p", 34, "65529P07", "مجموعة مدارس عمر بن الخطاب", "", ""],["p", 34, "65529P08", "مجموعة مدارس اوزاي", "", ""],["c", 34, "65529S03", "ثانوية تامضيت الإعدادية", "", ""],["p", 35, "65515P02", "مجموعة مدارس الملعب", "", ""],["p", 36, "65521P01", "مجموعة مدارس المختار السوسي", "", ""],["p", 36, "65521P02", "مجموعة مدارس ازواوة السفلى", "", ""],["p", 36, "65521P03", "مجموعة مدارس فاطمة الفهرية", "", ""],["p", 36, "65521P04", "مجموعة مدارس زهير بن أبي سلمى", "", ""],["p", 36, "65521P05", "مجموعة مدارس ابن الهيثم", "", ""],["c", 36, "65048S02", "ثانوية فناسة الإعدادية", "", ""],["p", 37, "65719P03", "مجموعة مدارس عبد الرحيم بوعبيد", "", ""],["p", 37, "65719P04", "مجموعة مدارس البسابسا", "", ""],["p", 38, "65719P01", "مجموعة مدارس سد إدريس الأول", "", ""],["p", 38, "65719P02", "مجموعة مدارس عبد المومن الموحدي", "", ""],["p", 38, "65719P05", "مجموعة مدارس المفاتيح", "", ""],["p", 39, "65723P02", "مجموعة مدارس أحمد بوكماخ", "", ""],["p", 39, "65723P03", "مجموعة مدارس اولاد العسري", "", ""],["p", 39, "65723P04", "مجموعة مدارس اولاد المهدي", "", ""],["c", 39, "65040S01", "ثانوية راس الواد الإعدادية", "", ""],["p", 40, "65725P01", "مجموعة مدارس الكعدة", "", ""],["p", 40, "65725P03", "مجموعة مدارس مريحلة", "", ""],["p", 40, "65725P05", "مجموعة مدارس بوشمات", "", ""],["c", 40, "Co84238R69", "إعدادية سعد بن أبي وقاص", "", ""],["p", 41, "65705P02", "مجموعة مدارس لكدة", "", ""],["p", 41, "65705P03", "مجموعة مدارس عين معطوف", "", ""],["p", 41, "65705P08", "مجموعة مدارس عدالة", "", ""],["c", 41, "65042S01", "ثانوية عين معطوف الإعدادية", "", ""],["l", 41, "Ly48799H63", "ثانوية أم القرى التأهيلية", "", ""],["p", 42, "65705P01", "مجموعة مدارس اولاد بوشتى", "", ""],["p", 42, "65705P04", "مجموعة مدارس التقدم", "", ""],["p", 42, "65705P05", "مجموعة مدارس تعاونية الكفاح", "", ""],["p", 42, "65705P06", "مجموعة مدارس اولاد دحو", "", ""],["p", 42, "65705P07", "مجموعة مدارس عين لقرع", "", ""],["p", 42, "Pr96798H67", "مجموعة مدارس أولاد النيف", "", ""],["c", 42, "65705S01", "ثانوية المولى عبد العزيز الإعدادية", "", ""],["l", 42, "65705S03", "ثانوية عين عائشة التأهيلية", "", ""],["p", 43, "65713P01", "مجموعة مدارس اولاد داود", "", ""],["p", 43, "65713P04", "مجموعة مدارس اولاد عيسى", "", ""],["p", 43, "65713P06", "مجموعة مدارس حجرية", "", ""],["p", 43, "65713P08", "مجموعة مدارس اولاد اجموح", "", ""],["c", 43, "65044S01", "ثانوية اولاد داود الإعدادية", "", ""],["l", 43, "Ly85905P23", "ثانوية اولاد داود التأهيلية", "", ""],["p", 44, "65713P02", "مجموعة مدارس اولاد علي", "", ""],["p", 44, "65713P03", "مجموعة مدارس بوعروس", "", ""],["p", 44, "65713P05", "مجموعة مدارس عين مرشوش", "", ""],["p", 44, "65713P07", "مجموعة مدارس الخيايطة", "", ""],["c", 44, "65045S01", "ثانوية بوعروس الإعدادية", "", "", "assets/schools/ثانوية بوعروس الإعدادية - بوعروس.jpg", "Google Maps"],["p", 45, "65711P01", "مجموعة مدارس ديدبة", "", ""],["p", 45, "65711P02", "مجموعة مدارس عين الكدح", "", ""],["p", 45, "65711P03", "مجموعة مدارس اولاد سلطان", "", ""],["p", 45, "65711P04", "مجموعة مدارس الكرانة", "", ""],["c", 45, "65711S01", "ثانوية 2 مارس الإعدادية", "", "", "assets/schools/ثانوية 2 مارس الإعدادية - عين لكدح.jpg", "Google Maps"],["l", 45, "Ly94355F63", "ثانوية ابن حزم التأهيلية", "", ""],["p", 46, "65717P01", "مجموعة مدارس اولاد عياد", "", ""],["c", 46, "65047S01", "ثانوية اولاد عياد الإعدادية", "", ""],["p", 47, "65721P01", "مجموعة مدارس عين امناخر", "", ""],["p", 47, "65721P03", "مجموعة مدارس مساسة", "", ""],["p", 48, "65721P02", "مجموعة مدارس اوطا بوعبان", "", ""],["p", 48, "65721P04", "مجموعة مدارس اولاد عبد الكريم", "", ""],["p", 48, "65721P05", "مجموعة مدارس بوعرام", "", ""],["c", 48, "65050S01", "ثانوية اوطا بوعبان الإعدادية", "", ""],["l", 48, "Ly92116G46", "ثانوية أوطابوعبان التأهيلية", "", ""]].map(function(a){return {cy:a[0],c:a[1],code:a[2],ar:a[3],fr:a[4]||a[3],fb:a[5],ph:a[6]||'',phs:a[7]||''}});
  var FBI='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.2-.6.6-.6z"/></svg>';
  function schCard(s,l){var cm=COMMUNES[s.c],ar=l==='ar';
    var links='<a class="sl" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.ar+' '+cm[0]+' تاونات')+'">📍 '+(ar?'الخريطة':'Carte')+'</a>'
      +(s.fb?'<a class="sl fb" target="_blank" rel="noopener" href="'+s.fb+'">'+FBI+(ar?'فيسبوك':'Facebook')+'</a>':'')
      +'<a class="sl" target="_blank" rel="noopener" href="https://www.etenma.com/ecole.php?code_ecole='+s.code+'">🏫 '+(ar?'بطاقة المؤسسة':'Fiche')+'</a>';
    return '<article class="sch sch-'+s.cy+'"><div class="im'+(s.ph?' has-ph':'')+'">'+(s.ph?'<img src="'+encodeURI(s.ph)+'" alt="" loading="lazy" decoding="async"'+'>'+(s.phs?'<small class="phs">'+(ar?'الصورة: ':'Photo : ')+esc(s.phs)+'</small>':''):'<svg class="zel" aria-hidden="true"><rect width="100%" height="100%" fill="url(#zp)"/></svg>')+'<span class="cyc">'+CYC[s.cy][ar?0:1]+'</span><b>'+(ar?cm[0]:cm[1])+'</b></div><div class="bd"><h3>'+esc(s[l])+'</h3><div class="meta">'+(ar?'جماعة '+cm[0]+'، إقليم تاونات':'Commune de '+cm[1]+', province de Taounate')+'</div>'+(/^\d{5}[PS]\d{2}$/i.test(s.code)?'<div class="meta code">'+(ar?'رمز المؤسسة: ':'Code : ')+'<bdi>'+s.code+'</bdi></div>':'')+'<div class="slinks">'+links+'</div></div></article>'}
  var sc2=document.getElementById('sc2'),sl=document.getElementById('sl'),sq=document.getElementById('sq'),sEl=document.getElementById('schools'),scount=document.getElementById('scount'),schPg=document.getElementById('schPg'),spage=0;
  function fillCommunes(){if(!sc2)return;var l=root.lang,v=sc2.value;sc2.innerHTML='<option value="">'+(l==='ar'?'كل الجماعات':'Toutes les communes')+'</option>'+COMMUNES.map(function(c,i){return '<option value="'+i+'">'+(l==='ar'?c[0]:c[1])+'</option>'}).join('');sc2.value=v}
  var ORD={l:0,c:1,p:2},PKN={l:['الثانويات التأهيلية','Lycées'],c:['الثانويات الإعدادية','Collèges'],p:['المدارس الابتدائية','Écoles primaires']};
  var packs=document.getElementById('packs');
  function renderSch(){if(!sEl)return;var l=root.lang,ar=l==='ar',q=norm(sq.value.trim()),c=sc2.value,cy=sl.value;
    var base=SCH.filter(function(s){return (c===''||String(s.c)===c)&&(!q||norm(s.ar+' '+s.fr).indexOf(q)>=0)});
    packs.querySelectorAll('.pack').forEach(function(b){var k=b.dataset.cy,n=base.filter(function(s){return s.cy===k}).length;
      b.querySelector('.pk-n').textContent=ar?(n+' مؤسسة'):(n+' établissement'+(n>1?'s':''));b.setAttribute('aria-pressed',cy===k?'true':'false')});
    var res=base.filter(function(s){return !cy||s.cy===cy}).sort(function(a,b){return ((b.ph?1:0)-(a.ph?1:0))||(ORD[a.cy]-ORD[b.cy])});
    scount.innerHTML=(cy?'<b>'+PKN[cy][ar?0:1]+'</b> · ':'')+(ar?(res.length+' مؤسسة'):(res.length+' établissement'+(res.length>1?'s':'')))+(cy?' <button type="button" class="pk-all" id="pkAll">'+(ar?'عرض كل الأسلاك ×':'Tous les cycles ×')+'</button>':'');
    var per=window.matchMedia('(max-width:640px)').matches?6:9,pages=Math.max(1,Math.ceil(res.length/per));if(spage>=pages)spage=pages-1;if(spage<0)spage=0;
    var last='',out='';res.slice(spage*per,spage*per+per).forEach(function(s){if(!cy&&s.cy!==last){last=s.cy;out+='<h3 class="sch-h">'+PKN[s.cy][ar?0:1]+'</h3>'}out+=schCard(s,l)});
    sEl.innerHTML=out||'<div class="arc-empty">'+(ar?'لا توجد نتائج.':'Aucun résultat.')+'</div>';
    var pa=document.getElementById('pkAll');if(pa)pa.onclick=function(){sl.value='';spage=0;renderSch()};
    if(res.length<=per){schPg.hidden=true}else{schPg.hidden=false;
      schPg.innerHTML='<button type="button" class="pg-b" data-pg="-1"'+(spage===0?' disabled':'')+' aria-label="'+(ar?'السابق':'Précédent')+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>'+
        '<span class="pg-n">'+(ar?'صفحة ':'Page ')+(spage+1)+' / '+pages+'<small>'+res.length+(ar?' مؤسسة':' établissements')+'</small></span>'+
        '<button type="button" class="pg-b" data-pg="1"'+(spage>=pages-1?' disabled':'')+' aria-label="'+(ar?'التالي':'Suivant')+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>'}}
  if(sEl){packs.addEventListener('click',function(e){var b=e.target.closest('.pack');if(!b)return;sl.value=sl.value===b.dataset.cy?'':b.dataset.cy;spage=0;swapAnim(sEl,0,renderSch);
    if(sl.value)scount.scrollIntoView({behavior:'smooth',block:'start'})});
  [sq,sc2,sl].forEach(function(e){e.addEventListener('input',function(){spage=0;renderSch()})});
  schPg.addEventListener('click',function(e){var b=e.target.closest('[data-pg]');if(!b||b.disabled)return;var d=+b.dataset.pg;spage+=d;swapAnim(sEl,d,renderSch);var t=scount.getBoundingClientRect().top;if(t<0||t>innerHeight)scount.scrollIntoView({behavior:'smooth',block:'start'})});
  window.matchMedia('(max-width:640px)').addEventListener('change',renderSch);}

  /* ---- Professional exam: official 2026 descriptor cards (men.gov.ma, 4 Dec 2026). g: p primary, c lower sec., l upper sec., cl both, a school admin, o other staff ---- */
  var EXAM=[
    {g:'p',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التعليم الابتدائي المزدوج - علوم التربية والديداكتيك.pdf',n:6,ar:'التعليم الابتدائي المزدوج - علوم التربية والديداكتيك',fr:'Primaire bilingue - sciences de l’éducation et didactique'},
    {g:'p',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التعليم الابتدائي اللغة الأمازيغية - علوم التربية والديداكتيك.pdf',n:5,ar:'التعليم الابتدائي اللغة الأمازيغية - علوم التربية والديداكتيك',fr:'Primaire amazighe - sciences de l’éducation et didactique'},
    {g:'p',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التعليم الابتدائي المزدوج والأمازيغية - دراسة وضعية مهنية.pdf',n:2,ar:'التعليم الابتدائي المزدوج والأمازيغية - دراسة وضعية مهنية',fr:'Primaire bilingue et amazighe - étude de situation professionnelle'},
    {g:'cl',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - الرياضيات - الثانوي الإعدادي والتأهيلي.pdf',n:3,ar:'الرياضيات - الثانوي الإعدادي والتأهيلي',fr:'Mathématiques - collège et lycée'},
    {g:'cl',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - علوم الحياة والأرض - الثانوي الإعدادي والتأهيلي.pdf',n:3,ar:'علوم الحياة والأرض - الثانوي الإعدادي والتأهيلي',fr:'SVT - collège et lycée'},
    {g:'c',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - الفيزياء والكيمياء - الثانوي الإعدادي.pdf',n:3,ar:'الفيزياء والكيمياء - الثانوي الإعدادي',fr:'Physique-chimie - collège'},
    {g:'l',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - الفيزياء والكيمياء - الثانوي التأهيلي.pdf',n:3,ar:'الفيزياء والكيمياء - الثانوي التأهيلي',fr:'Physique-chimie - lycée'},
    {g:'c',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التربية الإسلامية - الثانوي الإعدادي.pdf',n:5,ar:'التربية الإسلامية - الثانوي الإعدادي',fr:'Éducation islamique - collège'},
    {g:'l',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التربية الإسلامية - الثانوي التأهيلي.pdf',n:5,ar:'التربية الإسلامية - الثانوي التأهيلي',fr:'Éducation islamique - lycée'},
    {g:'c',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - الاجتماعيات - الثانوي الإعدادي.pdf',n:3,ar:'الاجتماعيات - الثانوي الإعدادي',fr:'Histoire-géographie - collège'},
    {g:'l',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - الاجتماعيات - الثانوي التأهيلي.pdf',n:3,ar:'الاجتماعيات - الثانوي التأهيلي',fr:'Histoire-géographie - lycée'},
    {g:'cl',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التربية البدنية - الثانوي الإعدادي والتأهيلي.pdf',n:3,ar:'التربية البدنية - الثانوي الإعدادي والتأهيلي',fr:'Éducation physique - collège et lycée'},
    {g:'cl',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الإسبانية - الثانوي الإعدادي والتأهيلي.pdf',n:4,ar:'اللغة الإسبانية - الثانوي الإعدادي والتأهيلي',fr:'Espagnol - collège et lycée'},
    {g:'cl',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة العربية - الثانوي الإعدادي والتأهيلي.pdf',n:3,ar:'اللغة العربية - الثانوي الإعدادي والتأهيلي',fr:'Arabe - collège et lycée'},
    {g:'cl',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الإنجليزية - الثانوي الإعدادي والتأهيلي.pdf',n:5,ar:'اللغة الإنجليزية - الثانوي الإعدادي والتأهيلي',fr:'Anglais - collège et lycée'},
    {g:'c',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التكنولوجيا - الثانوي الإعدادي.pdf',n:3,ar:'التكنولوجيا - الثانوي الإعدادي',fr:'Technologie - collège'},
    {g:'c',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التربية الأسرية - الثانوي الإعدادي.pdf',n:3,ar:'التربية الأسرية - الثانوي الإعدادي',fr:'Éducation familiale - collège'},
    {g:'c',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التربية التشكيلية - الثانوي الإعدادي.pdf',n:5,ar:'التربية التشكيلية - الثانوي الإعدادي',fr:'Arts plastiques - collège'},
    {g:'c',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التربية الموسيقية - الثانوي الإعدادي.pdf',n:5,ar:'التربية الموسيقية - الثانوي الإعدادي',fr:'Éducation musicale - collège'},
    {g:'c',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الفرنسية - الثانوي الإعدادي.pdf',n:3,ar:'اللغة الفرنسية - الثانوي الإعدادي',fr:'Français - collège'},
    {g:'c',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الألمانية - الثانوي الإعدادي.pdf',n:3,ar:'اللغة الألمانية - الثانوي الإعدادي',fr:'Allemand - collège'},
    {g:'c',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الإيطالية - الثانوي الإعدادي.pdf',n:4,ar:'اللغة الإيطالية - الثانوي الإعدادي',fr:'Italien - collège'},
    {g:'l',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - الفلسفة - الثانوي التأهيلي.pdf',n:3,ar:'الفلسفة - الثانوي التأهيلي',fr:'Philosophie - lycée'},
    {g:'l',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - الفنون التطبيقية - الثانوي التأهيلي.pdf',n:5,ar:'الفنون التطبيقية - الثانوي التأهيلي',fr:'Arts appliqués - lycée'},
    {g:'l',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الألمانية - الثانوي التأهيلي.pdf',n:3,ar:'اللغة الألمانية - الثانوي التأهيلي',fr:'Allemand - lycée'},
    {g:'l',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الفرنسية - الثانوي التأهيلي.pdf',n:3,ar:'اللغة الفرنسية - الثانوي التأهيلي',fr:'Français - lycée'},
    {g:'l',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الإيطالية - الثانوي التأهيلي.pdf',n:4,ar:'اللغة الإيطالية - الثانوي التأهيلي',fr:'Italien - lycée'},
    {g:'l',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - المعلوميات - الثانوي التأهيلي.pdf',n:4,ar:'المعلوميات - الثانوي التأهيلي',fr:'Informatique - lycée'},
    {g:'l',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - علوم الاقتصاد والتدبير - الثانوي التأهيلي.pdf',n:4,ar:'علوم الاقتصاد والتدبير - الثانوي التأهيلي',fr:'Sciences économiques et gestion - lycée'},
    {g:'l',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - علوم المهندس - الثانوي التأهيلي.pdf',n:3,ar:'علوم المهندس - الثانوي التأهيلي',fr:'Sciences de l’ingénieur - lycée'},
    {g:'a',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - الإدارة التربوية - التدبير.pdf',n:2,ar:'الإدارة التربوية - التدبير',fr:'Administration éducative - gestion'},
    {g:'a',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - الإدارة التربوية - دراسة وضعية.pdf',n:2,ar:'الإدارة التربوية - دراسة وضعية',fr:'Administration éducative - étude de situation'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - المختصون التربويون - التوثيق.pdf',n:2,ar:'المختصون التربويون - التوثيق',fr:'Spécialistes pédagogiques - documentation'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - المختصون التربويون - الحراسة التربوية.pdf',n:2,ar:'المختصون التربويون - الحراسة التربوية',fr:'Spécialistes pédagogiques - surveillance éducative'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - المختصون التربويون - دراسة وضعية.pdf',n:2,ar:'المختصون التربويون - دراسة وضعية',fr:'Spécialistes pédagogiques - étude de situation'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - المتصرفون الإداريون.pdf',n:3,ar:'المتصرفون الإداريون',fr:'Administrateurs'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - المحررون.pdf',n:2,ar:'المحررون',fr:'Rédacteurs'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التقنيون من الدرجة الأولى.pdf',n:2,ar:'التقنيون من الدرجة الأولى',fr:'Techniciens 1er grade'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - التقنيون من الدرجة الثانية.pdf',n:2,ar:'التقنيون من الدرجة الثانية',fr:'Techniciens 2e grade'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - المساعدون الإداريون.pdf',n:2,ar:'المساعدون الإداريون',fr:'Adjoints administratifs'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - المساعدون التقنيون.pdf',n:2,ar:'المساعدون التقنيون',fr:'Adjoints techniques'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - الممونون.pdf',n:2,ar:'الممونون',fr:'Intendants'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - الممونون - دراسة وضعية.pdf',n:2,ar:'الممونون - دراسة وضعية',fr:'Intendants - étude de situation'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - المساعدون التربويون.pdf',n:2,ar:'المساعدون التربويون',fr:'Assistants pédagogiques'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - المختصون التربويون - تحضير المختبرات.pdf',n:2,ar:'المختصون التربويون - تحضير المختبرات',fr:'Spécialistes pédagogiques - préparation des laboratoires'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - مختصو الاقتصاد والإدارة - المهام.pdf',n:2,ar:'مختصو الاقتصاد والإدارة - المهام',fr:'Spécialistes en économie et administration - missions'},
    {g:'o',file:'docs/توصيف امتحان الكفاءة المهنية 2026 - مختصو الاقتصاد والإدارة - دراسة وضعية.pdf',n:2,ar:'مختصو الاقتصاد والإدارة - دراسة وضعية',fr:'Spécialistes en économie et administration - étude de situation'}
  ];
  var EXCAT=[['p','الابتدائي','Primaire'],['c','الثانوي الإعدادي','Collège'],['l','الثانوي التأهيلي','Lycée'],['a','الإدارة التربوية','Administration'],['o','فئات أخرى','Autres cadres']];
  function nPg(n){return n===1?'صفحة واحدة':n===2?'صفحتان':n+(n<11?' صفحات':' صفحة')}
  var exCat='p',exCats=document.getElementById('exCats'),exList=document.getElementById('exList');
  function exIn(d,c){return c==='all'||d.g===c||(d.g==='cl'&&(c==='c'||c==='l'))}
  function renderExam(){if(!exList)return;var l=root.lang;
    exCats.innerHTML=EXCAT.map(function(c){return '<button type="button" class="chip" data-x="'+c[0]+'" aria-pressed="'+(c[0]===exCat)+'">'+(l==='ar'?c[1]:c[2])+'</button>'}).join('');
    exList.innerHTML=EXAM.filter(function(d){return exIn(d,exCat)}).map(function(d){return '<button type="button" class="exi" data-arcfile="'+esc(d.file)+'" data-title="'+esc(d.file.split('/').pop().replace(/\.pdf$/,''))+'"><b>'+esc(d[l])+'</b><small><bdi>PDF</bdi> · '+(l==='ar'?nPg(d.n):d.n+' p.')+'</small></button>'}).join('')}
  if(exCats){exCats.addEventListener('click',function(e){var b=e.target.closest('[data-x]');if(b&&b.dataset.x!==exCat){exCat=b.dataset.x;renderExam()}});}

  /* ===== Past exam papers (candidates' copies, see CLAUDE.md «مواضيع الدورات السابقة»). Pages are PNG. ===== */
  var PAST=[
    {y:2026,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2026 - علوم التربية - التعليم الابتدائي.pdf",n:5,ar:"علوم التربية",fr:"Sciences de l’éducation"},
    {y:2026,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2026 - ديداكتيك اللغة العربية - التعليم الابتدائي.pdf",n:7,ar:"ديداكتيك اللغة العربية",fr:"Didactique de l’arabe"},
    {y:2026,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2026 - ديداكتيك اللغة الفرنسية - التعليم الابتدائي.pdf",n:10,ar:"ديداكتيك اللغة الفرنسية",fr:"Didactique du français"},
    {y:2026,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2026 - ديداكتيك الرياضيات - التعليم الابتدائي.pdf",n:5,ar:"ديداكتيك الرياضيات",fr:"Didactique des mathématiques"},
    {y:2026,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2026 - ديداكتيك النشاط العلمي - التعليم الابتدائي.pdf",n:3,ar:"ديداكتيك النشاط العلمي",fr:"Didactique de l’activité scientifique"},
    {y:2026,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2026 - دراسة وضعية أو وضعيات مهنية - التعليم الابتدائي.pdf",n:18,ar:"دراسة وضعية أو وضعيات مهنية",fr:"Étude de situation(s) professionnelle(s)"},
    {y:2026,g:'c',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/17057/",n:18,ar:"ديداكتيك علوم الحياة والأرض",fr:"Didactique des SVT",miss:["تنقصها الصفحة 1","manque la page 1"]},
    {y:2026,g:'c',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/14781/",n:17,ar:"ديداكتيك الفيزياء والكيمياء",fr:"Didactique de la physique-chimie"},
    {y:2026,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/14831/",n:18,ar:"دراسة وضعية أو وضعيات مهنية",fr:"Étude de situation(s) professionnelle(s)"},
    {y:2026,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/14792/",n:12,ar:"ديداكتيك اللغة العربية",fr:"Didactique de l’arabe"},
    {y:2026,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/14873/",n:16,ar:"ديداكتيك اللغة الفرنسية",fr:"Didactique du français"},
    {y:2026,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/17056/",n:11,ar:"ديداكتيك الرياضيات",fr:"Didactique des mathématiques",miss:["تنقصها الصفحة 1","manque la page 1"]},
    {y:2026,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/17188/",n:18,ar:"ديداكتيك الفيزياء والكيمياء",fr:"Didactique de la physique-chimie"},
    {y:2026,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/17189/",n:13,ar:"ديداكتيك الفلسفة",fr:"Didactique de la philosophie"},
    {y:2025,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2025 - علوم التربية - التعليم الابتدائي.pdf",n:5,ar:"علوم التربية",fr:"Sciences de l’éducation"},
    {y:2025,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك اللغة العربية - التعليم الابتدائي.pdf",n:7,ar:"ديداكتيك اللغة العربية",fr:"Didactique de l’arabe"},
    {y:2025,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك اللغة الفرنسية - التعليم الابتدائي.pdf",n:8,ar:"ديداكتيك اللغة الفرنسية",fr:"Didactique du français"},
    {y:2025,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك الرياضيات - التعليم الابتدائي.pdf",n:5,ar:"ديداكتيك الرياضيات",fr:"Didactique des mathématiques"},
    {y:2025,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك النشاط العلمي - التعليم الابتدائي.pdf",n:3,ar:"ديداكتيك النشاط العلمي",fr:"Didactique de l’activité scientifique"},
    {y:2025,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك اللغة الأمازيغية - التعليم الابتدائي.pdf",n:16,ar:"ديداكتيك اللغة الأمازيغية",fr:"Didactique de l’amazighe"},
    {y:2025,g:'p',file:"docs/موضوع امتحان الكفاءة المهنية 2025 - دراسة وضعية أو وضعيات مهنية - التعليم الابتدائي.pdf",n:15,ar:"دراسة وضعية أو وضعيات مهنية",fr:"Étude de situation(s) professionnelle(s)",miss:["تنقصها الصفحتان 1 و11","manquent les pages 1 et 11"]},
    {y:2025,g:'c',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/2144/",n:5,ar:"علوم التربية",fr:"Sciences de l’éducation"},
    {y:2025,g:'c',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/2134/",n:17,ar:"دراسة وضعية أو وضعيات مهنية",fr:"Étude de situation(s) professionnelle(s)"},
    {y:2025,g:'c',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/3870/",n:17,ar:"ديداكتيك اللغة الإنجليزية",fr:"Didactique de l’anglais",miss:["تنقصها الصفحة 8","manque la page 8"]},
    {y:2025,g:'c',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/3869/",n:12,ar:"ديداكتيك الاجتماعيات",fr:"Didactique des sciences sociales"},
    {y:2025,g:'c',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/3837/",n:20,ar:"ديداكتيك الفيزياء والكيمياء",fr:"Didactique de la physique-chimie"},
    {y:2025,g:'c',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/2143/",n:18,ar:"ديداكتيك علوم الحياة والأرض",fr:"Didactique des SVT"},
    {y:2025,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/2136/",n:4,ar:"علوم التربية",fr:"Sciences de l’éducation",miss:["تنقصها الصفحة 1","manque la page 1"]},
    {y:2025,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/2138/",n:17,ar:"دراسة وضعية أو وضعيات مهنية",fr:"Étude de situation(s) professionnelle(s)"},
    {y:2025,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/3872/",n:16,ar:"ديداكتيك اللغة الإنجليزية",fr:"Didactique de l’anglais"},
    {y:2025,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/3871/",n:15,ar:"ديداكتيك التربية الإسلامية",fr:"Didactique de l’éducation islamique"},
    {y:2025,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/3838/",n:22,ar:"ديداكتيك الفيزياء والكيمياء",fr:"Didactique de la physique-chimie",miss:["تنقصها الصفحة 14","manque la page 14"]},
    {y:2025,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/2554/",n:12,ar:"ديداكتيك التاريخ والجغرافيا",fr:"Didactique de l’histoire-géographie"},
    {y:2025,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/2140/",n:10,ar:"ديداكتيك اللغة الفرنسية",fr:"Didactique du français",miss:["تنقصها الصفحتان 1 و2","manquent les pages 1 et 2"]},
    {y:2025,g:'l',file:"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك الرياضيات - الثانوي التأهيلي.pdf",n:14,ar:"ديداكتيك الرياضيات",fr:"Didactique des mathématiques",miss:["تنقصها الصفحة 1","manque la page 1"]},
    {y:2025,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/4994/",n:13,ar:"ديداكتيك التربية البدنية والرياضية",fr:"Didactique de l’EPS"},
    {y:2025,g:'l',u:"https://www.wadifa-info.com/%D9%86%D9%85%D9%88%D8%B0%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9/2132/",n:11,ar:"ديداكتيك الفلسفة",fr:"Didactique de la philosophie",miss:["تنقصها الصفحتان 1 و2","manquent les pages 1 et 2"]}
  ];
  /* المباراة المهنية (the 6000-post contest), NOT the aptitude exam: kept in its own block #exMob so nobody confuses the two */
  var MOB=[
    {file:"docs/موضوع المباراة المهنية 2025 - اللغة الإنجليزية - الثانوي التأهيلي.pdf",n:12,ar:"اللغة الإنجليزية · الموضوع",fr:"Anglais · sujet"},
    {file:"docs/عناصر إجابة المباراة المهنية 2025 - اللغة الإنجليزية - الثانوي التأهيلي.pdf",n:2,ar:"اللغة الإنجليزية · عناصر الإجابة",fr:"Anglais · éléments de réponse"},
    {file:"docs/موضوع المباراة المهنية 2025 - ديداكتيك اللغة الإنجليزية - الثانوي التأهيلي.pdf",n:12,ar:"ديداكتيك اللغة الإنجليزية · الموضوع",fr:"Didactique de l’anglais · sujet"},
    {file:"docs/عناصر إجابة المباراة المهنية 2025 - ديداكتيك اللغة الإنجليزية - الثانوي التأهيلي.pdf",n:4,ar:"ديداكتيك اللغة الإنجليزية · عناصر الإجابة",fr:"Didactique de l’anglais · éléments de réponse"},
    {file:"docs/أسئلة وعناصر إجابة المباراة المهنية 2025 - علوم التربية - الثانوي التأهيلي.pdf",n:1,ar:"علوم التربية · الأسئلة وعناصر الإجابة",fr:"Sciences de l’éducation · questions et éléments de réponse"}
  ],mobList=document.getElementById('mobList');
  function renderMob(){if(!mobList)return;var ar=root.lang==='ar';mobList.innerHTML=MOB.map(function(d){return '<button type="button" class="exi" data-arcfile="'+esc(d.file)+'" data-title="'+esc(d.file.split('/').pop().replace(/\.pdf$/,''))+'"><b>'+esc(ar?d.ar:d.fr)+'</b><small><bdi>PDF</bdi> · '+(ar?nPg(d.n):d.n+' p.')+'</small></button>'}).join('')}
  var PPLV=[['p','الابتدائي','Primaire'],['c','الثانوي الإعدادي','Collège'],['l','الثانوي التأهيلي','Lycée']],ppY=2026,ppG='p',ppYr=document.getElementById('ppYr'),ppLv=document.getElementById('ppLv'),ppList=document.getElementById('ppList');
  function renderPast(){if(!ppList)return;var ar=root.lang==='ar';
    ppYr.innerHTML=[2026,2025].map(function(y){return '<button type="button" class="chip" data-py="'+y+'" aria-pressed="'+(y===ppY)+'">'+(y===2026?(ar?'دورة 19 دجنبر 2026':'Session du 19 déc. 2026'):(ar?'دورة 2025':'Session 2025'))+'</button>'}).join('');
    ppLv.innerHTML=PPLV.map(function(c){var n=PAST.filter(function(d){return d.y===ppY&&d.g===c[0]}).length;return '<button type="button" class="chip'+(n?'':' soon')+'" data-pg="'+c[0]+'" aria-pressed="'+(c[0]===ppG)+'">'+(ar?c[1]:c[2])+(n?' ('+n+')':' · '+(ar?'قريبًا':'bientôt'))+'</button>'}).join('');
    var res=PAST.filter(function(d){return d.y===ppY&&d.g===ppG});
    /* visible warning above the tiles: they open on another site, which may show ads (his request 2026-12-31) */
    ppList.innerHTML=res.length?(res.some(function(d){return d.u})?'<p class="pp-ad">'+(ar?'<b>المواضيع التي عليها علامة <bdi>↗</bdi> تُفتح في موقع <bdi>Wadifa Info</bdi>، وهو موقع مستقل عنا.</b> قد تظهر فيه إعلانات، وقد يُطلب منك مشاهدة إعلان قبل فتح الموضوع.':'<b>Les sujets marqués ↗ s’ouvrent sur le site Wadifa Info, indépendant du nôtre.</b> Il peut afficher des publicités, et vous demander d’en regarder une avant d’ouvrir le sujet.')+'</p>':'')+res.map(function(d){
      /* u = the paper stays on the site that published it first (its terms forbid copying): open it there */
      var sm='<b>'+esc(ar?d.ar:d.fr)+'</b><small>'+(d.u?'<bdi>Wadifa Info ↗</bdi>':'<bdi>PDF</bdi>')+' · '+(ar?nPg(d.n):d.n+' p.')+(d.miss?'<br>'+esc(ar?d.miss[0]:d.miss[1]):'')+'</small>';
      return d.u?'<a class="exi" href="'+esc(d.u)+'" target="_blank" rel="noopener">'+sm+'</a>':'<button type="button" class="exi" data-arcfile="'+esc(d.file)+'" data-title="'+esc(d.file.split('/').pop().replace(/\.pdf$/,''))+'">'+sm+'</button>'}).join('')+(ppY===2026&&ppG!=='p'?'<p class="pp-none">'+(ar?'المواد غير المذكورة لم نجد لها نسخة مناسبة بعد.':'Pour les autres matières, nous n’avons pas encore trouvé de copie convenable.')+'</p>':''):'<p class="pp-none">'+(ar?'لم نضف مواضيع هذا السلك بعد. ستُضاف حين تتوفر نسخ مناسبة.':'Sujets pas encore ajoutés pour ce cycle. Ils le seront dès que des copies convenables seront disponibles.')+'</p>'}
  if(ppYr){ppYr.addEventListener('click',function(e){var b=e.target.closest('[data-py]');if(b){ppY=+b.dataset.py;renderPast()}});ppLv.addEventListener('click',function(e){var b=e.target.closest('[data-pg]');if(b){ppG=b.dataset.pg;renderPast()}});
    /* direct link: #mawadi-<year>-<p|c|l>; 404.html sends the old addresses of the removed 2025 copies here */
    var ppHash=function(){if(location.hash==='#mawadi-mobara'){var q=document.getElementById('tabExam');if(q)q.click();setTimeout(function(){document.getElementById('exMob').scrollIntoView({block:'start'})},80);return}var m=/^#mawadi-(2025|2026)-([pcl])$/.exec(location.hash);if(!m)return;ppY=+m[1];ppG=m[2];renderPast();var t=document.getElementById('tabExam');if(t)t.click();setTimeout(function(){document.getElementById('exPast').scrollIntoView({block:'start'})},80)};
    window.addEventListener('hashchange',ppHash);window.addEventListener('load',ppHash);}
  /* ===== Teacher guide: رزنامة الأستاذ (teachers' calendar, #rouznama). ONLY dates from an official text named in src (CALSRC).
     k: h holiday · x assessment/exam · a staff deadline · s school-year milestone. g: cycles concerned ('' = everyone). pre:1 = "before" this date.
     Items whose end date has passed hide by themselves. Religious holidays stay in CALHJ (Hijri only) until Morocco announces the dates. ===== */
  var CALSRC={
    mob:['إعلان الوزارة عن المباراة المهنية (31 دجنبر 2026)','Avis de concours professionnel du ministère (31 décembre 2026)','docs/إعلان عن إجراء مباراة مهنية للتعيين في الدرجة الأولى من إطار أستاذ التعليم الثانوي التأهيلي - 31 دجنبر 2026.pdf','إعلان المباراة المهنية','Avis de concours'],
    arr:['المقرر الوزاري 047.26 بشأن تنظيم السنة الدراسية \u20662026-2027\u2069','Arrêté ministériel 047.26 relatif à l’organisation de l’année scolaire 2026-2027','docs/المقرر الوزاري 047.26 بشأن تنظيم السنة الدراسية 2026-2027.pdf','المقرر الوزاري 047.26','Arrêté 047.26'],
    m121:['المذكرة الوزارية 121X26 (17 دجنبر 2026)','Note ministérielle 121X26 (17 décembre 2026)','','المذكرة 121X26','Note 121X26'],
    m115:['المذكرة الوزارية 115X26 (27 نونبر 2026)','Note ministérielle 115X26 (27 novembre 2026)','','المذكرة 115X26','Note 115X26'],
    fm6:['مؤسسة محمد السادس للنهوض بالأعمال الاجتماعية للتربية والتكوين','Fondation Mohammed VI de promotion des œuvres sociales de l’éducation-formation','','مؤسسة محمد السادس','Fondation Mohammed VI'],
    m084:['المذكرة الوزارية 084X26 (30 شتنبر 2026)','Note ministérielle 084X26 (30 septembre 2026)','','المذكرة 084X26','Note 084X26'],
    law:['القانون 54.23 (الجريدة الرسمية عدد 7478)','Loi 54.23 (Bulletin officiel n° 7478)','','القانون 54.23','Loi 54.23']};
  var CAL=[
    {d:'2026-12-31',k:'a',pre:1,src:'fm6',go:'#doc-b1222',ar:'تحيين المعطيات في «فضاء المنخرط» لمؤسسة محمد السادس',fr:'Mise à jour des données dans l’« Espace adhérent » de la Fondation Mohammed VI',nar:'يُفضَّل إنجازه قبل هذا التاريخ',nfr:'De préférence avant cette date'},
    {d:'2027-01-01',k:'h',src:'arr',ar:'فاتح السنة الميلادية',fr:'Nouvel An'},
    {d:'2027-01-01',k:'a',src:'fm6',go:'#akh-n1211b',ar:'«وفا للتأمين» تتولى التغطية الصحية التكميلية \u2066AMC+\u2069 لمؤسسة محمد السادس',fr:'Wafa Assurance prend en charge la couverture complémentaire AMC+ de la Fondation Mohammed VI'},
    {d:'2027-01-04',e:'2027-01-09',k:'x',g:'pcl',src:'arr',ar:'آخر فروض المراقبة المستمرة (الأسدوس الأول)',fr:'Derniers contrôles continus (1er semestre)'},
    {d:'2027-01-11',k:'h',src:'arr',ar:'ذكرى تقديم وثيقة الاستقلال',fr:'Anniversaire du Manifeste de l’Indépendance'},
    {d:'2027-01-14',k:'h',src:'arr',ar:'فاتح السنة الأمازيغية',fr:'Nouvel An amazigh'},
    {d:'2027-01-14',k:'a',src:'mob',go:'#akh-n1231c',ar:'المباراة المهنية للتعيين في الدرجة الأولى (الثانوي التأهيلي): آخر أجل للترشيح الإلكتروني',fr:'Concours professionnel d’accès au 1er grade (secondaire qualifiant) : date limite de candidature en ligne'},
    {d:'2027-01-15',k:'a',src:'fm6',go:'#akh-n1223a',ar:'آخر أجل لإيداع شهادة التسجيل لتجديد منحة «استحقاق»',fr:'Date limite du certificat d’inscription pour renouveler la bourse « Istihqaq »'},
    {d:'2027-01-15',k:'a',src:'m115',go:'tabExam',ar:'آخر أجل لتقييم الأداء المهني لمترشحي امتحان الكفاءة المهنية (دورة 2026)',fr:'Date limite de l’évaluation professionnelle des candidats à l’examen d’aptitude professionnelle (session 2026)'},
    {d:'2027-01-16',k:'x',g:'pcl',src:'arr',ar:'انتهاء مسك نقط آخر فروض المراقبة المستمرة (الأسدوس الأول)',fr:'Fin de la saisie des notes des derniers contrôles (1er semestre)'},
    {d:'2027-01-18',e:'2027-01-19',k:'x',g:'p',src:'arr',ar:'الامتحان الموحد المحلي لنيل شهادة الدروس الابتدائية',fr:'Examen unifié local du certificat d’études primaires'},
    {d:'2027-01-18',e:'2027-01-19',k:'x',g:'c',src:'arr',ar:'الامتحان الموحد المحلي لنيل شهادة السلك الإعدادي',fr:'Examen unifié local du certificat du cycle collégial'},
    {d:'2027-01-20',k:'x',g:'pc',src:'arr',ar:'انتهاء مسك نقط الامتحان الموحد المحلي',fr:'Fin de la saisie des notes de l’examen unifié local'},
    {d:'2027-01-20',k:'a',src:'m121',go:'#akh-n1218a',ar:'الانتقال لأسباب مرضية: آخر أجل لوصول الطلبات إلى المديرية الإقليمية',fr:'Mutation pour raisons de santé : date limite d’arrivée des demandes à la direction provinciale'},
    {d:'2027-01-21',e:'2027-01-22',k:'x',g:'pcl',src:'arr',ar:'مجالس الأقسام (الأسدوس الأول)',fr:'Conseils de classe (1er semestre)'},
    {d:'2027-01-23',k:'x',g:'pcl',src:'arr',ar:'توزيع بيانات النقط (الأسدوس الأول)',fr:'Remise des bulletins de notes (1er semestre)'},
    {d:'2027-01-23',k:'x',src:'mob',go:'#akh-n1231c',ar:'المباراة المهنية للتعيين في الدرجة الأولى (الثانوي التأهيلي): الاختباران الكتابيان',fr:'Concours professionnel d’accès au 1er grade (secondaire qualifiant) : épreuves écrites'},
    {d:'2027-01-24',e:'2027-01-31',k:'h',src:'arr',ar:'عطلة منتصف السنة الدراسية',fr:'Vacances de mi-année'},
    {d:'2027-02-01',k:'a',src:'law',go:'#akh-n1211a',ar:'انتقال تدبير التأمين الإجباري الأساسي عن المرض من CNOPS إلى CNSS',fr:'La gestion de l’assurance maladie obligatoire de base passe de la CNOPS à la CNSS'},
    {d:'2027-02-19',k:'a',src:'m084',go:'tabRet',ar:'التقاعد النسبي برسم 2027: آخر أجل لطلب التراجع',fr:'Retraite proportionnelle 2027 : date limite de désistement'},
    {d:'2027-03-21',e:'2027-03-28',k:'h',src:'arr',ar:'الفترة البينية الثالثة',fr:'Troisième période de vacances intermédiaires'},
    {d:'2027-04-01',e:'2027-04-30',k:'s',g:'p',src:'arr',ar:'التسجيل الرقمي للتلاميذ الجدد بالابتدائي عبر خدمة «مسار»',fr:'Inscription numérique des nouveaux élèves du primaire via « Massar »'},
    {d:'2027-05-01',k:'h',src:'arr',ar:'عيد الشغل',fr:'Fête du Travail'},
    {d:'2027-05-09',e:'2027-05-16',k:'h',src:'arr',ar:'الفترة البينية الرابعة',fr:'Quatrième période de vacances intermédiaires'},
    {d:'2027-05-17',e:'2027-05-22',k:'x',g:'l',src:'arr',ar:'آخر فروض المراقبة المستمرة للسنة الثانية بكالوريا',fr:'Derniers contrôles continus de la 2e année du baccalauréat'},
    {d:'2027-05-28',e:'2027-05-29',k:'x',g:'l',src:'arr',ar:'الامتحان الجهوي الموحد للسنة الأولى بكالوريا (الدورة العادية)',fr:'Examen régional unifié de la 1re année du bac (session normale)'},
    {d:'2027-05-28',e:'2027-05-29',k:'x',g:'l',src:'arr',ar:'انتهاء مسك نقط آخر فروض المراقبة المستمرة للسنة الثانية بكالوريا',fr:'Fin de la saisie des notes des derniers contrôles (2e année du bac)'},
    {d:'2027-05-29',k:'s',g:'l',src:'arr',ar:'نهاية الدراسة بالسنة الثانية بكالوريا',fr:'Fin des cours en 2e année du baccalauréat'},
    {d:'2027-06-01',e:'2027-06-03',k:'x',g:'l',src:'arr',ar:'الامتحان الوطني الموحد للبكالوريا (الدورة العادية)',fr:'Examen national unifié du baccalauréat (session normale)'},
    {d:'2027-06-14',e:'2027-06-19',k:'x',g:'pcl',src:'arr',ar:'آخر فروض المراقبة المستمرة (الأسدوس الثاني)',fr:'Derniers contrôles continus (2e semestre)',nar:'عدا السنة الثانية بكالوريا',nfr:'Sauf la 2e année du bac'},
    {d:'2027-06-19',k:'x',g:'l',src:'arr',ar:'الإعلان عن نتائج الدورة العادية للبكالوريا',fr:'Résultats de la session normale du baccalauréat'},
    {d:'2027-06-22',k:'x',g:'pc',src:'arr',ar:'انتهاء مسك نقط آخر فروض المراقبة المستمرة (الأسدوس الثاني)',fr:'Fin de la saisie des notes des derniers contrôles (2e semestre)'},
    {d:'2027-06-23',e:'2027-06-24',k:'x',g:'c',src:'arr',ar:'الامتحان الجهوي الموحد لنيل شهادة السلك الإعدادي',fr:'Examen régional unifié du certificat du cycle collégial'},
    {d:'2027-06-25',e:'2027-06-26',k:'x',g:'p',src:'arr',ar:'الامتحان الإقليمي الموحد لنيل شهادة الدروس الابتدائية',fr:'Examen provincial unifié du certificat d’études primaires'},
    {d:'2027-06-26',k:'s',g:'pcl',src:'arr',ar:'نهاية الدراسة بالابتدائي والإعدادي والجذوع المشتركة والسنة الأولى بكالوريا',fr:'Fin des cours au primaire, au collège, en tronc commun et en 1re année du bac'},
    {d:'2027-06-26',k:'x',g:'l',src:'arr',ar:'انتهاء مسك نقط آخر الفروض للجذوع المشتركة والسنة الأولى بكالوريا',fr:'Fin de la saisie des notes des derniers contrôles (tronc commun et 1re année du bac)'},
    {d:'2027-06-28',e:'2027-06-29',k:'x',g:'l',src:'arr',ar:'الدورة الاستدراكية للامتحان الجهوي الموحد للسنة الأولى بكالوريا',fr:'Session de rattrapage de l’examen régional de la 1re année du bac'},
    {d:'2027-06-30',k:'x',g:'pc',src:'arr',ar:'انتهاء مسك نقط الامتحان الإقليمي (الابتدائي) والجهوي (الإعدادي)',fr:'Fin de la saisie des notes des examens provincial (primaire) et régional (collège)'},
    {d:'2027-07-01',e:'2027-07-02',k:'x',g:'pcl',src:'arr',ar:'مجالس الأقسام والتوجيه (الأسدوس الثاني)',fr:'Conseils de classe et d’orientation (2e semestre)',nar:'السنة الأولى بكالوريا: 9 و10 يوليوز',nfr:'1re année du bac : 9 et 10 juillet'},
    {d:'2027-07-01',e:'2027-07-03',k:'x',g:'l',src:'arr',ar:'الدورة الاستدراكية للامتحان الوطني الموحد للبكالوريا',fr:'Session de rattrapage de l’examen national du baccalauréat'},
    {d:'2027-07-01',e:'2027-07-10',k:'s',g:'pcl',src:'arr',ar:'إعادة تسجيل التلاميذ',fr:'Réinscription des élèves'},
    {d:'2027-07-03',k:'x',g:'pcl',src:'arr',ar:'توزيع بيانات النقط (الأسدوس الثاني)',fr:'Remise des bulletins de notes (2e semestre)',nar:'السنة الأولى بكالوريا: 9 و10 يوليوز',nfr:'1re année du bac : 9 et 10 juillet'},
    {d:'2027-07-08',k:'x',g:'l',src:'arr',ar:'الإعلان عن نتائج الامتحان الجهوي للسنة الأولى بكالوريا',fr:'Résultats de l’examen régional de la 1re année du bac'},
    {d:'2027-07-09',e:'2027-07-10',k:'x',g:'l',src:'arr',ar:'مجالس الأقسام والتوجيه وتسليم بيانات النقط للسنة الأولى بكالوريا',fr:'Conseils de classe et d’orientation, remise des bulletins (1re année du bac)'},
    {d:'2027-07-10',k:'x',g:'l',src:'arr',ar:'الإعلان عن نتائج الدورة الاستدراكية للبكالوريا',fr:'Résultats de la session de rattrapage du baccalauréat'},
    {d:'2027-07-10',k:'s',src:'arr',ar:'توقيع محاضر الخروج لأطر هيئة التربية والتعليم',fr:'Signature des procès-verbaux de sortie du personnel enseignant',nar:'إلا المكلفين بمهام تتجاوز هذا التاريخ: يوقعون بعد إتمامها. ويوقع المفتشون ابتداء من هذا التاريخ، بعد إنجاز مهام آخر السنة',nfr:'Sauf les personnes chargées de tâches au-delà : après les avoir terminées. Les inspecteurs signent à partir de cette date, une fois leurs tâches de fin d’année accomplies'},
    {d:'2027-07-31',k:'s',src:'arr',ar:'توقيع محاضر الخروج لهيئة الإدارة التربوية والتدبير ومتصرفي التربية الوطنية والموظفين العاملين بالمؤسسات',fr:'Signature des procès-verbaux de sortie de l’administration pédagogique, des administrateurs de l’Éducation nationale et du personnel des établissements'}];
  var CALHJ=[['عيد الفطر','Aïd Al-Fitr','من 29 رمضان إلى 2 شوال 1448 (3 أو 4 أيام)','Du 29 Ramadan au 2 Chaoual 1448 (3 ou 4 jours)'],['عيد الأضحى','Aïd Al-Adha','من 9 إلى 11 ذي الحجة 1448 (3 أيام)','Du 9 au 11 Dhou Al-Hijja 1448 (3 jours)'],['فاتح محرم','Nouvel An de l’Hégire','1 محرم 1449 (يوم واحد)','1er Moharram 1449 (1 jour)']];
  var CALK=[['all','الكل','Tout'],['h','العطل','Vacances'],['x','التقويم والامتحانات','Évaluations et examens'],['a','الآجال الإدارية','Échéances administratives'],['s','محطات الموسم','Étapes de l’année']];
  var CALCY=[['','كل الأسلاك','Tous les cycles'],['p','الابتدائي','Primaire'],['c','الإعدادي','Collège'],['l','التأهيلي','Lycée']];
  function cN(d,ar){return !ar&&d.getDate()===1?'1er':d.getDate()}
  var CMON=[['يناير','janvier'],['فبراير','février'],['مارس','mars'],['أبريل','avril'],['ماي','mai'],['يونيو','juin'],['يوليوز','juillet'],['غشت','août'],['شتنبر','septembre'],['أكتوبر','octobre'],['نونبر','novembre'],['دجنبر','décembre']];
  var CDAY=[['الأحد','dim.'],['الاثنين','lun.'],['الثلاثاء','mar.'],['الأربعاء','mer.'],['الخميس','jeu.'],['الجمعة','ven.'],['السبت','sam.']];
  var calK='all',calCy='',calMo='';try{calCy=localStorage.getItem('fae-cal-cy')||''}catch(e){}
  var calKEl=document.getElementById('calK'),calCyEl=document.getElementById('calCy'),calList=document.getElementById('calList'),calMEl=document.getElementById('calM'),calEnd=document.getElementById('calEnd');
  function cMk(x){return x.d.slice(0,7)}
  function cNum(n,ar){return ar?(n===0?'لا مواعيد':n===1?'موعد واحد':n===2?'موعدان':n+(n<=10?' مواعيد':' موعدا')):(n===0?'aucune':n+(n>1?' dates':' date'))}
  function cD(s){var p=s.split('-');return new Date(+p[0],p[1]-1,+p[2])}
  function cToday(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())}
  function cDays(a,b){return Math.round((b-a)/864e5)}
  function cLive(){var t=cToday();return CAL.filter(function(x){return cD(x.e||x.d)>=t})}
  function cWhen(x,ar){var a=cD(x.d),b=x.e?cD(x.e):null,i=ar?0:1,M=function(d){return CMON[d.getMonth()][i]},W=function(d){return CDAY[d.getDay()][i]};
    var s=b?(W(a)+' '+cN(a,ar)+(a.getMonth()!==b.getMonth()?' '+M(a):'')+' – '+W(b)+' '+cN(b,ar)+' '+M(b)):(W(a)+' '+cN(a,ar)+' '+M(a));
    if(x.pre)s=(ar?'قبل ':'Avant le ')+s;
    if(b){var n=cDays(a,b)+1;s+=' · '+(ar?(n===2?'يومان':n+(n<=10?' أيام':' يوما')):n+' jours')}return s}
  function cCount(x,ar){var t=cToday(),a=cD(x.d),b=cD(x.e||x.d);if(a<=t&&b>=t)return x.e?(ar?'جارية الآن':'En cours'):(ar?'اليوم':'Aujourd’hui');
    var n=cDays(t,a);if(n===1)return ar?'غدا':'Demain';if(n===2)return ar?'بعد يومين':'Dans 2 jours';return ar?('بعد '+n+(n<=10?' أيام':' يوما')):('Dans '+n+' jours')}
  function cCyTxt(g,ar){if(!g||g==='pcl')return '';return g.split('').map(function(c){return CALCY.filter(function(y){return y[0]===c})[0][ar?1:2]}).join(ar?' و':' et ')}
  function cShown(){return cLive().filter(function(x){return (calK==='all'||x.k===calK)&&(!calCy||!x.g||x.g.indexOf(calCy)>=0)})}
  function cIcs(list){var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//FAE Taounate//Rouznama//AR','CALSCALE:GREGORIAN'],ar=root.lang==='ar';
    function f(d){return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')}
    function q(s){return String(s).replace(/[\\;,]/g,function(c){return '\\'+c}).replace(/\n/g,'\\n')}
    list.forEach(function(x,i){var b=cD(x.e||x.d);b.setDate(b.getDate()+1);var n=ar?x.nar:x.nfr;
      L.push('BEGIN:VEVENT','UID:fae-'+x.d+'-'+x.k+'-'+i+'-'+CAL.indexOf(x)+'@ugtm-fae-taounate.org','DTSTAMP:'+f(cToday())+'T000000Z','DTSTART;VALUE=DATE:'+f(cD(x.d)),'DTEND;VALUE=DATE:'+f(b),'SUMMARY:'+q(ar?x.ar:x.fr),'DESCRIPTION:'+q((n?n+'\n':'')+(ar?'المصدر: ':'Source : ')+CALSRC[x.src][ar?0:1]+'\nhttps://ugtm-fae-taounate.org/dalil.html#rouznama'),'TRANSP:TRANSPARENT','END:VEVENT')});
    L.push('END:VCALENDAR');return L.join('\r\n')}
  function cSave(list,name){var u=URL.createObjectURL(new Blob([cIcs(list)],{type:'text/calendar;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download=name+'.ics';a.style.display='none';document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u)},4000);if(window.faeEv)window.faeEv('rouznama/ics')}
  function cRow(x,ar){var a=cD(x.d),b=x.e?cD(x.e):null,n=ar?x.nar:x.nfr,cy=cCyTxt(x.g,ar),s=CALSRC[x.src],t=cToday(),on=a<=t&&cD(x.e||x.d)>=t;
    var day=b?(cN(a,ar)+'–'+cN(b,ar)):String(cN(a,ar));
    var srcH=s[2]?'<button type="button" class="cal-src" data-arcfile="'+esc(s[2])+'" data-title="'+esc(s[2].split('/').pop().replace(/\.pdf$/,''))+'">'+esc(s[ar?3:4])+'</button>':esc(s[ar?3:4]);
    var go=x.go?(x.go.charAt(0)==='#'?'<a class="cal-go" href="'+x.go+'">'+(ar?'التفاصيل':'Détails')+'</a>':'<button type="button" class="cal-go" data-caltab="'+x.go+'">'+(ar?'التفاصيل':'Détails')+'</button>'):'';
    return '<li class="cal-i k-'+x.k+(on?' on':'')+'"><div class="cal-d"'+(b&&String(day).length>4?' data-l':'')+'><b>'+day+'</b><small>'+CMON[a.getMonth()][ar?0:1]+'</small></div><div class="cal-t"><b>'+esc(ar?x.ar:x.fr)+'</b><span class="cal-w">'+esc(cWhen(x,ar))+'</span>'+(n?'<span class="cal-n">'+esc(n)+'</span>':'')+'<small class="cal-s">'+(cy?'<em>'+esc(cy)+'</em> · ':'')+(ar?'المصدر: ':'Source : ')+srcH+'</small></div><div class="cal-a"><span class="cal-cd">'+cCount(x,ar)+'</span><button type="button" class="cal-add" data-cali="'+CAL.indexOf(x)+'" title="'+(ar?'أضف إلى تقويم هاتفك':'Ajouter à votre agenda')+'"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/></svg><span>'+(ar?'تقويمي':'Agenda')+'</span></button>'+go+'</div></li>'}
  function renderCalNext(){var el=document.getElementById('gdNext'),ar=root.lang==='ar';if(!el)return;var l=cLive();if(!l.length){el.hidden=true;return}
    var x=l[0];el.hidden=false;el.innerHTML='<span class="gdn-k">'+(ar?'الموعد القادم':'Prochaine date')+'</span><b>'+esc(ar?x.ar:x.fr)+'</b><span class="gdn-c">'+cCount(x,ar)+'</span><span class="gdn-go">'+(ar?'رزنامة الأستاذ ←':'Calendrier →')+'</span>'}
  function renderCal(){renderCalNext();if(!calList)return;var ar=root.lang==='ar',all=cLive();
    calKEl.innerHTML=CALK.map(function(c){var n=c[0]==='all'?all.length:all.filter(function(x){return x.k===c[0]}).length;return n||c[0]==='all'?'<button type="button" class="chip" data-ck="'+c[0]+'" aria-pressed="'+(c[0]===calK)+'">'+(ar?c[1]:c[2])+'</button>':''}).join('');
    calCyEl.hidden=calK==='h'||calK==='a';
    calCyEl.innerHTML=CALCY.map(function(c){return '<button type="button" class="chip" data-cc="'+c[0]+'" aria-pressed="'+(c[0]===calCy)+'">'+(ar?c[1]:c[2])+'</button>'}).join('');
    /* months: '' = automatic (this month, or the next one that has dates), '*' = all months */
    var list=cShown(),h='',m='',cnt={},ms=[];all.forEach(function(x){var k=cMk(x);if(cnt[k]==null){cnt[k]=0;ms.push(k)}});list.forEach(function(x){cnt[cMk(x)]++});
    var sel=calMo==='*'||cnt[calMo]?calMo:(list.length?cMk(list[0]):''),yr={};ms.forEach(function(k){yr[k.slice(0,4)]=1});
    calMEl.hidden=!list.length;calMEl.setAttribute('aria-label',ar?'اختر الشهر':'Choisir le mois');
    calMEl.innerHTML=ms.map(function(k){return '<button type="button" class="cal-mb" data-cm="'+k+'" aria-pressed="'+(k===sel)+'"'+(cnt[k]?'':' disabled')+'><b>'+CMON[+k.slice(5)-1][ar?0:1]+(Object.keys(yr).length>1?' '+k.slice(0,4):'')+'</b><small>'+cNum(cnt[k],ar)+'</small></button>'}).join('')+(ms.length>1?'<button type="button" class="cal-mb" data-cm="*" aria-pressed="'+(sel==='*')+'"><b>'+(ar?'الكل':'Tous')+'</b><small>'+cNum(list.length,ar)+'</small></button>':'');
    list.forEach(function(x){var a=cD(x.d),k=cMk(x);if(sel!=='*'&&k!==sel)return;if(k!==m){if(m)h+='</ol>';m=k;h+='<h4 class="cal-mh">'+CMON[a.getMonth()][ar?0:1]+' '+a.getFullYear()+'</h4><ol class="cal-l">'}h+=cRow(x,ar)});
    if(m)h+='</ol>';
    if(!list.length)h='<p class="arc-count">'+(all.length?(ar?'لا مواعيد في هذا الاختيار.':'Aucune date pour ce choix.'):(ar?'انتهت مواعيد الموسم \u20662026-2027\u2069. تُضاف مواعيد الموسم المقبل حين تصدر رسميا.':'Les dates de 2026-2027 sont passées. Celles de l’année prochaine seront ajoutées dès leur publication officielle.'))+'</p>';
    calList.innerHTML=h;h='';
    if(calK==='all'||calK==='h')h+='<div class="cal-hj"><h4>'+(ar?'الأعياد الدينية':'Fêtes religieuses')+'</h4><p>'+(ar?'تواريخها بالتقويم الهجري كما في المقرر الوزاري، وتُحدَّد أيامها بعد رؤية الهلال.':'Dates de l’hégire telles que fixées par l’arrêté ; les jours exacts dépendent de l’observation du croissant.')+'</p><ul>'+CALHJ.map(function(r){return '<li><b>'+esc(ar?r[0]:r[1])+'</b><span>'+esc(ar?r[2]:r[3])+'</span></li>'}).join('')+'</ul></div>';
    if(list.length)h+='<div class="cal-all"><button type="button" class="btn btn-ink btn-sm" id="calAll">'+(ar?'أضف مواعيد كل الأشهر ('+list.length+') إلى تقويم هاتفك':'Ajouter les dates de tous les mois ('+list.length+') à votre agenda')+'</button><small>'+(ar?'ملف .ics يفتحه تطبيق التقويم في الهاتف أو الحاسوب. العطل البينية من الأحد إلى الأحد، باحتساب اليومين الأول والأخير.':'Fichier .ics pour l’agenda du téléphone ou de l’ordinateur. Les vacances vont du dimanche au dimanche, premier et dernier jours compris.')+'</small></div>';
    h+='<div class="cal-srcs"><h4>'+(ar?'المصادر الرسمية':'Sources officielles')+'</h4><ul>'+Object.keys(CALSRC).map(function(k){var s=CALSRC[k];return '<li>'+(s[2]?'<button type="button" class="cal-src" data-arcfile="'+esc(s[2])+'" data-title="'+esc(s[2].split('/').pop().replace(/\.pdf$/,''))+'">'+esc(s[ar?0:1])+'</button> <small>('+(ar?'اضغط للاطلاع':'à consulter')+')</small>':esc(s[ar?0:1]))+'</li>'}).join('')+'</ul></div>';
    calEnd.innerHTML=h}
  if(calList){calKEl.addEventListener('click',function(e){var b=e.target.closest('[data-ck]');if(b&&b.dataset.ck!==calK){calK=b.dataset.ck;swapAnim(calList,0,renderCal)}});
    calCyEl.addEventListener('click',function(e){var b=e.target.closest('[data-cc]');if(b&&b.dataset.cc!==calCy){calCy=b.dataset.cc;try{localStorage.setItem('fae-cal-cy',calCy)}catch(_){}swapAnim(calList,0,renderCal)}});
    calMEl.addEventListener('click',function(e){var b=e.target.closest('[data-cm]');if(!b||b.getAttribute('aria-pressed')==='true')return;calMo=b.dataset.cm;
      calMEl.querySelectorAll('[data-cm]').forEach(function(q){q.setAttribute('aria-pressed',q===b)});swapAnim(calList,0,function(){renderCal();var f=calMEl.querySelector('[aria-pressed="true"]');if(f)f.focus({preventScroll:true})})});
    calEnd.addEventListener('click',function(e){if(e.target.closest('#calAll'))cSave(cShown(),'FAE-rouznama-2026-2027')});
    calList.addEventListener('click',function(e){var b=e.target.closest('.cal-add');if(b){var x=CAL[+b.dataset.cali];cSave([x],'FAE-'+x.d);return}
      var t=e.target.closest('[data-caltab]');if(t){var tb=document.getElementById(t.dataset.caltab);if(tb){tb.click();document.getElementById('guide').scrollIntoView({behavior:'smooth',block:'start'})}}})}
  (function(){var g=document.getElementById('gdNext');if(g)g.addEventListener('click',function(){var b=document.getElementById('tabCal');if(b){b.click();setTimeout(function(){document.getElementById('pCal').scrollIntoView({behavior:'smooth',block:'start'})},60)}})})();
  /* direct link to the calendar: #rouznama */
  function calHash(){if(location.hash==='#rouznama'){var b=document.getElementById('tabCal');if(b){b.click();setTimeout(function(){document.getElementById('guide').scrollIntoView({block:'start'})},60)}}}
  setTimeout(calHash,80);window.addEventListener('hashchange',calHash);
  function renderGuide(){fillCommunes();renderDocs();renderSch();renderLinks();renderExam();renderMob();renderPast();renderCal()}
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',renderGuide)});
  renderGuide();

  /* ===== Teacher guide: المقررات الدراسية (curricula). Add items to CUR: cy = l (lycée) | c (collège) | p (primaire, مدارس الريادة). Each PDF also needs page images + a PDF_PAGES entry. ===== */
  var CURCY=[['p','الابتدائي (مدارس الريادة)','Primaire (écoles pionnières)'],['c','الثانوي الإعدادي','Collège'],['l','الثانوي التأهيلي','Lycée']];
  var CUR=[
    /* 2026-12-21: the 34 primary PDFs «مع الخرائط الذهنية» were removed (not official). Add only official explicit-teaching lessons. Files stay in docs/ so old links work. */
  ];
  /* subjects (sub-tabs inside each cycle): a subject appears as soon as one item uses it (sub:['اسم المادة','Nom']); ones listed in CURSUB show first, in this order, even before they have lessons ("قريبًا") */
  var CURSUB={p:[['اللغة العربية','Arabe'],['اللغة الفرنسية','Français'],['الرياضيات','Mathématiques'],['النشاط العلمي','Éveil scientifique']],c:[],l:[]};
  var curCy='p',curSub={},curCyEl=document.getElementById('curCy'),curSubEl=document.getElementById('curSub'),curList=document.getElementById('curList');
  function subsOf(cy){var out=(CURSUB[cy]||[]).slice(),seen={};out.forEach(function(s){seen[s[0]]=1});
    CUR.forEach(function(x){if(x.cy===cy&&x.sub&&!seen[x.sub[0]]){seen[x.sub[0]]=1;out.push(x.sub)}});return out}
  function renderCur(){if(!curList)return;var l=root.lang,ar=l==='ar';
    curCyEl.innerHTML=CURCY.map(function(c){var n=CUR.filter(function(x){return x.cy===c[0]}).length;return '<button type="button" class="chip" data-cy="'+c[0]+'" aria-pressed="'+(c[0]===curCy)+'">'+(ar?c[1]:c[2])+(n?' ('+n+')':'')+'</button>'}).join('');
    var subs=subsOf(curCy);
    if(!curSub[curCy]){var f=subs.filter(function(s){return CUR.some(function(x){return x.cy===curCy&&x.sub&&x.sub[0]===s[0]})})[0]||subs[0];curSub[curCy]=f?f[0]:''}
    curSubEl.hidden=!subs.length;
    curSubEl.innerHTML=subs.map(function(s){var n=CUR.filter(function(x){return x.cy===curCy&&x.sub&&x.sub[0]===s[0]}).length;
      return '<button type="button" class="chip'+(n?'':' soon')+'" data-sub="'+esc(s[0])+'" aria-pressed="'+(s[0]===curSub[curCy])+'">'+esc(ar?s[0]:s[1])+(n?' ('+n+')':' · '+(ar?'قريبًا':'bientôt'))+'</button>'}).join('');
    var res=CUR.filter(function(x){return x.cy===curCy&&(!subs.length||(x.sub&&x.sub[0]===curSub[curCy]))});
    curList.innerHTML=res.length?res.map(function(d){var fn=d.file.split('/').pop(),th='docs/pages/'+fn.replace(/\.pdf$/,'')+' - صفحة 1.jpg',sz=d.kb>=1024?(d.kb/1024).toFixed(1)+' MB':d.kb+' KB';
      return '<article class="dc"><img class="thumb" loading="lazy" src="'+encodeURI(th)+'" alt="" data-preview="'+d.file+'" data-title="'+esc(d[l])+'" data-fname="'+fn+'"><div class="top"><span class="org">'+(ar?d.sub[0]:d.sub[1])+'</span><span class="fmt">PDF</span></div><h3>'+esc(d[l])+'</h3><p>'+esc(ar?d.dar:d.dfr)+'</p><div class="ft"><span class="size">PDF · '+sz+'</span><span class="btns"><button class="pv" type="button" data-preview="'+d.file+'" data-title="'+esc(d[l])+'" data-fname="'+fn+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>'+(ar?'معاينة':'Aperçu')+'</button><a class="dl" href="'+d.file+'" download><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>'+(ar?'تحميل':'Télécharger')+'</a></span></div></article>'}).join('')
      :'<div class="cur-soon"><b>'+(ar?'قريبًا':'Bientôt')+'</b>'+(subs.length?(ar?'ستُضاف دروس هذه المادة قريبًا.':'Les cours de cette matière seront ajoutés prochainement.'):(ar?'ستُضاف مقررات هذا السلك قريبًا.':'Les programmes de ce cycle seront ajoutés prochainement.'))+'</div>';
  }
  if(curCyEl){curCyEl.addEventListener('click',function(e){var b=e.target.closest('[data-cy]');if(b&&b.dataset.cy!==curCy){curCy=b.dataset.cy;swapAnim(curList,0,renderCur)}});
    curSubEl.addEventListener('click',function(e){var b=e.target.closest('[data-sub]');if(b&&b.dataset.sub!==curSub[curCy]){curSub[curCy]=b.dataset.sub;swapAnim(curList,0,renderCur)}});
    document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',renderCur)});renderCur()}

  /* ===== Document viewer (in-page) + direct download ===== */
  var PDFJS='assets/vendor/pdfjs-3.11.174/';  /* self-hosted: no outside CDN needed */
  var pdfReady=null;
  function loadPdfJs(){if(pdfReady)return pdfReady;pdfReady=new Promise(function(res,rej){
    function add(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=function(){rej()};document.head.appendChild(s)}
    add(PDFJS+'pdf.min.js',function(){add(PDFJS+'pdf.worker.min.js',function(){try{window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js'}catch(e){}res(window.pdfjsLib)})})});return pdfReady}
  var viewer=document.getElementById('viewer'),vBody=document.getElementById('vBody'),vTitle=document.getElementById('vTitle'),vDl=document.getElementById('vDl'),vToken=0;
  /* Pre-rendered page images (docs/pages/<name> - صفحة N.jpg): pdf.js breaks Arabic text, so every PDF gets page images. Map = PDF path -> number of pages. */
  var PDF_PAGES={"docs/موضوع المباراة المهنية 2025 - اللغة الإنجليزية - الثانوي التأهيلي.pdf":12,"docs/عناصر إجابة المباراة المهنية 2025 - اللغة الإنجليزية - الثانوي التأهيلي.pdf":2,"docs/موضوع المباراة المهنية 2025 - ديداكتيك اللغة الإنجليزية - الثانوي التأهيلي.pdf":12,"docs/عناصر إجابة المباراة المهنية 2025 - ديداكتيك اللغة الإنجليزية - الثانوي التأهيلي.pdf":4,"docs/أسئلة وعناصر إجابة المباراة المهنية 2025 - علوم التربية - الثانوي التأهيلي.pdf":1,"docs/مراسلة وزارية رقم 3671-26 في شأن المشاركة في المعرض المهني للتعليم Educa 2027 بفنلندا - 25 دجنبر 2026.pdf":1,"docs/مذكرة وزارية 118X26 في شأن جائزة أستاذ(ة) السنة للتعليم الابتدائي والثانوي الإعدادي - 8 دجنبر 2026.pdf":7,"docs/إعلان عن إجراء مباراة مهنية للتعيين في الدرجة الأولى من إطار أستاذ التعليم الثانوي التأهيلي - 31 دجنبر 2026.pdf":4,"docs/مراسلة وزارية رقم 3648-26 في شأن تدبير الإحداثات الجديدة المرتقبة برسم الدخول التربوي 2027-2028 - 23 دجنبر 2026.pdf":1,"docs/مذكرة وزارية 124X26 في شأن تبسيط مسطرة اعتماد الشواهد الطبية للتلاميذ في وضعية إعاقة دائمة - 30 دجنبر 2026.pdf":3,"docs/إخبار بشأن انعقاد دورة المجلس الوطني للجامعة الحرة للتعليم - 2 يناير 2027.pdf":1,"docs/المقرر الوزاري 047.26 بشأن تنظيم السنة الدراسية 2026-2027.pdf":17,"docs/موضوع امتحان الكفاءة المهنية 2026 - علوم التربية - التعليم الابتدائي.pdf":5,"docs/موضوع امتحان الكفاءة المهنية 2026 - ديداكتيك اللغة العربية - التعليم الابتدائي.pdf":7,"docs/موضوع امتحان الكفاءة المهنية 2026 - ديداكتيك اللغة الفرنسية - التعليم الابتدائي.pdf":10,"docs/موضوع امتحان الكفاءة المهنية 2026 - ديداكتيك الرياضيات - التعليم الابتدائي.pdf":5,"docs/موضوع امتحان الكفاءة المهنية 2026 - ديداكتيك النشاط العلمي - التعليم الابتدائي.pdf":3,"docs/موضوع امتحان الكفاءة المهنية 2026 - دراسة وضعية أو وضعيات مهنية - التعليم الابتدائي.pdf":18,"docs/موضوع امتحان الكفاءة المهنية 2025 - علوم التربية - التعليم الابتدائي.pdf":5,"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك اللغة العربية - التعليم الابتدائي.pdf":7,"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك اللغة الفرنسية - التعليم الابتدائي.pdf":8,"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك الرياضيات - التعليم الابتدائي.pdf":5,"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك النشاط العلمي - التعليم الابتدائي.pdf":3,"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك اللغة الأمازيغية - التعليم الابتدائي.pdf":16,"docs/موضوع امتحان الكفاءة المهنية 2025 - دراسة وضعية أو وضعيات مهنية - التعليم الابتدائي.pdf":15,"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك الرياضيات - الثانوي الإعدادي.pdf":15,"docs/موضوع امتحان الكفاءة المهنية 2025 - ديداكتيك الرياضيات - الثانوي التأهيلي.pdf":14,"docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة العربية - الثانوي الإعدادي والتأهيلي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الفرنسية - الثانوي الإعدادي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الفرنسية - الثانوي التأهيلي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الإنجليزية - الثانوي الإعدادي والتأهيلي.pdf":5,"docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الألمانية - الثانوي الإعدادي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الإيطالية - الثانوي الإعدادي.pdf":4,"docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الإيطالية - الثانوي التأهيلي.pdf":4,"docs/توصيف امتحان الكفاءة المهنية 2026 - المعلوميات - الثانوي التأهيلي.pdf":4,"docs/توصيف امتحان الكفاءة المهنية 2026 - علوم الاقتصاد والتدبير - الثانوي التأهيلي.pdf":4,"docs/توصيف امتحان الكفاءة المهنية 2026 - علوم المهندس - الثانوي التأهيلي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - الممونون - دراسة وضعية.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - المساعدون التربويون.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - المختصون التربويون - تحضير المختبرات.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - مختصو الاقتصاد والإدارة - المهام.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - مختصو الاقتصاد والإدارة - دراسة وضعية.pdf":2,"docs/مذكرة 115X26 في شأن تنظيم امتحانات الكفاءة المهنية برسم سنة 2026.pdf":25,"docs/توصيف امتحان الكفاءة المهنية 2026 - التعليم الابتدائي المزدوج - علوم التربية والديداكتيك.pdf":6,"docs/توصيف امتحان الكفاءة المهنية 2026 - التعليم الابتدائي اللغة الأمازيغية - علوم التربية والديداكتيك.pdf":5,"docs/توصيف امتحان الكفاءة المهنية 2026 - التعليم الابتدائي المزدوج والأمازيغية - دراسة وضعية مهنية.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - الرياضيات - الثانوي الإعدادي والتأهيلي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - علوم الحياة والأرض - الثانوي الإعدادي والتأهيلي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - الفيزياء والكيمياء - الثانوي الإعدادي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - الفيزياء والكيمياء - الثانوي التأهيلي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - التربية الإسلامية - الثانوي الإعدادي.pdf":5,"docs/توصيف امتحان الكفاءة المهنية 2026 - التربية الإسلامية - الثانوي التأهيلي.pdf":5,"docs/توصيف امتحان الكفاءة المهنية 2026 - الاجتماعيات - الثانوي الإعدادي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - الاجتماعيات - الثانوي التأهيلي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - التربية البدنية - الثانوي الإعدادي والتأهيلي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الإسبانية - الثانوي الإعدادي والتأهيلي.pdf":4,"docs/توصيف امتحان الكفاءة المهنية 2026 - التكنولوجيا - الثانوي الإعدادي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - التربية الأسرية - الثانوي الإعدادي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - التربية التشكيلية - الثانوي الإعدادي.pdf":5,"docs/توصيف امتحان الكفاءة المهنية 2026 - التربية الموسيقية - الثانوي الإعدادي.pdf":5,"docs/توصيف امتحان الكفاءة المهنية 2026 - الفلسفة - الثانوي التأهيلي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - الفنون التطبيقية - الثانوي التأهيلي.pdf":5,"docs/توصيف امتحان الكفاءة المهنية 2026 - اللغة الألمانية - الثانوي التأهيلي.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - الإدارة التربوية - التدبير.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - الإدارة التربوية - دراسة وضعية.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - المختصون التربويون - التوثيق.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - المختصون التربويون - الحراسة التربوية.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - المختصون التربويون - دراسة وضعية.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - المتصرفون الإداريون.pdf":3,"docs/توصيف امتحان الكفاءة المهنية 2026 - المحررون.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - التقنيون من الدرجة الأولى.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - التقنيون من الدرجة الثانية.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - المساعدون الإداريون.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - المساعدون التقنيون.pdf":2,"docs/توصيف امتحان الكفاءة المهنية 2026 - الممونون.pdf":2,"docs/بلاغ الوزارة حول إصدار بطاقات توصيف امتحانات الكفاءة المهنية 2026 - 4 دجنبر 2026.pdf":1,"docs/بلاغ الوزارة حول إرجاء امتحانات الكفاءة المهنية إلى 19 دجنبر 2026.pdf":1,"docs/مذكرة 107X25 في شأن تنظيم امتحانات الكفاءة المهنية برسم سنة 2025.pdf":25,"docs/القانون الإطار 51.17 المتعلق بمنظومة التربية والتكوين والبحث العلمي.pdf":16,"docs/القانون الإطار 51.17 المتعلق بمنظومة التربية والتكوين والبحث العلمي - النسخة الفرنسية.pdf":61,"docs/مرسوم 2.24.140 في شأن النظام الأساسي الخاص بموظفي الوزارة المكلفة بالتربية الوطنية.pdf":21,"docs/دعوة إلى تحيين المعطيات في فضاء المنخرط لمؤسسة محمد السادس قبل 31 دجنبر 2026.pdf":1,"docs/بيان حول مطالب أستاذات وأساتذة التعليم الثانوي التأهيلي.pdf":1,"docs/بلاغ وزارة التربية الوطنية بشأن إعادة إجراء بعض اختبارات مباراة الأساتذة المساعدين - 18 دجنبر 2026.pdf":1,"docs/حول مخرجات اجتماع اللجنة التقنية المشتركة - 18 دجنبر 2026.pdf":1,"docs/مذكرة وزارية 121X26 في شأن معالجة طلبات الانتقال لأسباب مرضية - 17 دجنبر 2026.pdf":4,"docs/تنبيه بخصوص رسائل نصية منسوبة إلى مؤسسة محمد السادس للأعمال الاجتماعية.pdf":1,"docs/مذكرة وزارية 119X26 في شأن حماية التلميذات والتلاميذ من الاستغلال الرقمي - 14 دجنبر 2026.pdf":2,"docs/معايير التعويض عن العمل بالمناطق النائية والصعبة.pdf":1,"docs/مقال تربوي - حذف يوم السبت وساعاته - يوسف عصفوري.pdf":4,"docs/بلاغ وزارة التربية الوطنية حول اجتماع اللجنة العليا للحوار الاجتماعي القطاعي - 11 دجنبر 2026.pdf":2,"docs/مخرجات لقاء الجمعة 11 دجنبر 2026 مع وزير التربية الوطنية.pdf":1,"docs/رأي - هل يكون لقاء اللجنة العليا محطة الحسم الفعلي - يوسف عصفوري.pdf":1,"docs/رأي - الجامعة الحرة بتاونات - يوسف عصفوري.pdf":1,"docs/استمارة الحصول على بطائق الانخراط - مؤسسة محمد السادس.pdf":1,"docs/استمارة طلب تغيير العنوان - CNOPS.pdf":1,"docs/استمارة معلومات حول المؤمن وذوي حقوقه - CNOPS.pdf":1,"docs/انخراط المتقاعدين - مؤسسة محمد السادس.pdf":3,"docs/انخراط الملحقين - مؤسسة محمد السادس.pdf":3,"docs/انخراط ذوي الحقوق - مؤسسة محمد السادس.pdf":3,"docs/دروس الرياضيات مع الخرائط الذهنية - المستوى الأول.pdf":30,"docs/دروس الرياضيات مع الخرائط الذهنية - المستوى الثالث.pdf":32,"docs/دروس الرياضيات مع الخرائط الذهنية - المستوى الثاني.pdf":34,"docs/دروس الرياضيات مع الخرائط الذهنية - المستوى الخامس.pdf":32,"docs/دروس الرياضيات مع الخرائط الذهنية - المستوى الرابع.pdf":34,"docs/دروس الرياضيات مع الخرائط الذهنية - المستوى السادس.pdf":34,"docs/دليل الخدمات الاجتماعية لمؤسسة محمد السادس - نونبر 2026.pdf":9,"docs/طلب الانخراط في التعاضدية العامة للتربية الوطنية - القطاع التكميلي.pdf":3,"docs/طلب التحمل - الأدوية - CNOPS.pdf":1,"docs/ملف طلب التحمل - الاستشفاء والعمليات بالقطاع الخاص - CNOPS.pdf":1,"docs/ورقة العلاجات المتعلقة بالأسنان - CNOPS.pdf":2,"docs/ورقة العلاجات المتعلقة بالمرض - CNOPS.pdf":2,"docs/دروس اللغة العربية مع الخرائط الذهنية - المستوى الأول.pdf":36,"docs/دروس اللغة العربية مع الخرائط الذهنية - المستوى الثاني.pdf":26,"docs/دروس اللغة العربية مع الخرائط الذهنية - المستوى الثالث.pdf":26,"docs/دروس اللغة العربية مع الخرائط الذهنية - المستوى الرابع.pdf":26,"docs/دروس اللغة العربية مع الخرائط الذهنية - المستوى الخامس.pdf":26,"docs/دروس اللغة العربية مع الخرائط الذهنية - المستوى السادس.pdf":26,"docs/Leçons de français avec cartes mentales - Niveau 1.pdf":31,"docs/Leçons de français avec cartes mentales - Niveau 2.pdf":26,"docs/Leçons de français avec cartes mentales - Niveau 3.pdf":26,"docs/Leçons de français avec cartes mentales - Niveau 4.pdf":26,"docs/Leçons de français avec cartes mentales - Niveau 5.pdf":26,"docs/Leçons de français avec cartes mentales - Niveau 6.pdf":26,"docs/دروس التربية الإسلامية مع الخرائط الذهنية - المستوى الأول.pdf":32,"docs/دروس التربية الإسلامية مع الخرائط الذهنية - المستوى الثاني.pdf":32,"docs/دروس التربية الإسلامية مع الخرائط الذهنية - المستوى الثالث.pdf":32,"docs/دروس التربية الإسلامية مع الخرائط الذهنية - المستوى الرابع.pdf":32,"docs/دروس التربية الإسلامية مع الخرائط الذهنية - المستوى الخامس.pdf":32,"docs/دروس التربية الإسلامية مع الخرائط الذهنية - المستوى السادس.pdf":32,"docs/دروس النشاط العلمي مع الخرائط الذهنية - المستوى الأول.pdf":28,"docs/دروس النشاط العلمي مع الخرائط الذهنية - المستوى الثاني.pdf":26,"docs/دروس النشاط العلمي مع الخرائط الذهنية - المستوى الثالث.pdf":32,"docs/دروس النشاط العلمي مع الخرائط الذهنية - المستوى الرابع.pdf":31,"docs/دروس النشاط العلمي مع الخرائط الذهنية - المستوى الخامس.pdf":25,"docs/دروس النشاط العلمي مع الخرائط الذهنية - المستوى السادس.pdf":24,"docs/دروس الاجتماعيات مع الخرائط الذهنية - المستوى الثالث.pdf":21,"docs/دروس الاجتماعيات مع الخرائط الذهنية - المستوى الرابع.pdf":22,"docs/دروس الاجتماعيات مع الخرائط الذهنية - المستوى الخامس.pdf":25,"docs/دروس الاجتماعيات مع الخرائط الذهنية - المستوى السادس.pdf":25,"docs/بلاغ إخباري حول المقرات ومراكز الاتصال الجديدة - التعاضدية العامة للتربية الوطنية - 2026.pdf":2,"docs/بلاغ إخباري حول المراقبة الطبية لعلاجات الأسنان - التعاضدية العامة للتربية الوطنية - 2025.pdf":1,"docs/دليل تفعيل التعريفة المخفضة على تطبيق ONCF - مؤسسة محمد السادس.pdf":23,"docs/طلب الاستفادة من منحة أداء فريضة الحج 1448هـ - 2027م - مؤسسة محمد السادس.pdf":1,"docs/طلب تجديد المساعدة الجزافية للطفل التوحدي - مؤسسة محمد السادس - 2026.pdf":2,"docs/طلب تغيير العنوان - CMR.pdf":1,"docs/طلب تغيير المعطيات البنكية - CMR.pdf":1,"docs/طلب وساطة - CMR.pdf":1,"docs/تصريح بالشرف - CMR.pdf":1,"docs/تصريح بالشرف بعدم مزاولة أي عمل - CMR.pdf":1,"docs/تصريح بالشرف بعدم إعادة الزواج - CMR.pdf":1,"docs/تصريح بالشرف بالعزوبة - CMR.pdf":1,"docs/ملف العاهة - CMR.pdf":2,"docs/البطاقة الفردية للانخراط في نظام التقاعد التكميلي - CMR.pdf":2,"docs/ترخيص بالاقتطاع - التقاعد التكميلي - CMR.pdf":2,"docs/طلب التغيير - التقاعد التكميلي - CMR.pdf":2,"docs/طلب التوقف أو استئناف أداء الاشتراكات - التقاعد التكميلي - CMR.pdf":2,"docs/دفعة استثنائية - التقاعد التكميلي - CMR.pdf":2,"docs/طلب الاسترداد الجزئي - التقاعد التكميلي - CMR.pdf":2,"docs/طلب الاسترداد الكلي - التقاعد التكميلي - CMR.pdf":2,"docs/طلب تصفية التقاعد - التقاعد التكميلي - CMR.pdf":2,"docs/طلب مراجعة تصفية التقاعد - التقاعد التكميلي - CMR.pdf":2,"docs/طلب تصفية الرصيد في حالة الوفاة - التقاعد التكميلي - CMR.pdf":2,"docs/دليل المنخرط في نظام المعاشات المدنية - CMR.pdf":7,"docs/دليل المتقاعد في نظام المعاشات المدنية - CMR.pdf":14,"docs/الأسئلة المتداولة بالنسبة للمتقاعدين الجدد - CMR.pdf":1,"docs/12 توجيها للمتقاعد الجديد - CMR.pdf":16,"docs/ميثاق الخدمات - CMR.pdf":5,"docs/تعريف الصندوق المغربي للتقاعد - CMR.pdf":12,"docs/منشور التقاعد التكميلي - CMR.pdf":2};window.FAE_PDF_PAGES=PDF_PAGES;
  /* always start a newly opened document at its first page (the body keeps its scroll while the dialog is closed) */
  /* animated close: every closer (✕, Escape, back button, backdrop) goes through viewer.close */
  var vNC=viewer.close?viewer.close.bind(viewer):null,vCT=0,vRM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  function vCancelClose(){if(vCT){clearTimeout(vCT);vCT=0;viewer.classList.remove('v-closing')}}
  if(vNC){viewer.close=function(){if(!viewer.open||vCT)return;if(vRM){vNC();return}viewer.classList.add('v-closing');vCT=setTimeout(function(){vCT=0;viewer.classList.remove('v-closing');vNC()},190)};
    viewer.faeCancelClose=vCancelClose;viewer.faeCloseNow=function(){vCancelClose();if(viewer.open)vNC()};
    viewer.addEventListener('cancel',function(e){e.preventDefault();viewer.close()})}
  /* new content while the viewer is already open (or just opened): soft fade-in */
  function vSwap(){vBody.classList.remove('v-sw');void vBody.offsetWidth;vBody.classList.add('v-sw')}
  vBody.addEventListener('animationend',function(e){if(e.target.parentNode===vBody)vBody.classList.remove('v-sw')});
  function vTop(){vCancelClose();vBody.scrollTop=0;if(viewer.open)vSwap();requestAnimationFrame(function(){vBody.scrollTop=0})}
  viewer.addEventListener('close',function(){vBody.scrollTop=0;vBody.querySelectorAll('video').forEach(function(v){try{v.pause()}catch(e){}})});
  function openDoc(url,title,fname){
    var tok=++vToken;vDl.hidden=false;vTitle.textContent=title;vDl.href=url;vDl.setAttribute('download',fname);
    var np=PDF_PAGES[url];
    if(np){var base='docs/pages/'+url.replace(/^docs\//,'').replace(/\.pdf$/,''),im='';
      for(var n=1;n<=np;n++)im+='<img class="v-img v-pg" loading="'+(n<3?'eager':'lazy')+'" src="'+encodeURI(base+' - صفحة '+n+(/^docs\/موضوع امتحان /.test(url)?'.png':'.jpg'))+'" alt="'+esc(title)+' ('+n+'/'+np+')">';
      vBody.innerHTML=im;vBody.scrollTop=0;if(viewer.showModal&&!viewer.open)viewer.showModal();else viewer.setAttribute('open','');vTop();return}
    vBody.innerHTML='<div class="v-load">'+(root.lang==='ar'?'جارٍ فتح الوثيقة…':'Ouverture du document…')+'</div>';
    if(viewer.showModal)viewer.showModal();else viewer.setAttribute('open','');
    loadPdfJs().then(function(lib){return lib.getDocument(url).promise}).then(function(pdf){
      if(tok!==vToken)return;vBody.innerHTML='';
      var w=Math.min(vBody.clientWidth-32,820),dpr=Math.min(window.devicePixelRatio||1,2),chain=Promise.resolve();
      for(var n=1;n<=pdf.numPages;n++)(function(n){chain=chain.then(function(){return pdf.getPage(n).then(function(pg){
        if(tok!==vToken)return;var v1=pg.getViewport({scale:1}),sc=w/v1.width,vp=pg.getViewport({scale:sc*dpr});
        var c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;vBody.appendChild(c);
        return pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise})})})(n);
    }).catch(function(){if(tok!==vToken)return;vBody.innerHTML=(/Android|iPhone|iPad/i.test(navigator.userAgent)?'':'<iframe title="'+esc(title)+'" src="'+url+'"></iframe>')+'<div class="v-fail">'+(root.lang==='ar'?'إذا لم تظهر الوثيقة، افتحها مباشرة:':'Si le document ne s\'affiche pas, ouvrez-le directement :')+'<a href="'+url+'" target="_blank" rel="noopener">'+(root.lang==='ar'?'فتح ملف PDF ↗':'Ouvrir le PDF ↗')+'</a></div>'});
  }


  /* ===== Multi-item bulletin as pictures (user 2026-12-12): picture 1 = the full one-page version (best for WhatsApp),
     then one big picture per item (tools/infographic/slides.py), arrows / swipe / keys, «download this picture» and «download all as one PDF».
     DOCS fields: slides:N (files "<img without .jpg> - <slideLabel|المستجد> k.jpg"), all:'docs/<title> - كل الصور.pdf'. */
  /* «اقرأ أيضا»: one related post + the newest other post, then the WhatsApp channel. The same choice is made in tools/build-posts.py. */
  var MSTOP=' التعليم للتعليم الجامعة الحرة المكتب الاقليمي بتاونات الوزاره وزاره التربيه الوطنيه الذي التي ابتداء دجنبر يناير نساء ورجال اساتذه استاذ حول بيان بلاغ اخبار ';
  function mWords(t){return t.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[^\u0621-\u064a]+/g,' ').split(' ').map(function(w){return w.replace(/^(?:[وبف]ال|لل|ال)/,'')}).filter(function(w){return w.length>3&&MSTOP.indexOf(w+' ')<0})}
  function mAll(){return (window.FAE_NEWS||[]).map(function(x){return {id:'akh-'+x.id,d:x.d,ar:x.ar,fr:x.fr,im:faeTh(x,x.th||x.img),tag:x.tag[0],rel:x.rel,k:['خبر','Actualité'],at:'data-akh="'+x.id+'"'}})
    .concat(DOCS.filter(function(x){return x.file&&x.img}).map(function(x){return {id:x.id,d:x.d,ar:x.ar,fr:x.fr,im:faeTh(x,x.th||x.img),k:x.t==='y'?['بيان','Déclaration']:x.t==='k'?['إخبار','Information']:x.t==='m'?['مراسلة','Correspondance']:['بلاغ','Communiqué'],at:'data-arcfile="'+esc(x.file)+'" data-title="'+esc(x.ar)+'"'}}))
    .concat((window.FAE_ARTICLES||[]).map(function(x){return {id:'article-'+x.id,d:x.date,ar:x.title,fr:x.title,im:x.og||x.cover,k:['مقال','Article'],at:'data-read="'+x.id+'"'}}))
    .sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:0})}
  function mPick(id){var A=mAll(),me=A.filter(function(x){return x.id===id})[0];if(!me)return [];var w=mWords(me.ar),best=null,bs=0;
    A=A.filter(function(x){return x!==me});A.forEach(function(x){var o=mWords(x.ar),n=w.filter(function(t,i){return o.indexOf(t)>=0&&w.indexOf(t)===i}).length+(me.tag&&x.tag===me.tag?2:0)+(x.rel===me.id||me.rel===x.id?5:0);if(n>bs){bs=n;best=x}});
    var L=best?[best]:[];A.forEach(function(x){if(L.length<2&&L.indexOf(x)<0)L.push(x)});return L}
  window.faeMore=function(id){var L=mPick(id),fr=root.lang==='fr';if(window.faeDoss)faeDoss(id);if(!L.length)return;var d=document.createElement('div');d.className='vmore';d.dir=fr?'ltr':'rtl';
    d.innerHTML='<h3>'+(fr?'À lire aussi':'اقرأ أيضا')+'</h3><div class="vmore-l">'+L.map(function(x){return '<button type="button" class="vmore-i" '+x.at+'>'+(x.im?'<img loading="lazy" src="'+encodeURI(x.im)+'" alt="">':'')+'<span><small>'+x.k[fr?1:0]+' · '+x.d.split('-').reverse().join('.')+'</small>'+esc(fr?x.fr:x.ar)+'</span></button>'}).join('')+'</div>'
      +'<a class="vmore-wa" data-link="channel" href="'+LINKS.channel+'" target="_blank" rel="noopener"><span>'+(fr?'Recevez chaque nouveauté sur votre téléphone':'ليصلك كل جديد على هاتفك')+'</span><span>'+(fr?'Suivre la chaîne':'تابع قناة واتساب')+'</span></a>'
      +(/^(article|act)-/.test(id)||id==='y1203'?'':'<a class="vmore-pr" href="p/'+id+'.html#poster"><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 20h16"/></svg>'+(fr?'Affiche pour la salle des professeurs (en arabe)':'ملصق لقاعة الأساتذة')+'</span><span>'+(fr?'Télécharger':'تحميل')+'</span></a>');
    vBody.appendChild(d)};
  /* these buttons open the next post in place, on every page */
  vBody.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.vmore-i');if(!b||b.dataset.arcfile)return;e.preventDefault();e.stopPropagation();var sh=document.getElementById('vSh');if(sh)sh.hidden=true;
    if(b.dataset.akh)faeOpenNews(b.dataset.akh);else if(b.dataset.read)faeOpenArt(b.dataset.read)});
  /* French summary above the Arabic document */
  function frNote(x){return root.lang==='fr'&&x.sfr?'<div class="fr-sum" dir="ltr"><b>En français</b><p>'+esc(x.sfr)+'</p><small>Le document original, ci-dessous, est en arabe.</small></div>':''}
  function openSlides(x){++vToken;var fr=root.lang==='fr',base=x.img.replace(/\.jpg$/,''),lab=x.slideLabel||'المستجد',L=[x.img],i=0;
    for(var k=1;k<=x.slides;k++)L.push(base+' - '+lab+' '+k+'.jpg');
    vTitle.textContent=fr&&x.fr?x.fr:x.ar;vDl.hidden=false;vDl.href=x.all||x.file;vDl.setAttribute('download',(x.all||x.file).split('/').pop());
    vBody.innerHTML=frNote(x)+'<div class="sld" dir="rtl"><div class="sld-st"><img class="v-img sld-img" alt=""><button type="button" dir="ltr" class="sld-nv sld-p" aria-label="'+(fr?'Précédente':'السابقة')+'">›</button><button type="button" dir="ltr" class="sld-nv sld-n" aria-label="'+(fr?'Suivante':'التالية')+'">‹</button></div>'
      +'<div class="sld-bar"><span class="sld-c"></span><a class="btn btn-line btn-sm sld-one" download>'+(fr?'Télécharger cette image':'تحميل هذه الصورة')+'</a>'+(x.all?'<a class="btn btn-ink btn-sm" href="'+encodeURI(x.all)+'" download="'+esc(x.all.split('/').pop())+'">'+(fr?'Tout télécharger (PDF)':'تحميل الكل PDF')+'</a>':'')+'</div>'
      +'<div class="sld-th">'+L.map(function(u,k){return '<button type="button" data-k="'+k+'" aria-label="'+(k+1)+'"><img loading="lazy" src="'+encodeURI(u)+'" alt=""></button>'}).join('')+'</div></div>';
    var im=vBody.querySelector('.sld-img'),c=vBody.querySelector('.sld-c'),one=vBody.querySelector('.sld-one'),th=[].slice.call(vBody.querySelectorAll('.sld-th button'));
    function go(n,first){i=(n+L.length)%L.length;if(window.faeVzReset)faeVzReset();vBody.scrollTop=0;var src=encodeURI(L[i]);
      if(first){im.src=src}else{im.classList.add('sld-out');var nx=new Image();nx.onload=nx.onerror=function(){setTimeout(function(){im.src=src;im.classList.remove('sld-out')},first?0:140)};nx.src=src}c.textContent=(i===0?(fr?'Version complète':'النسخة الكاملة'):((fr?'Point':lab)+' '+i))+' · '+(i+1)+' / '+L.length;
      one.href=encodeURI(L[i]);one.setAttribute('download',L[i].split('/').pop());th.forEach(function(b,k){b.classList.toggle('on',k===i)});
      if(th[i]){var bar=th[i].parentNode;bar.scrollLeft+=th[i].getBoundingClientRect().left-bar.getBoundingClientRect().left-(bar.clientWidth-th[i].offsetWidth)/2}[i+1,i-1].forEach(function(k){if(k>=0&&k<L.length){var p=new Image();p.src=encodeURI(L[k])}})}
    vBody.querySelector('.sld-p').onclick=function(){go(i-1)};vBody.querySelector('.sld-n').onclick=function(){go(i+1)};
    th.forEach(function(b){b.onclick=function(){go(+b.dataset.k)}});
    var sx=null,sy=0;im.addEventListener('touchstart',function(e){if(e.touches.length!==1){sx=null;return}sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
    im.addEventListener('touchend',function(e){if(sx===null)return;var z=parseFloat(getComputedStyle(im).getPropertyValue('--vz'))||1;if(z>1.05){sx=null;return}
      var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)go(dx>0?i+1:i-1)});
    go(0,true);vBody.scrollTop=0;if(viewer.showModal&&!viewer.open)viewer.showModal();else viewer.setAttribute('open','');vTop();
    faeMore(x.id);if(window.faeEv)faeEv('صور البلاغ/'+x.id)}
  document.addEventListener('keydown',function(e){if(!viewer.open)return;var s=vBody.querySelector('.sld');if(!s||e.target.closest('input,textarea'))return;
    if(e.key==='ArrowLeft'){e.preventDefault();s.querySelector('.sld-n').click()}else if(e.key==='ArrowRight'){e.preventDefault();s.querySelector('.sld-p').click()}});
  function openText(x){
    var tok=++vToken,l=root.lang;vDl.hidden=false;vTitle.textContent=l==='fr'&&x.fr?x.fr:x.ar;vDl.href=x.file;vDl.setAttribute('download',x.file.split('/').pop());
    var em=(document.querySelector('.brand img')||{}).src||'';
    if(x.img&&x.slides){openSlides(x);return}
    if(x.img){vBody.innerHTML=frNote(x)+'<img class="v-img" src="'+x.img+'" alt="'+esc(x.ar)+'">';faeMore(x.id);vBody.scrollTop=0;if(viewer.showModal&&!viewer.open)viewer.showModal();else viewer.setAttribute('open','');vTop();return}
    vBody.innerHTML='<article class="rd" dir="rtl" lang="ar">'+(l==='fr'?'<div class="rd-note" dir="ltr" lang="fr">'+esc(x.fr)+'. '+esc(x.sfr)+' (Texte intégral en arabe ; PDF via « Télécharger ».)</div>':'')+'<div class="rd-org">'+(em?'<img src="'+em+'" alt="">':'')+'الجامعة الحرة للتعليم · UGTM</div><span class="rd-pl">بلاغ · '+esc(x.place||'')+'</span><h4>'+esc(x.ar)+'</h4>'+(x.intro||[]).map(function(t){return '<p>'+esc(t)+'</p>'}).join('')+'<ol>'+x.items.map(function(it,i){return '<li><b>'+(i+1)+'</b><div><h5>'+esc(it[0])+'</h5><p>'+esc(it[1])+'</p></div></li>'}).join('')+'</ol></article>';
    vBody.scrollTop=0;if(viewer.showModal&&!viewer.open)viewer.showModal();else viewer.setAttribute('open','');vTop();
  }
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-arcfile]');if(!b)return;var x=DOCS.filter(function(d){return d.file===b.dataset.arcfile&&(d.items||d.img)})[0];if(x){e.preventDefault();e.stopImmediatePropagation();openText(x)}},true);
  /* ===== ربورتاجات (Reportages) =====
     لإضافة ربورتاج: أضف عنصرا في أعلى المصفوفة، والصور في المجلد assets/reportages/
     {id:'rp2612a', d:'2026-12-15', place:'تاونات', placeFr:'Taounate',
      ar:'العنوان بالعربية', fr:'Titre en français',
      sar:'ملخص قصير يظهر في البطاقة', sfr:'Résumé court',
      cover:'assets/reportages/rp2612a-0.jpg',
      photos:['assets/reportages/rp2612a-1.jpg','assets/reportages/rp2612a-2.jpg'],
      txt:['الفقرة الأولى من نص الربورتاج','الفقرة الثانية'], txtFr:['Paragraphe 1 (facultatif)']}
     ما دامت المصفوفة فارغة يظهر إشعار «الربورتاجات قريبًا». */
  var REPORTAGES=[
  ];
  (function(){
    var grid=document.getElementById('repGrid'),empty=document.getElementById('repEmpty');if(!grid)return;
    function e2(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
    var list=REPORTAGES.slice().sort(function(a,b){return (b.d||'').localeCompare(a.d||'')});
    function fd(d){var p=(d||'').split('-');return p.length===3?p[2]+'.'+p[1]+'.'+p[0]:''}
    function render(){
      var l=root.lang;empty.hidden=list.length>0;grid.hidden=!list.length;var rt=document.getElementById('tabRep');if(rt&&rt.parentNode)rt.parentNode.hidden=!list.length;
      grid.innerHTML=list.map(function(x){var n=(x.photos||[]).length+(x.cover?1:0);
        return '<article class="rpg" id="rep-'+e2(x.id)+'"><div class="rcv">'+(x.cover?'<img loading="lazy" src="'+e2(x.cover)+'" alt="">':'')+(n?'<span class="rn">📷 '+n+(l==='ar'?' صورة':' photos')+'</span>':'')+'</div><div class="rbd"><span class="rmeta">'+fd(x.d)+' · '+e2(l==='fr'&&x.placeFr?x.placeFr:(x.place||''))+'</span><h3>'+e2(l==='fr'&&x.fr?x.fr:x.ar)+'</h3><p>'+e2(l==='fr'&&x.sfr?x.sfr:(x.sar||''))+'</p><div class="rft"><button class="lnk" type="button" data-rep="'+e2(x.id)+'">'+(l==='ar'?'قراءة الربورتاج ←':'Lire le reportage →')+'</button><span class="share"><a class="sh fb rsh" href="#" target="_blank" rel="noopener" data-net="fb" data-rep="'+e2(x.id)+'" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.2-.6.6-.6z"/></svg></a><a class="sh wa rsh" href="#" target="_blank" rel="noopener" data-net="wa" data-rep="'+e2(x.id)+'" aria-label="قناة واتساب"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg></a></span></div></div></article>'}).join('');
    }
    function byRep(id){return list.filter(function(x){return x.id===id})[0]}
    function openRep(x){
      ++vToken;var l=root.lang,fr=l==='fr'&&x.fr;vTitle.textContent=fr?x.fr:x.ar;vDl.hidden=true;
      var tx=(fr&&x.txtFr&&x.txtFr.length)?x.txtFr:(x.txt||[]);
      vBody.innerHTML='<article class="rd" dir="'+(fr?'ltr':'rtl')+'" lang="'+(fr?'fr':'ar')+'"><span class="rd-pl">'+(fr?'Reportage':'ربورتاج')+' · '+e2(fr&&x.placeFr?x.placeFr:(x.place||''))+' · '+fd(x.d)+'</span><h4>'+e2(fr?x.fr:x.ar)+'</h4>'+(x.cover?'<img class="rd-cover" src="'+e2(x.cover)+'" alt="">':'')+tx.map(function(t){return '<p>'+e2(t)+'</p>'}).join('')+((x.photos||[]).length?'<div class="rd-ph">'+x.photos.map(function(p){return '<a href="'+e2(p)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+e2(p)+'" alt=""></a>'}).join('')+'</div>':'')+'</article>';
      vBody.scrollTop=0;if(viewer.showModal&&!viewer.open)viewer.showModal();else viewer.setAttribute('open','');vTop();
    }
    document.addEventListener('click',function(e){
      var s=e.target.closest&&e.target.closest('a.rsh');
      if(s){var y=byRep(s.dataset.rep),u=location.href.split('#')[0]+'#rep-'+(y?y.id:''),t=y?((root.lang==='fr'&&y.fr?y.fr:y.ar)+' — '+(root.lang==='ar'?'الجامعة الحرة للتعليم بتاونات':'FAE Taounate')):document.title;s.href=s.dataset.net==='fb'?'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u):'https://wa.me/?text='+encodeURIComponent(t+'\n'+u);e.stopImmediatePropagation();return}
      var b=e.target.closest&&e.target.closest('button[data-rep]');if(b){var x=byRep(b.dataset.rep);if(x)openRep(x)}
    },true);
    function fromHash(){var h=location.hash.slice(1);if(!list.length||(h!=='reportages'&&h.indexOf('rep-')!==0))return;var t=document.getElementById('tabRep');if(t)t.click();setTimeout(function(){var el=document.getElementById(h)||document.getElementById('statements');if(el)el.scrollIntoView({block:'start'});var x=byRep(h.slice(4));if(x)openRep(x)},80)}
    document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',render)});
    render();setTimeout(fromHash,30);window.addEventListener('hashchange',fromHash);
  })();
  /* ===== أخبار التعليم (NEWS, section #akhbar) — 2026-12-11, طلب المستخدم =====
     Trending news for teachers and the sector (health cover, pay, curriculum, incidents...). Newest first.
     Rules: news taken from other sources is reworded fully in our own words (never copied), typo-checked, and published ONLY after the user's yes.
     {id:'n<MMDD><letter>', d:'YYYY-MM-DD', tag:['وسم','Tag'], ar:'العنوان', fr:'Titre', sar:'فقرة تمهيدية', sfr:'Chapeau',
      pts:[['عنوان النقطة','النص'],...], ptsFr:[[...]], end:'سطر ختامي اختياري', endFr:'', src:['المصدر','Source'],
      img:'assets/news/<اسم عربي>.jpg' (اختياري، مع cap:['تعليق','Légende'])}
     Link: #akh-<id> · share page s/akh-<id>.html (tools/make-share-pages.py). */
  var NEWS=[
    {id:'n0101a',d:'2027-01-01',tag:['متابعة عن بُعد','À distance'],
     ar:'معرض «Educa 2027» بفنلندا: كيف تتابعونه عن بُعد؟',
     fr:'Salon « Educa 2027 » en Finlande : comment le suivre à distance ?',
     sar:'دعت وزارة التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل أطر القطاع، في مراسلة بتاريخ 25 دجنبر 2026، إلى متابعة المعرض المهني للتعليم «Educa 2027» عبر البث المباشر. ويُنظَّم المعرض بهلسنكي، عاصمة فنلندا، يومي الجمعة 29 والسبت 30 يناير 2027.',
     sfr:'Par une correspondance du 25 décembre 2026, le ministère de l’Éducation nationale, du Préscolaire, de la Formation professionnelle et de la Qualification invite le personnel du secteur à suivre en direct, en ligne, le salon professionnel de l’éducation « Educa 2027 ». Il se tient à Helsinki, capitale de la Finlande, le vendredi 29 et le samedi 30 janvier 2027.',
     pts:[
      ['ما هو هذا المعرض؟','أكبر موعد للتربية والتكوين في بلدان الشمال الأوروبي حسب منظميه، ويستقبل سنويا نحو 16 ألف زائر و400 عارض. ومحوره هذه السنة: «الكفايات التحويلية». ويُعَدّ برنامجه الدولي بشراكة مع وزارة التربية والثقافة الفنلندية، والوكالة الوطنية الفنلندية للتعليم، ونقابة التعليم بفنلندا (OAJ).'],
      ['دعوة إلى المتابعة عن بُعد','تدعو المراسلة الأطر إلى متابعة المعرض عبر البث المباشر، ولا تتضمن أي ترشيح أو ترتيبات للسفر إلى فنلندا.'],
      ['ما الذي يُبث مباشرة؟','برنامج «المنصة الدولية» (International Stage)، وهو موجه إلى المشاركين من مختلف البلدان وجلساته بالإنجليزية، باستثناء الجلسة الأخيرة من يوم الجمعة المعلن عنها بالفنلندية.'],
      ['المواعيد بتوقيت المغرب','الجمعة 29 يناير: من 9:10 إلى 16:30. السبت 30 يناير: من 8:30 إلى 14:10. وذلك حسب البرنامج المنشور إلى غاية 1 يناير 2027، علما أن توقيت هلسنكي متقدم بساعتين على توقيت المغرب.'],
      ['جلسات قد تهمكم يوم الجمعة','الساعة 10:00: مستقبل الكفايات المستعرضة في التعليم. الساعة 13:55: الإطار الفنلندي للكفايات الرقمية للمدرسين في عصر الذكاء الاصطناعي. الساعة 14:30: تقييم الكفايات المستعرضة في التعليم.'],
      ['جلسات قد تهمكم يوم السبت','الساعة 9:50: ما الذي يجعل المتعلمين يرغبون في التعلم؟ الساعة 10:40: أهمية التمكن من القراءة والكتابة في الحياة والتعلم. الساعة 13:30: ماذا يمكن أن تتعلم أنظمة فنلندا والولايات المتحدة وإنجلترا التعليمية بعضها من بعض؟'],
      ['كيف تتابعون؟','يطلب المنظمون ممن يتابع عن بُعد التسجيل المسبق عبر موقع المعرض educafair.fi، والمعرض مجاني للمسجلين.'],
      ['ما لم يتأكد بعد','إلى غاية 1 يناير 2027، لم نجد رابط البث المباشر على موقع المعرض. واستمارة التسجيل عامة لجميع الزوار، ولا توضح كيف يصل رابط البث إلى من يتابع عن بُعد. ولا يذكر البرنامج المنطقة الزمنية لمواعيده، فاعتمدنا توقيت هلسنكي. وقد تتغير المواعيد، فراجعوا موقع المعرض قبيل 29 يناير.']],
     ptsFr:[
      ['Qu’est-ce que ce salon ?','Le plus grand rendez-vous de l’éducation et de la formation des pays nordiques, selon ses organisateurs : environ 16 000 visiteurs et 400 exposants par an. Son thème cette année : les « compétences transformatrices ». Son programme international est préparé avec le ministère finlandais de l’Éducation et de la Culture, l’Agence nationale finlandaise pour l’éducation et le syndicat finlandais de l’éducation (OAJ).'],
      ['Une invitation à suivre à distance','La correspondance invite le personnel à suivre le salon en direct, en ligne. Elle ne prévoit ni candidature ni modalités de déplacement en Finlande.'],
      ['Qu’est-ce qui est diffusé en direct ?','Le programme de la scène internationale (International Stage), destiné aux participants de tous les pays. Les séances sont en anglais, sauf la dernière du vendredi, annoncée en finnois.'],
      ['Les horaires, à l’heure du Maroc','Vendredi 29 janvier : de 9 h 10 à 16 h 30. Samedi 30 janvier : de 8 h 30 à 14 h 10. Ces horaires suivent le programme publié au 1er janvier 2027 ; Helsinki a deux heures d’avance sur le Maroc.'],
      ['À suivre le vendredi','10 h 00 : l’avenir des compétences transversales dans l’éducation. 13 h 55 : le cadre finlandais des compétences numériques des enseignants à l’ère de l’intelligence artificielle. 14 h 30 : l’évaluation des compétences transversales dans l’éducation.'],
      ['À suivre le samedi','9 h 50 : qu’est-ce qui donne aux élèves l’envie d’apprendre ? 10 h 40 : l’importance de la littératie dans la vie et les apprentissages. 13 h 30 : que peuvent apprendre l’un de l’autre les systèmes éducatifs de la Finlande, des États-Unis et de l’Angleterre ?'],
      ['Comment suivre le salon ?','Pour suivre à distance, les organisateurs demandent une inscription préalable sur le site du salon, educafair.fi ; le salon est gratuit pour les inscrits.'],
      ['Ce qui n’est pas encore confirmé','Au 1er janvier 2027, nous n’avons pas trouvé le lien de la diffusion en direct sur le site du salon. Le formulaire d’inscription est commun à tous les visiteurs et n’explique pas comment ce lien parviendra à ceux qui suivent à distance. Le programme ne précise pas son fuseau horaire : nous avons retenu l’heure d’Helsinki. Les horaires peuvent changer : consultez le site du salon à l’approche du 29 janvier.']],
     links:[['التسجيل في المعرض','S’inscrire au salon','https://visit.messukeskus.com/registration/Registration/Login?id=706-27133-2593&lang=en'],['برنامج المعرض','Programme du salon','https://educa.messukeskus.com/en/at-the-event/programme-2027-2/'],['صفحة البرنامج الدولي','Page du programme international','https://educa.messukeskus.com/en/educa-international-programme/']],
     doc:'docs/مراسلة وزارية رقم 3671-26 في شأن المشاركة في المعرض المهني للتعليم Educa 2027 بفنلندا - 25 دجنبر 2026.pdf',
     docT:['المراسلة الرسمية كما وجهتها الوزارة','La correspondance officielle du ministère'],
     src:['مراسلة وزارة التربية الوطنية رقم 3671/26 (25 دجنبر 2026)، والموقع الرسمي للمعرض (اطُّلع عليه يوم 1 يناير 2027)','Correspondance du ministère de l’Éducation nationale n° 3671/26 (25 décembre 2026) ; site officiel du salon (consulté le 1er janvier 2027)'],
     th:'assets/thumbs/معرض Educa 2027 بفنلندا - مصغرة.jpg',img:'assets/news/معرض Educa 2027 بفنلندا.jpg',
     cap:['«Educa 2027»: برنامج دولي يُبث مباشرة من هلسنكي يومي 29 و30 يناير','« Educa 2027 » : un programme international diffusé en direct d’Helsinki les 29 et 30 janvier']},
    {id:'n1231c',d:'2026-12-31',tag:['مباراة مهنية','Concours professionnel'],
     ar:'مباراة مهنية بـ6000 منصب للتعيين في الدرجة الأولى: هل تستوفي الشروط؟',
     fr:'Concours professionnel, 6000 postes au 1er grade : remplissez-vous les conditions ?',
     sar:'أعلنت وزارة التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل، يوم 31 دجنبر 2026، عن مباراة مهنية للتعيين في الدرجة الأولى (السلم 11) من إطار أستاذ التعليم الثانوي التأهيلي، في حدود 6000 منصب موزعة على 13 تخصصا. والمباراة مخصصة للموظفين المرسمين بالقطاع، وآخر أجل للترشيح هو 14 يناير 2027.',
     sfr:'Le ministère de l’Éducation nationale, du Préscolaire, de la Formation professionnelle et de la Qualification a annoncé, le 31 décembre 2026, un concours professionnel pour la nomination au 1er grade (échelle 11) du cadre de professeur de l’enseignement secondaire qualifiant, dans la limite de 6000 postes répartis sur 13 spécialités. Il est réservé aux fonctionnaires titulaires du secteur ; les candidatures sont ouvertes jusqu’au 14 janvier 2027.',
     pts:[
      ['من يحق له الترشح؟','الموظف(ة) المرسم(ة) بقطاع التربية الوطنية والتعليم الأولي، بشرط مزاولة المهام بالقطاع منذ 4 سنوات على الأقل عند تاريخ إجراء المباراة. وهي مفتوحة لأطر التدريس ولغيرهم من موظفي القطاع.'],
      ['الشهادة المطلوبة','إحدى الشهادات الآتية: الماستر، أو الماستر المتخصص، أو دبلوم الدراسات العليا (أو المعمقة أو المتخصصة) أو ما يعادلها؛ أو مهندس الدولة أو ما يعادله؛ أو شهادة واردة في القائمة المحددة طبقا للمرسوم رقم 2.12.90.'],
      ['كيف ومتى تترشح؟','عبر البوابة الإلكترونية concours.men.gov.ma، من 31 دجنبر 2026 إلى الساعة الثانية عشرة ليلا من يوم الخميس 14 يناير 2027، وفي تخصص واحد فقط.'],
      ['وثائق الملف','وصل الترشيح الإلكتروني موقعا، ونسخ من الشهادة، وقرار المعادلة المنشور بالجريدة الرسمية (بالنسبة للشهادة المعترف بمعادلتها)، وآخر وضعية إدارية، والبطاقة الوطنية للتعريف، ثم رسالة تحفيز بخط اليد. وتُحمَّل الوثائق عبر البوابة نفسها ممسوحة ضوئيا بصيغة PDF.'],
      ['توزيع المناصب','الرياضيات 1150، اللغة الفرنسية 920، اللغة الإنجليزية 625، اللغة العربية 500، الفلسفة 500، التربية البدنية والرياضية 500، الفيزياء والكيمياء 450، علوم الحياة والأرض 445، التربية الإسلامية 400، التاريخ والجغرافيا 400، المعلوميات 60، علوم الاقتصاد والتدبير 30، علوم المهندس 20.'],
      ['الاختباران الكتابيان: السبت 23 يناير 2027','بالأكاديمية الجهوية التي ينتمي إليها المترشح(ة): اختبار في مادة التخصص من 9:00 إلى 12:00 (المعامل 2)، واختبار في علوم التربية وديداكتيك المادة من 14:30 إلى 17:30 (المعامل 1). ونشر لائحة المقبولين لاجتياز الاختبارات بمثابة استدعاء رسمي. أما بطاقات توصيف الاختبارات فتوجد على بوابة المباراة.'],
      ['الاختبار الشفوي','للناجحين في الكتابي: دراسة وضعية مهنية مرتبطة بالتخصص، لمدة 30 دقيقة (المعامل 2). ويجتاز مترشحو التربية البدنية والرياضية قبله اختبارات عملية، تُحتسب بنسبة 50% من نقطة الشفوي. وكل نقطة تقل عن 5 من 20 موجبة للرسوب.'],
      ['النقطة المهنية والحد الأدنى للنجاح','تُضاف إلى نقط الاختبارات نقطة مهنية من 0 إلى 20 (المعامل 2)، ولا يقل المعدل النهائي للنجاح عن 10 من 20 (القرار 1677.24، المادتان 7 و8).'],
      ['ماذا بعد النجاح؟','يُعيَّن الناجحون في الدرجة الأولى مع إعادة ترتيبهم. ويواصل أطر التدريس عملهم بمؤسساتهم الحالية إلى حين استفادتهم من الحركة الانتقالية للتدريس بالثانوي التأهيلي. أما غيرهم من الموظفين فيخضعون أولا لتكوين خاص لا تقل مدته عن 18 أسبوعا.']],
     ptsFr:[
      ['Qui peut se présenter ?','Les fonctionnaires titulaires du secteur de l’Éducation nationale et du Préscolaire qui y exercent depuis au moins 4 ans à la date du concours. Il est ouvert aux enseignants comme aux autres fonctionnaires du secteur.'],
      ['Le diplôme exigé','L’un des diplômes suivants : master, master spécialisé, diplôme d’études supérieures (DES, DESA, DESS) ou équivalent ; ingénieur d’État ou équivalent ; ou un diplôme de la liste fixée conformément au décret n° 2.12.90.'],
      ['Comment et quand postuler ?','Sur le portail concours.men.gov.ma, du 31 décembre 2026 au jeudi 14 janvier 2027 à minuit, dans une seule spécialité.'],
      ['Pièces du dossier','Le reçu de candidature électronique signé ; une copie du diplôme, de l’arrêté d’équivalence publié au Bulletin officiel (pour un diplôme reconnu équivalent), de la dernière situation administrative et de la carte nationale ; une lettre de motivation manuscrite. Les pièces sont numérisées et déposées en PDF sur le même portail.'],
      ['Répartition des postes','Mathématiques 1150, français 920, anglais 625, arabe 500, philosophie 500, éducation physique et sportive 500, physique-chimie 450, sciences de la vie et de la Terre 445, éducation islamique 400, histoire-géographie 400, informatique 60, sciences économiques et gestion 30, sciences de l’ingénieur 20.'],
      ['Les deux écrits : samedi 23 janvier 2027','À l’académie régionale du candidat : épreuve dans la spécialité de 9 h à 12 h (coefficient 2), puis épreuve de sciences de l’éducation et de didactique de la matière de 14 h 30 à 17 h 30 (coefficient 1). La publication de la liste des candidats admis à passer les épreuves vaut convocation officielle. Les fiches descriptives des épreuves sont sur le portail du concours.'],
      ['L’oral','Pour les admis à l’écrit : étude d’une situation professionnelle liée à la spécialité, 30 minutes (coefficient 2). Les candidats en éducation physique et sportive passent auparavant des épreuves pratiques, qui comptent pour 50 % de la note d’oral. Toute note inférieure à 5 sur 20 est éliminatoire.'],
      ['Note professionnelle et seuil de réussite','Une note professionnelle de 0 à 20 (coefficient 2) s’ajoute aux notes des épreuves, et la moyenne finale exigée pour réussir est d’au moins 10 sur 20 (arrêté n° 1677.24, articles 7 et 8).'],
      ['Et après la réussite ?','Les admis sont nommés au 1er grade, avec reclassement. Les enseignants restent dans leur établissement actuel jusqu’à ce qu’ils obtiennent une mutation vers le secondaire qualifiant. Les autres fonctionnaires suivent d’abord une formation spéciale d’au moins 18 semaines.']],
     doc:'docs/إعلان عن إجراء مباراة مهنية للتعيين في الدرجة الأولى من إطار أستاذ التعليم الثانوي التأهيلي - 31 دجنبر 2026.pdf',
     docT:['الإعلان الرسمي كما نشرته الوزارة','L’avis officiel du ministère'],
     src:['إعلان وزارة التربية الوطنية (31 دجنبر 2026) على بوابة التشغيل العمومي','Avis du ministère de l’Éducation nationale (31 décembre 2026), portail de l’emploi public'],
     th:'assets/thumbs/مباراة مهنية بـ6000 منصب للتعيين في الدرجة الأولى - مصغرة.jpg',img:'assets/news/مباراة مهنية بـ6000 منصب للتعيين في الدرجة الأولى.jpg',
     cap:['مباراة مهنية بـ6000 منصب، والترشيح إلى غاية 14 يناير 2027','Concours professionnel : 6000 postes, candidatures jusqu’au 14 janvier 2027']},
    {id:'n1231b',d:'2026-12-31',tag:['مباراة التعليم','Concours'],
     ar:'مباريات التعليم في يوليوز من كل سنة ابتداء من 2027: ما الذي نعرفه؟',
     fr:'Concours de l’enseignement en juillet dès 2027 : que sait-on ?',
     sar:'أكد وزير التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل، محمد نبيل بنعبد الله، أن مباريات ولوج مهن التدريس ستُنظَّم في شهر يوليوز من كل سنة، ابتداء من سنة 2027. وجاء ذلك في تصريح لموقع Médias24 نُشر يوم 30 دجنبر 2026.',
     sfr:'Le ministre de l’Éducation nationale, du Préscolaire, de la Formation professionnelle et de la Qualification, Mohamed Nabil Benabdallah, confirme que les concours d’accès aux métiers de l’enseignement se tiendront en juillet de chaque année, à partir de 2027. Il l’a déclaré à Médias24, dans un article publié le 30 décembre 2026.',
     pts:[
      ['ما الذي يتغير؟','موعد المباراة: شهر يوليوز من كل سنة، بدل شهر نونبر كما في دورة 2026.'],
      ['الدورة الحالية لا يشملها التغيير','يبقى برنامج دورة نونبر 2026 كما أُعلن: النتائج النهائية ابتداء من 29 دجنبر 2026، وانطلاق التكوين بالمراكز الجهوية لمهن التربية والتكوين يوم 4 يناير 2027.'],
      ['الناجحون العاملون بالتعليم الخصوصي','عبّر الوزير عن تأييده لالتحاقهم بالتعليم العمومي حين تكون أجورهم في القطاع الخاص أقل. ويبقى من شروط المباراة ألا تربط المترشح(ة) علاقة شغل بمشغل آخر، وقد طلبت الوزارة من ممثلي التعليم الخصوصي لوائح الناجحين في الاختبارات الكتابية الذين ما زالت عقودهم سارية.'],
      ['ما لم يُعلَن بعد','يوم إجراء المباراة، وفترة التسجيل، وعدد المناصب، وموعد انطلاق التكوين. المرجع في ذلك هو إعلان الوزارة عن المباراة حين يصدر.']],
     ptsFr:[
      ['Qu’est-ce qui change ?','La période du concours : juillet de chaque année, au lieu de novembre comme pour la session 2026.'],
      ['La session actuelle n’est pas concernée','Le calendrier de la session de novembre 2026 reste celui annoncé : résultats définitifs à partir du 29 décembre 2026 et début de la formation dans les CRMEF le 4 janvier 2027.'],
      ['Les admis qui travaillent dans le privé','Le ministre se dit favorable à leur passage dans le public lorsque leur salaire dans le privé est inférieur. Le concours exige toujours que le candidat ne soit lié par aucune relation de travail avec un autre employeur ; le ministère a demandé aux représentants de l’enseignement privé la liste des admis à l’écrit dont le contrat est toujours en cours.'],
      ['Ce qui n’est pas encore annoncé','Le jour du concours, la période d’inscription, le nombre de postes et la date de début de la formation. La référence sera l’avis de concours du ministère, lorsqu’il paraîtra.']],
     src:['تصريح الوزير لموقع Médias24 (30 دجنبر 2026)، ومعطيات مراسلة الوزارة كما نقلتها هسبريس (22 دجنبر 2026)','Déclaration du ministre à Médias24 (30 décembre 2026) ; lettre du ministère rapportée par Hespress (22 décembre 2026)'],
     th:'assets/thumbs/مباريات التعليم في يوليوز ابتداء من 2027 - مصغرة.jpg',img:'assets/news/مباريات التعليم في يوليوز ابتداء من 2027.jpg',
     cap:['مباريات ولوج مهن التدريس في يوليوز من كل سنة ابتداء من 2027','Les concours de l’enseignement en juillet de chaque année à partir de 2027']},
    {id:'n1231a',d:'2026-12-31',tag:['الحركة الانتقالية','Mutations'],
     ar:'مؤسسات تعليمية جديدة في الدخول المقبل: ما علاقتها بالحركة الانتقالية؟',
     fr:'Nouveaux établissements à la rentrée 2027 : quel lien avec les mutations ?',
     sar:'وجهت وزارة التربية الوطنية إلى الأكاديميات الجهوية المراسلة رقم 3648/26 بتاريخ 23 دجنبر 2026 لحصر المؤسسات التعليمية الجديدة المرتقبة في الدخول التربوي 2027-2028. وتنص المراسلة على أن هذه المؤسسات ستؤخذ بعين الاعتبار في تدبير الحركات الانتقالية.',
     sfr:'Par la correspondance n° 3648/26 du 23 décembre 2026, le ministère de l’Éducation nationale demande aux académies régionales de recenser les nouveaux établissements prévus à la rentrée 2027-2028. Elle précise qu’ils seront pris en compte dans la gestion des mutations.',
     pts:[
      ['من تهم الحركات الانتقالية المعنية؟','أطر التدريس، وأطر الإدارة التربوية، والمختصين.'],
      ['ما المقصود بالمؤسسات الجديدة؟','بنايات جديدة، أو مؤسسات ناتجة عن التقسيم أو التحويل أو إعادة الفتح أو إضافة نشاط، أو بنايات أنجزها الشركاء. وتصرح الأكاديميات أيضا بالمؤسسات المرتقب إغلاقها.'],
      ['الآجال','تُدخل الأكاديميات المعطيات من 23 دجنبر 2026 إلى 5 يناير 2027، وتوجه المطبوعات الموقعة إلى الوزارة قبل 4 يناير 2027.'],
      ['عدد الأساتذة في كل جهة','ترتبط العملية أيضا بإعداد الخريطة المدرسية وبتحديد حصيص الأساتذة حسب الجهات والتخصصات.'],
      ['هل عليكم القيام بإجراء؟','لا تطلب المراسلة أي إجراء من الأساتذة، ولا تتضمن لائحة المؤسسات الجديدة ولا مواعيد الحركات الانتقالية.']],
     ptsFr:[
      ['Quelles mutations sont concernées ?','Celles des enseignants, des cadres de l’administration pédagogique et des spécialistes.'],
      ['Qu’entend-on par nouveaux établissements ?','De nouveaux bâtiments, des établissements issus d’une scission, d’une transformation, d’une réouverture ou de l’ajout d’une activité, ou des bâtiments réalisés par des partenaires. Les académies déclarent aussi les établissements dont la fermeture est prévue.'],
      ['Calendrier','Les académies saisissent les données du 23 décembre 2026 au 5 janvier 2027 et adressent les imprimés signés au ministère avant le 4 janvier 2027.'],
      ['Nombre d’enseignants par région','L’opération est aussi liée à la carte scolaire et à la fixation du quota d’enseignants par région et par spécialité.'],
      ['Avez-vous une démarche à faire ?','La correspondance ne demande aucune démarche aux enseignants ; elle ne contient ni la liste des nouveaux établissements ni les dates des mutations.']],
     doc:'docs/مراسلة وزارية رقم 3648-26 في شأن تدبير الإحداثات الجديدة المرتقبة برسم الدخول التربوي 2027-2028 - 23 دجنبر 2026.pdf',
     docT:['المراسلة الرسمية كما وجهتها الوزارة','La correspondance officielle du ministère'],
     src:['مراسلة وزارة التربية الوطنية رقم 3648/26 (23 دجنبر 2026)','Correspondance du ministère de l’Éducation nationale n° 3648/26 (23 décembre 2026)'],
     th:'assets/thumbs/المؤسسات التعليمية الجديدة والحركة الانتقالية 2027-2028 - مصغرة.jpg',img:'assets/news/المؤسسات التعليمية الجديدة والحركة الانتقالية 2027-2028.jpg',
     cap:['المؤسسات الجديدة المرتقبة تؤخذ بعين الاعتبار في الحركات الانتقالية','Les nouveaux établissements prévus sont pris en compte dans les mutations']},
    {id:'n1230c',d:'2026-12-30',tag:['شؤون نقابية','Vie syndicale'],
     ar:'أربع هيئات وطنية جديدة في الجامعة يوم 2 يناير: من المعنيون بها؟',
     fr:'Quatre nouvelles instances nationales de la FAE le 2 janvier : qui est concerné ?',
     sar:'أعلنت الجامعة الحرة للتعليم عن أربعة مواعيد تنظيمية بالرباط بعد زوال يوم السبت 2 يناير 2027: مؤتمران وطنيان تأسيسيان، أحدهما للمساعدين التربويين والآخر لمفتشي التعليم، وتأسيس لجنتين وطنيتين لمتصرفي وزارة التربية الوطنية وتقنييها.',
     sfr:'La Fédération autonome de l’enseignement annonce quatre rendez-vous d’organisation à Rabat, l’après-midi du samedi 2 janvier 2027 : deux congrès nationaux constitutifs, l’un pour les assistants pédagogiques, l’autre pour les inspecteurs de l’enseignement, et la création de deux commissions nationales, pour les administrateurs et pour les techniciens du ministère de l’Éducation nationale.',
     pts:[
       ['المساعدون التربويون: نقابة وطنية','يناقش المؤتمر التأسيسي للنقابة الوطنية للمساعدين التربويين أوضاعهم وملفهم المطلبي، ثم ينتخب أعضاء المكتب الوطني. ويتضمن جدول أعماله أيضا تأسيس لجنة خاصة بحملة الشواهد.'],
       ['مفتشو التعليم: نقابة وطنية','يشمل المؤتمر التأسيسي للنقابة الوطنية لمفتشي التعليم المفتشين التربويين، ومفتشي الشؤون المالية، ومفتشي التوجيه، ومفتشي التخطيط.'],
       ['المتصرفون: لجنة وطنية','تُؤسَّس اللجنة الوطنية لمتصرفي وزارة التربية الوطنية برئاسة يوسف علاكوش، الكاتب العام للاتحاد العام للشغالين بالمغرب، وتُناقَش خلال اللقاء أوضاع المتصرفين وملفهم المطلبي.'],
       ['التقنيون: لجنة وطنية','تُؤسَّس اللجنة الوطنية لتقنيي وزارة التربية الوطنية برئاسة يوسف علاكوش أيضا، وتُناقَش خلال اللقاء أوضاع التقنيين وملفهم المطلبي.'],
       ['الزمان والمكان','السبت 2 يناير 2027، ابتداء من الساعة الثالثة بعد الزوال، بالمركز العام لحزب الاستقلال بالرباط. وتنعقد في اليوم نفسه، ابتداء من الساعة العاشرة صباحا، الدورة العادية للمجلس الوطني للجامعة.']],
     ptsFr:[
       ['Assistants pédagogiques : un syndicat national','Le congrès constitutif du syndicat national des assistants pédagogiques examine leur situation et leur cahier revendicatif, puis élit les membres du bureau national. L’ordre du jour prévoit aussi la création d’une commission des titulaires de diplômes.'],
       ['Inspecteurs : un syndicat national','Le congrès constitutif du syndicat national des inspecteurs de l’enseignement concerne les inspecteurs pédagogiques et les inspecteurs des affaires financières, de l’orientation et de la planification.'],
       ['Administrateurs : une commission nationale','La commission nationale des administrateurs du ministère de l’Éducation nationale est créée sous la présidence de Youssef Allakouch, secrétaire général de l’UGTM. La rencontre examine la situation des administrateurs et leur cahier revendicatif.'],
       ['Techniciens : une commission nationale','La commission nationale des techniciens du ministère de l’Éducation nationale est créée, elle aussi, sous la présidence de Youssef Allakouch. La rencontre examine la situation des techniciens et leur cahier revendicatif.'],
       ['Date et lieu','Samedi 2 janvier 2027 à partir de 15 h, au siège central du Parti de l’Istiqlal à Rabat. Le même jour, à partir de 10 h, se tient la session ordinaire du Conseil national de la FAE.']],
     src:['برنامج الجامعة الحرة للتعليم على موقعها الوطني، وإعلاناتها على صفحتها الرسمية، دجنبر 2026','Programme de la Fédération autonome de l’enseignement sur son site national et annonces sur sa page officielle, décembre 2026'],
     th:'assets/thumbs/أربع هيئات وطنية جديدة في الجامعة - 2 يناير 2027 - مصغرة.jpg',img:'assets/news/أربع هيئات وطنية جديدة في الجامعة - 2 يناير 2027.jpg',
     cap:['أربعة مواعيد تنظيمية للجامعة الحرة للتعليم بالرباط يوم السبت 2 يناير 2027','Quatre rendez-vous d’organisation de la FAE à Rabat, samedi 2 janvier 2027']},
    {id:'n1230a',d:'2026-12-30',tag:['النظام الأساسي','Statut'],
     ar:'مشروع مرسوم مؤسسات التعليم المدرسي: ماذا نوقش في اجتماع 30 دجنبر؟',
     fr:'Projet de décret sur les établissements scolaires : de quoi a-t-on discuté le 30 décembre ?',
     sar:'انعقد بالرباط، يوم الأربعاء 30 دجنبر 2026، اجتماع حضره مدير الشؤون القانونية والمنازعات ومدير الموارد البشرية وبعض رؤساء الأقسام بالوزارة، مع النقابات التعليمية الخمس الأكثر تمثيلية. وخُصص لمشروع المرسوم المتعلق بمؤسسات التعليم المدرسي العمومي. وهذه محاوره حسب بلاغ الجامعة الحرة للتعليم.',
     sfr:'Une réunion consacrée au projet de décret relatif aux établissements d’enseignement scolaire public s’est tenue à Rabat le mercredi 30 décembre 2026, en présence du directeur des affaires juridiques et du contentieux, du directeur des ressources humaines et de chefs de division du ministère, avec les cinq syndicats de l’enseignement les plus représentatifs. En voici les axes, selon le communiqué de la Fédération autonome de l’enseignement.',
     pts:[
       ['إحداث المؤسسات وأصنافها','المرجعيات المؤطرة والمقتضيات العامة، وإحداث مؤسسات التعليم المدرسي العمومي وتسميتها وتغييرها وإغلاقها، وأصنافها ووظائفها.'],
       ['التدبير والإدارة التربوية','آليات تدبير المؤسسات، ومهام الإدارة التربوية.'],
       ['مجالس المؤسسة','مجلس التدبير والمجلس البيداغوجي ومجالس الأقسام: تركيبتها وكيفية اشتغالها.'],
       ['الدعم والموارد والتقييم','تأطير المؤسسات ودعمها ومواكبتها، والموارد المخصصة لها من فضاءات خاصة، وتقييمها، ثم المقتضيات الختامية.'],
       ['هل حُسم شيء؟','يعرض البلاغ المحاور التي جرى التداول فيها، ولا يعلن أي اتفاق على مضامينها. فالنص ما زال مشروعا، ولم يصدر بعدُ بالجريدة الرسمية.'],
       ['المواعيد المقبلة','حُددت الجلسة المقبلة في 13 يناير 2027. أما اجتماع اللجنة الموضوعاتية الذي كان مقررا يوم 4 يناير، فأُجِّل إلى الأربعاء 6 يناير 2027، لتزامنه مع اجتماع للوزارة مع الوظيفة العمومية حول النظام الأساسي للمبرزين.']],
     ptsFr:[
       ['Création et types d’établissements','Les références et les dispositions générales ; la création, la dénomination, la modification et la fermeture des établissements scolaires publics ; leurs types et leurs fonctions.'],
       ['Gestion et administration pédagogique','Les mécanismes de gestion des établissements et les missions de l’administration pédagogique.'],
       ['Les conseils de l’établissement','Le conseil de gestion, le conseil pédagogique et les conseils de classe : composition et fonctionnement.'],
       ['Appui, ressources et évaluation','L’encadrement, l’appui et l’accompagnement des établissements, les ressources qui leur sont affectées en espaces spécifiques, leur évaluation, puis les dispositions finales.'],
       ['Une décision a-t-elle été prise ?','Le communiqué présente les axes discutés et n’annonce aucun accord sur leur contenu. Le texte reste un projet ; il n’est pas encore paru au Bulletin officiel.'],
       ['Prochaines dates','La prochaine séance est fixée au 13 janvier 2027. Quant à la réunion de la commission thématique prévue le 4 janvier, elle est reportée au mercredi 6 janvier 2027, car elle coïncide avec une réunion du ministère avec la Fonction publique sur le statut des agrégés.']],
     src:['بلاغ الجامعة الحرة للتعليم حول اجتماع اللجنة التنظيمية، وإخبارها بتأجيل اجتماع اللجنة الموضوعاتية، 30 دجنبر 2026','Communiqué de la Fédération autonome de l’enseignement sur la réunion du 30 décembre 2026, et son avis de report de la commission thématique'],
     th:'assets/thumbs/مشروع مرسوم مؤسسات التعليم المدرسي - اجتماع 30 دجنبر 2026 - مصغرة.jpg',img:'assets/news/مشروع مرسوم مؤسسات التعليم المدرسي - اجتماع 30 دجنبر 2026.jpg',
     cap:['مشروع مرسوم مؤسسات التعليم المدرسي العمومي: الجلسة المقبلة يوم 13 يناير 2027','Projet de décret sur les établissements scolaires publics : prochaine séance le 13 janvier 2027']},
    {id:'n1230b',d:'2026-12-30',tag:['التربية الدامجة','Éducation inclusive'],
     ar:'التلاميذ في وضعية إعاقة دائمة: شهادة طبية واحدة تكفي طيلة المسار الدراسي',
     fr:'Élèves en situation de handicap permanent : un seul certificat médical pour toute la scolarité',
     sar:'أصدر وزير التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل، يوم 30 دجنبر 2026، المذكرة رقم 124X26 لتبسيط مسطرة اعتماد الملفات والشواهد الطبية الخاصة بالتلميذات والتلاميذ في وضعية إعاقة دائمة، حتى لا تُطالَب أسرهم بتجديدها كل سنة. وهذا أهم ما يعني الأسر والأساتذة والمؤسسات.',
     sfr:'Le ministre de l’Éducation nationale a signé, le 30 décembre 2026, la note n° 124X26 qui simplifie la prise en compte des dossiers et certificats médicaux des élèves en situation de handicap permanent, afin que leurs familles n’aient plus à les renouveler chaque année. Voici l’essentiel pour les familles, les enseignants et les établissements.',
     pts:[
       ['التسجيل لا ينتظر الملف الطبي','عند التسجيل الأولي، يُسجَّل التلميذ فورا ولو لم يكتمل ملفه الطبي، على أن تستكمل الأسرة الوثائق المطلوبة داخل أجل أقصاه 30 يوما.'],
       ['شهادة واحدة تكفي','تُعتمد الشهادة الطبية أو الملف الطبي مرة واحدة طيلة المسار الدراسي، متى ثبت أن الإعاقة دائمة. وتغني عن الشهادة بطاقة الشخص في وضعية إعاقة إذا تضمنت ما يثبت ذلك. ولا يُطلب التجديد عند إعادة التسجيل أو الانتقال بين المستويات أو الأسلاك أو المؤسسات.'],
       ['تكييف المراقبة المستمرة والامتحانات','يبقى قرار التكييف المعتمد ساريا طيلة السلك الدراسي، ويشمل فروض المراقبة المستمرة والامتحانات الإشهادية الموحدة المحلية والجهوية والوطنية. ولا يُراجَع إلا عند الانتقال إلى سلك أعلى، أو إذا طلب ولي الأمر تعديله بسبب تطور وضعية التلميذ الصحية أو الوظيفية.'],
       ['متى تُطلب وثيقة طبية إضافية؟','في حالتين فقط: إذا طلب ولي الأمر نفسه تغيير نوع التكييف بسبب تطور وضعية التلميذ، أو إذا كانت الإعاقة غير دائمة أو مؤقتة وتستوجب تتبعا طبيا دوريا.'],
       ['ما المطلوب من المؤسسات؟','تحيين لوائح المستفيدين من التكييف، وموافاة المديرية الإقليمية بالحاجيات من المواضيع المكيفة قبل كل امتحان إشهادي، وحفظ الوثائق الطبية في الملف المدرسي ونقلها معه عند تغيير المؤسسة أو السلك، ورقمنتها وإدراجها في منظومة «مسار» متى كانت الخاصية التقنية متاحة.'],
       ['السرية الطبية','ينحصر الاطلاع على الوثائق والمعطيات الطبية في اللجان المختصة والأطر المعنية مباشرة، في حدود مهامها ومع واجب الكتمان المهني. ويُمنع تداولها أو نسخها خارج هذا النطاق.']],
     ptsFr:[
       ['L’inscription n’attend pas le dossier médical','Lors de la première inscription, l’élève est inscrit immédiatement, même si son dossier médical est incomplet ; la famille complète les documents demandés dans un délai maximal de 30 jours.'],
       ['Un seul certificat suffit','Le certificat ou le dossier médical est pris en compte une seule fois pour toute la scolarité, dès lors que le caractère permanent du handicap est établi. La carte de personne en situation de handicap dispense du certificat si elle atteste ce caractère. Aucun renouvellement n’est exigé lors de la réinscription ou du passage d’un niveau, d’un cycle ou d’un établissement à un autre.'],
       ['Adaptation du contrôle continu et des examens','La décision d’adaptation reste valable pendant tout le cycle et couvre le contrôle continu et les examens certificatifs unifiés, locaux, régionaux et nationaux. Elle n’est revue qu’au passage à un cycle supérieur, ou si le tuteur demande sa modification en raison de l’évolution de l’état de santé ou de la situation fonctionnelle de l’élève.'],
       ['Quand un document médical supplémentaire est-il demandé ?','Dans deux cas seulement : si le tuteur demande lui-même un changement d’adaptation en raison de l’évolution de la situation de l’élève, ou si le handicap est non permanent ou temporaire et exige un suivi médical périodique.'],
       ['Que doivent faire les établissements ?','Actualiser les listes des bénéficiaires, communiquer à la direction provinciale les besoins en sujets adaptés avant chaque examen certificatif, conserver les documents médicaux dans le dossier scolaire et les transférer avec lui, les numériser et les intégrer dans « Massar » lorsque la fonctionnalité est disponible.'],
       ['Secret médical','L’accès aux documents et données médicales est réservé aux commissions compétentes et aux cadres directement concernés, dans la limite de leurs missions et sous le secret professionnel. Leur diffusion ou leur copie hors de ce cadre est interdite.']],
     doc:'docs/مذكرة وزارية 124X26 في شأن تبسيط مسطرة اعتماد الشواهد الطبية للتلاميذ في وضعية إعاقة دائمة - 30 دجنبر 2026.pdf',
     docT:['المذكرة الرسمية كما وجهتها الوزارة','La note officielle du ministère'],
     src:['المذكرة الوزارية رقم 124X26 بتاريخ 30 دجنبر 2026','Note ministérielle n° 124X26 du 30 décembre 2026'],
     th:'assets/thumbs/التلاميذ في وضعية إعاقة دائمة - شهادة طبية واحدة - مصغرة.jpg',img:'assets/news/التلاميذ في وضعية إعاقة دائمة - شهادة طبية واحدة.jpg',
     cap:['المذكرة 124X26: لا تجديد سنويا للشهادة الطبية في حالة الإعاقة الدائمة','Note 124X26 : plus de renouvellement annuel du certificat en cas de handicap permanent']},
    {id:'n1229e',d:'2026-12-29',tag:['الحوار القطاعي','Dialogue sectoriel'],
     ar:'الترقيات والتعليم الأولي والحوار مع النقابات: بماذا أجاب الوزير يوم 29 دجنبر؟',
     fr:'Promotions, préscolaire, dialogue avec les syndicats : qu’a répondu le ministre le 29 décembre ?',
     sar:'أجاب وزير التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل، محمد نبيل بنعبد الله، يوم الثلاثاء 29 دجنبر 2026، عن أسئلة شفوية بمجلس المستشارين حول أوضاع الشغيلة التعليمية وتأهيل المؤسسات. وهذه أبرز أجوبته.',
     sfr:'Le ministre de l’Éducation nationale, du Préscolaire, de la Formation professionnelle et de la Qualification, Mohamed Nabil Benabdallah, a répondu le mardi 29 décembre 2026, à la Chambre des conseillers, à des questions orales sur la situation du personnel et la réhabilitation des établissements. Voici l’essentiel de ses réponses.',
     pts:[
      ['جلسة عمل في يناير 2027','ستعقد الوزارة جلسة عمل جديدة مع النقابات التعليمية خلال شهر يناير 2027، لمواصلة دراسة الملفات العالقة. ورجّح الوزير أن تنعقد في حدود يوم 18 يناير، دون أن يؤكد هذا الموعد.'],
      ['ترقيات 2025 و2026','التزم الوزير بتسوية ملف الترقية الداخلية برسم سنتي 2025 و2026.'],
      ['الأساتذة المبرزون','التزم الوزير بطي ملف النظام الأساسي الخاص بهذه الفئة.'],
      ['التعليم الأولي','وصف الوزير زيادة 500 درهم بأنها خطوة أولى، وأقر بأنها لم تستجب بالكامل لانتظارات عدد من النقابات. وأكد أن الوزارة تبحث عن حل جذري لوضعية المربيات والمربين في أقرب وقت ممكن.'],
      ['باقي الفئات','سيتواصل الحوار حول مطالبها، مع معالجة تدريجية للملفات بالنظر إلى تعددها. ودعا الوزير إلى تصور شامل لقضايا الموارد البشرية بدل معالجة مطالب كل فئة على حدة، وأبدى انفتاحه على مقترحات النقابات.'],
      ['تأهيل المؤسسات التعليمية','أقر الوزير بوجود اختلالات كبيرة في عدد من المدارس والإعداديات والثانويات والداخليات. وقال إنه لا يمكن القبول بمؤسسات بلا ماء أو كهرباء أو مراحيض، ودعا إلى تسريع تأهيلها.']],
     ptsFr:[
      ['Une séance de travail en janvier 2027','Le ministère tiendra une nouvelle séance de travail avec les syndicats de l’enseignement au cours du mois de janvier 2027, pour poursuivre l’examen des dossiers en suspens. Le ministre a évoqué une date vers le 18 janvier, sans la confirmer.'],
      ['Promotions 2025 et 2026','Le ministre s’est engagé à régler le dossier de la promotion interne au titre des années 2025 et 2026.'],
      ['Professeurs agrégés','Le ministre s’est engagé à clore le dossier du statut particulier de cette catégorie.'],
      ['Préscolaire','Le ministre a qualifié la hausse de 500 DH de premier pas et reconnu qu’elle n’a pas entièrement répondu aux attentes de plusieurs syndicats. Le ministère cherche, dit-il, une solution de fond à la situation des éducatrices et éducateurs, dans les meilleurs délais.'],
      ['Autres catégories','Le dialogue sur leurs revendications se poursuivra, avec un traitement progressif des dossiers vu leur nombre. Le ministre a appelé à une vision globale des ressources humaines plutôt qu’à un traitement catégorie par catégorie, et s’est dit ouvert aux propositions des syndicats.'],
      ['Réhabilitation des établissements','Le ministre a reconnu d’importants dysfonctionnements dans plusieurs écoles, collèges, lycées et internats. Il a déclaré qu’on ne peut accepter des établissements sans eau, sans électricité ou sans toilettes, et appelé à accélérer leur réhabilitation.']],
     end:'لم يُذكر أجل محدد لتسوية ملفات الترقية والأساتذة المبرزين والتعليم الأولي.',endFr:'Aucune échéance précise n’a été indiquée pour les dossiers des promotions, des agrégés et du préscolaire.',rel:'k1211',
     src:['أجوبة الوزير بمجلس المستشارين كما نقلتها SNRTnews والعمق المغربي وLe Desk (29 دجنبر 2026)','Réponses du ministre à la Chambre des conseillers, rapportées par SNRTnews, Al3omk et Le Desk (29 décembre 2026)'],
     th:'assets/thumbs/أجوبة وزير التربية الوطنية بمجلس المستشارين - 29 دجنبر 2026 - مصغرة.jpg',img:'assets/news/أجوبة وزير التربية الوطنية بمجلس المستشارين - 29 دجنبر 2026.jpg',
     cap:['أبرز ما أجاب به الوزير بمجلس المستشارين يوم 29 دجنبر 2026','L’essentiel des réponses du ministre à la Chambre des conseillers, le 29 décembre 2026']},
    {id:'n1229b',d:'2026-12-29',tag:['مؤسسة محمد السادس','Fondation Mohammed VI'],
     ar:'توصلتم برسالة من مؤسسة محمد السادس لتحيين معطياتكم؟ إليكم توضيح المؤسسة',
     fr:'Vous avez reçu un SMS de la Fondation Mohammed VI ? Voici ses explications',
     sar:'أوضحت مؤسسة محمد السادس للنهوض بالأعمال الاجتماعية للتربية والتكوين، يوم 28 دجنبر 2026، أن الرسائل النصية التي تدعو المنخرطين إلى تحيين معطياتهم صادرة عنها. وتأتي هذه الرسائل ضمن حملتها التواصلية التي انطلقت يوم 7 دجنبر، قبل انتقال التغطية الصحية التكميلية \u2066AMC+\u2069 إلى «وفا للتأمين» في فاتح يناير 2027.',
     sfr:'La Fondation Mohammed VI de promotion des œuvres sociales de l’éducation-formation a précisé, le 28 décembre 2026, que les SMS invitant ses adhérents à mettre à jour leurs données proviennent bien de ses services. Ils font partie de sa campagne lancée le 7 décembre, avant le passage de l’AMC+ à Wafa Assurance le 1er janvier 2027.',
     pts:[
      ['ما الذي تتضمنه الرسالة؟','رابط يؤدي إلى «فضاء المنخرط». وتؤكد المؤسسة أن الروابط التي أرسلتها لا تطرح أي مشكل أمني.'],
      ['ما الذي لا تطلبه المؤسسة أبدا؟','لا تطلب معطياتكم الشخصية أو البنكية عبر الهاتف أو الرسائل النصية أو واتساب. فلا ترسلوها إلى أي جهة بهذه الطرق.'],
      ['كيف تحيّنون معطياتكم بأمان؟','ننصحكم بأن تدخلوا بأنفسكم إلى espaceadherent.fm6education.ma، بدل الضغط على رابط لا تعرفون مصدره، ثم سجّلوا الدخول بواسطة «هويتي الرقمية».'],
      ['متى؟','في أقرب الآجال، ويُفضَّل قبل 31 دجنبر 2026.']],
     ptsFr:[
      ['Que contient le SMS ?','Un lien vers l’« Espace adhérent ». La Fondation affirme que les liens qu’elle a envoyés ne posent aucun problème de sécurité.'],
      ['Ce que la Fondation ne demande jamais','Elle ne demande ni données personnelles ni données bancaires par téléphone, SMS ou WhatsApp. Ne les communiquez à personne par ces moyens.'],
      ['Comment faire la mise à jour en sécurité ?','Nous vous conseillons de saisir vous-même l’adresse espaceadherent.fm6education.ma, plutôt que de cliquer sur un lien d’origine inconnue, puis de vous connecter avec « Mon e-ID ».'],
      ['Quand ?','Dès que possible, de préférence avant le 31 décembre 2026.']],
     end:'الوثائق المطلوبة في بلاغ المكتب الإقليمي بتاريخ 22 دجنبر 2026.',endFr:'Pièces demandées : voir le communiqué du bureau provincial du 22 décembre 2026.',rel:'b1222',
     src:['توضيح مؤسسة محمد السادس كما نقلته الصحافة الوطنية (28 دجنبر 2026)، وإعلان المؤسسة بتاريخ 7 دجنبر 2026','Mise au point de la Fondation rapportée par la presse nationale (28 décembre 2026) et son annonce du 7 décembre 2026'],
     th:'assets/thumbs/رسائل مؤسسة محمد السادس لتحيين المعطيات - مصغرة.jpg',img:'assets/news/رسائل مؤسسة محمد السادس لتحيين المعطيات.jpg',
     cap:['رسائل التحيين صادرة عن المؤسسة، والمعطيات لا تُرسل عبر الهاتف','Les SMS sont authentiques, mais vos données ne se communiquent pas par téléphone']},
    {id:'n1229c',d:'2026-12-29',tag:['جوائز','Prix'],
     ar:'جائزة أستاذ(ة) السنة: كيف تترشحون إلى غاية 10 يناير 2027؟',
     fr:'Prix de l’Enseignant(e) de l’année : comment candidater avant le 10 janvier 2027 ?',
     sar:'باب الترشيح لجائزة أستاذ(ة) السنة مفتوح إلى غاية 10 يناير 2027 عند منتصف الليل. وتهم الجائزة أستاذات وأساتذة التعليم الابتدائي (الدورة التاسعة) والثانوي الإعدادي (الدورة الثانية)، وتصل قيمة الجائزة الوطنية الأولى إلى 50.000 درهم.',
     sfr:'Les candidatures au Prix de l’Enseignant(e) de l’année sont ouvertes jusqu’au 10 janvier 2027 à minuit. Le prix concerne le primaire (9e édition) et le secondaire collégial (2e édition) ; le premier prix national est de 50 000 DH.',
     pts:[
      ['من يحق له الترشح؟','أستاذ(ة) التعليم الابتدائي بمؤسسة عمومية أو بمؤسسة ابتدائية تابعة لـIPSE، بمشروع قسم محدد الهدف والمدة. وأستاذ(ة) الثانوي الإعدادي بمؤسسة عمومية، بممارسة مهنية خاصة به لها أثر إيجابي على التعلمات أو الحياة المدرسية.'],
      ['من لا يحق له الترشح؟','أعضاء لجنة التحكيم في السلكين. ويضاف إليهم في الابتدائي الفائزون في الدورات الثلاث السابقة، والفائزون بجائزة نظمتها الوزارة خلال السنة الماضية. ولا يُقبل في السلكين عمل سبق أن فاز في مسابقة أخرى.'],
      ['الجوائز الوطنية','50.000 درهم للأولى، و40.000 للثانية، و30.000 للثالثة، عن كل فئة: الابتدائي العمومي، والتربية الدامجة، ومؤسسات IPSE، والإعدادي العمومي.'],
      ['الجوائز التشجيعية','25.000 و15.000 و10.000 درهم، في حدود ثلاثة فائزين من التعليم العمومي في كل أكاديمية، وثلاثة وطنيا في التربية الدامجة. ويُشترط الحصول على 70 نقطة من 100 على الأقل. ومن فاز جهويا لا يفوز جهويا مرة أخرى إلا بعد ثلاث سنوات، ويمكنه التباري على الجائزة الوطنية في الدورة الموالية.'],
      ['كيف تترشحون؟','عبر الاستمارة الإلكترونية في oustadsana.com وحده، ولا يُقبل أي ترشيح بالبريد الإلكتروني أو بطريقة أخرى. وقد حددت المذكرة 118X26 الأجل في 31 دجنبر 2026، غير أن موقع الجائزة يعلن الترشيح مفتوحا إلى 10 يناير 2027.'],
      ['مراحل الانتقاء','المصادقة على الترشيح، ثم عرض PowerPoint، ثم فيديو، ثم زيارة صفية، ثم مداولات لجنة التحكيم، ثم الانتقاء النهائي.']],
     ptsFr:[
      ['Qui peut candidater ?','Au primaire : enseignant(e) d’un établissement public ou d’un établissement primaire relevant de l’IPSE, avec un projet de classe à l’objectif et à la durée définis. Au collège : enseignant(e) d’un établissement public, avec une pratique professionnelle personnelle ayant un effet positif sur les apprentissages ou la vie scolaire.'],
      ['Qui ne peut pas candidater ?','Les membres du jury, dans les deux cycles. Au primaire, s’y ajoutent les lauréats des trois éditions précédentes et ceux d’un prix organisé par le ministère au cours de l’année passée. Dans les deux cycles, un travail déjà primé ailleurs n’est pas accepté.'],
      ['Prix nationaux','50 000 DH pour le premier, 40 000 pour le deuxième et 30 000 pour le troisième. Trois prix nationaux sont décernés dans chaque catégorie : primaire public, éducation inclusive au primaire public, établissements primaires de l’IPSE et collège public.'],
      ['Prix d’encouragement','Pour l’enseignement public, trois lauréats au plus par académie : 25 000, 15 000 et 10 000 DH. Il faut obtenir au moins 70 points sur 100. En éducation inclusive, trois prix d’encouragement sont décernés au niveau national, aux mêmes montants et à la même condition. Un lauréat régional ne peut recevoir un nouveau prix régional qu’après trois ans, mais peut concourir au prix national lors de l’édition suivante.'],
      ['Comment candidater ?','Uniquement par le formulaire en ligne du site du prix, oustadsana.com ; aucune candidature par e-mail ou par un autre moyen. La note 118X26 fixait la clôture au 31 décembre 2026, mais le site du prix annonce les candidatures ouvertes jusqu’au 10 janvier 2027.'],
      ['Étapes de sélection','Validation de la candidature, présentation PowerPoint, vidéo, visite de classe, délibérations du jury, puis sélection finale.']],
     doc:'docs/مذكرة وزارية 118X26 في شأن جائزة أستاذ(ة) السنة للتعليم الابتدائي والثانوي الإعدادي - 8 دجنبر 2026.pdf',
     docT:['المذكرة الرسمية وبطاقتا الجائزة كما وجهتها الوزارة','La note officielle et les deux fiches du prix, telles que diffusées par le ministère'],
     src:['المذكرة الوزارية 118X26 (8 دجنبر 2026)، ونظام الجائزة ودليل المترشح (oustadsana.com)','Note ministérielle 118X26 (8 décembre 2026), règlement du prix et guide du candidat (oustadsana.com)'],
     th:'assets/thumbs/جائزة أستاذ السنة - الترشيح قبل 10 يناير 2027 - مصغرة.jpg',img:'assets/news/جائزة أستاذ السنة - الترشيح قبل 10 يناير 2027.jpg',
     cap:['50.000 درهم للجائزة الوطنية الأولى، والترشيح إلى غاية 10 يناير 2027','50 000 DH pour le premier prix national, candidatures jusqu’au 10 janvier 2027']},
    {id:'n1228a',d:'2026-12-28',tag:['الأجور','Salaires'],
     ar:'الضريبة على الدخل: ما الذي يتغير في أجرتك ابتداء من يناير 2027؟',
     fr:'Impôt sur le revenu : qu’est-ce qui change sur votre salaire à partir de janvier 2027 ?',
     sar:'يدخل حيز التنفيذ، يوم فاتح يناير 2027، جدول جديد للضريبة على الدخل، بموجب قانون المالية رقم 60.26 للسنة المالية 2027، المنشور بالجريدة الرسمية عدد 7568 مكرر بتاريخ 11 دجنبر 2026. ويهم هذا التغيير الموظفين والأجراء، ومنهم نساء ورجال التعليم.',
     sfr:'Un nouveau barème de l’impôt sur le revenu entre en vigueur le 1er janvier 2027, en vertu de la loi de finances n° 60-26 pour l’année budgétaire 2027, publiée au Bulletin officiel n° 7568 bis du 11 décembre 2026. Il concerne les fonctionnaires et les salariés, dont le personnel de l’enseignement.',
     pts:[
       ['الشريحة المعفاة: 60.000 درهم بدل 40.000','يُعفى من الضريبة ما لا يتجاوز 60.000 درهم من الدخل السنوي الصافي الخاضع للضريبة. وهذا الدخل ليس هو الأجرة التي تتوصل بها، بل ما يبقى من الأجرة الخاضعة للضريبة بعد الخصوم القانونية، ومنها المصاريف المهنية واقتطاعات التقاعد والتغطية الصحية.'],
       ['جدول سنة 2027','10% من 60.001 إلى 80.000 درهم، و20% من 80.001 إلى 100.000 درهم، و34% من 100.001 إلى 180.000 درهم، و37% لما زاد على ذلك (المادة 247 من المدونة العامة للضرائب).'],
       ['كم ينقص من ضريبتك؟','بمقارنة جدولي 2026 و2027، تنقص الضريبة 6.000 درهم في السنة، أي 500 درهم في الشهر، لمن يساوي دخله الصافي الخاضع للضريبة 100.000 درهم أو يفوقها. وتنقص ما بين 4.000 و6.000 درهم في السنة لمن يتراوح دخله بين 80.000 و100.000 درهم، وما بين 2.000 و4.000 درهم لمن يتراوح دخله بين 60.000 و80.000 درهم. ومن يتراوح دخله بين 40.000 و60.000 درهم يصير معفى، فيوفر ما يصل إلى 2.000 درهم في السنة. هذه الأرقام تقدير من حساب المكتب، وليست أرقاما رسمية، وهي لا تشمل أثر البندين التاليين.'],
       ['المصاريف المهنية: 45%','يصير الخصم الجزافي عن المصاريف المهنية 45%، في حدود 35.000 درهم في السنة (المادة 59). وكانت النسبة 35% لمن لا يتجاوز دخله السنوي الإجمالي الخاضع للضريبة 78.000 درهم، و25% لمن يفوق دخله هذا المبلغ، وبالسقف نفسه.'],
       ['الأعباء العائلية: 700 درهم','يُخصم من الضريبة السنوية 700 درهم بدل 600 عن كل شخص يعوله الملزم، على ألا يتجاوز المجموع 4.200 درهم في السنة بدل 3.600 (المادة 74).'],
       ['ماذا بعد 2027؟','يتغير الجدول كل سنة إلى غاية 2031، وتبقى الشريحة المعفاة 60.000 درهم. أما أعلى نسبة فتبقى 37% في 2028، ثم تنخفض إلى 35% في 2029، وإلى 30% ابتداء من 2030.']],
     ptsFr:[
       ['Tranche exonérée : 60 000 DH au lieu de 40 000','Le revenu annuel net imposable est exonéré jusqu’à 60 000 DH. Ce revenu n’est pas le salaire que vous percevez : c’est ce qui reste du salaire imposable après les déductions légales, dont les frais professionnels et les retenues pour la retraite et la couverture médicale.'],
       ['Le barème de 2027','10 % de 60 001 à 80 000 DH, 20 % de 80 001 à 100 000 DH, 34 % de 100 001 à 180 000 DH et 37 % au-delà (article 247 du Code général des impôts).'],
       ['De combien baisse votre impôt ?','En comparant les barèmes de 2026 et de 2027, l’impôt baisse de 6 000 DH par an, soit 500 DH par mois, pour un revenu net imposable égal ou supérieur à 100 000 DH. La baisse va de 4 000 à 6 000 DH par an entre 80 000 et 100 000 DH de revenu, et de 2 000 à 4 000 DH entre 60 000 et 80 000 DH. Entre 40 000 et 60 000 DH, le revenu devient exonéré : l’économie va jusqu’à 2 000 DH par an. Ces chiffres sont une estimation calculée par le bureau, et non des chiffres officiels ; ils ne tiennent pas compte de l’effet des deux points suivants.'],
       ['Frais professionnels : 45 %','La déduction forfaitaire pour frais professionnels passe à 45 %, dans la limite de 35 000 DH par an (article 59). Elle était de 35 % pour un revenu annuel brut imposable ne dépassant pas 78 000 DH, et de 25 % au-delà, avec le même plafond.'],
       ['Charges de famille : 700 DH','La réduction de l’impôt annuel passe de 600 à 700 DH par personne à charge, dans la limite de 4 200 DH par an au lieu de 3 600 (article 74).'],
       ['Et après 2027 ?','Le barème change chaque année jusqu’en 2031, et la tranche exonérée reste fixée à 60 000 DH. Le taux le plus élevé reste à 37 % en 2028, puis descend à 35 % en 2029 et à 30 % à partir de 2030.']],
     src:['قانون المالية رقم 60.26 للسنة المالية 2027، الجريدة الرسمية عدد 7568 مكرر (11 دجنبر 2026)','Loi de finances n° 60-26 pour l’année budgétaire 2027, Bulletin officiel n° 7568 bis (11 décembre 2026)'],
     th:'assets/thumbs/الضريبة على الدخل 2027 - ما الذي يتغير في أجرتك - مصغرة.jpg',img:'assets/news/الضريبة على الدخل 2027 - ما الذي يتغير في أجرتك.jpg',
     cap:['من 40.000 إلى 60.000 درهم: شريحة معفاة أوسع ابتداء من يناير 2027','De 40 000 à 60 000 DH : une tranche exonérée plus large dès janvier 2027']},
    {id:'n1227a',d:'2026-12-27',tag:['التقاعد','Retraite'],
     ar:'أطر الأكاديميات: هل تضيع سنوات RCAR بعد الانتقال إلى CMR؟ إليكم الجواب الرسمي',
     fr:'Personnel des académies : les années RCAR sont-elles perdues après le passage à la CMR ? La réponse officielle',
     sar:'أكد وزير الاقتصاد والمالية والنجاعة العمومية، السيد فوزي لقجع، في جواب مؤرخ في 14 دجنبر 2026 عن السؤال الكتابي رقم 10639 للمستشار البرلماني خالد السطي عن الاتحاد الوطني للشغل بالمغرب، أن الحقوق المكتسبة عن سنوات الخدمة التي أُدّيت عنها واجبات الانخراط في النظام الجماعي لمنح رواتب التقاعد (RCAR) تبقى محفوظة لموظفي الأكاديميات الجهوية للتربية والتكوين، الذين صاروا خاضعين لنظام المعاشات المدنية (الصندوق المغربي للتقاعد CMR) منذ 2 غشت 2021 بموجب القانون 01.21.',
     sfr:'Dans une réponse datée du 14 décembre 2026 à la question écrite n° 10639 du conseiller parlementaire Khalid Essatti, de l’Union nationale du travail au Maroc, le ministre de l’Économie, des Finances et de la Performance publique, M. Fouzi Lekjaa, confirme que les droits acquis au titre des années de service ayant donné lieu à cotisation au RCAR restent garantis au personnel des académies régionales, soumis au régime des pensions civiles (CMR) depuis le 2 août 2021 en vertu de la loi 01.21.',
     pts:[
       ['أين تُسجَّل سنوات خدمتك؟','المدة السابقة لـ2 غشت 2021 تبقى مسجلة لدى RCAR، والمدة الممتدة من هذا التاريخ تُحتسب لدى CMR.'],
       ['شرط الاستحقاق','تُجمع مدد الانخراط في النظامين، ما لم تكن متداخلة، للتحقق من استيفاء شروط الحصول على معاش التقاعد (الفصل 5 من الظهير الشريف بمثابة قانون رقم 1.93.29).'],
       ['كيف يُصفّى المعاش؟','يصفّي كل نظام المعاش المستحق عن مدة الانخراط فيه وفق قواعده، ويجوز الجمع بين المعاشين (الفصلان 5 و8). ويتولى CMR، بصفته آخر نظام، التنسيق مع RCAR عند الإحالة على التقاعد.'],
       ['ما المطلوب منك؟','التصريح بمدد انخراطك السابقة عند انخراطك في النظام الجديد، أي CMR (الفصل 4).'],
       ['فترة ناقصة في بيان خدماتك لدى RCAR؟','إن لم يتضمن البيان فترة اقتُطعت خلالها واجبات الانخراط من أجرك، فيمكنك أن تقدم إلى مصالح RCAR طلب مراجعة تحدد فيه الفترة المعنية، مع ما يتوفر لديك من وثائق تثبت الخدمة والاقتطاع. وتُفحص هذه الوثائق وتُطابَق مع بيانات الأكاديمية المعنية، ثم تُسوّى الوضعية عند الاقتضاء.']],
     ptsFr:[
       ['Où vos années sont-elles enregistrées ?','La période antérieure au 2 août 2021 reste enregistrée au RCAR ; celle qui court depuis cette date est comptée à la CMR.'],
       ['Condition d’ouverture du droit','Les périodes d’affiliation aux deux régimes, si elles ne se chevauchent pas, sont additionnées pour vérifier les conditions d’obtention de la pension (article 5 du dahir portant loi n° 1.93.29).'],
       ['Comment la pension est-elle liquidée ?','Chaque régime liquide, selon ses règles, la pension due pour sa propre période, et les deux pensions sont cumulables (articles 5 et 8). La CMR, dernier régime d’affiliation, assure la coordination avec le RCAR au départ à la retraite.'],
       ['Que devez-vous faire ?','Déclarer vos périodes d’affiliation antérieures lors de votre affiliation au nouveau régime, c’est-à-dire la CMR (article 4).'],
       ['Une période manque dans votre relevé de services au RCAR ?','Si le relevé omet une période durant laquelle les cotisations ont été prélevées sur votre salaire, vous pouvez adresser aux services du RCAR une demande de révision précisant la période concernée, avec les documents dont vous disposez prouvant le service et les retenues. Ils sont examinés et rapprochés des données de l’académie concernée, puis la situation est régularisée le cas échéant.']],
     src:['جواب وزير الاقتصاد والمالية والنجاعة العمومية عن السؤال الكتابي رقم 10639 (14 دجنبر 2026)، والظهير الشريف بمثابة قانون رقم 1.93.29 المتعلق بالتنسيق بين أنظمة الاحتياط الاجتماعي','Réponse du ministre de l’Économie, des Finances et de la Performance publique à la question écrite n° 10639 (14 décembre 2026) ; dahir portant loi n° 1.93.29 sur la coordination des régimes de prévoyance sociale'],
     th:'assets/thumbs/سنوات الانخراط في RCAR بعد الانتقال إلى CMR - مصغرة.jpg',img:'assets/news/سنوات الانخراط في RCAR بعد الانتقال إلى CMR.jpg',
     cap:['سنوات RCAR محفوظة، وكل نظام يصفّي معاش مدته','Années RCAR conservées : chaque régime liquide sa période']},
    {id:'n1226b',d:'2026-12-27',tag:['النظام الأساسي','Statut'],
     ar:'النظام الأساسي: 62 نصا تنظيميا، أين وصلت؟ وما الذي تقرر يوم 25 دجنبر؟',
     fr:'Statut : 62 textes d’application, où en est-on ? Et que s’est-il décidé le 25 décembre ?',
     sar:'اجتمعت بالرباط، يوم الجمعة 25 دجنبر 2026، لجنتان موضوعاتيتان تضمان وزارة التربية الوطنية والنقابات التعليمية الخمس: الأولى مكلفة بالنصوص التنظيمية للنظام الأساسي، والثانية بملفات الفئات. وقد شاركت فيهما الجامعة الحرة للتعليم، وهذه أهم النتائج حسب تقريرها.',
     sfr:'Deux commissions thématiques réunissant le ministère de l’Éducation nationale et les cinq syndicats de l’enseignement se sont tenues à Rabat le vendredi 25 décembre 2026 : l’une chargée des textes d’application du statut, l’autre des dossiers des catégories. En voici les principaux résultats, selon le rapport de la Fédération autonome de l’enseignement, qui y a participé.',
     pts:[
       ['أين وصلت النصوص التنظيمية؟','من أصل 62 نصا: 46 مرسوما وقرارا صدرت بالجريدة الرسمية أو اعتُمدت، و9 مشاريع قرارات لدى الأمانة العامة للحكومة في طور المصادقة والنشر، ومشروع نص واحد لدى وزارة الاقتصاد والمالية، و6 مشاريع نصوص في طور الدراسة أو الإعداد.'],
       ['ما النصوص الستة التي ستُناقَش؟','مشروعا مرسومين: النظام الأساسي الخاص بمؤسسات التعليم المدرسي، وإحداث جائزة للاستحقاق المهني. وأربعة مشاريع قرارات: تدقيق وتفصيل مهام الموظفين، ونماذج بطاقات التنقيط وشبكات تقييم الأداء المهني، وميثاق أخلاقيات المهنة، واللجان والمجالس الخاصة بتنظيم وتنسيق أعمال هيئة التفتيش.'],
       ['30 دجنبر: مرسوم مؤسسات التعليم','اتُّفق على البدء بمشروع مرسوم النظام الأساسي الخاص بمؤسسات التعليم المدرسي. وقد نوقشت محاوره في اجتماع يوم الأربعاء 30 دجنبر 2026، وحُددت الجلسة المقبلة في 13 يناير 2027.'],
       ['6 يناير: ملفات الفئات','تبدأ دراسة ملفات الفئات يوم 6 يناير 2027، بعد تأجيل الاجتماع الذي كان مقررا يوم 4 يناير، وأولها ملف هيئة التربية والتعليم، وخاصة أطر التدريس. وقد جُردت ملفات جميع الهيئات، ومنها المفتشون والمختصون والمساعدون التربويون والأساتذة المكلفون خارج سلكهم الأصلي.'],
       ['الأساتذة العرضيون','1200 حالة مؤشر عليها وفي طور الصرف، و236 حالة في طور صرف ما تبقى من اشتراكاتها بتواصل مع النظام الجماعي لمنح رواتب التقاعد (RCAR)، و165 حالة لم يُتوصل بمعطياتها وملفاتها.'],
       ['ما طرحته الجامعة الحرة للتعليم','طلبت الجامعة إدراج ملفات الأساتذة المكلفين بالمراكز الجهوية، والأساتذة المستبرزين خريجي المدارس العليا للأساتذة (ENS) سابقا، وأساتذة الثانوي التأهيلي الذين لم يستفيدوا من المادة 87، ومختصي الاقتصاد والإدارة ومسيري المصالح المادية والمالية، والدكاترة، وخريجي المادتين 76 و77.'],
       ['المتصرفون التربويون','نوقش ملف الذين لم تشملهم الترقية برسم سنوات 2021 و2022 و2023، في علاقته بمراسلة رئيسة الحكومة من أجل منح ترخيص استثنائي. ولم يُعلَن أي قرار في الموضوع.'],
       ['ملف مطلبي موحد','توافقت النقابات الخمس على إعداد ملف مطلبي موحد لهيئة التربية والتعليم، وخاصة أطر التدريس، ولكل الفئات التعليمية. أما الدرجة الجديدة وملف التقاعد فيرتبطان بالحوار الاجتماعي المركزي.']],
     ptsFr:[
       ['Où en sont les textes d’application ?','Sur 62 textes : 46 décrets et arrêtés publiés au Bulletin officiel ou adoptés, 9 projets d’arrêtés au Secrétariat général du gouvernement, en cours d’approbation et de publication, un projet de texte au ministère de l’Économie et des Finances, et 6 projets de textes à l’étude ou en préparation.'],
       ['Quels sont les six textes à discuter ?','Deux projets de décrets : le statut des établissements d’enseignement scolaire et la création d’un prix du mérite professionnel. Quatre projets d’arrêtés : la précision et le détail des missions du personnel, les modèles de fiches de notation et les grilles d’évaluation de la performance professionnelle, la charte de déontologie de la profession, et les commissions et conseils chargés d’organiser et de coordonner le travail du corps d’inspection.'],
       ['30 décembre : le décret des établissements','Il a été convenu de commencer par le projet de décret portant statut des établissements d’enseignement scolaire, dont les axes ont été discutés le mercredi 30 décembre 2026. La prochaine séance est fixée au 13 janvier 2027.'],
       ['6 janvier : les dossiers des catégories','L’examen des dossiers des catégories commence le 6 janvier 2027, la réunion prévue le 4 janvier ayant été reportée, en premier lieu celui du corps de l’éducation et de l’enseignement, en particulier les enseignants. Les dossiers de tous les corps ont été recensés, dont ceux des inspecteurs, des spécialistes, des assistants pédagogiques et des enseignants affectés hors de leur cycle d’origine.'],
       ['Enseignants occasionnels (« aradiyine »)','1 200 cas sont visés et en cours de paiement ; 236 cas, suivis avec le RCAR, sont en cours de versement du reliquat de leurs cotisations ; pour 165 cas, les données et dossiers ne sont pas parvenus.'],
       ['Ce que la FAE a demandé','La Fédération a demandé d’inscrire les dossiers des enseignants affectés aux centres régionaux, des enseignants « moustabrizine » issus des anciennes ENS, des enseignants du secondaire qualifiant n’ayant pas bénéficié de l’article 87, des spécialistes d’économie et d’administration et des gestionnaires des services matériels et financiers, des docteurs, ainsi que des lauréats relevant des articles 76 et 77.'],
       ['Administrateurs pédagogiques','Le dossier de ceux qui n’ont pas été promus au titre de 2021, 2022 et 2023 a été discuté, en lien avec la demande d’autorisation exceptionnelle adressée à la Cheffe du gouvernement. Aucune décision n’a été annoncée.'],
       ['Un cahier revendicatif commun','Les cinq syndicats ont convenu d’établir un cahier revendicatif commun pour le corps de l’éducation et de l’enseignement, en particulier les enseignants, et pour toutes les catégories. Le nouveau grade et le dossier de la retraite relèvent, eux, du dialogue social central.']],
     src:['تقرير الجامعة الحرة للتعليم عن اجتماعي اللجنتين، الرباط، 25 دجنبر 2026، ومعطياتها عن وضعية النصوص التنظيمية','Rapport de la Fédération autonome de l’enseignement sur les réunions des deux commissions, Rabat, 25 décembre 2026, et ses données sur l’état des textes d’application'],
     th:'assets/thumbs/النظام الأساسي - ما الذي تقرر يوم 25 دجنبر - مصغرة.jpg',img:'assets/news/النظام الأساسي - ما الذي تقرر يوم 25 دجنبر.jpg',
     cap:['النظام الأساسي: 62 نصا تنظيميا، 6 منها في طور الدراسة أو الإعداد','Statut : 62 textes d’application, dont 6 à l’étude ou en préparation']},
    {id:'n1226a',d:'2026-12-26',tag:['مؤسسات الريادة','Établissements pionniers'],
     ar:'منحة مؤسسات الريادة بجهة فاس مكناس: هل اقترب موعد الصرف؟',
     fr:'Prime des établissements pionniers à Fès-Meknès : le versement est-il proche ?',
     sar:'تفيد المعطيات المتوفرة لدى المكتب الإقليمي بأن منحة مؤسسات الريادة بالأكاديمية الجهوية للتربية والتكوين لجهة فاس مكناس جاهزة للصرف خلال الأيام القليلة المقبلة، وبأن صرفها انطلق في بعض مديريات الجهة. وهذه خلاصة ما تأكد إلى حدود اليوم.',
     sfr:'Selon les informations dont dispose le bureau provincial, la prime des établissements pionniers est prête à être versée par l’Académie régionale d’éducation et de formation de Fès-Meknès dans les tout prochains jours, et son versement a déjà commencé dans certaines directions de la région. Voici ce qui est confirmé à ce jour.',
     pts:[
       ['ما الجديد؟','المنحة جاهزة للصرف بأكاديمية جهة فاس مكناس، والصرف مرتقب خلال الأيام القليلة المقبلة، وقد بدأ في بعض مديريات الجهة. ولم نقف، إلى حدود اليوم، على بلاغ رسمي للأكاديمية يحدد موعد الصرف.'],
       ['من المعني؟','أطر التدريس والعاملون بالإدارة في المؤسسات الحاصلة على علامة «مؤسسة الريادة»، وكذا المفتشون التربويون المؤطرون لها ومنسقو البرنامج بالأكاديميات والمديريات الإقليمية المساهمون مباشرة فيه، وفق الشروط التي تحددها النصوص المنظمة للمنحة.'],
       ['المبلغ','10 آلاف درهم صافية تُمنح لمرة واحدة، حسب القرار المشترك لوزارة التربية الوطنية والوزارة المكلفة بالميزانية.'],
       ['مديرية تاونات','مديرية تاونات تابعة لأكاديمية جهة فاس مكناس، ولم يُعلَن بعدُ موعد الصرف بها. سيتابع المكتب الإقليمي الموضوع وينشر كل جديد رسمي.']],
     ptsFr:[
       ['Quoi de neuf ?','La prime est prête à être versée par l’Académie de Fès-Meknès ; le versement est attendu dans les tout prochains jours et a déjà commencé dans certaines directions de la région. À ce jour, nous n’avons relevé aucun communiqué officiel de l’Académie fixant la date du versement.'],
       ['Qui est concerné ?','Les enseignants et le personnel administratif des établissements ayant obtenu le label « établissement pionnier », ainsi que les inspecteurs pédagogiques qui les encadrent et les coordonnateurs du programme dans les académies et directions provinciales qui y participent directement, selon les conditions fixées par les textes régissant la prime.'],
       ['Le montant','10 000 DH nets, accordés une seule fois, selon l’arrêté conjoint du ministère de l’Éducation nationale et du ministère chargé du budget.'],
       ['Direction de Taounate','La direction provinciale de Taounate relève de l’Académie de Fès-Meknès ; la date du versement n’y a pas encore été annoncée. Le bureau provincial suit le dossier et publiera toute nouveauté officielle.']],
     src:['المرسوم 2.24.144 (المادة 11) والقرار المشترك 2221.24 (المبلغ والمستفيدون)','Décret 2.24.144 (art. 11) et arrêté conjoint 2221.24 (montant et bénéficiaires)'],
     th:'assets/thumbs/منحة الريادة بجهة فاس مكناس - هل اقترب الصرف - مصغرة.jpg',
     img:'assets/news/منحة الريادة بجهة فاس مكناس - هل اقترب الصرف.jpg',
     cap:['منحة الريادة: الاعتمادات جاهزة بالأكاديمية','Prime des établissements pionniers : les crédits sont prêts à l’académie']},
    {id:'n1224c',d:'2026-12-24',tag:['الحوار الاجتماعي','Dialogue social'],
     ar:'ما الذي يطلبه منشور رئيسة الحكومة من الوزراء في الحوار الاجتماعي القطاعي؟',
     fr:'Que demande la circulaire de la Cheffe du gouvernement aux ministres sur le dialogue social sectoriel ?',
     sar:'وجّهت رئيسة الحكومة، السيدة فاطمة الزهراء المنصوري، بتاريخ 21 دجنبر 2026، منشورا إلى أعضاء الحكومة تدعوهم فيه إلى تفعيل الحوار الاجتماعي القطاعي وضمان انتظامه وتعزيز تتبع مخرجاته، استنادا إلى الميثاق الوطني لمأسسة الحوار الاجتماعي الموقع في 30 أبريل 2022. ويشمل المنشور أيضا المؤسسات والمقاولات العمومية الخاضعة لوصاية القطاعات الوزارية. وهذه أبرز مضامينه كما نشرتها الصحافة الوطنية، في انتظار نشر نصه الرسمي.',
     sfr:'Le 21 décembre 2026, la Cheffe du gouvernement, Mme Fatima Zahra Mansouri, a adressé aux membres du gouvernement une circulaire les appelant à activer le dialogue social sectoriel, à en assurer la régularité et à renforcer le suivi de ses résultats, sur la base de la Charte nationale d’institutionnalisation du dialogue social signée le 30 avril 2022. La circulaire concerne aussi les établissements et entreprises publics sous tutelle des départements ministériels. Voici ses principaux points tels que rapportés par la presse nationale, en attendant la publication de son texte officiel.',
     pts:[
       ['لقاءات منتظمة','يعقد كل قطاع وزاري لقاءات الحوار القطاعي بانتظام مع الشركاء الاجتماعيين، ويحصر الملفات المطلبية العالقة.'],
       ['حصيلة 2026 وبرنامج 2027','إعداد حصيلة لسنة 2026 تبيّن النتائج ووضعية الالتزامات السابقة والملفات العالقة، وبرنامج عمل لسنة 2027 يحدد القضايا ذات الأولوية وجدولة زمنية لمعالجتها.'],
       ['التزامات مكتوبة بآجال','توثيق مخرجات كل لقاء، وتحديد الالتزامات المتفق عليها وإجراءات تنفيذها وآجالها.'],
       ['الإجراءات ذات الكلفة المالية','كل إجراء له أثر مالي أو يقتضي تعديلا تشريعيا أو تنظيميا يستلزم تنسيقا مسبقا، في حدود الإمكانات المتاحة في الميزانية.'],
       ['التتبع','يعيّن كل قطاع مخاطَبا مؤسساتيا لدى القطاع الحكومي المكلف بالتشغيل، الذي يرفع تقريرا تركيبيا كل ستة أشهر إلى رئيسة الحكومة.']],
     ptsFr:[
       ['Des réunions régulières','Chaque département ministériel tient régulièrement les réunions du dialogue sectoriel avec les partenaires sociaux et recense les dossiers revendicatifs en suspens.'],
       ['Bilan 2026 et programme 2027','Préparer un bilan 2026 présentant les résultats, l’état des engagements antérieurs et les dossiers en suspens, ainsi qu’un programme de travail 2027 fixant les questions prioritaires et un calendrier pour les traiter.'],
       ['Des engagements écrits et datés','Consigner les résultats de chaque réunion et préciser les engagements convenus, leurs mesures d’exécution et leurs délais.'],
       ['Les mesures à impact financier','Toute mesure ayant un impact financier ou nécessitant une modification législative ou réglementaire exige une coordination préalable, dans la limite des moyens budgétaires disponibles.'],
       ['Le suivi','Chaque département désigne un interlocuteur institutionnel auprès du département chargé de l’emploi, qui remet tous les six mois un rapport de synthèse à la Cheffe du gouvernement.']],
     end:'لا يتضمن المنشور، حسب ما نشرته الصحافة، أي مكسب جديد، ولا يذكر قطاع التربية الوطنية بالاسم، لكنه موجه إلى كل القطاعات الوزارية، ومنها وزارة التربية الوطنية، ويطلب منها حوارا منتظما مع النقابات والتزامات مكتوبة بآجال محددة. وسيتابع المكتب الإقليمي تطبيقه في قطاع التعليم، وينشر كل جديد رسمي.',
     endFr:'Selon la presse, la circulaire n’apporte aucun acquis nouveau et ne cite pas nommément le secteur de l’éducation nationale ; mais elle s’adresse à tous les départements ministériels, dont le ministère de l’Éducation nationale, et leur demande un dialogue régulier avec les syndicats et des engagements écrits assortis de délais précis. Le bureau provincial suivra son application dans le secteur de l’enseignement et publiera toute nouveauté officielle.',
     src:['منشور رئيسة الحكومة بتاريخ 21 دجنبر 2026، كما نشرته الصحافة الوطنية (اليوم 24، أشكاين، العمق)','Circulaire de la Cheffe du gouvernement du 21 décembre 2026, telle que rapportée par la presse nationale (Alyaoum24, Achkayen, Al3omk)'],
     th:'assets/thumbs/الحوار القطاعي - ما الذي يطلبه منشور رئيسة الحكومة - مصغرة.jpg',
     img:'assets/news/الحوار القطاعي - ما الذي يطلبه منشور رئيسة الحكومة.jpg',
     cap:['الحوار القطاعي: التزامات مكتوبة بآجال','Dialogue sectoriel : des engagements écrits et datés']},
    {id:'n1224b',d:'2026-12-24',tag:['الحوار القطاعي','Dialogue sectoriel'],
     ar:'أساتذة المادة 85: اتفاق على «الوضعية الأفضل»، وتاريخ السريان ينتظر الإعلان الرسمي',
     fr:'Enseignants de l’article 85 : accord sur « la situation la plus favorable », la date d’effet reste à annoncer',
     sar:'جمع لقاءٌ يوم الثلاثاء 22 دجنبر 2026، بمقر مديرية الموارد البشرية بالرباط، النقابات التعليمية الأكثر تمثيلية بوفد من وزارة التربية الوطنية يرأسه مدير الموارد البشرية. وهذه خلاصة ما تأكد من مخرجاته حسب النقابات المشاركة، في انتظار بلاغ رسمي من الوزارة.',
     sfr:'Le mardi 22 décembre 2026, au siège de la Direction des ressources humaines à Rabat, les syndicats de l’enseignement les plus représentatifs ont rencontré une délégation du ministère de l’Éducation nationale conduite par le directeur des ressources humaines. Voici ce qui est confirmé de ses résultats selon les syndicats participants, en attendant un communiqué officiel du ministère.',
     pts:[
       ['أساتذة المادة 85','اتُّفق على اعتماد الوضعية الأفضل لفائدة الأساتذة المكلفين خارج إطارهم الأصلي، المستفيدين من التكوين الخاص المنصوص عليه في المادة 85 من النظام الأساسي.'],
       ['تاريخ السريان','لم تُعلن الوزارة بعدُ رسميا تاريخ سريان الوضعية الجديدة لكل فوج. سيتابع المكتب الإقليمي الملف وينشر التاريخ فور صدوره من مصدر رسمي.'],
       ['مناصب الإدارة التربوية','لا يزال الخلاف قائما حول إجراء حركة جهوية لمناصب الإدارة التربوية، وحول الإعفاءات التي طالت بعض المتصرفين التربويين.']],
     ptsFr:[
       ['Enseignants de l’article 85','Accord pour retenir la situation la plus favorable aux enseignants affectés hors de leur cadre d’origine, bénéficiaires de la formation spéciale prévue par l’article 85 du statut.'],
       ['Date d’effet','Le ministère n’a pas encore annoncé officiellement la date d’effet de la nouvelle situation pour chaque promotion. Le bureau provincial suit le dossier et publiera la date dès sa parution officielle.'],
       ['Postes de l’administration pédagogique','Le désaccord persiste sur l’organisation d’un mouvement régional pour les postes de l’administration pédagogique et sur les relèvements de fonctions de certains administrateurs pédagogiques.']],
     src:['النقابات التعليمية الأكثر تمثيلية، لقاء 22 دجنبر 2026 بمديرية الموارد البشرية','Syndicats de l’enseignement les plus représentatifs, réunion du 22 décembre 2026 à la Direction des ressources humaines'],
     th:'assets/thumbs/أساتذة المادة 85 - الوضعية الأفضل متفق عليها - مصغرة.jpg',
     img:'assets/news/أساتذة المادة 85 - الوضعية الأفضل متفق عليها.jpg',
     cap:['لقاء 22 دجنبر: ما الذي تقرر؟','Réunion du 22 décembre : ce qui est décidé']},
    {id:'n1224a',d:'2026-12-24',tag:['التقاعد','Retraite'],
     ar:'معاشات التقاعد: البرلمان يصادق على حد أدنى بـ1700 درهم و100% للأرامل ابتداء من فاتح يناير 2027',
     fr:'Pensions de retraite : le Parlement adopte un minimum de 1 700 DH et 100 % pour les veuves dès le 1er janvier 2027',
     sar:'صادق البرلمان بمجلسيه، بالإجماع، على ثلاثة مشاريع قوانين تُعدِّل أنظمة التقاعد، منها مشروع القانون 067.26 المتعلق بنظام المعاشات المدنية (الصندوق المغربي للتقاعد)، الذي يخضع له موظفو الدولة وموظفو الأكاديميات الجهوية للتربية والتكوين، ومنهم نساء ورجال التعليم: مجلس المستشارين يوم 15 دجنبر 2026، ثم مجلس النواب يوم 23 دجنبر 2026. وستُفعِّل هذه النصوص، بعد نشرها في الجريدة الرسمية، إجراءات قانون المالية 2027 التي صادق مجلس إدارة الصندوق المغربي للتقاعد على تنزيلها يوم 21 دجنبر 2026.',
     sfr:'Le Parlement a adopté à l’unanimité, dans ses deux Chambres, trois projets de loi modifiant les régimes de retraite, dont le projet de loi 067.26 relatif au régime des pensions civiles (Caisse marocaine des retraites), qui couvre les fonctionnaires de l’État et ceux des académies régionales d’éducation et de formation, dont les enseignantes et enseignants : la Chambre des conseillers le 15 décembre 2026, puis la Chambre des représentants le 23 décembre 2026. Après leur publication au Bulletin officiel, ces textes mettront en application les mesures de la loi de finances 2027 dont le Conseil d’administration de la Caisse marocaine des retraites a approuvé la mise en œuvre le 21 décembre 2026.',
     pts:[
       ['الحد الأدنى للمعاش','يُوحَّد في 1700 درهم شهريا ابتداء من فاتح يناير 2027، ثم يُرفع على مراحل حتى 3000 درهم. ويُشترط في نظام المعاشات المدنية خمس سنوات على الأقل من الخدمة الفعلية (مع استثناءات يحددها القانون).'],
       ['معاشات الأرامل','ترتفع حصة الأرملة من 50% إلى 100% من معاش الزوج المتوفى ابتداء من فاتح يناير 2027، حين تنفرد بالاستحقاق، أي حين لا يكون للمتوفى أبناء مستحقون لمعاش اليتامى. وحين ينقطع حق اليتيم تعود حصته إلى أمه المستحقة.'],
       ['من يشمله الإجراءان؟','المعاشات الجاري صرفها حاليا، والمعاشات التي ستُصفّى مستقبلا.'],
       ['ما الذي ينتظر الإعلان؟','نشر القوانين الثلاثة في الجريدة الرسمية، والجدول الزمني الرسمي لمراحل الرفع إلى 3000 درهم. سيتابع المكتب الإقليمي الموضوع وينشر كل جديد رسمي.']],
     ptsFr:[
       ['Pension minimale','Unifiée à 1 700 DH par mois à compter du 1er janvier 2027, puis relevée par étapes jusqu’à 3 000 DH. Le régime des pensions civiles exige au moins cinq ans de services effectifs (sauf exceptions prévues par la loi).'],
       ['Pensions de veuvage','La part de la veuve passe de 50 % à 100 % de la pension du conjoint décédé à compter du 1er janvier 2027, lorsqu’elle est seule ayant droit, c’est-à-dire en l’absence d’enfants ayant droit à une pension d’orphelin. Lorsque le droit d’un orphelin prend fin, sa part revient à sa mère ayant droit.'],
       ['Qui est concerné ?','Les pensions déjà servies et celles qui seront liquidées à l’avenir.'],
       ['Ce qui reste à annoncer','La publication des trois lois au Bulletin officiel et le calendrier officiel des étapes jusqu’à 3 000 DH. Le bureau provincial suivra le dossier et publiera toute nouveauté officielle.']],
     src:['مجلسا المستشارين والنواب (مشاريع القوانين 067.26 و069.26 و070.26، دجنبر 2026)، وبلاغ وزارة الاقتصاد والمالية حول اجتماع مجلس إدارة الصندوق المغربي للتقاعد (21 دجنبر 2026)','Chambre des conseillers et Chambre des représentants (projets de loi 067.26, 069.26 et 070.26, décembre 2026) ; communiqué du ministère de l’Économie et des Finances (21 décembre 2026)'],
     th:'assets/thumbs/معاشات التقاعد - ما الذي يتغير في 2027 - مصغرة.jpg',
     img:'assets/news/معاشات التقاعد - ما الذي يتغير في 2027.jpg',
     cap:['صادق البرلمان: 1700 درهم و100% للأرامل','Le Parlement adopte : 1 700 DH et 100 % pour les veuves']},
    {id:'n1223a',d:'2026-12-23',tag:['مؤسسة محمد السادس','Fondation Mohammed VI'],
     ar:'منحة «استحقاق» لأبنائكم: أجل جديد لإيداع شهادة التسجيل إلى غاية 15 يناير 2027',
     fr:'Bourse « Istihqaq » de vos enfants : dépôt du certificat d’inscription prolongé jusqu’au 15 janvier 2027',
     sar:'أعلنت مؤسسة محمد السادس للنهوض بالأعمال الاجتماعية للتربية والتكوين، يوم 22 دجنبر 2026، تمديد أجل إيداع شهادات التسجيل الخاصة بتجديد الاستفادة من منحة «استحقاق» إلى غاية 15 يناير 2027، بعدما كان محددا في 22 دجنبر 2026.',
     sfr:'La Fondation Mohammed VI de promotion des œuvres sociales de l’éducation-formation a annoncé, le 22 décembre 2026, la prolongation jusqu’au 15 janvier 2027 du délai de dépôt des certificats d’inscription pour le renouvellement de la bourse « Istihqaq », initialement fixé au 22 décembre 2026.',
     pts:[
       ['من المعنيون؟','أبناء المنخرطين المستفيدون من المنحة في الأفواج السابقة، المسجلون في السنة الثانية أو الثالثة من التعليم العالي، والذين لم يودعوا بعد شهادة التسجيل برسم السنة الجامعية 2026-2027.'],
       ['ما الذي يجب أن تتضمنه الشهادة؟','رمز مسار الطالب أو رقم بطاقته الوطنية للتعريف الإلكترونية، ومستوى الدراسة والسنة الجامعية.'],
       ['كيف يتم الإيداع؟','خطوتان إلزاميتان: إيداع الشهادة عبر المنصة الإلكترونية للمنح (bourse.fm6education.ma)، ثم إيداع نسختها الورقية أو إرسالها إلى أقرب وحدة إدارية جهوية للمؤسسة.'],
       ['ماذا لو لم تُستكمل الخطوتان؟','تُعلَّق المنحة، ولن يُقبل أي ملف بعد 15 يناير 2027.']],
     ptsFr:[
       ['Qui est concerné ?','Les enfants d’adhérents bénéficiaires de la bourse dans les promotions précédentes, inscrits en 2e ou 3e année de l’enseignement supérieur, qui n’ont pas encore déposé leur certificat d’inscription pour l’année universitaire 2026-2027.'],
       ['Que doit contenir le certificat ?','Le code Massar de l’étudiant ou le numéro de sa CNIE, ainsi que le niveau d’études et l’année universitaire.'],
       ['Comment déposer ?','Deux étapes obligatoires : déposer le certificat sur la plateforme électronique des bourses (bourse.fm6education.ma), puis remettre ou envoyer sa copie papier à la cellule régionale la plus proche.'],
       ['Et si les deux étapes ne sont pas faites ?','La bourse est suspendue, et aucun dossier ne sera accepté après le 15 janvier 2027.']],
     src:['بلاغ مؤسسة محمد السادس للنهوض بالأعمال الاجتماعية للتربية والتكوين (22 دجنبر 2026)','Communiqué de la Fondation Mohammed VI (22 décembre 2026)'],
     th:'assets/thumbs/منحة استحقاق - تمديد أجل شهادات التسجيل إلى 15 يناير 2027 - مصغرة.jpg',
     img:'assets/news/منحة استحقاق - تمديد أجل شهادات التسجيل إلى 15 يناير 2027.jpg',
     cap:['منحة «استحقاق»: آخر أجل 15 يناير 2027','Bourse « Istihqaq » : dernier délai le 15 janvier 2027']},
    
{id:'n1219a',d:'2026-12-19',tag:['مباريات','Concours'],
     ar:'مباراة الأساتذة المساعدين: الوزارة تعيد الاختبارات في 5 تخصصات بعد البحث في الشكايات',
     fr:'Concours des professeurs assistants : le ministère refait les épreuves dans 5 spécialités après enquête',
     sar:'أعلنت وزارة التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل، في بلاغ إخباري مؤرخ في 18 دجنبر 2026، إعادة إجراء مباراة توظيف الأساتذة المساعدين (دورة 2026) في خمسة تخصصات موزعة على ثلاثة مراكز، وذلك بعد بحث وتحرٍّ أُنجز إثر شكايات وتظلمات توصلت بها بشأن بعض النتائج.',
     sfr:'Le ministère de l’Éducation nationale, du Préscolaire, de la Formation professionnelle et de la Qualification a annoncé, dans un communiqué daté du 18 décembre 2026, que le concours de recrutement des professeurs assistants (session 2026) sera refait dans cinq spécialités réparties sur trois centres, après une enquête menée à la suite de plaintes et de recours concernant certains résultats.',
     pts:[
       ['لماذا تُعاد المباراة؟','بعد توصل الوزارة بشكايات وتظلمات حول بعض النتائج، أمر الوزير ببحث للتأكد من احترام الإجراءات والمساطر القانونية المنظمة للمباراة، وعلى ضوء خلاصاته تقرر إعادة الاختبارات.'],
       ['المركز الجهوي لمهن التربية والتكوين لبني ملال خنيفرة','ثلاثة تخصصات: علوم الاقتصاد والتدبير، القانون، والمعلوميات وديداكتيكها.'],
       ['المركز الجهوي لمهن التربية والتكوين لمراكش آسفي','تخصص التربية الإسلامية وديداكتيكها.'],
       ['مركز تكوين مفتشي التعليم','تخصص اللغة العربية وديداكتيكها.'],
       ['متى وأين؟','لم تُحدَّد بعد. ستعلن الوزارة تواريخ الاختبارات وأماكنها لاحقا عبر قنواتها الرسمية وقنوات المراكز الجهوية المعنية.'],
       ['وباقي التخصصات؟','لا يشملها قرار الإعادة كما ورد في البلاغ.']],
     ptsFr:[
       ['Pourquoi refaire le concours ?','Après des plaintes et recours sur certains résultats, le ministre a ordonné une enquête pour vérifier le respect des procédures légales du concours ; ses conclusions ont conduit à refaire les épreuves.'],
       ['CRMEF Béni Mellal-Khénifra','Trois spécialités : sciences économiques et gestion, droit, et informatique et sa didactique.'],
       ['CRMEF Marrakech-Safi','Éducation islamique et sa didactique.'],
       ['Centre de formation des inspecteurs de l’enseignement','Langue arabe et sa didactique.'],
       ['Quand et où ?','Pas encore fixé. Le ministère annoncera les dates et lieux via ses canaux officiels et ceux des CRMEF concernés.'],
       ['Et les autres spécialités ?','Elles ne sont pas concernées par la décision, selon le communiqué.']],
     doc:'docs/بلاغ وزارة التربية الوطنية بشأن إعادة إجراء بعض اختبارات مباراة الأساتذة المساعدين - 18 دجنبر 2026.pdf',
     src:['بلاغ إخباري لوزارة التربية الوطنية (18 دجنبر 2026)','Communiqué du ministère de l’Éducation nationale (18 décembre 2026)'],
     img:'assets/news/مباراة الأساتذة المساعدين - إعادة الاختبارات في 5 تخصصات.jpg',
     cap:['إعادة الاختبارات: 5 تخصصات في 3 مراكز','Épreuves à refaire : 5 spécialités, 3 centres']},
    {id:'n1218a',d:'2026-12-18',tag:['الحركة الانتقالية','Mouvement'],
     ar:'الانتقال لأسباب مرضية 2027: من يحق له الطلب، وما آخر أجل لإيداعه؟',
     fr:'Mutation pour raisons de santé 2027 : qui peut la demander et jusqu’à quand ?',
     sar:'وجّهت وزارة التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل، يوم 17 دجنبر 2026، المذكرة رقم 121X26 إلى مديري الأكاديميات الجهوية والمديرين الإقليميين، تنظم عملية دراسة طلبات الانتقال لأسباب مرضية. الهدف أن يتمكن الموظفون الذين يعانون، هم أو أحد أفراد أسرهم، من أمراض مستعصية أو مزمنة من تتبع العلاج قرب مراكز استشفائية متخصصة. هذه أهم النقاط والآجال.',
     sfr:'Le ministère de l’Éducation nationale, du Préscolaire, de la Formation professionnelle et de la Qualification a adressé le 17 décembre 2026 la note n° 121X26 aux directeurs des académies régionales et aux directeurs provinciaux. Elle organise l’étude des demandes de mutation pour raisons de santé, afin que les fonctionnaires atteints, eux ou un proche, d’une maladie grave ou chronique puissent suivre leur traitement près d’un centre hospitalier spécialisé. Voici l’essentiel et les délais.',
     pts:[
       ['من يحق له المشاركة؟','كل إطار يتوفر على ملف صحي مرفق بتقرير اللجنة الطبية الإقليمية أو الجهوية، يؤكد إصابته هو أو زوجه أو أحد أبنائه أو أحد والديه بمرض خطير أو مستعص أو مزمن، وضرورة تتبع العلاج بمركز استشفائي.'],
       ['كيف يُقدَّم الطلب؟','يملأ المترشح طلب المشاركة (النموذج مرفق بالمذكرة)، ويختار حتى 5 مديريات إقليمية تابعة للجهة التي يرغب في الانتقال إليها، حسب الأولوية، ثم يسلّمه مرفوقا بالملف الصحي، وبشهادة الكفالة إن كان المريض أحد الوالدين، إلى رئيس المؤسسة الذي يبدي رأيه ويحيله على المديرية الإقليمية.'],
       ['ما الآجال؟','إلى غاية متم يوم 20 يناير 2027: وصول الطلب إلى المديرية الإقليمية، بعد أن يبدي رئيس المؤسسة رأيه فيه، فسلّمه إليه قبل ذلك بوقت كاف. إلى غاية متم يوم 27 يناير 2027: إحالته من المديرية على الأكاديمية مع رأي المدير الإقليمي. إلى غاية متم يوم 3 فبراير 2027: إرسال الأكاديمية لائحة المعنيين وملفاتهم إلى مديرية الموارد البشرية بالوزارة، بعد رأي طبيب الأكاديمية.'],
       ['من يبت في الطلبات؟','تُعرض الملفات المستوفية للشروط على اللجنة الطبية التابعة لوزارة الصحة والحماية الاجتماعية، بعد استدعاء المعنيين للحضور شخصيا وفق جدولة تُحدَّد لاحقا.'],
       ['متى يلتحق المستفيدون بمقرات عملهم الجديدة؟','مع انطلاق الموسم الدراسي 2027-2028. أما الأطر المكلفة بمهام الإدارة التربوية، فاستفادتها مشروطة بتقديم طلب التخلي عن هذه المهام مباشرة بعد إعلان النتائج.']],
     ptsFr:[
       ['Qui peut participer ?','Tout fonctionnaire disposant d’un dossier médical accompagné du rapport de la commission médicale provinciale ou régionale, attestant que lui-même, son conjoint, l’un de ses enfants ou l’un de ses parents est atteint d’une maladie grave, incurable ou chronique, et que le traitement doit être suivi dans un centre hospitalier.'],
       ['Comment déposer la demande ?','Le candidat remplit le formulaire de participation (joint à la note), choisit, par ordre de priorité, jusqu’à 5 directions provinciales de la région souhaitée, puis le remet avec le dossier médical, et l’attestation de prise en charge s’il s’agit d’un parent, au chef d’établissement, qui donne son avis et le transmet à la direction provinciale.'],
       ['Quels délais ?','Jusqu’au 20 janvier 2027 inclus : arrivée à la direction provinciale, après l’avis du chef d’établissement, à qui il faut donc la remettre assez tôt. Jusqu’au 27 janvier 2027 inclus : transmission à l’académie avec l’avis du directeur provincial. Jusqu’au 3 février 2027 inclus : envoi par l’académie de la liste et des dossiers à la direction des ressources humaines du ministère, après avis du médecin de l’académie.'],
       ['Qui statue sur les demandes ?','Les dossiers recevables sont soumis à la commission médicale du ministère de la Santé et de la Protection sociale, après convocation des intéressés en personne selon un calendrier fixé ultérieurement.'],
       ['Quand rejoindre le nouveau poste ?','À la rentrée scolaire 2027-2028. Les cadres chargés de l’administration pédagogique ne bénéficient de la mutation qu’à condition de demander à être déchargés de ces fonctions dès l’annonce des résultats.']],
     end:'تشدد المذكرة على صحة المعلومات وعلى إرفاق الطلبات بالتقارير الصادرة عن مصالح وزارة الصحة والحماية الاجتماعية. والمكتب الإقليمي رهن إشارة نساء ورجال التعليم لمواكبة ملفاتهم.',endFr:'La note insiste sur l’exactitude des informations et sur les rapports des services du ministère de la Santé et de la Protection sociale. Le bureau provincial reste à la disposition des enseignantes et enseignants pour les accompagner.',
     doc:'docs/مذكرة وزارية 121X26 في شأن معالجة طلبات الانتقال لأسباب مرضية - 17 دجنبر 2026.pdf',
     docT:['المذكرة الرسمية ونموذج الطلب كما وجهتها الوزارة','La note officielle et le formulaire du ministère'],
     src:['مذكرة وزارة التربية الوطنية رقم 121X26 بتاريخ 17 دجنبر 2026','Note du ministère de l’Éducation nationale n° 121X26 du 17 décembre 2026'],
     img:'assets/news/الانتقال لأسباب مرضية - آجال 2027.jpg',
     cap:['آخر أجل لوصول الطلب إلى المديرية: 20 يناير 2027','Arrivée à la direction provinciale : au plus tard le 20 janvier 2027']},
    {id:'n1215a',d:'2026-12-15',tag:['حياة المدرسة','Vie scolaire'],
     ar:'تصوير التلاميذ في القسم: ما الذي تمنعه مذكرة الوزارة الجديدة وما الذي تسمح به؟',
     fr:'Filmer les élèves en classe : ce que la nouvelle note du ministère interdit et ce qu’elle permet',
     sar:'وجّه وزير التربية الوطنية محمد نبيل بنعبد الله، يوم 14 دجنبر 2026، المذكرة رقم 119X26 إلى مديري الأكاديميات الجهوية والمديرين الإقليميين، تشدد شروط تصوير التلميذات والتلاميذ ونشر صورهم وأصواتهم على مواقع التواصل الاجتماعي، بهدف حماية كرامتهم ومعطياتهم الشخصية. هذه أهم النقاط التي تهم نساء ورجال التعليم.',
     sfr:'Le ministre de l’Éducation nationale, Mohamed Nabil Benabdallah, a adressé le 14 décembre 2026 la note n° 119X26 aux directeurs des académies régionales et aux directeurs provinciaux. Elle encadre plus strictement le fait de filmer les élèves et de diffuser leur image ou leur voix sur les réseaux sociaux, afin de protéger leur dignité et leurs données personnelles. Voici l’essentiel pour les enseignantes et enseignants.',
     pts:[
       ['ما الممنوع؟','تصوير التلاميذ أو تسجيل أصواتهم من دون إذن الأمهات والآباء والأولياء، أو من دون ترخيص الإدارة التربوية: كلاهما ضروري. ويُمنع أيضا استعمال صورهم أو أصواتهم أو معطياتهم في محتوى تجاري أو إشهاري أو غير تربوي، أو بحثا عن المشاهدات والتفاعل.'],
       ['ما المسموح؟','يبقى الجو التفاعلي الإيجابي داخل القسم ممارسة تربوية مشروعة متى خدم أهدافا بيداغوجية. ويمكن تصوير الأنشطة التربوية والثقافية والرياضية والاحتفالية تحت إشراف الإدارة التربوية، مع الحصول على إذن المعنيين بالأمر.'],
       ['والهاتف أثناء العمل؟','تدعو المذكرة إلى عدم استعمال الهاتف أو أجهزة التسجيل أثناء أداء المهام لأغراض لا علاقة لها بالعمل التربوي أو الإداري.'],
       ['من يسهر على التطبيق؟','مديرو المؤسسات مطالبون بالتتبع وإشعار المصالح الإدارية المختصة إقليميا بكل حالة. أما اللقاءات التحسيسية لفائدة الأطر حول مخاطر التصوير والنشر غير المسؤول، فالدعوة إلى تنظيمها موجهة إلى الأكاديميات والمديريات الإقليمية.'],
       ['ما المرجع القانوني؟','تستند المذكرة إلى النظام الأساسي لموظفي الوزارة (المرسوم 2.24.140)، وميثاق التلميذ في النظام الداخلي للمؤسسات، والقانون 09.08 المتعلق بحماية المعطيات الشخصية.']],
     ptsFr:[
       ['Qu’est-ce qui est interdit ?','Filmer les élèves ou enregistrer leur voix sans l’accord des parents ou tuteurs, ou sans l’autorisation de l’administration : les deux sont nécessaires. Il est aussi interdit d’utiliser leur image, leur voix ou leurs données dans un contenu commercial, publicitaire ou non éducatif, ou pour chercher des vues.'],
       ['Qu’est-ce qui reste permis ?','Une ambiance de classe positive et interactive reste une pratique pédagogique légitime si elle sert des objectifs éducatifs. Les activités éducatives, culturelles, sportives et festives peuvent être filmées sous la supervision de l’administration, avec l’accord des personnes concernées.'],
       ['Et le téléphone pendant le travail ?','La note demande de ne pas utiliser le téléphone ou des appareils d’enregistrement pendant le service à des fins étrangères au travail éducatif ou administratif.'],
       ['Qui veille à l’application ?','Les directeurs d’établissement doivent suivre la situation, signaler tout cas aux services administratifs provinciaux compétents. Les séances de sensibilisation du personnel sont demandées aux académies et aux directions provinciales.'],
       ['Sur quelle base juridique ?','Le statut particulier des fonctionnaires du ministère (décret 2.24.140), la charte de l’élève dans le règlement intérieur et la loi 09.08 sur la protection des données personnelles.']],
     doc:'docs/مذكرة وزارية 119X26 في شأن حماية التلميذات والتلاميذ من الاستغلال الرقمي - 14 دجنبر 2026.pdf',
     docT:['المذكرة الرسمية كما وجهتها الوزارة','La note officielle du ministère'],
     src:['مذكرة وزير التربية الوطنية رقم 119X26 بتاريخ 14 دجنبر 2026','Note du ministre de l’Éducation nationale n° 119X26 du 14 décembre 2026'],
     img:'assets/news/تصوير التلاميذ في القسم - ممنوع ومسموح.jpg',
     cap:['الكاميرا في القسم: بإذن الأولياء وترخيص الإدارة ولأهداف تربوية فقط','La caméra en classe : accord des parents, autorisation de l’administration et fins éducatives']},
    {id:'n1212c',d:'2026-12-12',tag:['الزمن المدرسي','Temps scolaire'],
     ar:'السبت عطلة للأساتذة؟ الوزارة تفتح الباب، والقرار ينتظر خلاصات لجنة المناهج',
     fr:'Le samedi chômé pour les enseignants ? Le ministère ouvre la porte, la décision attend la commission des programmes',
     sar:'أبدت وزارة التربية الوطنية استعدادها لدراسة تحديد ساعات العمل واعتماد يوم السبت عطلة أسبوعية لنساء ورجال التعليم، استجابة لمطلب طالما رفعته النقابات التعليمية. جاء ذلك خلال اجتماع اللجنة العليا للحوار الاجتماعي القطاعي، المنعقد بالرباط يوم الجمعة 11 دجنبر 2026، بحضور النقابات التعليمية الأكثر تمثيلية.',
     sfr:'Le ministère de l’Éducation nationale s’est dit prêt à étudier la fixation des horaires de travail et l’adoption du samedi comme jour de repos hebdomadaire pour les enseignantes et enseignants, une revendication portée de longue date par les syndicats. Il l’a annoncé lors de la réunion de la haute commission du dialogue social sectoriel, tenue à Rabat le vendredi 11 décembre 2026 avec les syndicats les plus représentatifs.',
     pts:[
       ['ماذا قالت الوزارة بالضبط؟','أكدت في بلاغها الرسمي استعدادها لدراسة هذه المسألة، في إطار المقاربة التشاركية مع النقابات.'],
       ['متى يُحسم الأمر؟','بعد صدور خلاصات اللجنة الدائمة لتجديد المناهج والبرامج وملاءمتها. وحسب ما نقلته النقابات بعد اللقاء، يُنتظر أن تقدم هذه اللجنة تصورها للزمن الدراسي في أجل ثلاثة أشهر.'],
       ['هل أصبح السبت عطلة من الآن؟','لا. لا يوجد إلى حدود اليوم أي قرار نهائي، ويبقى العمل يوم السبت كما هو إلى أن يصدر قرار رسمي.'],
       ['على أي أساس سيُدرس الملف؟','ربطته الوزارة بأهداف الإصلاح البيداغوجي: تحسين الجودة، ومصلحة التلميذات والتلاميذ، والارتقاء بأدوار المدرسة المغربية.']],
     ptsFr:[
       ['Qu’a dit exactement le ministère ?','Dans son communiqué officiel, il se dit prêt à étudier cette question, dans le cadre de l’approche participative avec les syndicats.'],
       ['Quand sera-t-elle tranchée ?','Après les conclusions de la commission permanente de rénovation et d’adaptation des curricula et programmes. Selon les syndicats, cette commission devrait présenter sa vision du temps scolaire dans un délai de trois mois.'],
       ['Le samedi est-il déjà chômé ?','Non. Aucune décision définitive n’a été prise à ce jour : le samedi reste travaillé jusqu’à une décision officielle.'],
       ['Sur quelle base sera-t-elle étudiée ?','Le ministère la relie aux objectifs de la réforme pédagogique : la qualité, l’intérêt des élèves et le rôle de l’école marocaine.']],
     end:'يتابع المكتب الإقليمي هذا الملف، وسيوافيكم بكل جديد فور صدوره رسميا.',endFr:'Le bureau provincial suit ce dossier et vous informera dès toute annonce officielle.',
     rel:'k1211',
     doc:'docs/بلاغ وزارة التربية الوطنية حول اجتماع اللجنة العليا للحوار الاجتماعي القطاعي - 11 دجنبر 2026.pdf',
     src:['بلاغ وزارة التربية الوطنية (11 دجنبر 2026) وما تناقلته الصحافة','Communiqué du ministère de l’Éducation nationale (11 décembre 2026) et presse'],
     img:'assets/news/السبت عطلة للأساتذة - الوزارة تفتح الملف.jpg',
     cap:['السبت: يوم عمل اليوم… وعطلة قيد الدراسة','Le samedi : travaillé aujourd’hui, chômé à l’étude']},
    {id:'n1212b',d:'2026-12-12',tag:['بلاغ الوزارة','Communiqué du ministère'],
     ar:'500 درهم للتعليم الأولي و500 درهم تعويضا تكميليا و5000 درهم للمناطق النائية: هذا ما أعلنته الوزارة بعد لقاء 11 دجنبر',
     fr:'500 DH pour le préscolaire, 500 DH d’indemnité complémentaire, 5 000 DH pour les zones éloignées : ce qu’annonce le ministère après la réunion du 11 décembre',
     sar:'نشرت وزارة التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل بلاغا إخباريا عن اجتماع اللجنة العليا للحوار الاجتماعي القطاعي، الذي ترأسه الوزير محمد نبيل بنعبد الله، إلى جانب الوزير المنتدب كمال الهشومي، يوم الجمعة 11 دجنبر 2026 بالرباط، مع الكتاب العامين للنقابات التعليمية الخمس الأكثر تمثيلية، ومنها الجامعة الحرة للتعليم (UGTM). وهذه أبرز مخرجاته.',
     sfr:'Le ministère de l’Éducation nationale, du Préscolaire, de la Formation professionnelle et de la Qualification a publié un communiqué sur la réunion de la haute commission du dialogue social sectoriel, présidée par le ministre Mohamed Nabil Benabdallah, avec le ministre délégué Kamal Hachoumi, le vendredi 11 décembre 2026 à Rabat, avec les secrétaires généraux des cinq syndicats les plus représentatifs, dont la FAE (UGTM). En voici les principaux résultats.',
     pts:[
      ['التعليم الأولي: 500 درهم','زيادة شهرية صافية قدرها 500 درهم في أجور المربيات والمربين والمشرفات والمشرفين والمنسقات والمنسقين وأطر الإدارة بالتعليم الأولي، ابتداء من فاتح يناير 2027، عبر المبالغ التي تحولها الأكاديميات إلى المؤسسات الشريكة.'],
      ['تعويض تكميلي: 500 درهم','500 درهم شهريا ابتداء من فاتح يناير 2027 لأساتذة الابتدائي والإعدادي والمختصين التربويين والاجتماعيين ومتصرفي التربية الوطنية والمساعدين التربويين، تفعيلا لاتفاقي 10 و26 دجنبر 2023.'],
      ['المناطق الصعبة والنائية: 5000 درهم','منحة سنوية قدرها 5000 درهم ابتداء من فاتح يناير 2027، حسب المعايير المعتمدة مع النقابات، وتُحتسب ابتداء من الموسم الدراسي 2024/2025.'],
      ['الترقيات','الترقية حق مكتسب: الوزارة ستسرّع إنجاز الترقية بالاختيار برسم 2025 وتسوية وضعية المترقين، ثم تنجز ترقيات 2026 بالطريقة نفسها.'],
      ['الأساتذة المبرزون','التزام بإخراج النظام الأساسي الخاص بهذه الفئة وتفعيله في القريب العاجل.'],
      ['الدكاترة','مواصلة معالجة الدفعة المتفق عليها (1800 منصب على ثلاث دفعات: 600 و600 و600)، ودراسة وضعية العدد المتبقي حسب المناصب الملائمة لكفاءاتهم.'],
      ['النظام الأساسي','استئناف أشغال اللجنة التقنية لمعالجة النقاط العالقة في تنزيله، ودراسة تعديل بعض مواده.'],
      ['مؤسسات الريادة','تقييم موسع وشامل للمشروع بإشراك النقابات وكل أطر المنظومة والأسر والشركاء.'],
      ['ساعات العمل ويوم السبت','دراسة تحديد ساعات العمل واعتماد السبت يوم عطلة، بعد صدور خلاصات اللجنة الدائمة لتجديد المناهج والبرامج.'],
      ['الحوار الجهوي والإقليمي','تفعيل المذكرة الوزارية 103/17 الصادرة في 4 أكتوبر 2017، لمأسسة الحوار مع النقابات في الأكاديميات والمديريات الإقليمية.'],
      ['المجالس الإدارية','استعداد الوزارة لمشاركة النقابات في اجتماعات المجالس الإدارية.'],
      ['الانتخابات المهنية','حرص على تدبير شفاف ونزيه للانتخابات المهنية المقبلة.'],
      ['الحريات النقابية','اتخاذ التدابير اللازمة لمحو آثار العقوبات التأديبية المرتبطة بممارسة الحقوق النقابية.']],
     ptsFr:[
      ['Préscolaire : 500 DH','Hausse mensuelle nette de 500 DH des salaires des éducatrices et éducateurs, superviseurs, coordinateurs et cadres administratifs du préscolaire, dès le 1er janvier 2027, via les fonds versés par les académies aux associations partenaires.'],
      ['Indemnité complémentaire : 500 DH','500 DH par mois dès le 1er janvier 2027 pour les enseignants du primaire et du collège, les spécialistes pédagogiques et sociaux, les administrateurs de l’éducation nationale et les assistants pédagogiques, en application des accords des 10 et 26 décembre 2023.'],
      ['Zones difficiles et éloignées : 5 000 DH','Prime annuelle de 5 000 DH dès le 1er janvier 2027, selon des critères fixés avec les syndicats, calculée à partir de l’année scolaire 2024/2025.'],
      ['Promotions','La promotion est un droit acquis : le ministère accélère la promotion au choix 2025 et la régularisation des promus, puis celle de 2026 de la même façon.'],
      ['Professeurs agrégés','Engagement à publier et appliquer prochainement leur statut particulier.'],
      ['Docteurs','Poursuite du traitement du lot convenu (1 800 postes en trois tranches de 600), et étude de la situation des autres selon des postes adaptés à leurs compétences.'],
      ['Statut particulier','Reprise des travaux de la commission technique sur les points en suspens et étude de la modification de certains articles.'],
      ['Écoles pionnières','Évaluation large et complète du projet, avec les syndicats, l’ensemble des cadres, les familles et les partenaires.'],
      ['Horaires et samedi','Étude de la fixation des heures de travail et du samedi comme jour de repos, après les conclusions de la commission permanente des programmes.'],
      ['Dialogue régional et provincial','Application de la note ministérielle 103/17 du 4 octobre 2017 pour institutionnaliser le dialogue avec les syndicats dans les académies et les directions provinciales.'],
      ['Conseils d’administration','Le ministère est prêt à associer les syndicats aux réunions des conseils d’administration.'],
      ['Élections professionnelles','Engagement pour des élections professionnelles transparentes et intègres.'],
      ['Libertés syndicales','Mesures pour effacer les effets des sanctions disciplinaires liées à l’exercice des droits syndicaux.']],
     end:'قراءة المكتب الإقليمي لهذا اللقاء منشورة في بلاغه «مخرجات لقاء الجمعة 11 دجنبر 2026 مع وزير التربية الوطنية».',endFr:'La lecture de cette réunion par le bureau provincial figure dans son communiqué sur les résultats de la réunion du 11 décembre 2026.',
     rel:'k1211',
     doc:'docs/بلاغ وزارة التربية الوطنية حول اجتماع اللجنة العليا للحوار الاجتماعي القطاعي - 11 دجنبر 2026.pdf',
     src:['بلاغ إخباري لوزارة التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل','Communiqué du ministère de l’Éducation nationale'],
     img:'assets/news/بلاغ وزارة التربية الوطنية حول اجتماع اللجنة العليا للحوار الاجتماعي القطاعي - 11 دجنبر 2026.jpg',
     cap:['ثلاث زيادات تنطلق من فاتح يناير 2027','Trois hausses dès le 1er janvier 2027']},
    {id:'n1212a',d:'2026-12-12',tag:['الحوار القطاعي','Dialogue sectoriel'],
     ar:'يوسف علاكوش: لقاء 11 دجنبر محطة لتنفيذ الالتزامات وليس جولة تفاوض جديدة',
     fr:'Youssef Allakouch : la réunion du 11 décembre sert à tenir les engagements, pas à rouvrir les négociations',
     sar:'الكاتب العام للاتحاد العام للشغالين بالمغرب يوسف علاكوش يوضح: اللقاء الذي جمع النقابات التعليمية بوزير التربية الوطنية يوم الجمعة 11 دجنبر 2026 ليس جلسة تفاوض جديدة، بل موعد لتنفيذ ما سبق الاتفاق عليه في إطار الحوار القطاعي، وفي مقدمته الملفات المرتبطة بالنظام الأساسي.',
     sfr:'Le secrétaire général de l’UGTM, Youssef Allakouch, explique : la réunion des syndicats de l’enseignement avec le ministre de l’Éducation nationale, le vendredi 11 décembre 2026, n’est pas une nouvelle séance de négociation, mais un rendez-vous pour appliquer ce qui a déjà été convenu dans le dialogue sectoriel, à commencer par les dossiers liés au statut particulier.',
     video:'assets/videos/يوسف علاكوش - لقاء 11 دجنبر لتنفيذ الالتزامات.mp4',poster:'assets/videos/يوسف علاكوش - لقاء 11 دجنبر لتنفيذ الالتزامات.jpg',
     pts:[
      ['طبيعة اللقاء','اللجنة العليا للحوار القطاعي مطالبة بالحسم في القضايا العالقة المرتبطة بالنظام الأساسي، فالمطلوب اليوم هو الوفاء بالالتزامات لا إعادة التفاوض حولها.'],
      ['التعويض التكميلي','من أبرز الالتزامات المنتظر تنفيذها، ويهم أساتذة التعليم الابتدائي والثانوي الإعدادي وفئات أخرى معنية.'],
      ['تقليص ساعات العمل','مقتضى منصوص عليه في النظام الأساسي، ويجب أن يجد طريقه إلى التطبيق.'],
      ['العمل بالعالم القروي','التعويض عن العمل بالمناطق القروية اتفاق قائم ينتظر التنزيل.'],
      ['تعديل النظام الأساسي','مراجعة بعض مواده بما يشمل مختلف الهيئات، من هيئة التدريس إلى الإدارة التربوية وغيرها، إلى جانب ملفات فئوية عالقة، منها ملف الدكاترة.'],
      ['الإصلاح البيداغوجي','ينتظر الشركاء أن يعرض الوزير خارطة الطريق التي يعتزم اعتمادها والتدابير المواكبة لتنزيل الإصلاح، إضافة إلى قضايا إدارية تخص الأكاديميات والجهات.'],
      ['اتفاقا 10 و26 دجنبر','ملفات ما تزال تنتظر التفعيل، منها ملف ضحايا النظامين الأساسيين وفئات متضررة أخرى.'],
      ['الحوار الجهوي','إلى جانب الحوار القطاعي المركزي، يجب فتح حوار على مستوى الجهات والأقاليم، بتفعيل المذكرة التي تنص عليه.']],
     ptsFr:[
      ['Nature de la réunion','La haute commission du dialogue sectoriel doit trancher les questions en suspens liées au statut particulier : il s’agit de tenir les engagements, non de les renégocier.'],
      ['Indemnité complémentaire','L’un des principaux engagements attendus, au profit des enseignants du primaire, du secondaire collégial et d’autres catégories concernées.'],
      ['Réduction des heures de travail','Une disposition prévue par le statut particulier, qui doit être appliquée.'],
      ['Travail en milieu rural','L’indemnité pour le travail en zone rurale est un accord acquis qui attend sa mise en œuvre.'],
      ['Révision du statut','Modifier certains articles concernant l’ensemble des corps, du corps enseignant à l’administration pédagogique, ainsi que des dossiers catégoriels en suspens, dont celui des docteurs.'],
      ['Réforme pédagogique','Les partenaires attendent que le ministre présente sa feuille de route et les mesures d’accompagnement, ainsi que des questions administratives touchant les académies et les régions.'],
      ['Accords des 10 et 26 décembre','Des dossiers attendent encore leur application, dont celui des victimes des deux statuts et d’autres catégories lésées.'],
      ['Dialogue régional','En plus du dialogue sectoriel central, un dialogue doit s’ouvrir dans les régions et les provinces, en activant la note qui le prévoit.']],
     end:'مخرجات لقاء الجمعة 11 دجنبر منشورة في بلاغ المكتب ضمن قسم البلاغات.',endFr:'Les résultats de la réunion du 11 décembre sont publiés dans le communiqué du bureau (rubrique Communiqués).',
     src:['تصريح مصور ليوسف علاكوش نشرته صفحة «نافذة نساء ورجال التعليم» على Facebook','Déclaration filmée de Youssef Allakouch publiée par la page Facebook « نافذة نساء ورجال التعليم »'],
     img:'assets/news/يوسف علاكوش - لقاء 11 دجنبر لتنفيذ الالتزامات.jpg',
     cap:['شاهدوا التصريح كاملا (دقيقة و40 ثانية)','Regardez la déclaration (1 min 40)']},
    {id:'n1211a',d:'2026-12-11',tag:['التغطية الصحية','Couverture santé'],
     ar:'تأمينكم الصحي ينتقل إلى CNSS في فبراير 2027: ما الذي يتغير وما الذي يبقى؟',
     fr:'Votre assurance maladie passe à la CNSS en février 2027 : ce qui change et ce qui reste',
     sar:'ينتقل تدبير التأمين الإجباري الأساسي عن المرض الخاص بموظفي القطاع العام من الصندوق الوطني لمنظمات الاحتياط الاجتماعي (CNOPS) إلى الصندوق الوطني للضمان الاجتماعي (CNSS) ابتداءً من فاتح فبراير 2027، تطبيقًا للقانون رقم 54.23 المنشور بالجريدة الرسمية عدد 7478 بتاريخ 29 يناير 2026.',
     sfr:'La gestion de l’assurance maladie obligatoire de base des agents publics passe de la CNOPS à la CNSS à partir du 1er février 2027, en application de la loi n° 54.23 publiée au Bulletin officiel n° 7478 du 29 janvier 2026.',
     pts:[
      ['المعنيون','موظفو القطاع العام والمتقاعدون وذوو حقوقهم.'],
      ['الحقوق','تبقى الحقوق والتعويضات المكتسبة محفوظة، وتستمر التغطية الصحية وفق المقتضيات القانونية.'],
      ['الأرشيف والوثائق','تنتقل إلى CNSS، ابتداءً من فاتح فبراير 2027، أرشيفات CNOPS وجميع الوثائق الإدارية والمالية التي في حوزته. ويبقى تسجيل الموظف لدى الصندوق على عاتق الإدارة المشغِّلة، وعلى المؤمَّن التصريح بكل تغيير في وضعيته العائلية داخل أجل 30 يومًا.'],
      ['الملفات الجارية','يحلّ CNSS محل CNOPS في جميع حقوقه والتزاماته، بما فيها العقود والاتفاقيات التي لم تُسوَّ نهائيًا. أما مسطرة معالجة ملفات المرض المودعة قبل فاتح فبراير 2027 فلم تُعلَن بعد.'],
      ['سن الأبناء','يرتفع إلى 30 سنة للأبناء غير المتزوجين الذين يتابعون دراستهم العليا أو تكوينًا مهنيًا، وفق الشروط القانونية، وتستمر تغطية الأبناء في وضعية إعاقة دون تحديد للسن.'],
      ['التعاضديات','يحلّ CNSS محل CNOPS في الاتفاقيات المبرمة مع التعاضديات، وتستمر هذه الاتفاقيات لمدة يحددها مرسوم. ويحتفظ المؤمَّنون وذوو حقوقهم بخدمات التعاضديات القائمة في تاريخ الانتقال، في إطار نظام الثالث المؤدي، وفق اتفاقيات بين CNSS والتعاضديات.'],
      ['نسب التعويض','لا يعدّل القانون 54.23 نسب التعويض، فهي تُحدَّد بنص تنظيمي طبقًا للقانون 65.00. وصرّح الوزير الوصي (دجنبر 2025) بأن المشروع لا يمس سلة العلاجات ولا الخدمات ولا الاشتراكات.'],
      ['مستخدمو CNOPS','يُنقَلون إلى CNSS، مرسَّمين ومتدربين ومتعاقدين، دون أن تكون وضعيتهم الجديدة أقل فائدة من السابقة، ويبقون تابعين لأنظمة التأمين عن المرض والتقاعد التي كانوا منخرطين فيها.']],
     ptsFr:[
      ['Personnes concernées','Agents publics, retraités et leurs ayants droit.'],
      ['Droits','Les droits et remboursements acquis sont maintenus et la couverture continue selon la loi.'],
      ['Archives et documents','À partir du 1er février 2027, les archives de la CNOPS et tous les documents administratifs et financiers qu’elle détient sont transférés à la CNSS. L’immatriculation du fonctionnaire reste à la charge de l’administration employeur, et l’assuré doit déclarer tout changement de sa situation familiale dans un délai de 30 jours.'],
      ['Dossiers en cours','La CNSS succède à la CNOPS dans tous ses droits et obligations, y compris les contrats et conventions non définitivement réglés. La procédure de traitement des dossiers maladie déposés avant le 1er février 2027 n’a pas encore été annoncée.'],
      ['Âge des enfants','Relevé à 30 ans pour les enfants non mariés poursuivant des études supérieures ou une formation professionnelle, selon les conditions légales ; les enfants en situation de handicap restent couverts sans limite d’âge.'],
      ['Mutuelles','La CNSS remplace la CNOPS dans les conventions conclues avec les mutuelles, maintenues pour une durée fixée par décret. Les assurés et leurs ayants droit conservent les services des mutuelles existants à la date du transfert, en tiers payant, selon des conventions entre la CNSS et les mutuelles.'],
      ['Taux de remboursement','La loi 54.23 ne modifie pas les taux de remboursement, fixés par voie réglementaire en vertu de la loi 65.00. Le ministre de tutelle a déclaré (décembre 2025) que le projet ne touche ni au panier de soins, ni aux prestations, ni aux cotisations.'],
      ['Personnel de la CNOPS','Transféré à la CNSS (titulaires, stagiaires et contractuels), sans que sa nouvelle situation soit moins favorable, et maintenu dans ses régimes d’assurance maladie et de retraite.']],
     end:'للتفاصيل، يُرجى الرجوع إلى نص القانون 54.23 والنصوص التنظيمية الرسمية.',endFr:'Pour le détail, se référer au texte de la loi 54.23 et aux textes réglementaires officiels.',
     src:['القانون رقم 54.23 (الجريدة الرسمية عدد 7478)','Loi n° 54.23 (BO n° 7478)'],
     img:'assets/news/انتقال التأمين الإجباري عن المرض للموظفين من CNOPS إلى CNSS.jpg',
     cap:['من CNOPS إلى CNSS ابتداءً من فاتح فبراير 2027: ما الذي يتغير؟','De la CNOPS à la CNSS au 1er février 2027 : ce qui change']},
    {id:'n1211b',d:'2026-12-11',tag:['الأعمال الاجتماعية','Œuvres sociales'],
     ar:'سانلام تغادر ووفا للتأمين تتسلم التغطية التكميلية لمنخرطي مؤسسة محمد السادس في يناير 2027: ماذا عليكم أن تفعلوا؟',
     fr:'Sanlam s’en va, Wafa Assurance reprend la couverture complémentaire de la Fondation Mohammed VI en janvier 2027 : que faire ?',
     sar:'أعلنت مؤسسة محمد السادس للنهوض بالأعمال الاجتماعية للتربية والتكوين أن شركة وفا للتأمين (Wafa Assurance) ستتولى تدبير خدمة التغطية الصحية التكميلية (⁦AMC+⁩) لفائدة منخرطيها ابتداءً من فاتح يناير 2027، بدل شركة سانلام (Sanlam).',
     sfr:'La Fondation Mohammed VI de promotion des œuvres sociales de l’éducation-formation annonce que Wafa Assurance gérera la couverture médicale complémentaire (AMC+) de ses adhérents à partir du 1er janvier 2027, à la place de Sanlam.',
     pts:[
      ['التعويضات والخدمات','حسب بلاغ المؤسسة، لا يترتب عن تغيير الشركة أي تغيير في التعويضات والخدمات الصحية.'],
      ['المطلوب من المنخرطين','تحيين معطياتهم في «فضاء المنخرط» على البوابة الإلكترونية للمؤسسة، ويُفضَّل قبل 31 دجنبر 2026، ولا حاجة إلى أي انخراط جديد.'],
      ['المعنيون','كل منخرطي المؤسسة، ومنهم، إلى جانب نساء ورجال التعليم بالقطاع العمومي، فئات أخرى مؤهلة للانخراط، كالعاملين بمؤسسات التعليم الخصوصي وفق شروط الانخراط.']],
     ptsFr:[
      ['Remboursements et services','Selon le communiqué de la Fondation, le changement d’assureur ne modifie ni les remboursements ni les prestations.'],
      ['Ce que doivent faire les adhérents','Mettre à jour leurs données dans l’« Espace adhérent » du portail de la Fondation, de préférence avant le 31 décembre 2026, sans nouvelle adhésion.'],
      ['Personnes concernées','Tous les adhérents de la Fondation, y compris, outre les enseignants du public, d’autres catégories éligibles comme les personnels de l’enseignement privé, selon les conditions d’adhésion.']],
     end:'خطوات التحيين والوثائق المطلوبة في بلاغ المكتب الإقليمي بتاريخ 22 دجنبر 2026.',endFr:'Étapes et pièces demandées : voir le communiqué du bureau provincial du 22 décembre 2026.',rel:'b1222',
     src:['بلاغ مؤسسة محمد السادس للنهوض بالأعمال الاجتماعية للتربية والتكوين','Communiqué de la Fondation Mohammed VI'],
     img:'assets/news/وفا للتأمين تخلف سانلام في التغطية التكميلية.jpg',
     cap:['التغطية التكميلية ⁦AMC+⁩ مع وفا للتأمين ابتداء من 2027','La couverture AMC+ avec Wafa Assurance dès 2027']}
  ];
  window.FAE_NEWS=NEWS;
  (function(){
    window.faeOpenNews=function(id){var x=byN(id);if(x)openN(x)};
    var box=document.getElementById('nwGrid'),sec=document.getElementById('akhbar');if(!box||!sec)return;
    if(!NEWS.length){sec.hidden=true;return}
    function e2(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
    function fd(d){var p=(d||'').split('-');return p.length===3?p[2]+'.'+p[1]+'.'+p[0]:''}
    function fr(){return root.lang==='fr'}
    function T(x,k){return fr()&&x[k+'Fr']!=null?x[k+'Fr']:x[k]}
    function byN(id){return NEWS.filter(function(x){return x.id===id})[0]}
    var shown=1e9,leadBox=document.getElementById('nwLead');
    function render(){var f=fr();
      var html=NEWS.slice(0,shown).map(function(x,i){var pts=T(x,'pts')||[];
        return '<article class="nwc'+(i===0?' nw-lead':'')+'" id="akh-'+e2(x.id)+'">'+((x.th||x.img)?'<button type="button" class="nw-img'+(x.video?' nw-v':'')+'" data-akh="'+e2(x.id)+'" aria-label="'+e2(f?x.fr:x.ar)+'"><img loading="lazy" src="'+e2(faeTh(x,x.th||x.img))+'" alt="">'+(x.video?'<span class="nw-play" aria-hidden="true"></span><span class="nw-vl">'+(f?'Vidéo':'فيديو')+'</span>':'')+'</button>':'')
          +'<div class="nw-top"><span class="nw-tag">'+e2(x.tag[f?1:0])+'</span><span class="nw-d">'+fd(x.d)+'</span></div>'
          +'<h3>'+e2(f?x.fr:x.ar)+'</h3><p>'+e2(f?x.sfr:x.sar)+'</p>'
          +(pts.length?'<ul class="nw-pts">'+pts.slice(0,i===0?4:3).map(function(p){return '<li>'+e2(p[0])+'</li>'}).join('')+(pts.length>(i===0?4:3)?'<li class="nw-more">+'+(pts.length-(i===0?4:3))+'</li>':'')+'</ul>':'')
          +'<div class="act nw-f"><button type="button" class="btn btn-ink btn-sm" data-akh="'+e2(x.id)+'">'+(f?'Lire l’info':'اقرأ الخبر كاملا')+'</button>'
          +window.SHARE_HTML(x.id).replace(/data-doc="[^"]*"/g,'data-share="akh-'+e2(x.id)+'" data-title="'+e2(f?x.fr:x.ar)+'"')+'</div></article>'});
      if(leadBox){leadBox.innerHTML=html[0]||'';box.innerHTML=html.slice(1).join('')}else box.innerHTML=html.join('')}
    function openN(x){++vToken;var f=fr();vTitle.textContent=f?x.fr:x.ar;vDl.hidden=!x.doc;if(x.doc){vDl.href=x.doc;vDl.setAttribute('download',x.doc.split('/').pop())}
      var em=(document.querySelector('.brand img')||{}).src||'',pts=T(x,'pts')||[];
      vBody.innerHTML='<article class="rd nw-rd" dir="'+(f?'ltr':'rtl')+'" lang="'+(f?'fr':'ar')+'"><div class="rd-org">'+(em?'<img src="'+em+'" alt="">':'')+(f?'FAE · Taounate':'الجامعة الحرة للتعليم · تاونات')+'</div>'
        +'<span class="rd-pl">'+(f?'Actualités de l’éducation':'أخبار التعليم')+' · '+e2(x.tag[f?1:0])+' · '+fd(x.d)+'</span><h4>'+e2(f?x.fr:x.ar)+'</h4>'
        +(x.video?'<video class="rd-cover nw-vid" controls playsinline preload="none" poster="'+e2(x.poster||x.img||'')+'" src="'+e2(x.video)+'"></video>'+(x.cap?'<p class="nw-cap">'+e2(x.cap[f?1:0])+'</p>':''):x.img?'<img class="rd-cover" src="'+e2(faeTh(x,x.img))+'" alt="">'+(x.cap?'<p class="nw-cap">'+e2(x.cap[f?1:0])+'</p>':''):'')
        +'<p>'+e2(f?x.sfr:x.sar)+'</p>'+(pts.length?'<ol>'+pts.map(function(p,i){return '<li><b>'+(i+1)+'</b><div><h5>'+e2(p[0])+'</h5><p>'+e2(p[1])+'</p></div></li>'}).join('')+'</ol>':'')
        +(x.links?'<p class="nw-lk">'+x.links.map(function(l,i){return '<a class="btn '+(i?'btn-line':'btn-ink')+' btn-sm" href="'+e2(l[2])+'" target="_blank" rel="noopener">'+e2(l[f?1:0])+'</a>'}).join('')+'</p>':'')+(T(x,'end')?'<p class="nw-end">'+e2(T(x,'end'))+'</p>':'')+(x.src?'<p class="rd-note nw-src">'+(f?'Source : ':'المصدر: ')+e2(x.src[f?1:0])+(f?' (reformulé par la FAE Taounate)':' (بتصرف من المكتب الإقليمي)')+'</p>':'')+(x.rel?'<p class="nw-rel"><a class="btn btn-ink btn-sm" href="#doc-'+e2(x.rel)+'">'+(f?'Lire le communiqué du bureau':'اقرأ بلاغ المكتب الإقليمي')+'</a></p>':'')+(x.doc?'<h5 class="nw-doch">'+(x.docT?x.docT[f?1:0]:(f?'Le communiqué officiel du ministère':'البلاغ الرسمي كما نشرته الوزارة'))+'</h5><p class="nw-dl"><a class="btn btn-ink btn-sm" href="'+e2(x.doc)+'" download="'+e2(x.doc.split('/').pop())+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>'+(f?'Télécharger le document (PDF)':'تحميل الوثيقة PDF')+'</a></p><div class="nw-doc">'+(function(){var h='',n=PDF_PAGES[x.doc]||1,b=x.doc.replace(/^docs\//,'docs/pages/').replace(/\.pdf$/,'');for(var i=1;i<=n;i++)h+='<img class="v-img" loading="lazy" src="'+e2(b+' - صفحة '+i+'.jpg')+'" alt="'+(f?'Page ':'صفحة ')+i+'">';return h})()+'</div>':'')+'</article>';
      vBody.scrollTop=0;if(viewer.showModal&&!viewer.open)viewer.showModal();else viewer.setAttribute('open','');vTop();
      faeMore('akh-'+x.id);if(window.faeEv)faeEv('قراءة خبر/'+x.id)}
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-akh]');if(!b)return;var x=byN(b.dataset.akh);if(x){e.preventDefault();openN(x)}});
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.nw-rel a');if(!a)return;e.preventDefault();var id=a.getAttribute('href').slice(1);
      if(viewer.open)(viewer.faeCloseNow||viewer.close).call(viewer);try{history.pushState(null,'','#'+id)}catch(_){}
      var el=document.getElementById(id);if(el)el.scrollIntoView({block:'center'});setTimeout(function(){var b=el&&el.querySelector('[data-arcfile]');if(b)b.click()},250)});
    function fromHash(){var h=location.hash.slice(1);if(h.indexOf('akh-')!==0)return;var x=byN(h.slice(4));if(!x)return;
      setTimeout(function(){var el=document.getElementById(h);if(!el&&NEWS.indexOf(x)>=shown){shown=NEWS.indexOf(x)+1;render();el=document.getElementById(h)}if(el)el.scrollIntoView({block:'start'});openN(x)},80)}
    document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
    render();setTimeout(fromHash,40);window.addEventListener('hashchange',fromHash);
  })();
  /* ===== «الأكثر قراءة» (TREND), داخل قسم أخبار التعليم — 2026-12-12، طلب المستخدم =====
     ما يتداوله نساء ورجال التعليم من أخبار القطاع (من خارج الموقع)، لا المنشورات الأكثر نقرا في الموقع.
     {d:'YYYY-MM-DD', t:['عنوان قصير جذاب','Titre'], src:['المصدر','Source'], و واحد من: akh:'<id خبر في NEWS>' | h:'#قسم' | u:'https://رابط رسمي أو صحفي موثوق'}
     until:'YYYY-MM-DD' اختياري. كل عنصر يختفي وحده بعد 10 أيام من d (أو بعد until)، والشريط يختفي إن لم يبق شيء. 5 عناصر كحد أقصى، الأهم أولا.
     لا يُضاف عنصر إلا بموافقة المستخدم (يقترحه رصد الأخبار مرتين يوميا). */
  var TREND=[
    {d:'2026-12-31',until:'2027-01-14',akh:'n1231c',t:['مباراة مهنية بـ6000 منصب: الترشيح إلى غاية 14 يناير 2027','Concours professionnel, 6000 postes : candidatures jusqu’au 14 janvier 2027'],src:['إعلان الوزارة','Avis du ministère']},
    {d:'2026-12-29',akh:'n1229e',t:['ترقيات 2025 و2026 والتعليم الأولي: أجوبة الوزير يوم 29 دجنبر','Promotions 2025 et 2026, préscolaire : les réponses du ministre'],src:['مجلس المستشارين','Chambre des conseillers']},
    {d:'2026-12-29',until:'2026-12-31',akh:'n1229b',t:['رسائل مؤسسة محمد السادس لتحيين المعطيات: هل هي رسمية؟','SMS de la Fondation Mohammed VI : sont-ils authentiques ?'],src:['مؤسسة محمد السادس','Fondation Mohammed VI']},
    {d:'2026-12-29',until:'2027-01-10',akh:'n1229c',t:['جائزة أستاذ(ة) السنة: الترشيح إلى غاية 10 يناير 2027','Prix de l’Enseignant(e) de l’année : candidatures jusqu’au 10 janvier 2027'],src:['نظام الجائزة','Règlement du prix']},
    {d:'2026-12-23',akh:'n1223a',t:['منحة «استحقاق»: أجل جديد إلى 15 يناير 2027','Bourse « Istihqaq » : nouveau délai au 15 janvier 2027'],src:['مؤسسة محمد السادس','Fondation Mohammed VI']},
    {d:'2026-12-19',akh:'n1219a',t:['مباراة الأساتذة المساعدين: إعادة الاختبارات في 5 تخصصات','Professeurs assistants : épreuves refaites dans 5 spécialités'],src:['بلاغ الوزارة','Communiqué du ministère']},
    {d:'2026-12-15',akh:'n1215a',t:['تصوير التلاميذ في القسم: ما الذي تمنعه المذكرة الجديدة؟','Filmer les élèves : ce que la nouvelle note interdit'],src:['مذكرة الوزير','Note du ministre']},
    {d:'2026-12-12',akh:'n1212c',t:['السبت عطلة للأساتذة؟ الوزارة مستعدة لدراسة الملف','Samedi chômé ? Le ministère prêt à étudier la question'],src:['وزارة التربية الوطنية','Ministère de l’Éducation nationale']},
    {d:'2026-12-12',akh:'n1212b',t:['زيادات 500 و5000 درهم: ما أعلنته الوزارة بعد لقاء 11 دجنبر','Hausses de 500 et 5 000 DH : ce qu’annonce le ministère'],src:['بلاغ الوزارة','Communiqué du ministère']},
    {d:'2026-12-12',akh:'n1212a',t:['علاكوش: لقاء 11 دجنبر لتنفيذ الالتزامات لا لتفاوض جديد','Allakouch : le 11 décembre, tenir les engagements'],src:['تصريح مصور','Déclaration filmée']},
    {d:'2026-12-11',akh:'n1211a',t:['التأمين الصحي للموظفين ينتقل إلى CNSS في فبراير 2027','L’AMO des fonctionnaires passe à la CNSS en février 2027'],src:['القانون 54.23','Loi 54.23']},
  ];
  (function(){
    var box=document.getElementById('nwTrend'),ol=document.getElementById('nwtList');if(!box||!ol)return;
    function e2(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
    function day(d){return new Date(d+'T23:59:59')}
    function render(){var f=root.lang==='fr',now=new Date();
      var L=TREND.filter(function(x){var end=x.until?day(x.until):new Date(day(x.d).getTime()+10*864e5);return now<=end&&(!x.akh||(window.FAE_NEWS||[]).some(function(n){return n.id===x.akh}))}).slice(0,5);
      box.hidden=!L.length;if(!L.length)return;
      ol.innerHTML=L.map(function(x,i){var href=x.akh?'#akh-'+x.akh:(x.h||x.u),ext=!x.akh&&!x.h,p=x.d.split('-');
        return '<li><a href="'+e2(href)+'"'+(x.akh?' data-akh="'+e2(x.akh)+'"':'')+(ext?' target="_blank" rel="noopener"':'')+'><span class="nwt-n">'+(i+1)+'</span><span class="nwt-t"><b>'+e2(x.t[f?1:0])+'</b><small>'+e2(x.src[f?1:0])+' · '+p[2]+'.'+p[1]+'</small></span></a></li>'}).join('')}
    document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setTimeout(render,0)})});
    ol.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&window.faeEv)faeEv('الأكثر قراءة/'+(a.dataset.akh||a.getAttribute('href')))});
    render();
  })();
  /* ===== «أين وصل الملف؟» (DOSS), 2026-12-30، طلب المستخدم =====
     كل ملف 4 مراحل: [العربية، الفرنسية، تاريخ أو حالة، بالفرنسية، 'k' تمّت | 'w' ننتظرها الآن | '' لاحقا]. مرحلة 'w' واحدة فقط لكل ملف.
     now: جملة واحدة عما ننتظره. posts: منشوراتنا التي تسند المراحل (يظهر الملف داخلها أيضا، والأول هو رابط «اقرأ»). tools/build-posts.py يقرأ نفس البيانات.
     لا تتغير مرحلة إلا بنص رسمي أو منشور لنا، وبموافقة المستخدم. DOSS_UP = آخر يوم رُوجعت فيه كل الملفات: بعد 21 يوما بلا مراجعة يختفي القسم وحده. */
  var DOSS_UP='2026-12-30';
  var DOSS=[
    {id:'takmili',t:['التعويض التكميلي: 500 درهم في الشهر','Indemnité complémentaire : 500 DH par mois'],posts:['akh-n1212b','u1218','k1211'],
     s:[['إعلان الوزارة','Annonce du ministère','11 دجنبر 2026','11 déc. 2026','k'],['إعداد مشروع المرسوم','Projet de décret préparé','18 دجنبر 2026','18 déc. 2026','k'],['صدور المرسوم','Publication du décret','ننتظره','attendue','w'],['الصرف','Versement','','','']],
     now:['أعلنت الوزارة أن التعويض يسري ابتداء من فاتح يناير 2027. وننتظر صدور المرسوم بالجريدة الرسمية.','Le ministère a annoncé un effet au 1er janvier 2027. Nous attendons la publication du décret au Bulletin officiel.']},
    {id:'naiya',t:['المناطق النائية والصعبة: 5000 درهم في السنة','Zones reculées et difficiles : 5 000 DH par an'],posts:['k1213','akh-n1212b','u1218'],
     s:[['إعلان الوزارة','Annonce du ministère','11 دجنبر 2026','11 déc. 2026','k'],['تحديد المعايير','Critères fixés','دجنبر 2026','décembre 2026','k'],['صدور القرار المشترك','Arrêté conjoint','ننتظره','attendu','w'],['الصرف','Versement','','','']],
     now:['لائحة المؤسسات المعنية تُضبط بقرار مشترك بين وزارتي التربية الوطنية والاقتصاد والمالية. وننتظر صدور هذا القرار.','La liste des établissements sera fixée par un arrêté conjoint des ministères de l’Éducation nationale et des Finances, que nous attendons.']},
    {id:'taraqi',t:['ترقيات 2025 و2026','Promotions 2025 et 2026'],posts:['akh-n1229e','akh-n1212b'],
     s:[['التزام الوزارة','Engagement du ministère','11 دجنبر 2026','11 déc. 2026','k'],['تأكيد الوزير بمجلس المستشارين','Confirmation du ministre','29 دجنبر 2026','29 déc. 2026','k'],['نتائج الترقية بالاختيار 2025','Résultats au choix 2025','ننتظرها','attendus','w'],['ترقيات 2026','Promotions 2026','','','']],
     now:['حددت المذكرة 062X26 يوم 18 دجنبر 2026 آخر أجل لتوصل الوزارة بلوائح المترشحين للترقية بالاختيار برسم 2025. ولم تُنشر النتائج بعد، ولم يُعلَن موعدها.','La note 062X26 fixait au 18 décembre 2026 la date limite de transmission au ministère des listes des candidats à la promotion au choix 2025. Les résultats ne sont pas encore publiés et leur date n’est pas annoncée.']},
    {id:'mubarrizun',t:['النظام الأساسي للأساتذة المبرزين','Statut des professeurs agrégés'],posts:['u1218','akh-n1229e','u1207','akh-n1230a'],
     s:[['تحديد الكلفة المالية','Coût financier établi','7 دجنبر 2026','7 déc. 2026','k'],['التزام الوزير بمجلس المستشارين','Engagement du ministre','29 دجنبر 2026','29 déc. 2026','k'],['اجتماع مع الوظيفة العمومية','Réunion avec la Fonction publique','4 يناير 2027','4 janv. 2027','w'],['صدور النظام الأساسي','Publication du statut','','','']],
     now:['يُرتقب أن تجتمع الوزارة مع الوظيفة العمومية يوم 4 يناير 2027 حول مشروع هذا النظام.','Une réunion du ministère avec la Fonction publique sur ce projet est prévue le 4 janvier 2027.']},
    {id:'maach',t:['الحد الأدنى للمعاش ومعاش الأرامل','Pension minimale et pension des veuves'],posts:['akh-n1224a'],
     s:[['مصادقة مجلس المستشارين','Vote des conseillers','15 دجنبر 2026','15 déc. 2026','k'],['مصادقة مجلس النواب','Vote des représentants','23 دجنبر 2026','23 déc. 2026','k'],['النشر بالجريدة الرسمية','Bulletin officiel','ننتظره','attendu','w'],['بدء التطبيق','Entrée en application','فاتح يناير 2027','1er janv. 2027','']],
     now:['ننتظر نشر القوانين بالجريدة الرسمية، والجدول الرسمي لمراحل رفع الحد الأدنى إلى 3000 درهم.','Nous attendons la publication des lois au Bulletin officiel et le calendrier officiel du relèvement à 3 000 DH.']},
    {id:'cnss',t:['التأمين الصحي: من CNOPS إلى CNSS','Assurance maladie : de la CNOPS à la CNSS'],posts:['akh-n1211a'],
     s:[['صدور القانون 54.23','Loi 54.23 promulguée','22 يناير 2026','22 janv. 2026','k'],['النشر بالجريدة الرسمية','Bulletin officiel','29 يناير 2026','29 janv. 2026','k'],['مساطر الملفات','Procédures des dossiers','ننتظرها','attendues','w'],['بدء التطبيق','Entrée en vigueur','فاتح فبراير 2027','1er févr. 2027','']],
     now:['لم تُعلَن بعد مسطرة معالجة ملفات المرض المودعة قبل فاتح فبراير 2027.','La procédure des dossiers déposés avant le 1er février 2027 n’est pas encore annoncée.']}
  ];
  window.FAE_DOSS=DOSS;
  (function(){
    if(!DOSS.length||Date.now()-new Date(DOSS_UP+'T12:00:00').getTime()>21*864e5)return;
    var AM=['يناير','فبراير','مارس','أبريل','ماي','يونيو','يوليوز','غشت','شتنبر','أكتوبر','نونبر','دجنبر'],FM=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
    function f(){return root.lang==='fr'?1:0}
    function up(){var p=DOSS_UP.split('-');return +p[2]+' '+(f()?FM:AM)[p[1]-1]+' '+p[0]}
    function row(x,open,me){var i=f(),w=x.s.filter(function(s){return s[4]==='w'})[0];
      return '<details'+(open?' open':'')+'><summary><span><b>'+esc(x.t[i])+'</b><small>'+(i?'En attente : ':'ننتظر: ')+esc(w[i])+'</small></span><span class="dos-n" aria-hidden="true">'+x.s.map(function(s){return '<i class="'+s[4]+'"></i>'}).join('')+'</span></summary>'
        +'<ol class="dos-s">'+x.s.map(function(s){return '<li class="'+s[4]+'">'+esc(s[i])+(s[2]?'<small>'+esc(s[2+i])+'</small>':'')+'</li>'}).join('')+'</ol><p class="dos-w">'+esc(x.now[i])+'</p>'
        +(me?'':'<p class="dos-l">'+x.posts.slice(0,2).map(function(id,k){var o=DOCS.filter(function(d){return d.id===id})[0];return '<a href="#'+(o?'doc-':'')+id+'" '+(o?'data-arcfile="'+esc(o.file)+'" data-title="'+esc(o.ar)+'"':'data-akh="'+id.slice(4)+'"')+'>'+(k?(i?'Autre publication liée':'منشور آخر مرتبط'):(i?'Lire la publication':'اقرأ المنشور'))+'</a>'}).join('')+'</p>')+'</details>'}
    function box(html,head,small){var d=document.createElement('div');d.className='dos';d.dir=f()?'ltr':'rtl';d.innerHTML='<div class="dos-h"><b>'+head+'</b><small>'+small+'</small></div>'+html;vBody.appendChild(d)}
    window.faeDoss=function(id){var L=DOSS.filter(function(x){return x.posts.indexOf(id)>=0});if(!L.length)return;
      box(L.map(function(x){return row(x,L.length===1,1)}).join(''),f()?(L.length>1?'Où en sont ces dossiers ?':'Où en est ce dossier ?'):(L.length>1?'أين وصلت هذه الملفات؟':'أين وصل هذا الملف؟'),(f()?'Mis à jour le ':'آخر تحيين: ')+up())};
    function openAll(){++vToken;vTitle.textContent=f()?'Où en est le dossier ?':'أين وصل الملف؟';vDl.hidden=true;var sh=document.getElementById('vSh');if(sh)sh.hidden=true;vBody.innerHTML='';
      box(DOSS.map(function(x,i){return row(x,i===0)}).join(''),f()?'Ce qui est fait, ce que nous attendons':'ما تمّ، وما ننتظره',(f()?'Mis à jour le ':'آخر تحيين: ')+up()+(f()?'. Une étape ne change qu’avec un texte officiel ou une annonce vérifiée.':'. لا تتغير أي مرحلة إلا بنص رسمي أو إعلان تحققنا منه.'));
      if(viewer.showModal&&!viewer.open)viewer.showModal();else viewer.setAttribute('open','');vTop();if(window.faeEv)faeEv('أين وصل الملف')}
    /* one open at a time; links to posts open in place (data-arcfile / data-akh) */
    vBody.addEventListener('toggle',function(e){var d=e.target;if(!d.open||!d.closest('.dos'))return;d.parentNode.querySelectorAll('details[open]').forEach(function(o){if(o!==d)o.open=false})},true);
    var bar=document.getElementById('malaffat');if(!bar)return;
    function label(){document.getElementById('dosbS').textContent=f()?DOSS.length+' dossiers suivis étape par étape · mis à jour le '+up():DOSS.length+' ملفات نتابعها مرحلة بمرحلة · آخر تحيين: '+up()}
    label();bar.hidden=false;bar.addEventListener('click',openAll);
    document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setTimeout(label,0)})});
    function hash(){if(location.hash==='#malaffat')setTimeout(function(){bar.scrollIntoView({block:'center'});openAll()},80)}
    setTimeout(hash,40);window.addEventListener('hashchange',hash);
  })();
  /* ===== ألبومات الأنشطة: لإضافة نشاط جديد أضف عنصرا هنا + بطاقة في #newsGrid (data-gal="المعرّف") ===== */
  /* activity report images (designed infographic) */
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-repimg]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();++vToken;var fd=root.lang==='fr'&&DOCS.filter(function(d){return d.file===b.dataset.reppdf})[0],fh=root.lang==='fr'&&b.closest('.card')&&b.closest('.card').querySelector('h3 .fr');vTitle.textContent=fd?fd.fr:fh?fh.textContent:b.dataset.reptitle;vDl.hidden=false;var dlf=b.dataset.reppdf||b.dataset.repimg;vDl.href=dlf;vDl.setAttribute('download',dlf.split('/').pop());vBody.innerHTML='<img class="v-img" src="'+b.dataset.repimg+'" alt="'+esc(b.dataset.reptitle)+'">';vBody.scrollTop=0;if(viewer.showModal&&!viewer.open)viewer.showModal();else viewer.setAttribute('open','');vTop()},true);
  var GALLERIES={
    r1209:{ar:'لقاء تنظيمي للجنة الجهوية للجامعة الحرة للتعليم بصفرو · 09/12/2026',fr:'Réunion de la commission régionale de la FAE à Sefrou · 09/12/2026',files:['assets/activities/لقاء-اللجنة-الجهوية-صفرو-2026-12-09.jpg','assets/activities/لقاء-اللجنة-الجهوية-صفرو-2026-12-09-2.jpg']},
    g1115:{ar:'تجديد المكتب المحلي للجامعة الحرة للتعليم بغفساي · 15/11/2026',fr:'Renouvellement du bureau local de la FAE à Ghafsai · 15/11/2026',dir:'assets/activities/تجديد-المكتب-المحلي-غفساي-2026-11-15-',n:3},
    el261206:{ar:'انتخاب أعضاء المكتب المحلي للجامعة الحرة للتعليم · 06/12/2026',fr:'Élection des membres du bureau local de la FAE · 06/12/2026',dir:'assets/activities/انتخاب-المكتب-المحلي-2026-12-06-',n:7}
  };
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-gal]');if(!b)return;var g=GALLERIES[b.dataset.gal];if(!g)return;e.preventDefault();
    ++vToken;var fr=root.lang==='fr';vTitle.textContent=fr?g.fr:g.ar;vDl.hidden=true;var fl=g.files||[];if(!g.files)for(var i=1;i<=g.n;i++)fl.push(g.dir+i+'.jpg');var h='';fl.forEach(function(f){h+='<a href="'+f+'" target="_blank" rel="noopener"><img loading="lazy" src="'+f+'" alt=""></a>'});
    vBody.innerHTML='<div class="gal-grid">'+h+'</div>';vBody.scrollTop=0;if(viewer.showModal&&!viewer.open)viewer.showModal();else viewer.setAttribute('open','');vTop()});
  function closeDoc(){vToken++;if(viewer.close)viewer.close();else viewer.removeAttribute('open')}
  document.getElementById('vClose').addEventListener('click',closeDoc);
  /* ===== Pinch-zoom inside the viewer (طلب المستخدم 2026-12-11): two fingers zoom the document itself, not the whole page/tab.
     The zoom is CSS zoom on the viewer's children (--vz), so the zoomed pages scroll natively in every direction with one finger.
     Double tap toggles 1x / 2.5x; Ctrl + wheel (computer) zooms too. Reset whenever the viewer closes or shows other content. */
  (function(){
    if(!(window.CSS&&CSS.supports&&CSS.supports('zoom','2')))return;
    root.classList.add('vzok');
    var z=1,MIN=1,MAX=5,pinch=null,raf=0,lastTap=0,tx=0,ty=0;
    function apply(nz,cx,cy){ /* cx,cy = point in vBody's client box that should stay under the fingers */
      nz=Math.max(MIN,Math.min(MAX,nz));if(Math.abs(nz-z)<.001)return;
      if(z<=1.001&&nz>1.001)fix(true);else if(nz<=1.001)fix(false);
      var r=vBody.getBoundingClientRect();cx=cx==null?r.width/2:cx;cy=cy==null?r.height/2:cy;
      var px=(vBody.scrollLeft+cx)/z,py=(vBody.scrollTop+cy)/z;
      z=nz;vBody.style.setProperty('--vz',String(z));vBody.classList.toggle('zm',z>1.001);
      vBody.scrollLeft=px*z-cx;vBody.scrollTop=py*z-cy}
    /* children sized in % (news/article reader, slides carousel) would stay as wide as the viewer when zoomed, so only their text grew and the
       attached pages even shrank: freeze each child's 1x width in px first, then CSS zoom scales the whole thing like a page image (2026-12-12) */
    function fix(on){[].forEach.call(vBody.children,function(c){if(on){c.style.setProperty('--w0',c.getBoundingClientRect().width+'px')}else c.style.removeProperty('--w0')})}
    function reset(){fix(false);z=1;pinch=null;vBody.style.removeProperty('--vz');vBody.classList.remove('zm');vBody.scrollLeft=0}
    function d2(t){var a=t[0],b=t[1];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
    function mid(t){var r=vBody.getBoundingClientRect();return{x:(t[0].clientX+t[1].clientX)/2-r.left,y:(t[0].clientY+t[1].clientY)/2-r.top}}
    vBody.addEventListener('touchstart',function(e){
      if(e.touches.length===2){pinch={d:d2(e.touches),z:z};e.preventDefault();return}
      if(e.touches.length===1){tx=e.touches[0].clientX;ty=e.touches[0].clientY}
    },{passive:false});
    vBody.addEventListener('touchmove',function(e){
      if(!pinch||e.touches.length!==2)return;e.preventDefault();
      var t=e.touches,nz=pinch.z*d2(t)/pinch.d,m=mid(t);
      if(raf)cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){raf=0;apply(nz,m.x,m.y)});
    },{passive:false});
    vBody.addEventListener('touchend',function(e){
      if(pinch){if(e.touches.length<2)pinch=null;lastTap=0;return}
      if(e.touches.length||e.changedTouches.length!==1)return;
      var c=e.changedTouches[0];if(Math.hypot(c.clientX-tx,c.clientY-ty)>12){lastTap=0;return}
      var now=Date.now();
      if(now-lastTap<300){lastTap=0;e.preventDefault();var r=vBody.getBoundingClientRect();apply(z>1.05?1:2.5,c.clientX-r.left,c.clientY-r.top)}
      else lastTap=now;
    },{passive:false});
    /* iOS Safari: its own page pinch fires gesture events; keep it inside the viewer */
    ['gesturestart','gesturechange'].forEach(function(n){vBody.addEventListener(n,function(e){e.preventDefault()},{passive:false})});
    vBody.addEventListener('wheel',function(e){
      if(!e.ctrlKey)return;e.preventDefault();var r=vBody.getBoundingClientRect();
      apply(z*Math.exp(-e.deltaY/300),e.clientX-r.left,e.clientY-r.top)},{passive:false});
    /* visible buttons and keyboard (+ − 0) */
    var bar=document.getElementById('vZoom'),pct=bar.querySelector('.vz-pct'),bm=bar.querySelector('[data-vz="-1"]'),bp=bar.querySelector('[data-vz="1"]');
    function show(){pct.textContent=Math.round(z*100)+'%';bm.disabled=z<=MIN+.001;bp.disabled=z>=MAX-.001}
    var STEPS=[1,1.25,1.5,2,2.5,3,4,5];
    function step(dir){var nz=z;if(dir>0){for(var i=0;i<STEPS.length;i++)if(STEPS[i]>z+.01){nz=STEPS[i];break}}else{nz=MIN;for(var j=STEPS.length-1;j>=0;j--)if(STEPS[j]<z-.01){nz=STEPS[j];break}}apply(nz)}
    bar.addEventListener('click',function(e){var b=e.target.closest('[data-vz]');if(!b)return;var d=+b.dataset.vz;if(d===0)apply(1);else step(d)});
    document.addEventListener('keydown',function(e){if(!viewer.open||e.ctrlKey||e.metaKey||e.altKey)return;var t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;
      if(e.key==='+'||e.key==='='){e.preventDefault();step(1)}else if(e.key==='-'||e.key==='_'){e.preventDefault();step(-1)}else if(e.key==='0'){e.preventDefault();apply(1)}});
    var _apply=apply;apply=function(nz,cx,cy){_apply(nz,cx,cy);show()};
    var _reset=reset;reset=function(){_reset();show()};
    bar.hidden=false;show();
    viewer.addEventListener('close',function(){reset()});
    new MutationObserver(function(){reset()}).observe(vBody,{childList:true});
    window.faeVzReset=function(){reset()};
  })();
  viewer.addEventListener('click',function(e){if(e.target===viewer)closeDoc()});
  /* «الوثائق المطلوبة»: قائمة تحقق في العارض (DQR قرب DOCSG) */
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-dqr]');if(!b||typeof DQR==='undefined')return;var x=DQR[b.dataset.dqr];if(!x)return;e.preventDefault();
    var fr=root.lang==='fr',d=DOCSG.filter(function(z){return z.file===b.dataset.dqr})[0],org=ORGS.filter(function(o){return o[0]===d.o})[0],t=fr?d.fr:d.ar,em=(document.querySelector('.brand img')||{}).src,h='',open=false;
    (fr?x.fr:x.ar).forEach(function(s){var c=s.charAt(0);if(c==='#'){if(open)h+='</ul>';open=false;h+='<h5 class="dqr-h">'+esc(s.slice(1))+'</h5>'}else if(c==='!'){if(open)h+='</ul>';open=false;h+='<p class="dqr-n">'+esc(s.slice(1))+'</p>'}else{if(!open)h+='<ul class="dqr-l">';open=true;h+='<li><label><input type="checkbox"><span>'+esc(s)+'</span></label></li>'}});if(open)h+='</ul>';
    if(d.o==='cnops')h+='<p class="dqr-n">'+(fr?'Ces procédures sont celles de la CNOPS. À partir du 1er février 2027, l’AMO des fonctionnaires passe à la CNSS (loi 54.23) : nous mettrons ces listes à jour dès que les nouvelles procédures seront publiées.':'هذه مساطر CNOPS. ابتداء من 1 فبراير 2027 ينتقل التأمين الإجباري عن المرض للموظفين إلى CNSS (القانون 54.23)، وسنحيّن هذه اللوائح حين تُنشر المساطر الجديدة.')+'</p>';
    var src=x.src.map(function(k){var s=DQS[k];return s[2]?'<a href="'+esc(s[2])+'" target="_blank" rel="noopener">'+esc(fr?s[1]:s[0])+' ↗</a>':esc(fr?s[1]:s[0])}).join(' · ');
    ++vToken;vTitle.textContent=(fr?'Pièces à fournir · ':'الوثائق المطلوبة · ')+t;vDl.hidden=false;vDl.href=d.file;vDl.setAttribute('download',d.file.split('/').pop());
    vBody.innerHTML='<article class="rd dqr" dir="'+(fr?'ltr':'rtl')+'" lang="'+(fr?'fr':'ar')+'"><div class="rd-org">'+(em?'<img src="'+em+'" alt="">':'')+(fr?'FAE · Taounate':'الجامعة الحرة للتعليم · تاونات')+'</div><span class="rd-pl">'+(fr?'Guide de l’enseignant · ':'دليل الأستاذ · ')+esc(fr?org[2]:org[1])+'</span><h4>'+esc(t)+'</h4><p class="dqr-tip">'+(fr?'Cette liste est un simple aide-mémoire pour vous : cochez les pièces que vous avez déjà préparées. Vos coches restent sur votre appareil pour y revenir plus tard. Rien n’est envoyé au site et ce n’est pas une inscription : le dossier se dépose auprès de l’organisme concerné.':'هذه القائمة مجرد تذكير لك: ضع علامة على الوثائق التي جهّزتها، وتبقى علاماتك محفوظة على جهازك لتعود إليها متى شئت. لا يُرسَل شيء إلى الموقع، وليست تسجيلا في أي خدمة: الملف يُودَع لدى الجهة المعنية نفسها.')+'</p>'+h+'<button type="button" class="dqr-f" data-preview="'+esc(d.file)+'" data-title="'+esc(t)+'" data-fname="'+esc(d.file.split('/').pop())+'">'+(fr?'Voir le formulaire':'معاينة الاستمارة')+'</button><p class="dqr-s">'+(fr?'Source : ':'المصدر: ')+src+(d.o==='cnops'?(fr?' (consulté le '+(d.o==='cnops'?'01/01/2027':'24/12/2026')+')':' (اطُّلع عليه يوم '+(d.o==='cnops'?'1 يناير 2027':'24 دجنبر 2026')+')'):(fr?' (consulté le 31/12/2026)':' (اطُّلع عليه يوم 31 دجنبر 2026)'))+'</p></article>';
    var key='fae-dqr3:'+d.file+':'+(fr?'fr':'ar'),saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(_){}
    vBody.querySelectorAll('.dqr-l input').forEach(function(c,i){c.checked=!!saved[i];c.addEventListener('change',function(){if(c.checked)saved[i]=1;else delete saved[i];try{localStorage.setItem(key,JSON.stringify(saved))}catch(_){}})});
    vBody.scrollTop=0;if(viewer.showModal&&!viewer.open)viewer.showModal();else viewer.setAttribute('open','');vTop()},true);
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-preview]');if(b){e.preventDefault();openDoc(b.dataset.preview,b.dataset.title,b.dataset.fname)}});

  /* ===== Phone bottom bar + "more" sheet ===== */
  (function(){
    var sheet=document.getElementById('msheet'),btn=document.getElementById('mMenuBtn'),lk=document.getElementById('msheetLinks');
    var inBar={};[].slice.call(document.querySelectorAll('.mbar a')).forEach(function(a){inBar[a.getAttribute('href')]=1});
    lk.innerHTML=[].slice.call(document.querySelectorAll('nav.main a')).filter(function(a){return !inBar[a.getAttribute('href')]}).map(function(a){return '<a href="'+a.getAttribute('href')+'"'+(a.dataset.tab?' data-tab="'+a.dataset.tab+'" data-slug="'+a.dataset.slug+'"':'')+'>'+a.innerHTML+'</a>'}).join('');
    function set(o){sheet.hidden=!o;btn.setAttribute('aria-expanded',String(o))}
    btn.addEventListener('click',function(){set(sheet.hidden)});
    sheet.addEventListener('click',function(e){if(e.target.closest('a')||e.target.hasAttribute('data-close'))set(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
    var mb=[].slice.call(document.querySelectorAll('.mbar a'));
    /* the bottom bar stays visible under the open sheet: tapping one of its links must close the sheet too */
    mb.forEach(function(a){a.addEventListener('click',function(){set(false)})});
    window.addEventListener('hashchange',function(){set(false)});
    /* section pages (tools/build-pages.py): the page's own button is lit by the build, no scroll-spy */
    var PGB=document.body.dataset.page;if(PGB&&PGB!=='home')return;
    window.addEventListener('scroll',function(){var y=scrollY+innerHeight*.35,cur=0,best=-1;mb.forEach(function(a,i){var h=a.getAttribute('href'),s=/^#./.test(h)?document.querySelector(h):null;var t=s&&s.offsetParent!==null?s.getBoundingClientRect().top+scrollY:-1;if(t>=0&&t<=y&&t>=best){best=t;cur=i}});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=-1;mb.forEach(function(a,i){a.classList.toggle('on',i===cur)})},{passive:true});
  })();

  /* ===== Round 6: links, forms, tabs, agenda, text size ===== */
  LINKS.channel='https://whatsapp.com/channel/0029Vb9TmzhLNSa5LWgemf2R';   // رابط قناة الواتساب
  document.querySelectorAll('[data-link="channel"]').forEach(function(a){a.href=LINKS.channel});
  /* Membership + grievance forms → Formspree (same ID as the contact form, or set one per form) */
  var FORMS={join:'xbgylnze',griev:'xrpkbnod',legal:'',poll:''};  // join = انخراط; griev (شكاية سرية) has its own private form: never falls back to the contact form
  function mkRef(){var d=new Date(),p=function(n){return ('0'+n).slice(-2)};var c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r='';for(var i=0;i<4;i++)r+=c[Math.floor(Math.random()*c.length)];return 'FAE-'+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+'-'+r}
  window.faeMkRef=mkRef;
  function fsId(k){if(k==='griev')return FORMS.griev;return FORMS[k]||(typeof FORMSPREE_ID!=='undefined'?FORMSPREE_ID:'')}
  function wire(id,key,subject){var fm=document.getElementById(id);if(!fm)return;var okEl=fm.querySelector('.ok'),btn=fm.querySelector('button[type=submit]');
    function m(ar,fr,bad){okEl.textContent=root.lang==='ar'?ar:fr;okEl.classList.toggle('bad',!!bad);okEl.hidden=false}
    function addRef(r,demo){var sp=document.createElement('span');sp.className='ref';sp.textContent=(demo?L('رقم طلب نموذجي: ','N° de demande (exemple) : '):L('رقم الطلب: ','N° de demande : '))+r;okEl.appendChild(sp);var h=document.createElement('small');h.style.cssText='display:block;margin-top:.3rem;font-weight:500';h.textContent=L('احتفظ بهذا الرقم واذكره إذا تواصلت مع المكتب بخصوص طلبك.','Gardez ce numéro et citez-le si vous contactez le bureau.');okEl.appendChild(h)}
    fm.addEventListener('submit',function(e){e.preventDefault();
      var miss=[].slice.call(fm.querySelectorAll('[required]')).filter(function(x){return x.type==='checkbox'?!x.checked:!x.value.trim()});
      if(miss.length){miss[0].focus();m('المرجو ملء الخانات الإجبارية (*) والموافقة على الشروط.','Merci de remplir les champs obligatoires (*) et d\'accepter les conditions.',true);return}
      if(window.faeBlank&&faeBlank(fm))return;
      var fid=fsId(key);
      var ref=(key==='griev'||key==='legal'||key==='req')?(fm.dataset.ref||mkRef()):'';
      var rq=(window.faeRq&&fm.dataset.rq)?faeRq.snap(fm,ref):null;
      if(!fid){m('نسخة تجريبية: لم يُرسَل الطلب بعد. بعد التفعيل سيصل مباشرة إلى بريد المكتب.','Prototype : rien n\'a été envoyé. Une fois activé, le formulaire arrivera dans la boîte du bureau.',true);if(ref)addRef(ref,true);return}
      btn.disabled=true;var fd=new FormData(fm);fd.append('_subject',(fm.dataset.mtag||'')+subject+' · '+(fd.get('categorie')||fd.get('nom')||''));if(ref)fd.append('reference',ref);if(rq)fd.append('رابط الطلب جاهزا للطباعة',rq.link);
      fetch('https://formspree.io/f/'+fid,{method:'POST',body:fd,headers:{'Accept':'application/json'}})
        .then(function(r){if(!r.ok)throw 0;fm.reset();delete fm.dataset.ref;m('تم الإرسال بنجاح. سيتصل بك المكتب قريبًا.','Envoyé avec succès. Le bureau vous contactera bientôt.');if(ref)addRef(ref);if(rq)faeRq.after(okEl,rq.o)})
        .catch(function(){m('تعذّر الإرسال. المرجو المحاولة لاحقًا أو مراسلتنا عبر البريد الإلكتروني.','Échec de l\'envoi. Réessayez plus tard ou écrivez-nous par e-mail.',true)})
        .then(function(){btn.disabled=false})})}
  wire('joinForm','join','طلب انخراط جديد');
  wire('grievForm','griev','شكاية سرية');
  /* half-written requests (2026-12-30, his pick): a chip writes the subject and details, the member fills the […] blanks. The texts sit inside the sentences of letter() (faeRq),
     so they must read well after «طلب التدخل بخصوص », «المتعلقة بموضوع: » and «بتفاصيل هذا الملف: ». Arabic in both languages: the letter itself is in Arabic. Never overwrites the member's own words. */
  (function(){var fm=document.getElementById('reqForm'),box=document.getElementById('rqTp'),hp=document.getElementById('rqTpH');if(!fm||!box)return;
    var ob=document.getElementById('rqo'),dt=document.getElementById('rqx'),cur='',last=['',''],RE=/\[[^\[\]]+\]/;
    var T=[
      {k:'mal',n:'المالية',b:['تأخر صرف مستحقات','Arriérés non versés'],o:'عدم صرف مستحقاتي عن [الترقية أو التعويض المعني] برسم سنة [السنة]',
        d:'استفدت من [الترقية أو التعويض المعني] ابتداء من [التاريخ]، ولم أتوصل بالمستحقات المترتبة عن ذلك إلى اليوم. [إن سبق أن راسلت الإدارة: اذكر الجهة والتاريخ، وإلا احذف هذه الجملة]. الوثائق المتوفرة لدي: [مثل: قرار الترقية، بيان الأجرة].'},
      {k:'tar',n:'الإدارية والمالية',b:['خطأ في الترقية','Erreur d’avancement'],o:'مراجعة ترقيتي إلى [الدرجة أو الرتبة] برسم سنة [السنة]',
        d:'تاريخ توظيفي: [التاريخ]، ووضعيتي الحالية: [الدرجة والرتبة] منذ [التاريخ]. وقد لاحظت الخطأ التالي: [صف الخطأ، مثل: أقدمية غير محتسبة، أو اسم غير وارد في اللائحة]. والصواب في نظري: [ما تطلب تصحيحه]. الوثائق المتوفرة لدي: [مثل: آخر قرار ترقية، بيان الأجرة].'},
      {k:'ujr',n:'المالية',b:['خطأ في الأجرة','Erreur de salaire'],o:'تصحيح خطأ في أجرتي ابتداء من شهر [الشهر والسنة]',
        d:'لاحظت في أجرة شهر [الشهر والسنة] [اقتطاعا أو نقصا] قدره [المبلغ] درهم، ولم أتوصل بتوضيح لسببه. الوثائق المتوفرة لدي: [مثل: بيان أجرة الشهر المعني وبيان الشهر الذي قبله].'},
      {k:'har',n:'الإدارية',b:['الحركة الانتقالية','Mouvement'],o:'نتيجة مشاركتي في الحركة الانتقالية [الوطنية أو الجهوية أو الإقليمية] لسنة [السنة]',
        d:'أعمل حاليا في [المؤسسة والجماعة] منذ [التاريخ]، وشاركت في الحركة الانتقالية بمجموع [عدد النقط] نقطة، وكان اختياري الأول: [المؤسسة أو المديرية المطلوبة]. وموضوع طلبي: [صف المشكل، مثل: خطأ في احتساب النقط، أو إسناد المنصب إلى من له نقط أقل]. الوثائق المتوفرة لدي: [مثل: نسخة من طلب المشاركة].'},
      {k:'ruk',n:'الإدارية',b:['رخصة','Congé'],o:'[نوع الرخصة] التي طلبتها بتاريخ [التاريخ]',
        d:'تقدمت بتاريخ [التاريخ] بطلب [نوع الرخصة] لمدة [المدة] ابتداء من [التاريخ]، غير أن [صف ما وقع، مثل: الإدارة لم تجب، أو رفضت الطلب للسبب التالي]. الوثائق المتوفرة لدي: [مثل: نسخة من الطلب، شهادة طبية].'},
      {k:'oth',n:'',b:['موضوع آخر','Autre sujet'],o:'',d:''}];
    function L(a,f){return root.lang==='ar'?a:f}
    function paint(){box.innerHTML=T.map(function(t){return '<button type="button" class="chip" data-tp="'+t.k+'" aria-pressed="'+(t.k===cur)+'">'+L(t.b[0],t.b[1])+'</button>'}).join('')}
    function say(t,bad){hp.textContent=t;hp.hidden=!t;hp.classList.toggle('bad',!!bad)}
    function sel(el){var m=RE.exec(el.value);if(!m)return false;el.focus();el.setSelectionRange(m.index,m.index+m[0].length);return true}
    function grow(){dt.style.height='';if(dt.scrollHeight>dt.clientHeight)dt.style.height=Math.min(dt.scrollHeight+4,420)+'px'}
    box.addEventListener('click',function(e){var b=e.target.closest('[data-tp]');if(!b)return;var t=T.filter(function(x){return x.k===b.dataset.tp})[0];
      if((ob.value.trim()&&ob.value!==last[0])||(dt.value.trim()&&dt.value!==last[1])){if(t.k!==cur)say(L('كتبتَ شيئا في الموضوع أو التفاصيل، فلم نغيّره. امسح الخانتين أولا إن أردت النص الجاهز.','Vous avez déjà écrit dans l’objet ou les détails : nous n’y touchons pas. Videz les deux champs pour utiliser le texte prêt.'),true);return}
      cur=t.k;ob.value=t.o;dt.value=t.d;last=[t.o,t.d];if(t.n){var r=fm.querySelector('input[name=nature][value="'+t.n+'"]');if(r)r.checked=true}paint();grow();
      if(t.o){say(L('املأ ما بين المعقوفين […] بمعطياتك، واحذف ما لا يعنيك.','Remplacez chaque […] par vos informations et supprimez ce qui ne vous concerne pas. Le texte est en arabe, comme la lettre.'));sel(ob)}
      else{say('');ob.focus()}
      if(window.faeEv)faeEv('طلب/نص جاهز/'+t.k)});
    dt.addEventListener('input',grow);fm.addEventListener('reset',function(){cur='';last=['',''];setTimeout(function(){paint();say('');dt.style.height=''},0)});
    document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){paint();say('')})});paint();
    /* called before the preview and before sending: a blank left empty stops both and is selected */
    window.faeBlank=function(f){if(f!==fm||!cur||cur==='oth')return false;var x=RE.test(ob.value)?ob:RE.test(dt.value)?dt:null;if(!x)return false;
      var ok=fm.querySelector('.ok');ok.textContent=L('بقي فراغ لم يُملأ: ','Il reste un blanc à remplir : ')+RE.exec(x.value)[0];ok.classList.add('bad');ok.hidden=false;sel(x);x.scrollIntoView({block:'center'});return true}})();
  wire('reqForm','req','طلب تدخل نقابي');
  /* generic tabs */
  function tabset(pairs){pairs.forEach(function(p){var b=document.getElementById(p[0]);if(!b)return;b.addEventListener('click',function(){pairs.forEach(function(x){var on=x===p;var bx=document.getElementById(x[0]);if(!bx)return;bx.setAttribute('aria-selected',String(on));document.getElementById(x[1]).hidden=!on})})})}
  tabset([['tabJoin','pJoin'],['tabGriev','pGriev'],['tabReq','pReq'],['tabLegal','pLegal'],['tabContact','pContact']]);
  /* leave guide tiles (and «ماذا أفعل إذا…؟» cards, his request 2026-12-26): an opening tile grows to full width, the others step aside (FLIP) */
  [['pLeave','.lv-grp details.lv'],['pStrike','.lv-grp details.lv'],['pTen','.lv-grp details.lv'],['pHar','.lv-grp details.lv'],['pRet','.lv-grp details.lv'],['pWhat','.mf-list details.mf']].forEach(function(Q){var P=document.getElementById(Q[0]);if(!P||!P.animate)return;
    P.addEventListener('click',function(e){var sm=e.target.closest(Q[1]+'>summary');if(!sm||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      e.preventDefault();var d=sm.parentElement,tiles=[].slice.call(d.parentElement.querySelectorAll(':scope>details'));
      var first=tiles.map(function(t){return t.getBoundingClientRect()});var opening=!d.open;d.open=opening;
      var E='cubic-bezier(.2,.8,.2,1)',D=420;
      tiles.forEach(function(t,i){var f=first[i],l=t.getBoundingClientRect(),dx=f.left-l.left,dy=f.top-l.top;
        if(t===d&&opening){t.style.zIndex=2;setTimeout(function(){t.style.zIndex=''},D+50);
          t.animate([{transform:'translateY('+dy+'px)',clipPath:'inset(0px '+(l.right-f.right)+'px '+(l.height-f.height)+'px '+(f.left-l.left)+'px round 4px)'},{transform:'none',clipPath:'inset(0px 0px 0px 0px round 4px)'}],{duration:D,easing:E});
          [].forEach.call(t.querySelectorAll(':scope>ul,:scope>.lv-ref,:scope>.mf-b>*,:scope>.cshare'),function(c,k){c.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:320,delay:160+k*60,easing:'ease-out',fill:'backwards'})});
        }else if(t===d){t.animate([{opacity:0,transform:'scale(.95)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
        }else if(Math.abs(dx)>2){t.animate([{opacity:0,transform:'translateY(10px) scale(.97)'},{opacity:1,transform:'none'}],{duration:340,delay:140,easing:'ease-out',fill:'backwards'});
        }else if(Math.abs(dy)>2){t.animate([{transform:'translateY('+dy+'px)'},{transform:'none'}],{duration:D,easing:E});}
      });
      if(opening){var r=d.getBoundingClientRect();if(r.bottom>innerHeight-70)setTimeout(function(){d.scrollIntoView({behavior:'smooth',block:r.height>innerHeight-140?'start':'nearest'})},D);}
    });
  });
  tabset([['tabDocs','pDocs'],['tabCur','pCur'],['tabSch','pSch'],['tabWhat','pWhat'],['tabLeave','pLeave'],['tabStrike','pStrike'],['tabCal','pCal'],['tabTen','pTen'],['tabHar','pHar'],['tabPay','pPay'],['tabExam','pExam'],['tabRet','pRet'],['tabLinks','pLinks']]);
  tabset([['tabStm','pStm'],['tabRep','pRep']]);
  /* teacher guide: four big group buttons (.gdb) above the tabs; a tab joins a group by its data-g. Empty curricula = tab hidden */
  (function(){var G=document.getElementById('gdGroups'),tl=document.querySelector('.gd-tabs');if(!G||!tl)return;
    var tabs=[].slice.call(tl.querySelectorAll('[role=tab]')),gb=[].slice.call(G.querySelectorAll('.gdb'));
    if(!CUR.length){var c=document.getElementById('tabCur');if(c)c.dataset.off='1'}
    function live(g){return tabs.filter(function(t){return t.dataset.g===g&&!t.dataset.off})}
    gb.forEach(function(b){if(!live(b.dataset.g).length)b.hidden=true});
    function sync(){var on=tabs.filter(function(t){return t.getAttribute('aria-selected')==='true'})[0];if(!on)return;
      if(on.dataset.off){var f=live('docs')[0];if(f&&f!==on){f.click();return}}
      var g=on.dataset.g,n=0;gb.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.g===g))});
      tabs.forEach(function(t){var v=t.dataset.g===g&&!t.dataset.off;t.hidden=!v;if(v)n++});tl.hidden=n<2}
    tabs.forEach(function(t){t.addEventListener('click',sync)});
    G.addEventListener('click',function(e){var b=e.target.closest('.gdb');if(!b||b.getAttribute('aria-pressed')==='true')return;var t=live(b.dataset.g)[0];if(!t)return;t.click();
      /* phone: bring the group's small cards (or its only panel) into view when they sit low on the screen */
      setTimeout(function(){var el=tl.hidden?document.getElementById(t.getAttribute('aria-controls')):tl;if(el&&el.getBoundingClientRect().top>innerHeight*.62)el.scrollIntoView({behavior:'smooth',block:'start'})},40)});
    sync()})();
  /* links that open a specific services tab and jump to its form */
  (function(){var SL={adhesion:'tabJoin',chikaya:'tabGriev',talab:'tabReq',istichara:'tabLegal',contact:'tabContact'};
    function go(id,smooth){var b=document.getElementById(id);if(!b)return;b.click();var p=document.getElementById(b.getAttribute('aria-controls'));var f=p&&p.querySelector('form');(f||document.getElementById('services')).scrollIntoView({behavior:smooth?'smooth':'auto',block:'start'})}
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-tab]');if(!a)return;e.preventDefault();if(!document.getElementById(a.dataset.tab)){location.href='khadamat.html#'+a.dataset.slug;return}go(a.dataset.tab,true);try{history.replaceState(null,'','#'+a.dataset.slug)}catch(_){}});
    var h=location.hash.slice(1);if(SL[h])setTimeout(function(){go(SL[h],false)},60);
    window.addEventListener('hashchange',function(){var k=location.hash.slice(1);if(SL[k])go(SL[k],true)})})();
  document.querySelectorAll('a[href="#guide"]').forEach(function(a){if(/طعن|recours/i.test(a.textContent))a.addEventListener('click',function(){document.getElementById('tabDocs').click();dq.value='طعن';dq.dispatchEvent(new Event('input'))})});
  /* larger text */
  (function(){var bs=[].slice.call(document.querySelectorAll('[data-theme-toggle]')),mq=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)');
    function isDark(){var t=root.getAttribute('data-theme');return t?t==='dark':!!(mq&&mq.matches)}
    function sync(){var d=isDark();var l=root.lang==='ar'?(d?'الوضع النهاري':'الوضع الليلي'):(d?'Mode clair':'Mode sombre');bs.forEach(function(b){b.title=l;b.setAttribute('aria-label',l)})}
    var saved='';try{saved=localStorage.getItem('fae-theme')||''}catch(e){} root.setAttribute('data-theme',saved||'light');
    bs.forEach(function(b){b.addEventListener('click',function(){var t=isDark()?'light':'dark';root.setAttribute('data-theme',t);try{localStorage.setItem('fae-theme',t)}catch(e){}sync()})});
    document.querySelectorAll('.lang button').forEach(function(x){x.addEventListener('click',sync)});
    if(mq&&mq.addEventListener)mq.addEventListener('change',sync); sync();
    /* phone: floating theme button appears once the top bar has scrolled away */
    var fab=document.getElementById('thmFab');if(fab){var on=false,f=function(){var v=window.scrollY>320;if(v!==on){on=v;fab.classList.toggle('show',v)}};window.addEventListener('scroll',f,{passive:true});f()}
  })();
  (function(){var b=document.getElementById('a11yBtn');function set(on){root.classList.toggle('big',on);b.setAttribute('aria-pressed',String(on));try{localStorage.setItem('fae-big',on?'1':'')}catch(e){}}
    var s=false;try{s=localStorage.getItem('fae-big')==='1'}catch(e){}set(s);b.addEventListener('click',function(){set(!root.classList.contains('big'))})})();
  /* archive: open real PDFs in the viewer when a document has a file */
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-arcfile]');if(b){e.preventDefault();e.stopPropagation();openDoc(b.dataset.arcfile,b.dataset.title,b.dataset.arcfile.split('/').pop())}},true);

  /* ================= Round 7 ================= */
  var L=function(ar,fr){return root.lang==='ar'?ar:fr};
  function onLang(fn){document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',fn)})}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

  /* ----- 1. Urgent banner: switch on/off here ----- */
  var ALERT={on:false, until:'2026-12-23', link:'',
    ar:'شفوي تأهيل أطر التدريس (نونبر 2026): صدرت مواعيد ومراكز الاختبارات بجهة فاس مكناس، من 14 إلى 23 دجنبر. اضغط هنا.',
    fr:'Oral de qualification des enseignants (nov. 2026) : dates et centres en Fès-Meknès publiés, du 14 au 23 décembre. Cliquez ici.'};
  (function(){var el=document.getElementById('alert'),t=document.getElementById('alertT'),key='fae-alert-'+ALERT.until+ALERT.ar.length;
    var today=new Date().toISOString().slice(0,10),hid=false;try{hid=sessionStorage.getItem(key)==='1'}catch(e){}
    function draw(){t.textContent=L(ALERT.ar,ALERT.fr);t.href=ALERT.link||'#';if(/^https?:/.test(ALERT.link||'')){t.target='_blank';t.rel='noopener'}else{t.removeAttribute('target');t.removeAttribute('rel')}}
    if(ALERT.on&&today<=ALERT.until&&!hid){draw();el.hidden=false}
    onLang(draw);
    document.getElementById('alertX').addEventListener('click',function(){el.hidden=true;try{sessionStorage.setItem(key,'1')}catch(e){}});
  })();


  /* ----- 1b. Weather warning for Taounate (weather.json, written every 2 hours by .github/workflows/weather.yml from the official DGM map).
     Shown only for ORANGE or RED, and only if the data was checked today or yesterday. ----- */
  (function(){var el=document.getElementById('wx'),t=document.getElementById('wxT'),w=null;if(!el||!window.fetch)return;
    function draw(){if(!w)return;var red=w.level==='red',ph=L(w.ar,w.fr||w.ar);
      t.textContent=L('يقظة '+(red?'حمراء':'برتقالية')+' بتاونات'+(ph?': '+ph:'')+'. احذروا في الطريق إلى المؤسسات.',
        'Vigilance '+(red?'rouge':'orange')+' à Taounate'+(ph?' : '+ph.toLowerCase():'')+'. Prudence sur la route des écoles.');
      t.href=(w.source||t.href).replace('/ar/',root.lang==='ar'?'/ar/':'/fr/')}
    fetch('weather.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
      if(!j||(j.level!=='orange'&&j.level!=='red'))return;
      var d=new Date(Date.now()+36e5-864e5).toISOString().slice(0,10);if(!j.checked||j.checked<d)return;
      var key='fae-wx-'+j.level+j.ar;try{if(sessionStorage.getItem(key)==='1')return}catch(e){}
      w=j;el.classList.toggle('red',j.level==='red');draw();el.hidden=false;
      document.getElementById('wxX').addEventListener('click',function(){el.hidden=true;try{sessionStorage.setItem(key,'1')}catch(e){}});
    }).catch(function(){});
    onLang(draw);
  })();

  /* ----- 2. Digital member card + QR verification ----- */
  var SITE_URL='https://ugtm-fae-taounate.org/';   // عنوان الموقع، يُضبط بـ tools/set-domain.py (يُستعمل في رمز QR)
  var CARD_YEAR='2026-2027';
  /* بصمات البطاقات الصالحة (لا تُنشر الأسماء). تُولَّد من صفحة #cartes */
  var VALID=['4ae595d03a4e'];
  var DEMO={i:'FAE-2026-0001',n:'اسم المنخرط(ة)',c:'أستاذ(ة) التعليم الابتدائي',y:CARD_YEAR};
  function b64e(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
  function b64d(s){try{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return JSON.parse(decodeURIComponent(escape(atob(s))))}catch(e){return null}}
  function fp(o){var str=o.i+'|'+o.n+'|'+o.y;
    if(!(window.crypto&&crypto.subtle))return Promise.resolve('');
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode(str)).then(function(b){return [].slice.call(new Uint8Array(b)).map(function(x){return ('0'+x.toString(16)).slice(-2)}).join('').slice(0,12)})}
  function siteBase(){return /^https?:/.test(location.protocol)&&!/claude|anthropic|usercontent/.test(location.hostname)?location.origin+location.pathname:SITE_URL}
  var qrLib=null;
  function loadQR(){if(qrLib)return qrLib;qrLib=new Promise(function(res,rej){if(window.qrcode)return res(window.qrcode);var s=document.createElement('script');s.src='assets/vendor/qrcode-1.4.4.js';s.onload=function(){res(window.qrcode)};s.onerror=function(){qrLib=null;rej()};document.head.appendChild(s)});return qrLib}
  var dlg=document.getElementById('cardDlg'),cin=document.getElementById('cardIn');
  function openDlg(){if(dlg.showModal&&!dlg.open)dlg.showModal();else dlg.setAttribute('open','')}
  function closeDlg(){if(dlg.close)dlg.close();else dlg.removeAttribute('open');if(/^#(card|v)=|^#cartes/.test(location.hash))try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
  dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.closest('[data-cd-close]'))closeDlg()});
  var emb=function(){var i=document.querySelector('.crest .brand img');return i?i.src:''};
  function showCard(o,demo){
    var vurl=siteBase()+'#v='+b64e(o);
    cin.innerHTML='<div class="mcard"><svg class="zel" aria-hidden="true"><rect width="100%" height="100%" fill="url(#zp)"/></svg>'+
      '<div class="mc-top"><img alt="" src="'+emb()+'"><div><b>'+L('الجامعة الحرة للتعليم','Fédération Autonome de l\'Enseignement')+'</b><small>'+L('المكتب الإقليمي بتاونات · UGTM','Bureau provincial de Taounate · UGTM')+'</small></div></div>'+
      '<div class="mc-body"><div><span class="mc-k">'+L('الاسم','Nom')+'</span><span class="mc-v mc-n">'+esc(o.n)+'</span><span class="mc-k">'+L('رقم المنخرط','N° d\'adhérent')+'</span><span class="mc-v" dir="ltr" style="text-align:start">'+esc(o.i)+'</span><span class="mc-k">'+L('الإطار','Cadre')+'</span><span class="mc-v" style="font-size:.82rem">'+esc(o.c||'—')+'</span></div>'+
      '<div class="mc-qr" id="mcQr">'+L('جارٍ إنشاء الرمز…','QR…')+'</div></div>'+
      '<div class="mc-foot"><span>'+L('صالحة لسنة','Valable')+' <b>'+esc(o.y)+'</b></span><span>'+L('امسح الرمز للتحقق','Scannez pour vérifier')+'</span></div></div>'+
      '<p class="cd-hint">'+(demo?L('هذه بطاقة نموذجية. كل منخرط يتوصل برابط بطاقته الخاصة من المكتب.','Carte exemple. Chaque adhérent reçoit le lien de sa propre carte.')+' ':'')+L('احفظ هذا الرابط في هاتفك أو خذ لقطة شاشة للبطاقة لتقديمها عند الحاجة.','Gardez ce lien ou faites une capture d\'écran de la carte.')+'</p>'+
      '<div class="cd-act"><button type="button" class="btn btn-line" id="cdSim">'+L('محاكاة مسح الرمز','Simuler le scan')+'</button><button type="button" class="btn btn-ink" data-cd-close>'+L('إغلاق','Fermer')+'</button></div>';
    document.getElementById('cdSim').addEventListener('click',function(){verify(o)});
    openDlg();
    loadQR().then(function(q){var qr=q(0,'M');qr.addData(vurl);qr.make();var box=document.getElementById('mcQr');if(box)box.innerHTML=qr.createSvgTag({cellSize:4,margin:0,scalable:true})}).catch(function(){var box=document.getElementById('mcQr');if(box)box.textContent=L('تعذّر تحميل الرمز','QR indisponible')});
  }
  function verify(o){
    cin.innerHTML='<div class="vf"><p>'+L('جارٍ التحقق…','Vérification…')+'</p></div>';openDlg();
    (o?fp(o):Promise.resolve('')).then(function(h){var ok=o&&h&&VALID.indexOf(h)>-1&&o.y===CARD_YEAR;
      cin.innerHTML='<div class="vf'+(ok?'':' bad')+'"><div class="vf-ic">'+(ok?'✓':'✕')+'</div><h3>'+(ok?L('بطاقة صالحة','Carte valide'):L('بطاقة غير معروفة أو منتهية','Carte inconnue ou expirée'))+'</h3>'+
        (o?'<p class="vf-n">'+esc(o.n)+'</p><p dir="ltr">'+esc(o.i)+'</p><p>'+L('سنة','Année')+' '+esc(o.y)+'</p>':'')+
        '<p style="margin-top:.4rem">'+(ok?L('منخرط(ة) في المكتب الإقليمي للجامعة الحرة للتعليم بتاونات.','Adhérent(e) du bureau provincial FAE de Taounate.'):L('المرجو التواصل مع المكتب للتأكد.','Merci de contacter le bureau.'))+'</p></div>'+
        '<div class="cd-act"><button type="button" class="btn btn-ink" data-cd-close>'+L('إغلاق','Fermer')+'</button></div>'})}
  function admin(){
    cin.innerHTML='<div class="adm"><h3>'+L('إنشاء بطاقة منخرط (خاص بالمكتب)','Créer une carte (bureau)')+'</h3>'+
      '<label>'+L('الاسم الكامل','Nom complet')+'<input id="adN"></label><label>'+L('رقم المنخرط','N° d\'adhérent')+'<input id="adI" dir="ltr" placeholder="FAE-2026-0002"></label><label>'+L('الإطار','Cadre')+'<input id="adC"></label>'+'<label>'+L('الهاتف المسجل','Téléphone enregistré')+'<input id="adP" dir="ltr" placeholder="06…"></label>'+
      '<button type="button" class="btn btn-ink" id="adGo">'+L('إنشاء','Générer')+'</button>'+
      '<label>'+L('رابط البطاقة (يُرسل للمنخرط)','Lien de la carte (à envoyer)')+'<textarea id="adL" readonly></textarea></label>'+
      '<label>'+L('البصمة (تُضاف إلى لائحة البطاقات الصالحة)','Empreinte (à ajouter à la liste)')+'<textarea id="adH" readonly style="min-height:36px"></textarea></label>'+
      '<div class="cd-act"><button type="button" class="btn btn-line" data-cd-close>'+L('إغلاق','Fermer')+'</button></div></div>';
    openDlg();
    document.getElementById('adGo').addEventListener('click',function(){var o={i:document.getElementById('adI').value.trim(),n:document.getElementById('adN').value.trim(),c:document.getElementById('adC').value.trim(),y:CARD_YEAR};if(!o.i||!o.n)return;
      document.getElementById('adL').value=siteBase()+'#card='+b64e(o);fp(o).then(function(h){memKey(o.i,document.getElementById('adP').value).then(function(k){document.getElementById('adH').value='card: '+h+'\nmember: '+(k||'(أدخل الهاتف)')})})})}
  function route(){var h=location.hash;
    if(h.indexOf('#card=')===0){var o=b64d(h.slice(6));if(o)showCard(o,false)}
    else if(h.indexOf('#v=')===0){verify(b64d(h.slice(3)))}
    else if(h==='#cartes'){admin()}}
  route();window.addEventListener('hashchange',route);
  var dmc=document.getElementById('demoCard');if(dmc)dmc.addEventListener('click',function(){showCard(DEMO,true)});

  /* ----- 4. Legal help: next 3 Wednesdays ----- */
  function slots(){var box=document.getElementById('lgSlots'),d=new Date(),out=[],k=0;if(!box)return;d.setHours(12);
    while(out.length<3&&k<30){d.setDate(d.getDate()+1);k++;if(d.getDay()===3)out.push(new Date(d))}
    var cur=(box.querySelector('input:checked')||{}).value;
    box.innerHTML=out.map(function(x,j){var v=x.toISOString().slice(0,10);var lab=x.toLocaleDateString(root.lang==='ar'?'ar-MA-u-nu-latn':'fr-FR',{weekday:'long',day:'numeric',month:'long'});
      return '<input type="radio" name="date_souhaitee" id="ls'+j+'" value="'+v+'"'+((cur?cur===v:j===0)?' checked':'')+'><label for="ls'+j+'">'+lab+'</label>'}).join('')}
  slots();onLang(slots);
  wire('legalForm','legal','طلب استشارة قانونية');
  /* ===== Smart requests (طلب تدخل نقابي، انخراط، استشارة) — 2026-12-12، طلب المستخدم =====
     The member fills a form once and gets a ready letter (union letterhead, after the office's one-page model): preview, PDF, JPG, print,
     e-mail, phone share, or one-tap send to the office (Formspree, with a #talab= link that rebuilds the same letter for the office to print).
     Drawn on a <canvas> (Arabic shaping is right there), wrapped in a one-page A4 PDF written by hand (no library).
     شكاية سرية: NO letter, no file (user 2026-12-12). تواصل معنا: no letter either. */
  window.faeRq=(function(){
    var EM='ugtm.fae.taounate@outlook.com',MIN='وزارة التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل';
    var K='"Noto Kufi Arabic","IBM Plex Sans Arabic",Tahoma,sans-serif',A='Amiri,"Times New Roman",serif',B='#7A1145',G='#E2A72B',INK='#2B1320';
    var W=1654,H=2339,M=150;
    var dlg=document.getElementById('reqDlg'),img=document.getElementById('rqImg'),hint=document.getElementById('rqHint'),ttl=document.getElementById('rqTitle');
    var mdlg=document.getElementById('mailDlg'),mhint=document.getElementById('mlHint');
    var cur=null,emb=new Image();emb.src='assets/emblem.png';
    function Lg(a,f){return root.lang==='fr'?f:a}
    function ar(v){return String(v||'').split(' / ')[0].trim()}
    function dmy(d){d=d||new Date();var p=function(n){return ('0'+n).slice(-2)};return p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()}
    function enc(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
    function dec(s){try{s=s.replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(escape(atob(s))))}catch(e){return null}}
    function link(o){return location.origin+location.pathname+'#talab='+enc(o)}
    function snap(fm,ref){var f=new FormData(fm),g=function(k){return (f.get(k)||'').toString().trim()},k=fm.dataset.rq,o={k:k,ref:ref||'',d:dmy(),nom:g('nom'),tel:g('telephone')};
      if(k==='req'){o.to=g('destinataire')||'union';o.cin=g('cin');o.cadre=g('cadre');o.ppr=g('ppr');o.work=g('travail');o.nat=g('nature')||'الإدارية';o.obj=g('objet');o.det=g('details')}
      else if(k==='join'){o.cin=g('cin');o.ppr=g('ppr');o.cadre=ar(g('cadre'));o.work=[g('etablissement'),g('commune')].filter(Boolean).join('، ')}
      else if(k==='legal'){o.suj=ar(g('sujet'));o.mode=ar(g('mode'));var ds=g('date_souhaitee');if(ds){var q=ds.split('-');o.when=q[2]+'/'+q[1]+'/'+q[0]}o.num=g('numero_adherent');o.det=g('details')}
      else if(k==='griev'){o.cat=ar(g('categorie'));o.work=g('etablissement');o.num=g('numero_adherent');o.det=g('description');o.disc=g('rappel_discret')?1:0}
      return {o:o,link:link(o)}}
    function letter(o){var dir=o.k==='req'&&o.to==='direction',t={union:!dir};
      t.from=[['من: الأستاذ(ة):',o.nom]];
      if(o.k==='griev'){if(o.num)t.from.push(['رقم المنخرط:',o.num]);if(o.work)t.from.push(['مقر العمل:',o.work])}
      else if(o.k!=='legal'){t.from.push(['رقم البطاقة الوطنية للتعريف:',o.cin],['الإطار والدرجة:',o.cadre],['رقم التأجير:',o.ppr],['مقر العمل:',o.work?o.work+' - تاونات':''])}
      else if(o.num)t.from.push(['رقم المنخرط:',o.num]);
      t.from.push(['رقم الهاتف:',o.tel]);
      t.to=dir?['إلى السيد المدير الإقليمي ل'+MIN+' بتاونات','تحت إشراف السيد(ة) مدير(ة) المؤسسة']:['إلى السيد الكاتب الإقليمي للجامعة الحرة للتعليم','بإقليم تاونات'];
      var S='سلام تام بوجود مولانا الإمام،',E='والسلام.';
      if(o.k==='req'&&!dir){t.title='طلب تدخل نقابي';t.subj='طلب التدخل بخصوص '+o.obj;t.body=[S,
        'وبعد، يشرفني أن أتقدم إلى سيادتكم بهذا الطلب، راجيا منكم التفضل بالتدخل لدى المصالح المختصة بالمديرية الإقليمية ل'+MIN+' بتاونات، قصد تسوية وضعيتي '+o.nat+' المتعلقة بموضوع: '+o.obj+'.',
        'وأحيطكم علما، السيد الكاتب الإقليمي، بتفاصيل هذا الملف: '+o.det,
        'لذا، ألتمس منكم الترافع في هذا الملف وتتبعه مع الجهات الإدارية المعنية، قصد إنصافي وتسوية وضعيتي في أقرب الآجال.',
        'وفي انتظار تدخلكم الإيجابي، تقبلوا فائق التقدير والاحترام.',E]}
      else if(dir){t.title='طلب إداري';t.subj='طلب تسوية وضعيتي '+o.nat+' بخصوص '+o.obj;t.body=[S,
        'وبعد، يشرفني أن ألتمس من سيادتكم التفضل بتسوية وضعيتي '+o.nat+' المتعلقة بموضوع: '+o.obj+'.',
        'وأحيطكم علما، السيد المدير الإقليمي، بتفاصيل هذا الملف: '+o.det,
        'لذا، ألتمس منكم التفضل بإعطاء تعليماتكم إلى المصالح المختصة قصد معالجة هذا الملف وإنصافي في أقرب الآجال.',
        'وتقبلوا، السيد المدير الإقليمي، فائق التقدير والاحترام.',E];t.copy='نسخة إلى: الكاتب الإقليمي للجامعة الحرة للتعليم بتاونات، للتتبع.'}
      else if(o.k==='join'){t.title='طلب انخراط';t.subj='طلب انخراط في الجامعة الحرة للتعليم';t.body=[S,
        'وبعد، يشرفني أن أتقدم إلى سيادتكم بطلب الانخراط في الجامعة الحرة للتعليم، المنضوية تحت لواء الاتحاد العام للشغالين بالمغرب، إيمانا مني بدورها في الدفاع عن حقوق نساء ورجال التعليم ومكتسباتهم.',
        'وألتزم بأداء واجب الانخراط السنوي، المحدد في 100 درهم، نقدا بمقر المكتب الإقليمي مقابل وصل.',
        'وفي انتظار قبول طلبي، تقبلوا فائق التقدير والاحترام.',E]}
      else if(o.k==='griev'){var cs={'نزاع':'نزاع مع الإدارة','أخرى':'وضعيتي المهنية'}[o.cat]||o.cat;t.secret=1;t.title='شكاية';t.subj='شكاية بخصوص '+cs;t.body=[S,
        'وبعد، يشرفني أن أرفع إلى سيادتكم هذه الشكاية بخصوص '+cs+'، راجيا منكم التفضل بدراستها والتدخل لدى المصالح المختصة قصد إنصافي.',
        'وأحيطكم علما، السيد الكاتب الإقليمي، بتفاصيل وضعيتي: '+o.det].concat(o.disc?['وألتمس منكم أن يتم الاتصال بي بشكل سري، برسالة أولا.']:[]).concat(['وفي انتظار تدخلكم، تقبلوا فائق التقدير والاحترام.',E])}
      else{t.title='طلب استشارة قانونية';t.subj='طلب استشارة قانونية بخصوص: '+(o.suj||'');t.body=[S,
        'وبعد، يشرفني أن ألتمس من سيادتكم تخصيص موعد لاستشارة قانونية '+(/هاتف/.test(o.mode||'')?'عبر مكالمة هاتفية':'حضوريا بمقر المكتب الإقليمي')+(o.when?'، يوم '+o.when+' إن أمكن،':'')+' بخصوص: '+(o.suj||'')+'.'].concat(o.det?['وأحيطكم علما بأن وضعيتي كالتالي: '+o.det]:[]).concat(['وتقبلوا فائق التقدير والاحترام.',E])}
      t.file=t.title+' - '+(o.nom||'').replace(/[\\\/:*?"<>|]/g,'').trim();
      return t}
    function wrap(c,txt,w){var out=[],line='';String(txt).split(/\s+/).forEach(function(wd){if(!wd)return;var tr=line?line+' '+wd:wd;if(c.measureText(tr).width>w&&line){out.push(line);line=wd}else line=tr});if(line)out.push(line);return out}
    function draw(o){var t=letter(o),cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d');
      function paint(sc){c.setTransform(1,0,0,1,0,0);c.fillStyle='#fff';c.fillRect(0,0,W,H);c.direction='rtl';c.textBaseline='alphabetic';var R=W-M,y;
        function tx(s,x,yy,font,col,al){c.font=font;c.fillStyle=col||INK;c.textAlign=al||'right';c.fillText(s,x,yy)}
        if(t.union){c.fillStyle=B;c.fillRect(0,0,W,20);c.fillStyle=G;c.fillRect(0,20,W,6);
          if(emb.complete&&emb.naturalWidth){var es=200;c.drawImage(emb,W/2-es/2,62,es,es*emb.naturalHeight/emb.naturalWidth)}
          tx('الجامعة الحرة للتعليم',R,118,'800 50px '+K,B);tx('الاتحاد العام للشغالين بالمغرب U.G.T.M',R,172,'600 27px '+K,INK);
          tx('المكتب الإقليمي بتاونات',R,226,'700 35px '+K,B);tx('جهة فاس - مكناس',R,274,'600 27px '+K,INK);
          tx('تاونات في: '+o.d,M,150,'600 30px '+K,INK,'left');if(o.ref)tx('رقم الطلب: '+o.ref,M,200,'500 24px '+K,'#6d5562','left');
          c.fillStyle=G;c.fillRect(M,318,W-2*M,3);c.save();c.translate(W/2,319.5);c.rotate(Math.PI/4);c.fillRect(-9,-9,18,18);c.restore();y=400}
        else{c.fillStyle='#BBB';c.fillRect(M,70,W-2*M,2);tx('تاونات في: '+o.d,M,140,'600 30px '+K,INK,'left');y=140}
        var lh=60*sc;t.from.forEach(function(r){c.font='700 '+Math.round(30*sc)+'px '+K;var lw=c.measureText(r[0]).width;tx(r[0],R,y,c.font,B);
          if(r[1]){tx(r[1],R-lw-14,y,'700 '+Math.round(34*sc)+'px '+A,INK)}else{c.font='400 30px '+A;var dots='',dw=R-lw-14-(M+420);while(c.measureText(dots+'.').width<dw)dots+='.';tx(dots,R-lw-14,y,c.font,'#999')}
          y+=lh});
        y+=24*sc;t.to.forEach(function(l,i){c.font=(i===t.to.length-1&&!t.union?'600 ':'800 ')+Math.round(34*sc)+'px '+K;wrap(c,l,W-2*M-200).forEach(function(x){tx(x,W/2,y,c.font,i===t.to.length-1&&!t.union?INK:B,'center');y+=54*sc})});
        y+=34*sc;c.font='800 '+Math.round(34*sc)+'px '+K;var sl=c.measureText('الموضوع: ').width;tx('الموضوع:',R,y,c.font,B);
        c.font='700 '+Math.round(36*sc)+'px '+A;wrap(c,t.subj,W-2*M-sl-10).forEach(function(x,i){tx(x,R-sl-6,y,c.font,INK);y+=58*sc});
        c.fillStyle=G;c.fillRect(R-sl+20,y-36*sc,sl-20,2);
        y+=28*sc;var bf='400 '+Math.round(38*sc)+'px '+A,bl=68*sc;
        t.body.forEach(function(p,i){var center=(i===0||i===t.body.length-1);c.font=(center?'700 ':'400 ')+Math.round(38*sc)+'px '+A;
          wrap(c,p,W-2*M).forEach(function(x){tx(x,center?W/2:R,y,c.font,INK,center?'center':'right');y+=bl});y+=18*sc});
        var sx=M+260;y+=10*sc;tx('الإمضاء:',sx,y,'800 '+Math.round(32*sc)+'px '+K,B,'center');y+=56*sc;if(o.nom)tx(o.nom,sx,y,'700 '+Math.round(32*sc)+'px '+A,INK,'center');y+=40*sc;
        if(t.copy){y+=70*sc;tx(t.copy,R,y,'600 '+Math.round(26*sc)+'px '+K,'#5a4450');y+=20}
        if(t.secret){c.save();c.translate(M+140,258);c.rotate(-0.07);c.strokeStyle='#B3261E';c.lineWidth=5;c.strokeRect(-100,-38,200,76);c.lineWidth=2;c.strokeRect(-90,-28,180,56);tx('سري',0,12,'800 44px '+K,'#B3261E','center');c.restore()}
        return y}
      var sc=1,y=paint(sc);while(y>H-150&&sc>.62){sc-=.06;y=paint(sc)}return {cv:cv,t:t}}
    function pdfBlob(jpg,w,h,title){var te=new TextEncoder(),parts=[],off=0,offs=[];
      function add(x){var b=typeof x==='string'?te.encode(x):x;parts.push(b);off+=b.length}
      function obj(n,str){offs[n]=off;add(n+' 0 obj\n'+str+'\nendobj\n')}
      function hex(s){var r='FEFF';for(var i=0;i<s.length;i++)r+=('000'+s.charCodeAt(i).toString(16)).slice(-4).toUpperCase();return '<'+r+'>'}
      var cs='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
      add('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');
      obj(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>');
      offs[4]=off;add('4 0 obj\n<</Type/XObject/Subtype/Image/Width '+w+'/Height '+h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+jpg.length+'>>\nstream\n');add(jpg);add('\nendstream\nendobj\n');
      obj(5,'<</Length '+cs.length+'>>\nstream\n'+cs+'\nendstream');obj(6,'<</Title '+hex(title)+'/Producer (FAE Taounate)>>');
      var xo=off,x='xref\n0 7\n0000000000 65535 f \n';for(var i=1;i<=6;i++)x+=('000000000'+offs[i]).slice(-10)+' 00000 n \n';
      add(x+'trailer\n<</Size 7/Root 1 0 R/Info 6 0 R>>\nstartxref\n'+xo+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'})}
    function fonts(){if(!document.fonts||!document.fonts.load)return Promise.resolve();return Promise.all(['800 50px "Noto Kufi Arabic"','600 30px "Noto Kufi Arabic"','400 38px Amiri','700 38px Amiri'].map(function(f){return document.fonts.load(f,'الجامعة الحرة للتعليم U.G.T.M 0123').catch(function(){})})).then(function(){return new Promise(function(r){if(emb.complete)r();else{emb.onload=emb.onerror=r}})})}
    function dl(blob,name){var a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},4000)}
    function open(o,fm){hint.textContent=Lg('جاري تحضير الطلب…','Préparation…');ttl.textContent='';img.removeAttribute('src');
      if(dlg.showModal&&!dlg.open)dlg.showModal();else dlg.setAttribute('open','');
      fonts().then(function(){var r=draw(o);r.cv.toBlob(function(jb){jb.arrayBuffer().then(function(ab){
        var jpg=new Uint8Array(ab),pdf=pdfBlob(jpg,W,H,r.t.title+' - '+(o.nom||''));cur={o:o,fm:fm,t:r.t,jpg:jb,pdf:pdf,url:URL.createObjectURL(jb)};
        img.src=cur.url;ttl.textContent=r.t.title+(o.nom?' · '+o.nom:'');hint.textContent=fm?Lg('راجع الطلب، ثم أرسله إلى المكتب أو حمّله. للمديرية: اطبعه ووقّعه.','Vérifiez la demande, puis envoyez-la au bureau ou téléchargez-la.'):Lg('نسخة الطلب كما أرسلها صاحبه.','Copie de la demande telle qu’envoyée.');
        dlg.querySelector('[data-rq-do="send"]').hidden=!fm;
        var sh=dlg.querySelector('[data-rq-do="share"]'),file=null;try{file=new File([pdf],r.t.file+'.pdf',{type:'application/pdf'})}catch(e){}
        sh.hidden=!(file&&navigator.canShare&&navigator.canShare({files:[file]}));cur.file=file;
        if(window.faeEv)faeEv('طلب/معاينة/'+o.k)})},'image/jpeg',.9)})}
    function check(fm){var miss=[].slice.call(fm.querySelectorAll('[required]')).filter(function(x){return x.type!=='checkbox'&&!x.value.trim()});
      if(miss.length){miss[0].focus();var ok=fm.querySelector('.ok');if(ok){ok.textContent=Lg('المرجو ملء الخانات الإجبارية (*) أولا.','Merci de remplir d’abord les champs obligatoires (*).');ok.classList.add('bad');ok.hidden=false}return false}return true}
    function bodyText(t,o){return [t.to.join('\n'),'','الموضوع: '+t.subj,''].concat(t.body).concat(['','الاسم: '+(o.nom||''),'الهاتف: '+(o.tel||''),o.ref?'رقم الطلب: '+o.ref:'']).join('\n')}
    function mail(subj,body){var q=function(k,v){return k+'='+encodeURIComponent(v||'')};
      mdlg.querySelector('[data-ml="gmail"]').href='https://mail.google.com/mail/?view=cm&fs=1&'+q('to',EM)+'&'+q('su',subj)+'&'+q('body',body);
      mdlg.querySelector('[data-ml="outlook"]').href='https://outlook.live.com/mail/0/deeplink/compose?'+q('to',EM)+'&'+q('subject',subj)+'&'+q('body',body);
      mdlg.querySelector('[data-ml="app"]').href='mailto:'+EM+(subj||body?'?'+q('subject',subj)+'&'+q('body',body):'');
      mhint.textContent=body?Lg('حمّل ملف PDF أولا ثم أرفقه بالرسالة.','Téléchargez d’abord le PDF, puis joignez-le au message.'):'';
      if(mdlg.showModal&&!mdlg.open)mdlg.showModal();else mdlg.setAttribute('open','')}
    function closeD(d){if(d.close)d.close();else d.removeAttribute('open')}
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-rq-prev],[data-rq-do],[data-rq-close],[data-ml-close],[data-ml],[data-link="email"]');if(!b)return;
      if(b.hasAttribute('data-link')){e.preventDefault();mail('','');return}
      if(b.hasAttribute('data-rq-prev')){var fm=b.closest('form');if(!check(fm)||(window.faeBlank&&faeBlank(fm)))return;var oo=fm.querySelector('.ok.bad');if(oo)oo.hidden=true;if(!fm.dataset.ref)fm.dataset.ref=window.faeMkRef?faeMkRef():'';open(snap(fm,fm.dataset.ref).o,fm);return}
      if(b.hasAttribute('data-rq-close')){closeD(dlg);return}
      if(b.hasAttribute('data-ml-close')){closeD(mdlg);return}
      var ml=b.dataset.ml;if(ml){if(ml==='copy'){e.preventDefault();(navigator.clipboard?navigator.clipboard.writeText(EM):Promise.reject()).then(function(){mhint.textContent=Lg('تم نسخ العنوان.','Adresse copiée.')},function(){mhint.textContent=EM})}
        else if(ml!=='app'&&window.faeOpenOut){e.preventDefault();faeOpenOut(b.href)}return}
      if(!cur)return;var d=b.dataset.rqDo;
      if(d==='pdf'){dl(cur.pdf,cur.t.file+'.pdf');if(window.faeEv)faeEv('طلب/PDF/'+cur.o.k)}
      else if(d==='jpg'){dl(cur.jpg,cur.t.file+'.jpg')}
      else if(d==='print'){var pi=document.getElementById('prtImg');pi.onload=function(){prtOn();setTimeout(function(){window.print();setTimeout(prtOff,400)},50)};pi.src=cur.url}
      else if(d==='mail'){mail(cur.t.subj,bodyText(cur.t,cur.o))}
      else if(d==='share'&&cur.file){navigator.share({files:[cur.file],title:cur.t.title}).catch(function(){})}
      else if(d==='send'&&cur.fm){var f=cur.fm;closeD(dlg);if(f.requestSubmit)f.requestSubmit();else f.dispatchEvent(new Event('submit',{cancelable:true}));f.scrollIntoView({block:'end',behavior:'smooth'})}});
    function prtOn(){root.classList.add('prt');if(!document.getElementById('prtPage')){var st=document.createElement('style');st.id='prtPage';st.textContent='@page{size:A4;margin:0}';document.head.appendChild(st)}}
    function prtOff(){root.classList.remove('prt');var st=document.getElementById('prtPage');if(st)st.remove()}
    window.addEventListener('afterprint',prtOff);
    function route(){var h=location.hash;if(h.indexOf('#talab=')!==0)return;var o=dec(h.slice(7));if(o)open(o,null)}
    setTimeout(route,300);window.addEventListener('hashchange',route);
    function after(okEl,o){var b=document.createElement('button');b.type='button';b.className='btn btn-line btn-sm';b.style.marginTop='.5rem';b.textContent=Lg('حمّل نسختك من الطلب (PDF)','Télécharger votre demande (PDF)');b.addEventListener('click',function(){open(o,null)});okEl.appendChild(document.createElement('br'));okEl.appendChild(b)}
    return {snap:snap,open:open,after:after}
  })();

  /* ----- 6. Members' poll ----- */
  var POLL={id:'2026-12-trial', trial:true /* true = trial poll: "تجريبي مؤقت" note shown, voting ON (user 2026-12-09). For a real poll: new id + trial:false */, q:{ar:'ما هو الملف الذي تريد أن يعطيه المكتب الأولوية هذا الموسم؟',fr:'Quel dossier le bureau doit-il traiter en priorité cette saison ?'},
    opts:[{ar:'الحركة الانتقالية المحلية',fr:'Le mouvement local'},{ar:'السكن الوظيفي بالوسط القروي',fr:'Le logement de fonction en milieu rural'},{ar:'التعويضات المتأخرة',fr:'Les indemnités en retard'},{ar:'الاكتظاظ والخصاص في الأطر',fr:'Surcharge des classes et manque d\'effectifs'}]};
  var PREV=null;  /* previous poll results: {q:{ar,fr},res:[{ar,fr,p:%}]} — card hidden while null */
  /* Live poll via GoatCounter (no Google): each vote = event "poll/<id>/<n>"; totals read from the public counter
     (GoatCounter Settings > "Allow adding visitor counts on your website" must be ticked). */
  var GC_HOST='https://ugtmfae.goatcounter.com';
  (function(){var f=document.getElementById('pollForm');if(!f)return;var msg=document.getElementById('plMsg'),btn=f.querySelector('button[type=submit]'),res=null;
    var KEY='fae-poll-'+POLL.id,mine=-1;try{var m=localStorage.getItem(KEY);if(m!==null)mine=+m}catch(e){}
    function vpath(i){return 'poll/'+POLL.id+'/'+i}
    function one(i){return fetch(GC_HOST+'/counter/'+encodeURIComponent(vpath(i))+'.json').then(function(r){if(r.status===404)return 0;if(!r.ok)throw 0;return r.json().then(function(j){return parseInt(String(j.count).replace(/\D/g,''),10)||0})})}
    function load(){return Promise.all(POLL.opts.map(function(o,i){return one(i)})).then(function(c){
      if(mine>=0&&!c[mine])c[mine]=1;  /* own vote may take a few seconds to be counted */
      res={counts:c,total:c.reduce(function(x,y){return x+y},0),mine:mine};return res})}
    function bars(){var l=root.lang,t=res.total||0;
      return POLL.opts.map(function(o,i){var c=res.counts[i]||0,pc=t?Math.round(c*100/t):0;return '<div class="pl-bar'+(i===res.mine?' me':'')+'"><div><span>'+(i===res.mine?'✓ ':'')+esc(o[l])+'</span><b>'+pc+'%</b></div><span class="t"><i style="width:'+pc+'%"></i></span></div>'}).join('')+
        '<p class="pl-tot">'+t+' '+L(t===1?'صوت':(t===2?'صوتان':(t>=3&&t<=10?'أصوات':'صوتًا')),t===1?'vote':'votes')+'</p>'}
    function draw(){var l=root.lang,cur=(f.querySelector('input:checked')||{}).value;
      document.getElementById('plQ').textContent=POLL.q[l];
      if(mine>=0&&res){document.getElementById('plOpts').innerHTML=bars();btn.hidden=true;msg.hidden=false;msg.textContent=L('✓ شكرًا، تم احتساب صوتك.','✓ Merci, votre vote est enregistré.')}
      else{btn.hidden=false;document.getElementById('plOpts').innerHTML=POLL.opts.map(function(o,i){return '<label class="pl-o"><input type="radio" name="choix" value="'+i+'"'+(cur===String(i)?' checked':'')+'> '+esc(o[l])+'</label>'}).join('')}
      if(POLL.trial){document.getElementById('plDemo').hidden=false;var k=document.getElementById('plK');k.classList.add('demo');k.innerHTML='<i></i>'+L('استطلاع رأي المنخرطين · تجريبي','Consultation des adhérents · essai')}
      var pc=document.getElementById('plPQ').closest('.pl-c');if(pc)pc.hidden=!PREV;if(!PREV)return;
      document.getElementById('plPQ').textContent=PREV.q[l];
      document.getElementById('plRes').innerHTML=PREV.res.map(function(r){return '<div class="pl-bar"><div><span>'+esc(r[l])+'</span><b>'+r.p+'%</b></div><span class="t"><i style="width:'+r.p+'%"></i></span></div>'}).join('')}
    draw();onLang(draw);
    if(mine>=0)load().then(draw).catch(function(){});
    f.addEventListener('submit',function(e){e.preventDefault();var c=f.querySelector('input[name=choix]:checked');msg.hidden=false;
      if(!c){msg.textContent=L('اختر جوابًا أولًا.','Choisissez une réponse.');return}
      if(!(window.goatcounter&&goatcounter.count)){msg.textContent=L('تعذّر التصويت: عطّل مانع الإعلانات أو جرّب متصفحا آخر.','Vote impossible : désactivez le bloqueur de pubs ou changez de navigateur.');return}
      var i=+c.value;btn.disabled=true;msg.textContent=L('جارٍ التصويت…','Envoi…');
      try{goatcounter.count({path:vpath(i),title:'تصويت',event:true})}catch(x){}
      mine=i;try{localStorage.setItem(KEY,String(i))}catch(x){}
      load().catch(function(){var z=POLL.opts.map(function(){return 0});z[i]=1;res={counts:z,total:1,mine:i}}).then(function(){draw();btn.disabled=false;
        setTimeout(function(){load().then(draw).catch(function(){})},15000)})})})();


  /* ----- Member check on forms: number + phone must match the office list ----- */
  /* مفاتيح المنخرطين = بصمة (رقم المنخرط|آخر 9 أرقام من الهاتف). تُولَّد من صفحة #cartes */
  var MEMBER_KEYS=['6e21df36a2ee'];
  function memKey(id,ph){id=(id||'').toUpperCase().replace(/\s+/g,'');ph=(ph||'').replace(/\D/g,'').slice(-9);if(!id||ph.length<9)return Promise.resolve('');
    if(!(window.crypto&&crypto.subtle))return Promise.resolve('');
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode(id+'|'+ph)).then(function(b){return [].slice.call(new Uint8Array(b)).map(function(x){return ('0'+x.toString(16)).slice(-2)}).join('').slice(0,12)})}
  document.querySelectorAll('.mem').forEach(function(box){var fm=box.closest('form'),idIn=box.querySelector('.mem-id input'),wrap=box.querySelector('.mem-id'),st=box.querySelector('.mem-st'),hid=box.querySelector('input[name=statut_adherent]'),ph=fm.querySelector('input[type=tel]');
    function set(tag,val,msgAr,msgFr,ok){fm.dataset.mtag=tag;hid.value=val;st.textContent=msgAr?L(msgAr,msgFr):'';st.classList.toggle('yes',!!ok)}
    function upd(){var yes=(box.querySelector('input[name=membre]:checked')||{}).value==='oui';wrap.hidden=!yes;
      if(!yes){set('','غير منخرط / Non adhérent');return}
      var id=idIn.value,p=ph?ph.value:'';
      if(!id.trim()){set('⚠️ انخراط غير مؤكد · ','صرّح بأنه منخرط دون رقم / Se dit adhérent, sans numéro','أدخل رقم المنخرط المكتوب على بطاقتك.','Saisissez le numéro inscrit sur votre carte.');return}
      memKey(id,p).then(function(k){if(k&&MEMBER_KEYS.indexOf(k)>-1)set('✅ منخرط مؤكد · ','✅ منخرط مؤكد (الرقم والهاتف مطابقان للائحة) / Adhérent confirmé','✓ تم التعرف على انخراطك.','✓ Adhésion reconnue.',true);
        else set('⚠️ انخراط غير مؤكد · ','⚠️ صرّح بأنه منخرط لكن الرقم/الهاتف غير مطابق للائحة: '+id+' / Non confirmé','سيتحقق المكتب من رقمك (تأكد من استعمال نفس رقم الهاتف المسجل عند الانخراط).','Le bureau vérifiera votre numéro (utilisez le téléphone donné à l\'adhésion).')})}
    box.addEventListener('change',upd);idIn.addEventListener('input',upd);if(ph)ph.addEventListener('input',upd);
    fm.addEventListener('reset',function(){setTimeout(upd,0)});onLang(upd);upd()});

  /* ----- 8. Congratulations & condolences ----- */
  var NOTES=[
    /* a note dated in the future stays hidden until its day (Morocco time). Optional: k [عربي, français] = its own badge, pos = part of the picture shown on the card (CSS object-position) */
    /* {t:'tahni'|'promo'|'ret'|'occ'|'taazi', d:'YYYY-MM-DD', ar:'…', fr:'…', img:'docs/<العنوان>.jpg' (optional)} — the section stays hidden while this list is empty.
       Condolences (taazi): make the image with tools/condolence/ (manuscript frame), put it in docs/ and set img; the card shows it and opens it full size. */
    {t:'occ', d:'2027-01-14', k:['تهنئة','Vœux'], img:'docs/السنة الأمازيغية الجديدة 2977 - 14 يناير 2027.jpg',
     ar:'أسكاس أماينو امباركي 2977. بمناسبة حلول السنة الأمازيغية الجديدة، يهنئ المكتب الإقليمي للجامعة الحرة للتعليم بتاونات نساء ورجال التعليم بالإقليم، ويتمنى لهم سنة خير وعطاء.',
     fr:'Assegas amaynou ambarki 2977. À l\'occasion du Nouvel An amazigh, le bureau provincial de la FAE à Taounate présente ses vœux aux enseignantes et aux enseignants de la province et leur souhaite une année heureuse et fructueuse.'},
    {t:'occ', d:'2027-01-11', k:['ذكرى وطنية','Fête nationale'], img:'docs/ذكرى تقديم وثيقة المطالبة بالاستقلال - 11 يناير 2027.jpg',
     ar:'في الذكرى الثالثة والثمانين لتقديم وثيقة المطالبة بالاستقلال، يهنئ المكتب الإقليمي للجامعة الحرة للتعليم بتاونات نساء ورجال التعليم بالإقليم. كل عام والوطن بخير.',
     fr:'À l\'occasion du 83e anniversaire de la présentation du Manifeste de l\'Indépendance, le bureau provincial de la FAE à Taounate adresse ses félicitations aux enseignantes et aux enseignants de la province. Bonne fête au Maroc.'},
  ];
  /* shown from midnight of its day (Morocco time); holiday cards (occ) hide by themselves after 7 days */
  NOTES=NOTES.filter(function(n){var a=(Date.now()-Date.parse(n.d+'T00:00:00Z'))/864e5;return a>=0&&(n.t!=='occ'||a<7)});
  var NK={tahni:['🎉 تهنئة','🎉 Félicitations'],promo:['🎓 تهنئة بالنجاح','🎓 Réussite'],ret:['🌿 تقاعد','🌿 Retraite'],occ:['📚 مناسبة','📚 Journée mondiale'],taazi:['تعزية','Condoléances']};
  function notes(){var l=root.lang;if(!document.getElementById('ntRow'))return;var box=document.getElementById('ntRow').closest('.notes');if(box)box.hidden=!NOTES.length;document.getElementById('ntRow').innerHTML=NOTES.map(function(n){var k=n.k||NK[n.t]||NK.tahni;
    var dt=new Date(n.d+'T12:00:00').toLocaleDateString(l==='ar'?'ar-MA-u-nu-latn':'fr-FR',{day:'numeric',month:'long',year:'numeric'});
    var im=n.img?'<button type="button" class="nt-img" data-repimg="'+esc(n.img)+'" data-reptitle="'+esc(n.ar)+'" aria-label="'+(l==='ar'?'عرض الصورة':'Voir l\'image')+'"><img src="'+esc(n.img)+'" alt="" loading="lazy"'+(n.pos?' style="object-position:'+n.pos+'"':'')+'></button>':'';
    return '<article class="nt '+n.t+(n.img?' has-img':'')+'">'+im+'<span class="nt-k">'+(l==='ar'?k[0]:k[1])+'</span><p style="margin:0">'+esc(n[l])+'</p><time datetime="'+n.d+'">'+dt+'</time></article>'}).join('')}
  notes();onLang(notes);

  var links=[].slice.call(document.querySelectorAll('nav.main a'));
  var PGX=document.body.dataset.page;
  var allSecs=[].slice.call(document.querySelectorAll('main>section[id], #top'));var ALIAS={reports:'statements',archive:'statements','poll-sec':'voices'};
  var navLock=0;
  links.forEach(function(a,i){a.addEventListener('click',function(){navLock=Date.now();links.forEach(function(x,j){x.classList.toggle('on',j===i)})})});
  window.addEventListener('scroll',function(){if(Date.now()-navLock<1200||PGX&&PGX!=='home')return;var y=window.scrollY+140,cur=null;allSecs.forEach(function(s){if(s.offsetTop<=y)cur=s});var cid=cur?(ALIAS[cur.id]||cur.id):'top';var idx=-1;links.forEach(function(a,i){if(a.getAttribute('href')==='#'+cid)idx=i});
    if(!PGX&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)idx=links.length-1;
    links.forEach(function(a,i){a.classList.toggle('on',i===idx)})},{passive:true});
  window.FAE_IDX={EXAM:EXAM,PAST:PAST,MOB:MOB,ULINKS:ULINKS,ULCAT:ULCAT,DOCSG:DOCSG,ORGS:ORGS,CUR:CUR,CURCY:CURCY,SCH:SCH,COMMUNES:COMMUNES,NOTES:NOTES,norm:norm};
})();
