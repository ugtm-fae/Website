
/* Phone/app back button: closes the open window (viewer, search, card, "المزيد" sheet) instead of leaving the page or the installed app */
(function(){var ovs=[].slice.call(document.querySelectorAll('dialog')),sh=document.getElementById('msheet');if(sh)ovs.push(sh);
  function isOpen(e){return e.tagName==='DIALOG'?e.open:!e.hidden}
  function shut(e){if(e.tagName==='DIALOG'){if(e.close)e.close();else e.removeAttribute('open')}else{var b=document.getElementById('mMenuBtn');if(b&&!e.hidden)b.click()}}
  var pushed=false,t=0;
  function sync(){clearTimeout(t);t=setTimeout(function(){var any=ovs.some(isOpen);
    if(any&&!pushed){try{history.pushState({faeOv:1},'');pushed=true}catch(x){}}
    else if(!any&&pushed){pushed=false;if(history.state&&history.state.faeOv)history.back()}},60)}
  if(window.MutationObserver){var mo=new MutationObserver(sync);ovs.forEach(function(e){mo.observe(e,{attributes:true,attributeFilter:['open','hidden']})})}
  window.addEventListener('popstate',function(){if(!pushed)return;pushed=false;ovs.filter(isOpen).forEach(shut)});
})();
/* installed app on Android: outside links open in the phone's own browser (or the app that owns the link, e.g. WhatsApp),
   not in the app window (user, 2026-12-09). Chrome would show them in a "custom tab" inside the app, so we hand them to Android with an intent:// URL.
   iPhone keeps Apple's behaviour (Safari sheet): a web app can't do more there. */
(function(){var sa=matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: minimal-ui)').matches;
  var android=/android/i.test(navigator.userAgent);
  function intentUrl(u){var m=/^(https?):\/\/(.*)$/i.exec(u);if(!m)return u;
    return 'intent://'+m[2]+'#Intent;scheme='+m[1].toLowerCase()+';action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;S.browser_fallback_url='+encodeURIComponent(u)+';end'}
  function isOut(u){try{var x=new URL(u,location.href);return /^https?:$/.test(x.protocol)&&x.host!==location.host}catch(e){return false}}
  window.faeOpenOut=function(u){if(sa&&android&&isOut(u)){location.href=intentUrl(new URL(u,location.href).href);return}window.open(u,'_blank','noopener')};
  if(!(sa&&android))return;
  document.addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey)return;
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.hasAttribute('download')||!isOut(a.href))return;
    e.preventDefault();location.href=intentUrl(a.href)});
})();
/* install as app (PWA): button in the phone "المزيد" sheet (wanted again, user 2026-12-09) */
(function(){if(!('serviceWorker' in navigator)||location.protocol!=='https:')return;
  /* notifications (2026-12-21): once this browser allowed them, OneSignal registers the same sw.js with ?appId=… itself; registering plain sw.js here too would swap the worker back and forth */
  var reg=null;window.addEventListener('load',function(){
    var pushOwned=window.FAE_PUSH_ID&&window.Notification&&Notification.permission==='granted';
    (pushOwned?navigator.serviceWorker.ready:navigator.serviceWorker.getRegistration().then(function(r){
      if(r&&r.active&&/appId=/.test(r.active.scriptURL))return r;return navigator.serviceWorker.register('sw.js')})).then(function(r){reg=r}).catch(function(){})});
  var standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  /* installed app: it can stay open for days, so check for a new site version when it comes back to the screen, and offer a one-tap refresh */
  if(standalone){var hadCtrl=!!navigator.serviceWorker.controller;
    document.addEventListener('visibilitychange',function(){if(!document.hidden&&reg)reg.update().catch(function(){})});
    navigator.serviceWorker.addEventListener('controllerchange',function(){if(!hadCtrl||document.getElementById('updBar'))return;
      var u=document.createElement('button');u.type='button';u.id='updBar';u.className='upd-bar';u.innerHTML='<span class="ar">🔄 نسخة جديدة من الموقع · اضغط للتحديث</span><span class="fr">🔄 Nouvelle version · touchez pour actualiser</span>';
      u.addEventListener('click',function(){location.reload()});document.body.appendChild(u)})}
  var dp=null,btn=document.getElementById('instBtn'),ios=document.getElementById('instIos'),help=document.getElementById('instHelp');
  if(standalone||!btn)return;
  var isIos=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  btn.style.display='inline-flex';
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;if(help)help.style.display='none'});
  window.addEventListener('appinstalled',function(){dp=null;btn.style.display='none';if(help)help.style.display='none';if(ios)ios.style.display='none'});
  btn.addEventListener('click',function(){
    if(dp){dp.prompt();dp.userChoice.finally(function(){dp=null});return}
    if(isIos){if(ios)ios.style.display='block'}else if(help)help.style.display='block';
  });
  if(isIos&&ios)ios.style.display='block';
  /* home page card (user 2026-12-12): phones always (with a how-to hint when the browser has no install prompt); PC only when the browser can really install */
  var hc=document.getElementById('happ'),hb=document.getElementById('happBtn'),hh=document.getElementById('happHint');
  if(hc&&hb){var phone=/android|iphone|ipad|ipod|mobi/i.test(navigator.userAgent)||isIos;if(phone)hc.hidden=false;else hc.classList.add('is-pc');
    window.addEventListener('beforeinstallprompt',function(){hc.hidden=false;if(hh)hh.hidden=true});
    window.addEventListener('appinstalled',function(){hc.hidden=true});
    hb.addEventListener('click',function(){
      if(dp){dp.prompt();dp.userChoice.finally(function(){dp=null});return}
      if(!hh)return;var fr=document.documentElement.lang==='fr';
      hh.textContent=isIos?(fr?'iPhone : touchez Partager puis « Sur l\'écran d\'accueil ».':'على آيفون: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».'):(fr?'Ouvrez le menu du navigateur (⋮) puis « Installer l\'application ».':'افتح قائمة المتصفح (⋮) ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».');
      hh.hidden=false});
  }
})();

  /* ===== 1d. Notifications on phones and computers (OneSignal web push, user 2026-12-21) =====
     Our own Arabic/French buttons (#hnt card under the hero, button in the «المزيد» sheet), no OneSignal prompt.
     The SDK loads only on a click, or after load for a browser that already allowed notifications.
     sw.js imports OneSignal's worker code, and OneSignal registers it as sw.js?appId=… (scope /).
     iPhone/iPad: web notifications work only inside the app added to the home screen (iOS 16.4+), so outside it the button explains how. */
