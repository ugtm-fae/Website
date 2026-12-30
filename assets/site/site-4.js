
/* ===== Site search (context-aware): results from the section/tab the visitor is on come first ===== */
(function(){
  var root=document.documentElement,X=window.FAE_IDX;if(!X)return;
  var dlg=document.getElementById('srch'),inp=document.getElementById('srchQ'),out=document.getElementById('srchOut'),scopeEl=document.getElementById('srchScope');
  if(!dlg)return;
  function L(a,f){return root.lang==='ar'?a:f}
  function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var norm=X.norm;
  /* contexts: [key, ar label, fr label] */
  var CTX={docs:['الوثائق الإدارية','Documents administratifs'],cur:['المقررات الدراسية','Programmes scolaires'],sch:['المؤسسات التعليمية','Établissements'],exam:['الامتحان المهني','Examen professionnel'],leave:['الرخص','Congés'],career:['المسار المهني','Carrière'],links:['روابط مفيدة','Liens utiles'],
    stm:['البلاغات والبيانات','Communiqués'],act:['الأنشطة','Activités'],svc:['الانخراط والخدمات','Adhésion et services'],art:['المقالات','Articles'],site:['أقسام الموقع','Rubriques du site']};
  var TABCTX={tabWhat:'leave',tabCal:'cal',tabDocs:'docs',tabCur:'cur',tabSch:'sch',tabLeave:'leave',tabExam:'exam',tabTen:'career',tabHar:'career',tabRet:'career',tabLinks:'links',tabStm:'stm',tabRep:'stm',tabJoin:'svc',tabGriev:'svc',tabLegal:'svc',tabContact:'svc'};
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
    (X.PAST||[]).forEach(function(d){I.push({c:'docs',ar:'موضوع امتحان الكفاءة المهنية '+d.y+': '+d.ar,fr:'Sujet de l’examen professionnel '+d.y+' : '+d.fr,sar:'الامتحان المهني · نسخة متداولة',sfr:'Examen professionnel · copie de candidat',k:['موضوع مواضيع امتحان الكفاءة المهنية الامتحان المهني',d.y,d.ar,d.fr,'sujet examen professionnel'].join(' '),file:d.file})});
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
    S('svc','تواصل مع المكتب','Contacter le bureau','واتساب، فيسبوك أو استمارة','WhatsApp, Facebook ou formulaire','تواصل اتصال واتساب فيسبوك بريد contact whatsapp facebook email',function(){goTab('tabContact',null,'form')});
    S('leave','ماذا أفعل إذا…؟','Que faire si… ?','مواقف في العمل وما تنص عليه النصوص','Situations au travail et ce que disent les textes','ماذا افعل اذا حالة موقف مشكل حقوق حماية que faire si situation droits',function(){goTab('tabWhat')});
    S('leave','إذا مرضت ولم تستطع الحضور إلى العمل','Si vous êtes malade et ne pouvez pas venir travailler','الشهادة الطبية في يومين','Certificat médical en 2 jours','مرض مريض شهادة طبية غياب maladie certificat absence',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-sick');if(d)d.open=true},'madha-sick')});
    S('leave','إذا تعرضت لحادثة أثناء العمل أو بمناسبته','Si vous avez eu un accident pendant ou à l’occasion du service','الأجرة كاملة حتى الشفاء','Salaire entier jusqu’à la guérison','حادثة شغل عمل اصابة accident travail service blessure',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-acc');if(d)d.open=true},'madha-acc')});
    S('leave','إذا تعرضت لاعتداء أو تهديد أو إهانة بسبب عملك','Si vous êtes agressé(e), menacé(e) ou insulté(e) du fait de votre travail','الإدارة ملزمة بحمايتك','L’administration doit vous protéger','اعتداء تهديد اهانة سب عنف شتم حماية agression menace insulte violence protection',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-assault');if(d)d.open=true},'madha-assault')});
    S('leave','إذا أُحلت على المجلس التأديبي','Si vous êtes renvoyé(e) devant le conseil de discipline','اطلع على ملفك كاملا','Consultez tout votre dossier','مجلس تاديبي تاديب عقوبة متابعة دفاع conseil discipline sanction',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-council');if(d)d.open=true},'madha-council')});
    S('leave','إذا أُوقفت مؤقتا عن العمل','Si vous êtes suspendu(e) de vos fonctions','تُسوّى وضعيتك في 4 أشهر','Situation réglée en 4 mois','توقيف موقوف اقتطاع اجرة suspension retenue salaire',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-suspend');if(d)d.open=true},'madha-suspend')});
    S('leave','إذا توصلت بإنذار لاستئناف عملك','Si vous recevez une mise en demeure de reprendre le travail','7 أيام فقط','7 jours seulement','انذار ترك الوظيفة انقطاع غياب عزل abandon poste mise en demeure revocation',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-absence');if(d)d.open=true},'madha-absence')});
    S('leave','إذا صدرت في حقك عقوبة تأديبية وتريد محوها','Si vous voulez effacer une sanction disciplinaire','بعد 5 أو 10 سنوات','Après 5 ou 10 ans','محو عقوبة ملف تشجيع تنويه effacement sanction dossier',function(){goTab('tabWhat',function(){var d=document.getElementById('madha-erase');if(d)d.open=true},'madha-erase')});
    S('leave','دليل الرخص','Guide des congés','السنوية، المرضية، الولادة، الأبوة، الحج…','Annuel, maladie, maternité, paternité, pèlerinage…','رخصة رخص الرخص عطلة اجازة مرض مرضية شهادة طبية ولادة امومة ابوة كفالة رضاعة حج استثنائية بدون اجر حادثة شغل conge conges maladie maternite paternite allaitement pelerinage',function(){goTab('tabLeave')});
    S('cal','رزنامة الأستاذ','Calendrier de l\'enseignant','العطل والامتحانات والآجال \u20662026-2027\u2069','Vacances, examens et échéances 2026-2027','رزنامة مواعيد العطل عطلة البينية منتصف السنة امتحان موحد جهوي وطني بكالوريا مجالس الاقسام محاضر الخروج نهاية الدراسة تقويم calendrier vacances examens bac dates',function(){goTab('tabCal')});
    S('career','دليل الترسيم','Guide de la titularisation','مدة التمرين، لجنة الترسيم، حساب المعدل','Stage, commission, calcul de la moyenne','ترسيم الترسيم متمرن متمرنة تمرين لجنة الترسيم الملف التربوي الملف الاداري استدراك titularisation stagiaire stage commission',function(){goTab('tabTen')});
    S('career','حاسبة نقط الحركة الانتقالية','Calcul des points de mutation','حسب المذكرة \u2066030X26\u2069 لسنة 2026','Selon la note 030X26 de 2026','حركة انتقالية الانتقال نقط حاسبة الالتحاق بالزوج استقرار امتياز اولوية mutation mouvement points haraka conjoint',function(){goTab('tabHar')});
    S('career','دليل التقاعد','Guide de la retraite','السن، حساب المعاش، حقوق الأسرة','Âge, calcul de la pension, droits de la famille','تقاعد التقاعد معاش المعاش التقاعد النسبي حد السن 63 ارملة ايتام الصندوق المغربي للتقاعد retraite pension cmr age anticipee veuve',function(){goTab('tabRet')});
    S('exam','الامتحان المهني','Examen professionnel','التحضير والتسجيل','Préparation et inscription','امتحان الكفاءة المهنية ترقية examen professionnel promotion',function(){goTab('tabExam')});
    S('links','روابط مفيدة','Liens utiles','مواقع رسمية: مسار، الحركة، الأجرة، التقاعد…','Sites officiels : Massar, mouvement, paie, retraite…','روابط مواقع منصات رسمية مسار الحركة الاجرة التقاعد liens sites officiels massar',function(){goTab('tabLinks',null,'lq')});
    if(X.CUR.length)S('cur','المقررات الدراسية','Programmes scolaires','حسب السلك والمادة','Par cycle et matière','مقررات دروس منهاج رياضيات فرنسية عربية programmes cours',function(){goTab('tabCur')});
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
    I.forEach(function(x){x.n=norm(x.k);x.nt=norm(x.ar+' '+x.fr)});return I}
  /* ---- actions ---- */
  function closeS(){if(dlg.open){if(dlg.close)dlg.close();else dlg.removeAttribute('open')}}
  function flash(el){if(!el)return;el.classList.add('srch-hit');setTimeout(function(){el.classList.remove('srch-hit')},2200)}
  /* split pages (tools/build-pages.py): a result that lives on another page opens that page (window.faePageOf from the page router) */
  var TABHASH={tabWhat:'madha',tabCal:'rouznama',tabLeave:'rukhas',tabTen:'tarsim',tabHar:'haraka',tabRet:'taqaud',tabLinks:'liens',tabJoin:'adhesion',tabGriev:'chikaya',tabLegal:'istichara',tabContact:'contact'};
  function away(id){if(!id||document.getElementById(id)||!window.faePageOf)return false;var p=faePageOf(id);if(!p||p===document.body.dataset.page)return false;closeS();location.href=faePageUrl(p,id);return true}
  function jump(el,id){if(!el&&away(id))return;closeS();if(!el)return;setTimeout(function(){el.scrollIntoView({behavior:'smooth',block:el.offsetHeight>innerHeight*.7?'start':'center'});flash(el)},60)}
  function goTab(id,after,focus){if(!document.getElementById(id)&&away(TABHASH[id]||id))return;closeS();var b=document.getElementById(id);if(!b)return;b.click();if(after)after();
    var p=document.getElementById(b.getAttribute('aria-controls')),t=focus==='form'?(p&&p.querySelector('form')):(focus?document.getElementById(focus):null);
    setTimeout(function(){(t||b.closest('section')).scrollIntoView({behavior:'smooth',block:t&&t.tagName==='INPUT'?'center':'start'});flash(t&&t.tagName!=='INPUT'?t:p)},60)}
  /* ---- search ---- */
  var scope=null,last=[];
  function hl(s,toks){s=esc(s);toks.forEach(function(t){if(t.length<2)return;try{s=s.replace(new RegExp('('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>')}catch(e){}});return s}
  function row(x,i,toks){var a=L(x.ar,x.fr),s=L(x.sar,x.sfr),ic=x.file||x.arc?'📄':x.sec?'↪':x.c==='sch'?'🏫':x.c==='act'?'📷':'•';
    var attrs=x.file?' data-preview="'+esc(x.file)+'" data-title="'+esc(x.ar)+'" data-fname="'+esc(x.file.split('/').pop())+'"':x.arc?' data-arcfile="'+esc(x.arc)+'" data-title="'+esc(x.title)+'"':'';
    if(x.url)return '<li><a class="srch-r" href="'+esc(x.url)+'" target="_blank" rel="noopener" data-i="'+i+'"><span class="srch-ic" aria-hidden="true">↗</span><span class="srch-t"><b>'+hl(a,toks)+'</b>'+(s?'<small>'+hl(s,toks)+'</small>':'')+'</span></a></li>';
    return '<li><button type="button" class="srch-r" data-i="'+i+'"'+attrs+'><span class="srch-ic" aria-hidden="true">'+ic+'</span><span class="srch-t"><b>'+hl(a,toks)+'</b>'+(s?'<small>'+hl(s,toks)+'</small>':'')+'</span></button></li>'}
  function run(){var q=norm(inp.value.trim()),toks=q.split(/\s+/).filter(Boolean),I=IDX||(IDX=build());
    var raw=inp.value.trim().split(/\s+/).filter(Boolean);
    if(!toks.length){out.innerHTML='<p class="srch-hint">'+(scope?L('اكتب كلمة للبحث في «'+CTX[scope][0]+'» أولا، ثم في باقي الموقع.','Tapez un mot : résultats de « '+CTX[scope][1]+' » d\'abord, puis du reste du site.'):L('اكتب كلمة للبحث في الموقع كله: وثيقة، بلاغ، مؤسسة، نشاط…','Tapez un mot : document, communiqué, établissement, activité…'))+'</p>';last=[];return}
    var hits=I.filter(function(x){return toks.every(function(t){return x.n.indexOf(t)>=0})});
    hits.sort(function(a,b){var sa=toks.every(function(t){return a.nt.indexOf(t)>=0})?0:1,sb=toks.every(function(t){return b.nt.indexOf(t)>=0})?0:1;return sa-sb||(a.sec?1:0)-(b.sec?1:0)});
    last=hits;var html='',inS=scope?hits.filter(function(x){return x.c===scope}):[],rest=scope?hits.filter(function(x){return x.c!==scope}):hits;
    if(scope){html+='<h4 class="srch-g">'+L('في هذا القسم: ','Dans cette rubrique : ')+esc(L(CTX[scope][0],CTX[scope][1]))+' <span>'+inS.length+'</span></h4>';
      html+=inS.length?'<ul>'+inS.slice(0,40).map(function(x){return row(x,hits.indexOf(x),raw)}).join('')+'</ul>':'<p class="srch-none">'+L('لا نتائج في هذا القسم.','Aucun résultat dans cette rubrique.')+'</p>'}
    if(rest.length){var groups={};rest.forEach(function(x){(groups[x.c]=groups[x.c]||[]).push(x)});
      html+='<h4 class="srch-g">'+(scope?L('في باقي الموقع','Ailleurs sur le site'):L('النتائج','Résultats'))+' <span>'+rest.length+'</span></h4>';
      Object.keys(groups).forEach(function(c){var g=groups[c];html+='<p class="srch-sub">'+esc(L(CTX[c][0],CTX[c][1]))+'</p><ul>'+g.slice(0,scope?6:12).map(function(x){return row(x,hits.indexOf(x),raw)}).join('')+'</ul>'+(g.length>(scope?6:12)?'<p class="srch-more">+'+(g.length-(scope?6:12))+'</p>':'')})}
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
