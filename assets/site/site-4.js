
/* ===== Site search (context-aware): results from the section/tab the visitor is on come first ===== */
(function(){
  var root=document.documentElement,X=window.FAE_IDX;if(!X)return;
  var dlg=document.getElementById('srch'),inp=document.getElementById('srchQ'),out=document.getElementById('srchOut'),scopeEl=document.getElementById('srchScope');
  if(!dlg)return;
  function L(a,f){return root.lang==='ar'?a:f}
  function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var norm=X.norm;
  /* contexts: [key, ar label, fr label] */
  var CTX={docs:['الوثائق الإدارية','Documents administratifs'],cal:['رزنامة الأستاذ','Calendrier de l\'enseignant'],cur:['المقررات الدراسية','Programmes scolaires'],sch:['المؤسسات التعليمية','Établissements'],exam:['الامتحان المهني','Examen professionnel'],leave:['الرخص','Congés'],career:['المسار المهني','Carrière'],links:['روابط مفيدة','Liens utiles'],
    stm:['البلاغات والبيانات','Communiqués'],act:['الأنشطة','Activités'],svc:['الانخراط والخدمات','Adhésion et services'],art:['المقالات','Articles'],site:['أقسام الموقع','Rubriques du site']};
  var TABCTX={tabWhat:'leave',tabCal:'cal',tabDocs:'docs',tabCur:'cur',tabSch:'sch',tabLeave:'leave',tabStrike:'leave',tabExam:'exam',tabTen:'career',tabHar:'career',tabPay:'career',tabRet:'career',tabLinks:'links',tabStm:'stm',tabRep:'stm',tabJoin:'svc',tabGriev:'svc',tabLegal:'svc',tabContact:'svc'};
  var SECCTX={news:'act',statements:'stm',archive:'stm',services:'svc',articles:'art'};
  /* where the visitor is now: the section under the upper part of the screen, and its open tab */
  function here(){var secs=[].slice.call(document.querySelectorAll('main>section[id]')),cur=null,lim=innerHeight*.45;
    secs.forEach(function(s){if(s.getBoundingClientRect().top<=lim)cur=s});
    if(!cur||cur.getBoundingClientRect().bottom<60)return null;
    var t=cur.querySelector('[role=tab][aria-selected="true"]');
    return (t&&TABCTX[t.id])||SECCTX[cur.id]||null}
  /* ---- index ---- */
  var IDX=null;
  function txt(el){return el?el.textContent.replace(/\s+/g,' ').trim():''}
  function build(){var I=[],on={};X.ORGS.forEach(function(o){on[o[0]]=o});
    X.DOCSG.forEach(function(d){var o=on[d.o]||['','',''];I.push({c:'docs',ar:d.ar,fr:d.fr,sar:o[1]+(d.dar?' · '+d.dar:''),sfr:o[2]+(d.dfr?' · '+d.dfr:''),k:[d.ar,d.fr,d.dar,d.dfr,o[1],o[2]].join(' '),
      file:d.file,go:d.file?null:function(){goTab('tabDocs',function(){var q=document.getElementById('dq');q.value=d.ar;q.dispatchEvent(new Event('input'))},'dq')}})});
    (X.PAST||[]).forEach(function(d){I.push({c:'docs',ar:'موضوع امتحان الكفاءة المهنية '+d.y+': '+d.ar,fr:'Sujet de l’examen professionnel '+d.y+' : '+d.fr,sar:'الامتحان المهني · نسخة متداولة'+(d.u?' · في موقع Wadifa Info (قد تظهر إعلانات)':''),sfr:'Examen professionnel · copie de candidat'+(d.u?' · sur Wadifa Info (publicités possibles)':''),k:['موضوع مواضيع امتحان الكفاءة المهنية الامتحان المهني',d.y,d.ar,d.fr,'sujet examen professionnel'].join(' '),file:d.file,url:d.u})});
    (X.EXAM||[]).forEach(function(d){I.push({c:'docs',ar:'توصيف امتحان الكفاءة المهنية 2026: '+d.ar,fr:'Examen d’aptitude professionnelle 2026 : '+d.fr,sar:'الامتحان المهني · وثيقة رسمية',sfr:'Examen professionnel · document officiel',k:['توصيف امتحان الكفاءة المهنية الامتحان المهني',d.ar,d.fr,'examen aptitude professionnelle'].join(' '),file:d.file})});
    var uc={};(X.ULCAT||[]).forEach(function(c){uc[c[0]]=c});
    (X.ULINKS||[]).forEach(function(x){var c=uc[x.c]||['','',''];I.push({c:'links',ar:x.ar,fr:x.fr,sar:c[1]+' · '+x.dar,sfr:c[2]+' · '+x.dfr,k:[x.ar,x.fr,x.dar,x.dfr,x.u,c[1],c[2]].join(' '),url:x.u})});
    var cy={};X.CURCY.forEach(function(c){cy[c[0]]=c});
    X.CUR.forEach(function(d){var c=cy[d.cy]||['','',''],s=d.sub||['',''];I.push({c:'cur',ar:d.ar,fr:d.fr,sar:c[1]+(s[0]?' · '+s[0]:''),sfr:c[2]+(s[1]?' · '+s[1]:''),k:[d.ar,d.fr,d.dar,d.dfr,c[1],c[2],s[0],s[1]].join(' '),file:d.file,go:d.file?null:function(){goTab('tabCur')}})});
    var CY={p:['ابتدائي','Primaire'],c:['إعدادي','Collège'],l:['تأهيلي','Lycée']};
    X.SCH.forEach(function(s){var cm=X.COMMUNES[s.c]||['',''],y=CY[s.cy]||['',''];I.push({c:'sch',ar:s.ar,fr:s.fr||s.ar,sar:y[0]+' · '+cm[0]+' · '+s.code,sfr:y[1]+' · '+cm[1]+' · '+s.code,k:[s.code,s.ar,s.fr,cm[0],cm[1],y[0],y[1]].join(' '),
      go:function(){goTab('tabSch',function(){var c2=document.getElementById('sc2'),lv=document.getElementById('sl'),q=document.getElementById('sq');if(c2&&c2.value){c2.value='';c2.dispatchEvent(new Event('change'))}if(lv&&lv.value){lv.value='';lv.dispatchEvent(new Event('change'))}q.value=s.ar;q.dispatchEvent(new Event('input'))},'sq')}})});
    (window.FAE_DOCS||[]).forEach(function(d){I.push({c:'stm',ar:d.ar,fr:d.fr,sar:d.no+' · '+d.d.split('-').reverse().join('/'),sfr:d.no+' · '+d.d.split('-').reverse().join('/'),k:[d.ar,d.fr,d.sar,d.sfr,d.no,d.d].join(' '),arc:d.file,title:d.ar,
      go:d.file?null:function(){jump(document.getElementById('doc-'+d.id)||document.getElementById('archive'),'doc-'+d.id)}})});
    [].slice.call(document.querySelectorAll('#news article.card')).forEach(function(a){var h=a.querySelector('h3'),p=a.querySelector('p');
      I.push({c:'act',ar:txt(h&&h.querySelector('.ar'))||txt(h),fr:txt(h&&h.querySelector('.fr'))||txt(h),sar:txt(p&&p.querySelector('.ar')).slice(0,110),sfr:txt(p&&p.querySelector('.fr')).slice(0,110),k:txt(a),go:function(){jump(a)}})});
    if(!document.getElementById('news'))(window.FAE_ACTS||[]).forEach(function(a){I.push({c:'act',ar:a.ar,fr:a.fr,sar:a.sar,sfr:a.sfr,k:a.k,go:function(){away(a.id)}})});
    (X.NOTES||[]).forEach(function(n){I.push({c:'act',ar:n.ar,fr:n.fr,sar:'تهاني وتعازي',sfr:'Félicitations et condoléances',k:n.ar+' '+n.fr+' تهنئة تعزية',go:function(){jump(document.getElementById('ntRow'),'ntRow')}})});
    (window.FAE_NEWS||[]).forEach(function(n){I.push({c:'stm',ar:n.ar,fr:n.fr,sar:'أخبار التعليم · '+n.d.split('-').reverse().join('/'),sfr:'Actualités · '+n.d.split('-').reverse().join('/'),k:[n.ar,n.fr,n.sar,n.sfr,n.tag.join(' '),(n.pts||[]).map(function(p){return p.join(' ')}).join(' ')].join(' '),go:function(){var el=document.getElementById('akh-'+n.id);if(!el&&away('akh-'+n.id))return;jump(el||document.getElementById('akhbar'));var r=el&&el.querySelector('[data-akh]');if(r)setTimeout(function(){r.click()},450)}})});
    (window.FAE_ARTICLES||[]).forEach(function(a){I.push({c:'art',ar:a.title,fr:a.title,sar:a.author||'',sfr:a.author||'',k:[a.title,a.author,a.role,a.excerpt,a.sub,window.faeArtText?window.faeArtText(a):''].join(' '),go:function(){var el=document.getElementById('article-'+a.id);if(!el&&away('article-'+a.id))return;jump(el);var r=el&&el.querySelector('[data-read]');if(r)setTimeout(function(){r.click()},450)}})});
    /* site sections and services */
    var S=function(c,ar,fr,sar,sfr,kw,fn){I.push({c:c,ar:ar,fr:fr,sar:sar,sfr:sfr,k:ar+' '+fr+' '+kw,go:fn,sec:1})};
    S('svc','طلب الانخراط','Demande d\'adhésion','واجب الانخراط 100 درهم في السنة','Cotisation 100 DH par an','انخراط منخرط عضوية واجب 100 درهم بطاقة adhesion cotisation',function(){goTab('tabJoin',null,'form')});
    S('svc','بطاقة المنخرط الرقمية','Carte d\'adhérent numérique','بعد أداء الواجب بالمكتب','Après paiement au bureau','بطاقة رقم المنخرط carte numero',function(){goTab('tabJoin')});
    S('svc','شكاية سرية','Réclamation confidentielle','لا يطّلع عليها إلا المكتب','Vue uniquement par le bureau','شكاية شكوى تظلم سرية plainte reclamation',function(){goTab('tabGriev',null,'form')});
    S('svc','استشارة قانونية','Consultation juridique','عرض ملفك الإداري على المكتب','Votre dossier administratif','استشارة قانون قانونية محامي ملف consultation juridique',function(){goTab('tabLegal',null,'form')});
    S('svc','تواصل مع المكتب','Contacter le bureau','واتساب، فيسبوك أو استمارة','WhatsApp, Facebook ou formulaire','تواصل اتصال عنوان مقر هاتف واتساب فيسبوك بريد contact whatsapp facebook email',function(){goTab('tabContact',null,'form')});
    S('leave','ماذا أفعل إذا…؟','Que faire si… ?','مواقف في العمل وما تنص عليه النصوص','Situations au travail et ce que disent les textes','ماذا افعل اذا حالة موقف مشكل حقوق حماية que faire si situation droits',function(){goTab('tabWhat')});
    S('leave','إذا مرضت ولم تستطع الحضور إلى العمل','Si vous êtes malade et ne pouvez pas venir travailler','الشهادة الطبية في يومين','Certificat médical en 2 jours','مرض مريض شهادة طبية غياب maladie certificat absence',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-sick');if(d)d.open=true},'madha-sick')});
    S('leave','إذا تعرضت لحادثة أثناء العمل أو بمناسبته','Si vous avez eu un accident pendant ou à l’occasion du service','الأجرة كاملة حتى الشفاء','Salaire entier jusqu’à la guérison','حادثة شغل عمل اصابة accident travail service blessure',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-acc');if(d)d.open=true},'madha-acc')});
    S('leave','إذا تعرضت لاعتداء أو تهديد أو إهانة بسبب عملك','Si vous êtes agressé(e), menacé(e) ou insulté(e) du fait de votre travail','الإدارة ملزمة بحمايتك','L’administration doit vous protéger','اعتداء تهديد اهانة سب عنف شتم حماية agression menace insulte violence protection',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-assault');if(d)d.open=true},'madha-assault')});
    S('leave','إذا أُحلت على المجلس التأديبي','Si vous êtes renvoyé(e) devant le conseil de discipline','اطلع على ملفك كاملا','Consultez tout votre dossier','مجلس تاديبي تاديب عقوبة متابعة دفاع conseil discipline sanction',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-council');if(d)d.open=true},'madha-council')});
    S('leave','إذا أُوقفت مؤقتا عن العمل','Si vous êtes suspendu(e) de vos fonctions','تُسوّى وضعيتك في 4 أشهر','Situation réglée en 4 mois','توقيف موقوف اقتطاع اجرة suspension retenue salaire',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-suspend');if(d)d.open=true},'madha-suspend')});
    S('leave','إذا توصلت باستفسار كتابي عن تغيبك','Si vous recevez une demande d’explication écrite pour une absence','لا اقتطاع قبل الاستفسار','Pas de retenue sans demande préalable','استفسار غياب تغيب اقتطاع اجرة يوم absence demande explication retenue salaire',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-istifsar');if(d)d.open=true},'madha-istifsar')});
    S('leave','إذا توصلت بإنذار لاستئناف عملك','Si vous recevez une mise en demeure de reprendre le travail','7 أيام فقط','7 jours seulement','انذار ترك الوظيفة انقطاع غياب عزل abandon poste mise en demeure revocation',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-absence');if(d)d.open=true},'madha-absence')});
    S('leave','إذا صدرت في حقك عقوبة تأديبية وتريد محوها','Si vous voulez effacer une sanction disciplinaire','بعد 5 أو 10 سنوات','Après 5 ou 10 ans','محو عقوبة ملف تشجيع تنويه effacement sanction dossier',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-erase');if(d)d.open=true},'madha-erase')});
    S('leave','قانون الإضراب','Loi sur la grève','ما ينص عليه القانون التنظيمي 97.15','Ce que prévoit la loi organique 97.15','اضراب قانون 97.15 تبليغ اجل ملف مطلبي اقتطاع اجرة مضربين نقابة greve loi organique preavis retenue service minimum',function(){goTab('tabStrike')});
    S('leave','دليل الرخص','Guide des congés','السنوية، المرضية، الولادة، الأبوة، الحج…','Annuel, maladie, maternité, paternité, pèlerinage…','رخصة رخص الرخص عطلة اجازة مرض مرضية شهادة طبية ولادة امومة ابوة كفالة رضاعة حج استثنائية بدون اجر حادثة شغل conge conges maladie maternite paternite allaitement pelerinage',function(){goTab('tabLeave')});
    /* every leave on its own (opens its card in the guide) */
    [['sanawiya','الرخصة السنوية (عطلة الصيف)','Congé annuel (vacances d’été)','عطلة نهاية السنة الدراسية','Vacances de fin d’année','اجازة سنوية conge annuel'],
     ['istithnaiya','رخصة استثنائية لأسباب عائلية أو خطيرة','Permission d’absence (raisons familiales ou graves)','حتى 10 أيام، بكامل الأجرة','Jusqu’à 10 jours, plein traitement','وفاة زواج غياب absence exceptionnelle'],
     ['hajj','رخصة أداء فريضة الحج','Congé pour le pèlerinage','شهران، مرة واحدة، بكامل الأجرة','Deux mois, une seule fois, plein traitement','حج hajj pelerinage'],
     ['mutamarat','رخصة المؤتمرات النقابية والمجالس المنتخبة','Congrès syndicaux et mandats électifs','','','نقابة مؤتمر منتخب جماعة syndicat elu'],
     ['bidun-ajr','رخصة بدون أجر','Congé sans solde','شهر واحد كل سنتين','1 mois tous les 2 ans','بدون اجرة sans solde'],
     ['marad-qasir','رخصة المرض قصيرة الأمد','Congé de maladie de courte durée','حتى 6 أشهر في 12 شهرا','Jusqu’à 6 mois sur 12','مرضية شهادة طبية maladie certificat'],
     ['marad-mutawassit','رخصة المرض متوسطة الأمد','Congé de maladie de moyenne durée','حتى 3 سنوات','Jusqu’à 3 ans','مرضية maladie'],
     ['marad-tawil','رخصة المرض طويلة الأمد','Congé de maladie de longue durée','حتى 5 سنوات','Jusqu’à 5 ans','مرضية maladie'],
     ['hadith','مرض أو حادثة بسبب العمل','Maladie ou accident de service','حتى الشفاء','Jusqu’à la guérison','رخصة حادثة شغل accident travail'],
     ['wilada','رخصة الولادة','Congé de maternité','14 أسبوعا','14 semaines','امومة حمل وضع maternite grossesse'],
     ['radaa','ساعة الرضاعة','Repos d’allaitement','ساعة يوميا حتى 24 شهرا','1 h/jour jusqu’à 24 mois','رخصة ارضاع allaitement'],
     ['obowa','رخصة الأبوة','Congé de paternité','15 يوما متصلة','15 jours continus','اب مولود paternite'],
     ['kafala','رخصة الكفالة','Congé de kafala','14 أسبوعا أو 15 يوما','14 semaines ou 15 jours','كفيل طفل مكفول kafala']
    ].forEach(function(v){var id='rukhsa-'+v[0];S('leave',v[1],v[2],v[3],v[4],v[5],function(){if(!document.getElementById('tabLeave')&&away(id))return;goTab('tabLeave',function(){var d=document.getElementById(id);if(d)d.open=true},id)})});
    S('stm','أين وصل الملف؟','Où en est le dossier ?','ما تمّ وما ننتظره في الملفات التي أُعلن عنها، مرحلة بمرحلة','Dossiers annoncés : ce qui est fait, ce qui est attendu',(window.FAE_DOSS||[]).map(function(x){return x.t.join(' ')+' '+x.now.join(' ')}).join(' ')+' ملفات متابعة تتبع مرسوم صرف متى suivi dossiers',function(){var b=document.getElementById('malaffat');if(b)b.click();else location.hash='malaffat'});
    S('cal','رزنامة الأستاذ','Calendrier de l\'enseignant','العطل والامتحانات والآجال \u20662026-2027\u2069','Vacances, examens et échéances 2026-2027','رزنامة مواعيد العطل المدرسية عطلة البينية منتصف السنة امتحان موحد جهوي وطني بكالوريا باكالوريا باك مجالس الاقسام محاضر الخروج نهاية الدراسة تقويم calendrier vacances examens bac dates',function(){goTab('tabCal')});
    S('career','دليل الترسيم','Guide de la titularisation','مدة التمرين، لجنة الترسيم، حساب المعدل','Stage, commission, calcul de la moyenne','ترسيم الترسيم متمرن متمرنة تمرين لجنة الترسيم الملف التربوي الملف الاداري استدراك titularisation stagiaire stage commission',function(){goTab('tabTen')});
    S('career','حاسبة نقط الحركة الانتقالية','Calcul des points de mutation','حسب المذكرة \u2066030X26\u2069 لسنة 2026','Selon la note 030X26 de 2026','حركة انتقالية الانتقال نقط حاسبة الالتحاق بالزوج استقرار امتياز اولوية mutation mouvement points haraka conjoint',function(){goTab('tabHar')});
    S('career','حاسبة الأجرة الصافية','Calcul du salaire net','الراتب الأساسي، التعويضات، الاقتطاعات، الضريبة 2027','Traitement, indemnités, retenues, impôt 2027','اجرة الاجرة الصافية راتب الراتب صافي اجر الضريبة على الدخل اقتطاعات تعويضات التقاعد salaire net traitement impot ir retenues indemnites',function(){goTab('tabPay')});
    S('career','دليل التقاعد','Guide de la retraite','السن، حساب المعاش، حقوق الأسرة','Âge, calcul de la pension, droits de la famille','تقاعد التقاعد معاش المعاش التقاعد النسبي 30 سنة عجز بدني retraite proportionnelle حد السن 63 ارملة ايتام الصندوق المغربي للتقاعد retraite pension cmr age anticipee veuve',function(){goTab('tabRet')});
    S('exam','الامتحان المهني','Examen professionnel','التحضير والتسجيل','Préparation et inscription','امتحان الكفاءة المهنية ترقية examen professionnel promotion',function(){goTab('tabExam')});
    S('links','روابط مفيدة','Liens utiles','مواقع رسمية: مسار، الحركة، الأجرة، التقاعد…','Sites officiels : Massar, mouvement, paie, retraite…','روابط مواقع منصات رسمية مسار الحركة الاجرة التقاعد liens sites officiels massar',function(){goTab('tabLinks',null,'lq')});
    if(X.CUR.length||X.PIO)S('cur','دروس مدارس الريادة','Leçons des écoles pionnières','عرض PowerPoint وخطاطة ذهنية لكل درس','PowerPoint et carte mentale par leçon','مقررات الريادة خطاطات خطاطة بطاقات ذهنية عروض دعم ابتدائي النشاط العلمي écoles pionnières cartes mentales soutien دروس منهاج رياضيات فرنسية عربية programmes cours',function(){goTab('tabCur')});
    if(X.PIO)S('cur','المذكرة اليومية','Cahier journal','مذكرة لأساتذة مدارس الريادة، تُعدَّل على الموقع وتُطبع أو تُحمَّل','À modifier sur le site, puis à imprimer ou télécharger','مذكرة يومية دفتر نصوص تحضير جذاذات الريادة cahier journal préparation',function(){location.href='mudhakkira.html'});
    S('sch','المؤسسات التعليمية بالإقليم','Établissements de la province','بحث باسم المؤسسة أو الجماعة','Par nom ou commune','مؤسسات مدارس اعداديات ثانويات جماعة ecoles etablissements',function(){goTab('tabSch',null,'sq')});
    S('stm','أرشيف البلاغات والبيانات','Archive des communiqués','بحث بالرقم أو النوع أو السنة','Par numéro, type, année','ارشيف بلاغ بيان archive communique',function(){jump(document.getElementById('archive'),'archive')});
    S('site','من نحن','Qui sommes-nous','المكتب الإقليمي بتاونات','Bureau provincial','من نحن تعريف المكتب about',function(){jump(document.getElementById('about'),'about')});
    S('site','كلمة الكاتب الإقليمي','Mot du secrétaire provincial','د. محمد كنوني','Dr Mohamed Guennouni','كلمة الكاتب كنوني guennouni secretaire',function(){jump(document.getElementById('secretary'),'secretary')});
    S('site','الاتحاد العام للشغالين بالمغرب في سطور','L\'UGTM en bref','التأسيس، المؤتمرات، الكتاب العامون','Fondation, congrès, secrétaires généraux','الاتحاد العام للشغالين ugtm تأسيس 1960 مؤتمر كاتب عام علاكوش ميارة شباط افيلال',function(){jump(document.getElementById('ugtm'),'ugtm')});
    S('site','نشيد الاتحاد العام للشغالين بالمغرب','Hymne de l\'UGTM','استمع وحمّل النشيد مع كلماته','Écouter et télécharger','نشيد النشيد اغنية hymne chant',function(){jump(document.querySelector('.ugb-anthem'),'ugtm')});
    S('site','آراء المتابعين','Avis des abonnés','قالوا عنا','Ils parlent de nous','قالوا عنا تعليقات اراء avis',function(){jump(document.getElementById('voices'),'voices')});
    S('site','شهادات بالفيديو','Témoignages vidéo','أرسل شهادتك','Envoyez votre témoignage','فيديو شهادة شهادات video temoignage',function(){jump(document.getElementById('videos'),'videos')});
    S('site','استطلاع رأي المنخرطين','Sondage des adhérents','صوّت وشاهد النتائج','Votez et voyez les résultats','استطلاع تصويت راي sondage vote',function(){jump(document.getElementById('poll-sec'),'poll-sec')});
    S('art','المقالات','Articles','اكتب مقالك وأرسله للمراجعة','Proposez un article','مقالات مقال كتابة نشر article',function(){jump(document.getElementById('articles'),'articles')});
    S('act','ألبوم الصور','Album photos','صور اللقاءات والوقفات','Photos des rencontres','صور البوم album photos',function(){jump(document.querySelector('#news .strip')||document.getElementById('news'),'news')});
    I.forEach(function(x){x.n=words(x.k);x.nt=words(x.ar+' '+x.fr)});return I}
  /* ---- matching: whole-word starts, without «ال», «(ة)» or endings, plus words teachers use for the same thing ---- */
  function fold(t){return norm(t).replace(/\((?:ه|ات|ين|e|es|ne|trice)\)/g,'').replace(/[^0-9a-z\u0621-\u064a]+/g,' ').trim()}
  function bare(w){return w.replace(/^(?:[وبفك]ال|لل|ال)(?=..)/,'')}
  function words(t){var o={},r=' ';fold(t).split(' ').forEach(function(w){[w,bare(w),w.length>4&&w[0]==='و'?bare(w.slice(1)):''].forEach(function(v){if(v&&!o['_'+v]){o['_'+v]=1;r+=v+' '}})});return r}
  function stem(w){w=bare(w);var c=/[a-z]/.test(w)?w.replace(/s$/,''):w.replace(/(?:يه|ات|ين|ون|ه|ي)$/,'');return c.length>=(/ه$/.test(w)&&!/يه$/.test(w)?4:3)?c:w}
  var STOP=/^(?:في|من|على|علي|عن|الي|او|ما|هل|كيف|de|la|le|les|du|des|d|l|et|en|un|une|pour)$/;
  var SYN=['راتب اجره اجور شهريه مرتب salaire paie traitement','رخصه رخص اجازه conge','انتقال انتقاليه تنقيل mutation mouvement','تقاعد معاش معاشات retraite pension','شكايه شكوي تظلم reclamation plainte','ترقيه ترقيات ترقي promotion avancement','عطله عطل vacances','ضريبه ir impot','اقتطاع اقتطاعات خصم retenue'].map(function(g){return g.split(' ').map(stem)});
  function alts(w){var t=stem(w),a=[bare(w),t];SYN.forEach(function(g){if(g.indexOf(t)>=0)g.forEach(function(v){if(a.indexOf(v)<0)a.push(v)})});return a}
  function hit(h,t){return h.indexOf(' '+t+' ')>=0?2:t.length>2&&h.indexOf(' '+t)>=0?1:0}
  /* score of one typed word in one entry: title before text, exact before beginning, typed word before a synonym */
  function score(x,a){var b=0;a.forEach(function(t,i){var n=hit(x.nt,t),k=hit(x.n,t),v=n?4+n*2:k*2;if(v&&i)v-=Math.min(i,2)*.7;if(v>b)b=v});return b}
  function find(I,q){var ts=fold(q).split(' ').filter(Boolean),c=ts.filter(function(t){return !STOP.test(t)});ts=(c.length?c:ts).map(alts);
    var all=[],some=[];I.forEach(function(x,i){var n=0,v=0;ts.forEach(function(a){var z=score(x,a);if(z){n++;v+=z}});if(!n)return;
      if(x.sec)v+=1;if(x.c==='sch')v-=2.5;(n===ts.length?all:some).push({x:x,n:n,v:v,i:i})});
    var near=!all.length,r=near?some:all,m=0;if(near){r.forEach(function(h){if(h.n>m)m=h.n});r=r.filter(function(h){return h.n===m})}
    r.sort(function(a,b){return b.v-a.v||a.i-b.i});return {hits:r.map(function(h){return h.x}),near:near&&r.length>0}}
  /* ---- actions ---- */
  function closeS(){if(dlg.open){if(dlg.close)dlg.close();else dlg.removeAttribute('open')}}
  function flash(el){if(!el)return;el.classList.add('srch-hit');setTimeout(function(){el.classList.remove('srch-hit')},2200)}
  /* split pages (tools/build-pages.py): a result that lives on another page opens that page (window.faePageOf from the page router) */
  var TABHASH={tabWhat:'madha',tabCal:'rouznama',tabLeave:'rukhas',tabStrike:'idrab',tabTen:'tarsim',tabHar:'haraka',tabPay:'ajr',tabRet:'taqaud',tabLinks:'liens',tabJoin:'adhesion',tabGriev:'chikaya',tabLegal:'istichara',tabContact:'contact'};
  function away(id){if(!id||document.getElementById(id)||!window.faePageOf)return false;var p=faePageOf(id);if(!p||p===document.body.dataset.page)return false;closeS();location.href=faePageUrl(p,id);return true}
  function jump(el,id){if(!el&&away(id))return;closeS();if(!el)return;setTimeout(function(){el.scrollIntoView({behavior:'smooth',block:el.offsetHeight>innerHeight*.7?'start':'center'});flash(el)},60)}
  function goTab(id,after,focus){if(!document.getElementById(id)&&away(TABHASH[id]||id))return;closeS();var b=document.getElementById(id);if(!b)return;b.click();if(after)after();
    var p=document.getElementById(b.getAttribute('aria-controls')),t=focus==='form'?(p&&p.querySelector('form')):(focus?document.getElementById(focus):null);
    setTimeout(function(){(t||b.closest('section')).scrollIntoView({behavior:'smooth',block:t&&t.tagName==='INPUT'?'center':'start'});flash(t&&t.tagName!=='INPUT'?t:p)},60)}
  /* ---- search ---- */
  var scope=null,last=[];
  function hl(s,toks){var t=toks.filter(function(x){return x.length>1}).sort(function(a,b){return b.length-a.length}).map(function(x){return x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')});
    if(!t.length)return esc(s);return String(s||'').split(new RegExp('('+t.join('|')+')','ig')).map(function(x,i){return i%2?'<mark>'+esc(x)+'</mark>':esc(x)}).join('')} /* one pass, on the raw text: a word like «ma» or «amp» must never match inside our own tags */
  function row(x,i,toks){var a=L(x.ar,x.fr),s=L(x.sar,x.sfr),ic=x.file||x.arc?'📄':x.sec?'↪':x.c==='sch'?'🏫':x.c==='act'?'📷':'•';
    var attrs=x.file?' data-preview="'+esc(x.file)+'" data-title="'+esc(x.ar)+'" data-fname="'+esc(x.file.split('/').pop())+'"':x.arc?' data-arcfile="'+esc(x.arc)+'" data-title="'+esc(x.title)+'"':'';
    if(x.url)return '<li><a class="srch-r" href="'+esc(x.url)+'" target="_blank" rel="noopener" data-i="'+i+'"><span class="srch-ic" aria-hidden="true">↗</span><span class="srch-t"><b>'+hl(a,toks)+'</b>'+(s?'<small>'+hl(s,toks)+'</small>':'')+'</span></a></li>';
    return '<li><button type="button" class="srch-r" data-i="'+i+'"'+attrs+'><span class="srch-ic" aria-hidden="true">'+ic+'</span><span class="srch-t"><b>'+hl(a,toks)+'</b>'+(s?'<small>'+hl(s,toks)+'</small>':'')+'</span></button></li>'}
  function run(){var q=norm(inp.value.trim()),toks=fold(q).split(' ').filter(Boolean),I=IDX||(IDX=build());
    var raw=inp.value.trim().split(/\s+/).filter(Boolean);
    if(!toks.length){out.innerHTML='<p class="srch-hint">'+(scope?L('اكتب كلمة للبحث في «'+CTX[scope][0]+'» أولا، ثم في باقي الموقع.','Tapez un mot : résultats de « '+CTX[scope][1]+' » d\'abord, puis du reste du site.'):L('اكتب كلمة للبحث في الموقع كله: وثيقة، بلاغ، مؤسسة، نشاط…','Tapez un mot : document, communiqué, établissement, activité…'))+'</p>';last=[];return}
    var F=find(I,inp.value),hits=F.hits;
    last=hits;var html='',inS=scope?hits.filter(function(x){return x.c===scope}):[],rest=scope?hits.filter(function(x){return x.c!==scope}):hits;
    if(scope){html+='<h4 class="srch-g">'+L('في هذا القسم: ','Dans cette rubrique : ')+esc(L(CTX[scope][0],CTX[scope][1]))+' <span>'+inS.length+'</span></h4>';
      html+=inS.length?'<ul>'+inS.slice(0,40).map(function(x){return row(x,hits.indexOf(x),raw)}).join('')+'</ul>':'<p class="srch-none">'+L('لا نتائج في هذا القسم.','Aucun résultat dans cette rubrique.')+'</p>'}
    if(rest.length){var groups={};rest.forEach(function(x){(groups[x.c]=groups[x.c]||[]).push(x)});
      html+='<h4 class="srch-g">'+(scope?L('في باقي الموقع','Ailleurs sur le site'):L('النتائج','Résultats'))+' <span>'+rest.length+'</span></h4>';
      Object.keys(groups).forEach(function(c){var g=groups[c];html+='<p class="srch-sub">'+esc(L(CTX[c][0],CTX[c][1]))+'</p><ul>'+g.slice(0,scope?6:12).map(function(x){return row(x,hits.indexOf(x),raw)}).join('')+'</ul>'+(g.length>(scope?6:12)?'<p class="srch-more">+'+(g.length-(scope?6:12))+'</p>':'')})}
    if(F.near)html='<p class="srch-hint">'+L('لا نتيجة تضم كل الكلمات. هذه أقرب النتائج:','Aucun résultat avec tous les mots. Résultats les plus proches :')+'</p>'+html;
    if(!hits.length)html='<p class="srch-none">'+L('لا توجد نتائج. جرّب كلمة أخرى أو اكتب للمكتب عبر واتساب.','Aucun résultat. Essayez un autre mot ou écrivez au bureau sur WhatsApp.')+'</p>';
    out.innerHTML=html}
  function paintScope(){scopeEl.innerHTML=here0?'<button type="button" data-sc="'+here0+'" aria-pressed="'+(scope===here0)+'">'+esc(L(CTX[here0][0],CTX[here0][1]))+'</button><button type="button" data-sc="" aria-pressed="'+(!scope)+'">'+L('كل الموقع','Tout le site')+'</button>':'';scopeEl.hidden=!here0}
  var here0=null;
  function openS(pre){here0=here();scope=here0;IDX=null;paintScope();inp.value=pre||'';run();
    if(dlg.showModal&&!dlg.open)dlg.showModal();else dlg.setAttribute('open','');setTimeout(function(){inp.focus()},30);if(window.faeEv)window.faeEv('بحث/فتح/'+(scope||'all'))}
  window.faeSearch=openS;
  scopeEl.addEventListener('click',function(e){var b=e.target.closest('[data-sc]');if(!b)return;scope=b.dataset.sc||null;paintScope();run();inp.focus()});
  var tq;inp.addEventListener('input',function(){clearTimeout(tq);tq=setTimeout(run,90)});
  inp.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();closeS();return}if(e.key==='Enter'){e.preventDefault();var b=out.querySelector('.srch-r');if(b)b.click()}});
  out.addEventListener('click',function(e){var b=e.target.closest('.srch-r');if(!b)return;var x=last[+b.dataset.i];if(window.faeEv)window.faeEv('بحث/نتيجة/'+(x&&x.c||''));
    if(b.dataset.preview||b.dataset.arcfile)return; /* the document viewer opens it (it shows above this window) */
    if(x&&x.go)x.go()});
  document.getElementById('srchX').addEventListener('click',closeS);
  dlg.addEventListener('click',function(e){if(e.target===dlg)closeS()});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-search]');if(!b)return;e.preventDefault();
    var sh=document.getElementById('msheet');if(sh&&!sh.hidden){var mb=document.getElementById('mMenuBtn');if(mb)mb.click()}openS()});
  document.addEventListener('keydown',function(e){var t=e.target,ed=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if((e.key==='/'&&!ed)||((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K'))){if(document.querySelector('dialog[open]:not(#srch)'))return;e.preventDefault();openS()}});
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){if(dlg.open){paintScope();run()}})});
})();