(function(){
  var ID=window.FAE_PUSH_ID;if(!ID||!('Notification' in window)||!('serviceWorker' in navigator)||location.protocol!=='https:')return;
  var ua=navigator.userAgent,isIos=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  var phone=/android|iphone|ipad|ipod|mobi/i.test(ua)||isIos,iosOut=isIos&&!standalone;
  if(!('PushManager' in window)&&!iosOut)return;
  if(Notification.permission==='denied')return;
  var card=document.getElementById('hnt'),sbtn=document.getElementById('pushSheetBtn'),btns=document.querySelectorAll('[data-push]'),hints=document.querySelectorAll('[data-push-hint]');
  if(card&&!phone)card.classList.add('is-pc');
  /* SDK: loaded once. OneSignal.init can run only once per page, so after a failed init the next tap reloads the page (2026-12-22 fix) */
  var loading=null,initFailed=false;
  function sdk(){if(loading)return loading;loading=new Promise(function(res,rej){
      var t=setTimeout(function(){rej('timeout')},20000);
      window.OneSignalDeferred=window.OneSignalDeferred||[];
      window.OneSignalDeferred.push(function(OS){OS.init({appId:ID,serviceWorkerPath:'sw.js',serviceWorkerParam:{scope:'/'},notificationClickHandlerMatch:'origin',notificationClickHandlerAction:'navigate'}).then(function(){clearTimeout(t);res(OS)},function(e){clearTimeout(t);initFailed=true;rej(e)})});
      var s=document.createElement('script');s.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';s.defer=true;
      s.onerror=function(){clearTimeout(t);s.remove();rej('blocked')};document.head.appendChild(s)});
    loading.catch(function(e){if(e==='blocked'||e==='timeout')loading=null});return loading}
  function fr(){return document.documentElement.lang==='fr'}
  function hint(ar,f){hints.forEach(function(h){h.textContent=fr()?f:ar;h.hidden=false})}
  function show(v){if(card)card.hidden=!v;if(sbtn)sbtn.hidden=!v}
  function done(){hints.forEach(function(h){h.hidden=true});if(sbtn)sbtn.hidden=true;
    if(card){card.classList.add('on');var b=card.querySelector('[data-push]');if(b)b.innerHTML='<span class="ar">✓ مفعّلة</span><span class="fr">✓ Activées</span>';setTimeout(function(){card.hidden=true},5000)}}
  function denied(){hint('الإشعارات محجوبة في إعدادات المتصفح لهذا الموقع. يمكنك السماح بها من رمز القفل بجانب العنوان.','Les notifications sont bloquées pour ce site. Autorisez-les via le cadenas à côté de l\'adresse.')}
  /* subscribe once permission is granted (no tap needed any more at this point) */
  function subscribe(OS){var P=OS.User.PushSubscription;if(P.optedIn&&P.id)return done();
    return Promise.resolve(P.optedIn?null:P.optIn()).then(function(){return new Promise(function(res,rej){
      var n=0;(function w(){if(P.optedIn&&P.id)return res();if(++n>40)return rej('no id');setTimeout(w,250)})()})}).then(done)}
  if(Notification.permission==='granted')window.addEventListener('load',function(){setTimeout(function(){
    sdk().then(function(OS){var P=OS.User.PushSubscription;if(!(P.optedIn&&P.id))show(true)}).catch(function(){show(true)})},1500)});
  else show(true);
  btns.forEach(function(b){b.addEventListener('click',function(){
    if(card&&card.classList.contains('on'))return;
    if(iosOut){hint('على آيفون: ثبّت التطبيق أولا (زر المشاركة ثم «إضافة إلى الشاشة الرئيسية»)، ثم افتحه من الشاشة الرئيسية واضغط «فعّل».','iPhone : installez d\'abord l\'application (Partager puis « Sur l\'écran d\'accueil »), ouvrez-la depuis l\'écran d\'accueil puis touchez « Activer ».');return}
    if(initFailed){location.reload();return}
    b.disabled=true;hints.forEach(function(h){h.hidden=true});
    /* the browser's own permission window opens AT ONCE, inside the tap (2026-12-22 fix): Safari (iPhone app), Firefox and Chrome refuse or hide
       a permission request made seconds later, after the SDK has downloaded; that was the «تعذّر التفعيل» error. The SDK loads at the same time. */
    var ask=Notification.permission==='granted'?Promise.resolve('granted'):new Promise(function(res){
      try{var p=Notification.requestPermission(res);if(p&&p.then)p.then(res,function(){res(Notification.permission)})}catch(e){res(Notification.permission)}});
    var lib=sdk();lib.catch(function(){});
    ask.then(function(perm){
      if(perm==='denied'||Notification.permission==='denied'){denied();return}
      if(perm!=='granted')return; /* window closed without a choice: the button simply stays */
      return lib.then(subscribe)})
    .catch(function(e){if(e==='blocked')hint('تعذّر تحميل خدمة الإشعارات. إن كان في المتصفح مانع للإعلانات فاسمح لهذا الموقع، أو تحقق من الاتصال ثم أعد المحاولة.','Le service de notifications n\'a pas pu se charger. Si un bloqueur de publicités est actif, autorisez ce site, ou vérifiez la connexion puis réessayez.');
      else hint('تعذّر إكمال التفعيل. اضغط «فعّل» مرة أخرى.','Activation non terminée. Touchez « Activer » à nouveau.')})
    .then(function(){b.disabled=false})})});
})();

  /* ===== مقالات / Articles =====
     Approved articles go in ARTICLES (newest first). Fields:
     {id:'slug', title:'…', cat:'union|pedago|rights|field|opinion|other', author:'…', role:'…', date:'YYYY-MM-DD',
      lang:'ar|fr|en', excerpt:'…', body:['paragraph 1','paragraph 2'], link:'optional Drive/PDF link'}
     Opinion pieces (cat:'opinion') get their own look; add pull:'one sentence taken verbatim from the text',
     cover:'assets/articles/<name>.jpg' (4:5 share image) and og:'…- معاينة.jpg' (1200x630), both made with tools/opinion/.
     Submissions go to Formspree: ARTICLE_FORM, or FORMSPREE_ID if left empty. */
  (function(){
    var ARTICLES=[
      {id:'ousfouri-hadf-sabt',title:'حذف يوم السبت وساعاته: أسبوع دراسي من 24 ساعة و10 دقائق بنظام الفترة الواحدة',
       sub:'4 ساعات و50 دقيقة يوميا، صباحا أو مساء، بالتعليم الابتدائي: المبررات والشروط والمسار الإجرائي',
       cat:'pedago',label:'مقال تربوي',labelFr:'Pédagogie',author:'يوسف عصفوري',authorFr:'Youssef Ousfouri',role:'أستاذ التعليم الابتدائي',roleFr:'Enseignant du primaire',date:'2026-12-13',lang:'ar',
       excerpt:'ليس المطلوب اليوم أن نُرحّل حصص السبت إلى باقي أيام الأسبوع، فنثقل يوم المتعلم ونطيل يوم الأستاذ. المطلوب هو حذف يوم السبت بساعاته، واعتماد فترة عمل واحدة يوميا مدتها 4 ساعات و50 دقيقة، صباحية أو مسائية.',
       pull:'ليس السؤال: كم ساعة يقضي المتعلم في القسم؟ بل: ماذا يتعلم فعلا خلال تلك الساعات؟',
       sig:['الأستاذ يوسف عصفوري','فاس، في 13 دجنبر 2026'],orig:1,
       cover:'assets/articles/مقال تربوي - حذف يوم السبت وساعاته - يوسف عصفوري.jpg',og:'assets/articles/مقال تربوي - حذف يوم السبت وساعاته - يوسف عصفوري - معاينة.jpg',pdf:'docs/مقال تربوي - حذف يوم السبت وساعاته - يوسف عصفوري.pdf',
       body:[{h:'تقديم'},
        {box:'ليس المطلوب اليوم أن نُرحّل حصص السبت إلى باقي أيام الأسبوع، فنثقل يوم المتعلم ونطيل يوم الأستاذ. المطلوب هو **حذف يوم السبت بساعاته**، واعتماد **فترة عمل واحدة يوميا مدتها 4 ساعات و50 دقيقة**، صباحية أو مسائية، بدل الجمع بين الصباح والمساء.'},
        'بهذا يصبح مجموع العمل الأسبوعي **24 ساعة و10 دقائق** (5 أيام × 4 س 50 د)، وهو الزمن الذي نقترحه **غلافا أسبوعيا للمتعلم وحصة عمل للأستاذ**. فالمطلب نابع من قناعة تربوية بسيطة: **جودة الزمن المدرسي أهم من طوله**.',
        {h:'أولا: من الفترتين إلى الفترة الواحدة'},
        {cmp:[['التنظيم الحالي','ستة أيام، منها أيام يجمع فيها المتعلم والأستاذ بين الفترة الصباحية والمسائية: ذهاب وإياب مرتين، ويوم دراسي طويل، وحصص مسائية متعبة.'],
              ['التنظيم المقترح','خمسة أيام فقط، وفي كل يوم **فترة واحدة متصلة من 4 س 50 د**: إما صباحا وإما مساء. يُحذف السبت بساعاته، ويصبح المجموع **24 س 10 د** أسبوعيا.']]},
        {h:'ثانيا: مبررات المقترح'},
        {ol:['**إيقاعات المتعلم:** طفل الابتدائي محدود القدرة على التركيز. فترة واحدة متصلة ومعقولة أنفع له من يوم مجزأ وطويل.',
             '**الجودة لا الكم:** أنظمة تعليمية معروفة تشتغل في الابتدائي بغلاف أسبوعي أقل، فالتعليم الابتدائي في فرنسا مثلا يعتمد 24 ساعة أسبوعيا.',
             '**واقع يوم السبت:** غياب مرتفع يجعل ساعاته مقررة على الورق وضائعة في الواقع.',
             '**تنقل واحد في اليوم:** تنتهي معاناة الذهاب والإياب مرتين، ويتناول الطفل وجبة الغداء في بيته، وتخف كلفة النقل المدرسي.',
             '**صحة الأستاذ واستقراره:** نصف يوم حر وعطلة أسبوعية من يومين، للإعداد والتصحيح والتكوين الذاتي والحياة الأسرية.',
             '**جاذبية المهنة:** تخفيف العبء الأسبوعي يحد من الإنهاك المهني.']},
        {h:'ثالثا: كيف يُنظَّم اليوم والأسبوع؟'},
        {tbs:[{cap:'توقيت الفترة الواحدة',head:['الفوج','التوقيت','المدة'],rows:[['الفوج الصباحي','من 08:00 إلى 12:50','4 س 50 د'],['الفوج المسائي','من 13:00 إلى 17:50','4 س 50 د']],note:'تتخلل الفترة استراحة قصيرة، و10 دقائق بين الفوجين لتهيئة الحجرة.'},
              {cap:'المجموع الأسبوعي',head:['اليوم','مدة العمل'],rows:[['الاثنين','4 س 50 د'],['الثلاثاء','4 س 50 د'],['الأربعاء','4 س 50 د'],['الخميس','4 س 50 د'],['الجمعة','4 س 50 د'],['المجموع المقترح','24 س 10 د']],tot:1}]},
        {ul:['**التناوب:** يتناوب الفوجان على الفترتين الصباحية والمسائية أسبوعيا أو دوريا، إنصافا للمتعلمين والأساتذة.',
             '**يوم الجمعة:** تُكيَّف الفترة المسائية بما يراعي صلاة الجمعة.']},
        {h:'رابعا: خصوصيات التعليم الابتدائي'},
        {ul:['**طفل من 6 إلى 12 سنة:** فترة واحدة متصلة من أقل من 5 ساعات تناسب قدرته على الانتباه، ويُفضَّل أن يستفيد السلك الأول من الفترة الصباحية كلما أمكن.',
             '**حماية التعلمات الأساس:** القراءة والكتابة والحساب تُبرمج في بداية الفترة، حين يكون التركيز في أعلى مستوياته.',
             '**الحجرات المشتركة والاكتظاظ:** الفترة الواحدة تسمح باستعمال الحجرة نفسها من طرف فوجين، صباحي ومسائي، دون إطالة اليوم ودون اللجوء إلى السبت.',
             '**الأقسام المشتركة والفرعيات:** في الوسط القروي تُخفف الفترة الواحدة عناء التنقل عن الأستاذ والمتعلمين.',
             '**النقل والإطعام والتعليم الأولي:** رحلة واحدة ذهابا وإيابا، وتنظيم أبسط للإطعام وللأقسام الأولية المدمجة.',
             '**الإنصاف بين الأسلاك:** أستاذ الابتدائي يشتغل ساعات أكثر من زميله في الإعدادي والتأهيلي، رغم أنه يدرّس عدة مواد لأطفال صغار.']},
        {tbs:[{cap:'توزيع مقترح للمواد على 24 س 10 د حسب المراحل',head:['المادة','المرحلة الأولى\n(المستويان 1 و2)','المرحلة الثانية\n(المستويان 3 و4)','المرحلة الثالثة\n(المستويان 5 و6)'],
              rows:[['اللغة العربية','7 س 45 د','7 س','6 س 20 د'],['اللغة الفرنسية','3 س 50 د','4 س 50 د','5 س 30 د'],['الرياضيات','4 س 50 د','4 س 50 د','4 س 50 د'],['النشاط العلمي','1 س 30 د','1 س 50 د','2 س'],
                    ['التربية الإسلامية','2 س 15 د','2 س','2 س'],['الاجتماعيات','—','1 س 30 د','1 س 30 د'],['التربية الفنية','2 س','50 د','50 د'],['التربية البدنية','2 س','1 س 20 د','1 س 10 د'],['المجموع الأسبوعي','24 س 10 د','24 س 10 د','24 س 10 د']],tot:1,
              note:'توزيع توضيحي للنقاش فقط، يحمي حصة اللغات والرياضيات. في المؤسسات التي تُدرَّس فيها اللغة الأمازيغية تُقتطع حصتها بشكل متوازن من باقي المواد.'}]},
        {h:'خامسا: الشروط التربوية المسبقة'},
        {ul:['**تخفيف المناهج والمقررات:** حذف التكرار والحشو، والتركيز على التعلمات الأساس.',
             '**إعادة هندسة الغلاف الزمني للمواد:** توزيع جديد يحمي المواد الأساس ويدمج المكونات المتقاربة.',
             '**إدماج الدعم في الزمن المدرسي:** برمجة الدعم والمعالجة داخل الفترة بدل إضافتها على هامش الأسبوع.',
             '**تدبير جديد للأنشطة الموازية:** في نصف اليوم الحر، عبر شراكات مع الجمعيات ودور الشباب والمكتبات.',
             '**تحديد خدمة الأستاذ في 24 س 10 د:** اعتماد المجموع الأسبوعي حصة عمل رسمية للأستاذ، دون المس بحقوقه المادية.']},
        {h:'سادسا: المسار الإجرائي للمطلب'},
        {box:'بما أن هذا المقترح ==يمس الغلاف الزمني الرسمي والمنهاج الدراسي وخدمة الأستاذ==، فإنه لا يمكن أن يُطبق بقرار من المؤسسة أو المديرية الإقليمية، بل يحتاج إلى **قرار مركزي**. والمسار المقترح كالآتي:'},
        {steps:[['توثيق المطلب ميدانيا','تجميع معطيات دقيقة: نسب الحضور يوم السبت، تعب المتعلمين في الحصص المسائية، كلفة التنقل مرتين في اليوم، آراء الأسر.'],
                ['النقاش داخل مجالس المؤسسة','يُناقش المقترح داخل **المجلس التربوي** و**مجلس التدبير**، وتُحرر محاضر تتضمن نموذج الفترة الواحدة، ويُرفع رأي المؤسسة عبر السلم الإداري.'],
                ['الترافع عبر الهيئات المهنية والنقابية','تتبنى الهيئات النقابية والجمعيات المهنية المقترح، وتدرجه ضمن ملفاتها المطلبية في **الحوار القطاعي** مع الوزارة.'],
                ['دراسة الأثر','دراسة علمية لأثر الفترة الواحدة وتقليص الساعات على التعلمات والمتعلمين والأسر، بمشاركة الخبراء والمفتشين.'],
                ['مراجعة المنهاج والغلاف الزمني','تُصدر الوزارة نصوصا تنظيمية تحدد الغلاف الجديد (24 س 10 د)، وتوزيع المواد، وخدمة الأستاذ.'],
                ['التجريب ثم التعميم','يُجرب التنظيم في عينة من المؤسسات بمختلف الأوساط، ثم يُقوَّم ويُعمم بشكل تدريجي.']]},
        {warn:'**تنبيه:** إلى حين صدور قرار رسمي، **لا يجوز لأي مؤسسة أن تطبق هذا التنظيم أو تحذف ساعات السبت من تلقاء نفسها**. دور الأستاذ والمؤسسة هو التوثيق والاقتراح والترافع.'},
        {h:'سابعا: أخطاء يجب تجنبها'},
        {ul:['**التطبيق الانفرادي** قبل صدور قرار رسمي.',
             '**تقليص الساعات دون تخفيف المقررات**، فيُطالب الأستاذ بالبرنامج نفسه في زمن أقل.',
             '**تثبيت فوج في الفترة المسائية طول السنة** دون تناوب.',
             '**تقديم المطلب كمطلب فئوي فقط**، بدل ربطه بمصلحة المتعلم.',
             '**إهمال رأي الأسر** في توقيت الفترتين.']},
        {h:'خاتمة'},
        'حذف يوم السبت بساعاته، واعتماد فترة واحدة من 4 ساعات و50 دقيقة يوميا، أي **24 ساعة و10 دقائق أسبوعيا**، ليس تراجعا عن الواجب، بل **دعوة إلى زمن مدرسي أقصر وأجود**. ونجاحه مرهون بمنهاج مخفف، وقرار رسمي مبني على دراسة الأثر، وحوار يشارك فيه الأستاذ والأسرة والإدارة.',
        'ليس السؤال: كم ساعة يقضي المتعلم في القسم؟ بل: ماذا يتعلم فعلا خلال تلك الساعات؟'],
       foot:'ملاحظة: يعبر هذا المقال عن رأي تربوي ومقترح للنقاش. الغلاف الزمني المعمول به حاليا يبقى ساري المفعول إلى حين صدور نص رسمي يعدله.'},
      {id:'ousfouri-lajna-oulya',title:'هل يكون لقاء "اللجنة العليا" غدا الجمعة محطة الحسم الفعلي وتسوية الملفات العالقة لرجال ونساء التعليم؟',cat:'opinion',author:'يوسف عصفوري',authorFr:'Youssef Ousfouri',role:'أستاذ التعليم الابتدائي',roleFr:'Enseignant du primaire',date:'2026-12-10',lang:'ar',
       excerpt:'تتجه أنظار نساء ورجال التعليم نحو مقر وزارة التربية الوطنية بالرباط، حيث يرتقب أن تنعقد غدا الجمعة 11 دجنبر 2026 أشغال اللجنة العليا للحوار الاجتماعي القطاعي.',
       pull:'وسط آمال بأن يفضي اجتماع الغد إلى قرارات عملية وجدولة زمنية واضحة تعيد الثقة إلى مسار الحوار القطاعي.',
       cover:'assets/articles/رأي - هل يكون لقاء اللجنة العليا محطة الحسم الفعلي - يوسف عصفوري.jpg',og:'assets/articles/رأي - هل يكون لقاء اللجنة العليا محطة الحسم الفعلي - يوسف عصفوري - معاينة.jpg',pdf:'docs/رأي - هل يكون لقاء اللجنة العليا محطة الحسم الفعلي - يوسف عصفوري.pdf',
       body:['تتجه أنظار نساء ورجال التعليم نحو مقر وزارة التربية الوطنية والتعليم الأولي والتكوين المهني والتأهيل بالرباط، حيث يرتقب أن تنعقد غدا الجمعة 11 دجنبر 2026 أشغال اللجنة العليا للحوار الاجتماعي القطاعي، برئاسة الوزير محمد نبيل بنعبد الله وحضور الكتاب العامين وقيادات النقابات التعليمية الخمس الأكثر تمثيلية.',
        'وتأتي هذه المحطة التفاوضية المفصلية، وهي الأولى من نوعها منذ تولي بنعبد الله حقيبة القطاع، تتويجا لأشغال اللجنة التقنية المشتركة التي انعقدت يوم الاثنين 7 دجنبر الجاري، والتي خصصت لتدقيق المعطيات التقنية والمالية المرتبطة بمختلف الملفات المطلبية تمهيدا لرفعها إلى طاولة الحسم السياسي والتدبيري.',
        'وتتصدر جدول أعمال هذا اللقاء حزمة من القضايا الجوهرية التي تشغل بال الشغيلة التعليمية، وفي مقدمتها استكمال أجرأة مضامين اتفاقي 10 و26 دجنبر 2023 ومعالجة الاختلالات المرتبطة بالنظام الأساسي، إلى جانب الحسم في صيغة تعميم التعويض التكميلي بعد إنهاء الوزارة لعملية احتساب كلفته المالية، فضلا عن تسوية ملفات الأقدمية الاعتبارية والترقيات العالقة والنظام الأساسي لهيئة الأساتذة المبرزين.',
        'كما ينتظر الفاعلون التربويون والنقابيون ما ستسفر عنه الجلسة بخصوص التفاعل مع مطالب تحسين الوضعية المادية والزيادة في الأجور، وإحداث درجة جديدة للترقي، ومراجعة ساعات العمل وإقرار عطلة يوم السبت، وسط آمال بأن يفضي اجتماع الغد إلى قرارات عملية وجدولة زمنية واضحة تعيد الثقة إلى مسار الحوار القطاعي.']},
      {id:'ousfouri-taounate',title:'الجامعة الحرة بتاونات',cat:'opinion',author:'يوسف عصفوري',authorFr:'Youssef Ousfouri',role:'أستاذ التعليم الابتدائي',roleFr:'Enseignant du primaire',date:'2026-12-10',lang:'ar',
       excerpt:'عملت مع السيد الكاتب الإقليمي لأكثر من عشر سنوات و بعد أن خرج هذا الموقع للوجود أود أن أكون أول من يبدي رأيه في العمل و في الشخص بكل تجرد و موضوعية.',
       pull:'تغير المدير و الوفاء واحد، تغير الزمن و المبدأ راسخ، مرت السنون و الهم واحد، تغير الأب و خلفه باق.',
       cover:'assets/articles/رأي - الجامعة الحرة بتاونات - يوسف عصفوري.jpg',og:'assets/articles/رأي - الجامعة الحرة بتاونات - يوسف عصفوري - معاينة.jpg',pdf:'docs/رأي - الجامعة الحرة بتاونات - يوسف عصفوري.pdf',
       body:['عملت مع السيد الكاتب الإقليمي لأكثر من عشر سنوات و بعد أن خرج هذا الموقع للوجود أود أن أكون أول من يبدي رأيه في العمل و في الشخص بكل تجرد و موضوعية، السي محمد الكنوني هو من علمني أبجديات العمل النقابي و جعلني أواجه كل الصعاب و التعسفات الإدارية بحكمة الفلاسفة و قوة المحاربين و هو من لقنني خوض دروب النضال.',
        'الكنوني علم ارتبط اسمه بالجامعة الحرة بتاونات كيف لا و هو من ضحى من أجل التنظيم و أرسى هياكله... كنت كاتبا محليا بالولجة التابعة لمديرية تاونات لسنوات و لا أنسى الصديق علي أكليد المناضل الشرس، صديق شكل أرشيفا و كتبه رفقة الكاتب الإقليمي الدكتور الكنوني و كانا لي سندا قويا في الميدان و صرت بهما أقوى و أمتن و واثقا من نفسي و كلي فيهما ثقة، لا أنسى شكر الأخ علي أكليد و الإشادة به.',
        'سي الكنوني كأني بالزمن يعود الهنيهة بين عبارتين أو مسميين... محمد كنوني رئيس التحرير و يوسف عصفوري مدير النشر.',
        'اليوم محمد كنوني رئيس التحرير و بدر الدين عصفوري (الابن) مدير النشر.',
        'تغير المدير و الوفاء واحد، تغير الزمن و المبدأ راسخ، مرت السنون و الهم واحد، تغير الأب و خلفه باق.',
        'كنت و مازلت أعتبرك أسدا من ليوث الجامعة الحرة و بك و معك جابهنا الصعاب و صار المستحيل ممكنا.',
        'الأخ الكنوني أنجب ما صنعت الجامعة الحرة و أكفأ كاتب إقليمي عرفته تاونات قوي في الترافع صادق و خدوم...',
        'وددت أن أكون أول من يعبر من خلال منبركم و كل التوفيق سأتمناه لكم دام لكم التألق و التميز...']}
    ];window.FAE_ARTICLES=ARTICLES;
    var ARTICLE_FORM='xoewvgkl';  // مقالات
    var CATS={union:['شؤون نقابية','Affaires syndicales'],pedago:['تربية وبيداغوجيا','Pédagogie'],rights:['حقوق ومسار مهني','Droits et carrière'],field:['تجارب من الميدان','Expériences de terrain'],opinion:['رأي','Opinion'],other:['أخرى','Autre']};
    var root=document.documentElement;
    function L(a,f){return root.lang==='ar'?a:f}
    function esc(t){return String(t||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
    function rich(t){return esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/==(.+?)==/g,'<b class="at-rk">$1</b>')}
    function cell(t){var x=String(t).split('\n');return rich(x[0])+(x[1]?'<small>'+rich(x[1])+'</small>':'')}
    function tbl(o){return '<figure class="at-t"><figcaption>'+rich(o.cap||'')+'</figcaption><div class="at-sc"><table><thead><tr>'+o.head.map(function(h){return '<th>'+cell(h)+'</th>'}).join('')+'</tr></thead><tbody>'+
      o.rows.map(function(r,i){return '<tr'+(o.tot&&i===o.rows.length-1?' class="at-tot"':'')+'>'+r.map(function(c){return '<td>'+cell(c)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'+(o.note?'<p class="at-n">'+rich(o.note)+'</p>':'')+'</figure>'}
    /* article body: a string = paragraph (**bold**, ==red bold==); or {h} heading, {box}, {warn}, {cmp:[[t,x],[t,x]]}, {ol:[]}, {ul:[]}, {steps:[[t,x]]}, {tbs:[{cap,head,rows,tot,note}]} */
    function blk(p){if(typeof p==='string')return '<p>'+rich(p)+'</p>';
      if(p.h)return '<h3 class="at-h">'+rich(p.h)+'</h3>';
      if(p.box)return '<div class="at-box">'+rich(p.box)+'</div>';
      if(p.warn)return '<div class="at-box at-warn">'+rich(p.warn)+'</div>';
      if(p.cmp)return '<div class="at-cmp">'+p.cmp.map(function(c,i){return '<div class="at-c'+(i?' at-new':'')+'"><b>'+rich(c[0])+'</b><span>'+rich(c[1])+'</span></div>'}).join('')+'</div>';
      if(p.ol||p.ul)return '<'+(p.ol?'ol':'ul')+' class="at-l">'+(p.ol||p.ul).map(function(x){return '<li>'+rich(x)+'</li>'}).join('')+'</'+(p.ol?'ol':'ul')+'>';
      if(p.steps)return '<ol class="at-st">'+p.steps.map(function(x){return '<li><b>'+rich(x[0])+'</b><span>'+rich(x[1])+'</span></li>'}).join('')+'</ol>';
      if(p.tbs)return '<div class="at-tbs">'+p.tbs.map(tbl).join('')+'</div>';
      return ''}
    function flat(b){return typeof b==='string'?b.replace(/\*\*|==/g,''):b&&typeof b==='object'?Object.keys(b).map(function(k){return flat(b[k])}).join(' '):''}
    window.faeArtText=function(a){return (a.body||[]).map(flat).join(' ')};
    function fmtDate(d,ar){try{return new Date(d+'T12:00:00').toLocaleDateString(ar||root.lang==='ar'?'ar-MA':'fr-FR',{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}}
    var list=document.getElementById('artList'),chips=document.getElementById('artChips'),q=document.getElementById('artQ'),cur='all';
    function phs(){[].forEach.call(document.querySelectorAll('#arC option'),function(o){o.textContent=root.lang==='ar'?o.dataset.ar:o.dataset.fr});[].forEach.call(document.querySelectorAll('#articles [data-ph-fr]'),function(el){if(!el.dataset.phAr)el.dataset.phAr=el.placeholder;el.placeholder=root.lang==='ar'?el.dataset.phAr:el.dataset.phFr})}
    function drawChips(){
      var used={};ARTICLES.forEach(function(a){used[a.cat]=1});
      var keys=Object.keys(CATS).filter(function(k){return used[k]});
      chips.hidden=!ARTICLES.length;q.parentNode.hidden=!ARTICLES.length;
      chips.innerHTML='<button type="button" class="chip" data-c="all" aria-pressed="'+(cur==='all')+'">'+L('الكل','Tous')+'</button>'+keys.map(function(k){return '<button type="button" class="chip" data-c="'+k+'" aria-pressed="'+(cur===k)+'">'+esc(L(CATS[k][0],CATS[k][1]))+'</button>'}).join('')}
    function draw(){
      phs();drawChips();
      if(!ARTICLES.length){list.innerHTML='<div class="art-empty"><div class="ae-i"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></div><h3>'+L('كن أول من ينشر مقالًا','Soyez le premier à publier')+'</h3><p>'+L('لم يُنشر أي مقال بعد. شارك رأيك أو تجربتك في القسم أو قراءتك لمستجدات القطاع، وسيظهر مقالك هنا بعد مراجعته.','Aucun article pour l\'instant. Partagez votre avis, votre expérience en classe ou votre lecture de l\'actualité du secteur : votre texte apparaîtra ici après relecture.')+'</p><button type="button" class="btn btn-ink btn-sm" id="artGo">'+L('اكتب مقالك','Écrire un article')+'</button></div>';
        document.getElementById('artGo').onclick=function(){var t=document.getElementById('arT');t.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){t.focus({preventScroll:true})},400)};return}
      var s=(q.value||'').trim().toLowerCase();
      var rows=ARTICLES.filter(function(a){return (cur==='all'||a.cat===cur)&&(!s||(a.title+' '+a.author+' '+(a.role||'')+' '+(a.excerpt||'')).toLowerCase().indexOf(s)>-1)});
      if(!rows.length){list.innerHTML='<p style="color:var(--ink-soft)">'+L('لا توجد نتائج.','Aucun résultat.')+'</p>';return}
      list.innerHTML=rows.map(function(a){var c=a.label?[a.label,a.labelFr||CATS[a.cat][1]]:CATS[a.cat]||CATS.other,dir=a.lang==='ar'?'rtl':'ltr',fA=L('',1)&&a.authorFr?a.authorFr:a.author,fR=L('',1)&&a.roleFr?a.roleFr:a.role;
        var acts='<span class="ac-b">'+window.SHARE_HTML('').replace(/data-doc=""/g,'data-share="article-'+esc(a.id)+'" data-title="'+esc(a.title)+'"')+'<button type="button" class="btn btn-gold btn-sm" data-read="'+esc(a.id)+'">'+L('اقرأ المقال','Lire')+'</button></span>';
        if(!a.plain)return '<article class="art-c op" id="article-'+esc(a.id)+'"><div class="op-hd"><span class="op-k">'+esc(L(c[0],c[1]+(a.lang==='ar'?' · article en arabe':'')))+'</span><h3 dir="'+dir+'">'+esc(a.title)+'</h3></div>'+
          (a.pull?'<blockquote class="op-q" dir="'+dir+'">'+esc(a.pull)+'</blockquote>':'')+(a.excerpt?'<p class="op-x" dir="'+dir+'">'+esc(a.excerpt)+'</p>':'')+
          '<div class="op-f"><span class="op-by"><span class="op-av" aria-hidden="true">'+esc((fA||'?').trim().charAt(0))+'</span><span><b>'+esc(fA)+'</b><small>'+(fR?esc(fR)+' · ':'')+esc(fmtDate(a.date))+'</small></span></span>'+acts+'</div></article>';
        return '<article class="art-c" id="article-'+esc(a.id)+'"><span class="ac-k">'+esc(L(c[0],c[1]))+'</span><h3 dir="'+dir+'">'+esc(a.title)+'</h3>'+(a.excerpt?'<p dir="'+dir+'">'+esc(a.excerpt)+'</p>':'')+
          '<div class="ac-f"><span><b>'+esc(a.author)+'</b>'+(a.role?' · '+esc(a.role):'')+' · '+esc(fmtDate(a.date))+'</span><span class="ac-b">'+window.SHARE_HTML('').replace(/data-doc=""/g,'data-share="article-'+esc(a.id)+'" data-title="'+esc(a.title)+'"')+'<button type="button" class="btn btn-gold btn-sm" data-read="'+esc(a.id)+'">'+L('اقرأ المقال','Lire')+'</button></span></div></article>'}).join('')}
    function openArt(id){
      var a=ARTICLES.filter(function(x){return x.id===id})[0];if(!a)return;
      if(a.link&&!(a.body&&a.body.length)){(window.faeOpenOut||function(u){window.open(u,'_blank','noopener')})(a.link);return}
      var v=document.getElementById('viewer'),vb=document.getElementById('vBody'),c=a.label?[a.label,a.labelFr||CATS[a.cat][1]]:CATS[a.cat]||CATS.other,dir=a.lang==='ar'?'rtl':'ltr';
      document.getElementById('vTitle').textContent=a.title;document.getElementById('vDl').hidden=true;
      if(!a.plain){var av='<span class="op-av" aria-hidden="true">'+esc((a.author||'?').trim().charAt(0))+'</span>';
        var pq=false,bod=(a.body||[]).map(function(p){if(a.pull&&!pq&&typeof p==='string'&&p.trim()===a.pull.trim()){pq=true;return '<blockquote class="op-q">'+esc(p)+'</blockquote>'}return blk(p)}).join('');
        if(a.pull&&!pq)bod='<blockquote class="op-q">'+esc(a.pull)+'</blockquote>'+bod;
        var dl=(a.pdf?'<a href="'+encodeURI(a.pdf)+'" download>'+L('⬇️ تحميل المقال PDF','⬇️ Télécharger l\'article (PDF)')+'</a>':'')+(a.cover?'<a href="'+encodeURI(a.cover)+'" download>'+L('⬇️ صورة المقال للمشاركة','⬇️ Image à partager')+'</a>':'');
        vb.innerHTML='<div class="rd op" dir="'+dir+'"><div class="rdo-hd"><span class="rdo-ring"><img src="assets/emblem.png" alt=""></span><span class="rdo-org"><b>'+L('الجامعة الحرة للتعليم','Fédération Autonome de l\'Enseignement')+'</b><small>'+L('المكتب الإقليمي بتاونات · الاتحاد العام للشغالين بالمغرب','Bureau provincial de Taounate · UGTM')+'</small></span><span class="op-k">'+esc(L(c[0],c[1]))+'</span></div>'+
          '<div class="rdo-in"><h2>'+esc(a.title)+'</h2>'+(a.sub?'<p class="rdo-sub">'+esc(a.sub)+'</p>':'')+'<div class="rdo-au">'+av+'<span><b>'+esc(a.author)+'</b><small>'+(a.role?esc(a.role)+' · ':'')+esc(fmtDate(a.date,a.lang!=='fr'&&dir==='rtl'))+'</small></span></div><div class="rdo-rule"></div>'+
          (a.orig&&a.pdf?(a.cover?'<img class="rdo-cov" src="'+esc(a.cover)+'" alt="">':'')+'<h5 class="nw-doch">'+L('المقال كما كتبه صاحبه','L\'article tel que rédigé par son auteur')+'</h5><div class="nw-doc">'+(function(){var h='',n=(window.FAE_PDF_PAGES||{})[a.pdf]||1,b=a.pdf.replace(/^docs\//,'docs/pages/').replace(/\.pdf$/,'');for(var i=1;i<=n;i++)h+='<img loading="lazy" src="'+esc(b+' - صفحة '+i+'.jpg')+'" alt="'+L('صفحة ','Page ')+i+'">';return h})()+'</div>':'<div class="rd-body">'+bod+'</div>')+(a.orig?'':'<div class="rdo-sig"><b>'+esc(a.sig?a.sig[0]:a.author)+'</b>'+(a.sig?'<small>'+esc(a.sig[1])+'</small>':a.role?'<small>'+esc(a.role)+'</small>':'')+'</div>')+
          (dl?'<p class="rdo-img">'+dl+'</p>':'')+(a.foot&&!a.orig?'<p class="rdo-dis">'+esc(a.foot)+'</p>':'')+(a.cat==='opinion'?'<p class="rdo-dis">'+L('مقال رأي يعبّر عن وجهة نظر كاتبه ولا يلزم المكتب.','Tribune : elle n\'engage que son auteur.')+'</p>':'')+'</div>'+
          '<div class="rdo-ft">'+L('معا من أجل مدرسة عمومية ذات جودة، ومن أجل كرامة نساء ورجال التعليم','Ensemble pour une école publique de qualité et pour la dignité des enseignantes et enseignants')+'</div></div>';
        faeMore('article-'+a.id);if(v.faeCancelClose)v.faeCancelClose();vb.scrollTop=0;if(v.showModal&&!v.open)v.showModal();else v.setAttribute('open','');return}
      vb.innerHTML='<div class="rd" dir="'+dir+'"><h2 style="margin:0 0 .3rem">'+esc(a.title)+'</h2><div class="rd-meta">'+esc(a.author)+(a.role?' · '+esc(a.role):'')+' · '+esc(fmtDate(a.date))+' · '+esc(L(c[0],c[1]))+'</div><div class="rd-body">'+(a.body||[]).map(blk).join('')+'</div>'+(a.link?'<p><a href="'+esc(a.link)+'" target="_blank" rel="noopener">'+L('فتح الملف الأصلي','Ouvrir le fichier original')+'</a></p>':'')+'<p style="font-size:.8rem;color:#7a5566;margin-top:1.5rem">'+L('المقال يعبّر عن رأي كاتبه ولا يلزم المكتب.','Cet article n\'engage que son auteur.')+'</p></div>';
      faeMore('article-'+a.id);if(v.faeCancelClose)v.faeCancelClose();vb.scrollTop=0;if(v.showModal&&!v.open)v.showModal();else v.setAttribute('open','')}
    window.faeOpenArt=openArt;
    if(!list)return;
    chips.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;cur=b.dataset.c;draw()});
    q.addEventListener('input',draw);
    list.addEventListener('click',function(e){var b=e.target.closest('[data-read]');if(b)openArt(b.dataset.read)});
    new MutationObserver(draw).observe(root,{attributes:true,attributeFilter:['lang']});
    draw();
    function artHash(){if(!/^#article-/.test(location.hash))return;var id=location.hash.slice(9),el=document.getElementById('article-'+id);if(el)setTimeout(function(){el.scrollIntoView({block:'center'});openArt(id)},300)}
    artHash();window.addEventListener('hashchange',artHash); /* also when the page is already open and only the hash changes */
    /* submission */
    var fm=document.getElementById('artForm'),ok=fm.querySelector('.ok'),btn=fm.querySelector('button[type=submit]');
    function m(a,f,bad){ok.textContent=L(a,f);ok.classList.toggle('bad',!!bad);ok.hidden=false}
    fm.querySelectorAll('.auth1').forEach(function(c){c.addEventListener('change',function(){if(c.checked)fm.querySelectorAll('.auth1').forEach(function(o){if(o!==c)o.checked=false})})});
    fm.addEventListener('submit',function(e){e.preventDefault();
      var miss=[].slice.call(fm.querySelectorAll('[required]')).filter(function(x){return x.type==='checkbox'?!x.checked:!x.value.trim()});
      if(miss.length){miss[0].focus();m('المرجو ملء الخانات الإجبارية (*) والموافقة على الشرط.','Merci de remplir les champs obligatoires (*) et de cocher la case.',true);return}
      var au=fm.querySelector('.auth1:checked');if(!au){fm.querySelector('.auth1').focus();m('اختر إحدى الخانتين: المقال من تأليفك أو ليس من تأليفك.','Cochez une des deux cases : vous êtes l\'auteur·e ou non.',true);return}
      if(au.value.indexOf('ليس')===0&&!fm.note.value.trim()){fm.note.focus();m('اذكر اسم الكاتب الأصلي ومصدر المقال في خانة الملاحظة.','Indiquez l\'auteur·e et la source dans la note.',true);return}
      var txt=fm.texte.value.trim(),lnk=fm.lien_drive.value.trim();
      if(!txt&&!lnk){fm.texte.focus();m('أضف نص المقال أو رابط الملف.','Ajoutez le texte de l\'article ou le lien du fichier.',true);return}
      if(txt&&txt.split(/\s+/).length<80&&!lnk){fm.texte.focus();m('المقال قصير جدًا (أقل من 80 كلمة).','Article trop court (moins de 80 mots).',true);return}
      var fid=ARTICLE_FORM||window.FORMSPREE_ID||'';
      if(!fid){m('خدمة الإرسال لم تُفعَّل بعد. سيتم تفعيلها قريبًا.','L\'envoi n\'est pas encore activé. Il le sera très bientôt.',true);return}
      btn.disabled=true;var fd=new FormData(fm);fd.append('_subject','[مقال للمراجعة]'+(au.value.indexOf('ليس')===0?'[منقول] ':' ')+fm.titre.value.trim()+' · '+fm.auteur.value.trim());
      fetch('https://formspree.io/f/'+fid,{method:'POST',body:fd,headers:{'Accept':'application/json'}})
        .then(function(r){if(!r.ok)throw 0;fm.reset();m('شكرًا! وصل مقالك إلى المكتب، وسيُنشر هنا بعد مراجعته.','Merci ! Votre article est bien arrivé ; il sera publié ici après relecture.')})
        .catch(function(){m('تعذّر الإرسال. المرجو المحاولة لاحقًا.','Échec de l\'envoi. Réessayez plus tard.',true)})
        .then(function(){btn.disabled=false})});
  })();
