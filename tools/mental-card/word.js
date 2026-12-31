/* Pioneer lesson cards: the Word file. Its own design, made for Word: a plain portrait page (title band, facts, steps table, recall box).
   Real tables and real text, so everything can be edited. The fonts travel inside the file.
   FAEWord.docx(S, x, {r:ArrayBuffer, b:ArrayBuffer}) -> Blob. S and x as in card.js */
window.FAEWord=(function(){
var B='7A1145',G='E2A72B',INK='33202A',SOFT='8A6B79',CREAM='FCF6EA',ROSE='FBF3F7',LINE='E6D3DC',WD=10206;
var NUM='\\(*\\d[\\d ]*(?:,\\d+)?(?:\\/\\d+)?\\)*',MATH=new RegExp(NUM+'(?:(?:\\s*[<>+=×÷−-]\\s*|\\s+:\\s*|:)(?:'+NUM+'|\\(*\\?\\)*))+|\\d+\\/\\d+|\\d+,\\d+|\\d{1,3}(?: \\d{3})+','g');
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function txt(t,fr){t=String(t);if(fr)return t.replace(/ (?=[?!:;»])/g,'\u00a0').replace(/« /g,'«\u00a0');
  return t.replace(MATH,function(m){var a=m.replace(/\s+$/,'');return'\u200e'+a.replace(/(\d) (?=\d{3})/g,'$1\u00a0').replace(/([\d)]) ?- ?(?=[\d(?])/g,'$1 − ')+'\u200e'+m.slice(a.length)})}
function docx(S,x,F){var fr=S.fr,fam=fr?'Nunito':'Noto Kufi Arabic';
  var L=fr?{k:'Carte mentale',g:'Objectifs',o:'Matériel',s:'Étape',a:'Déroulement',m:'Durée',min:' min',n:'Notes',d:'Date',t:'Durée'}:{k:'خطاطة ذهنية',g:'الأهداف',o:'الوسائل',s:'المرحلة',a:'سير الأنشطة',m:'المدة',min:' د',n:'ملاحظات',d:'التاريخ',t:'المدة'};
  /* text width, to choose a size that keeps the lesson on one page */
  var cx=document.createElement('canvas').getContext('2d'),mem={};
  function lines(t,z,w,b){cx.font=(b?'700 ':'500 ')+'100px "'+fam+'"';var c=0,n=1,k=w/(z*10)*100,sp=mem.sp||(mem.sp=cx.measureText(' ').width);String(t).split(' ').forEach(function(q){var v=cx.measureText(q).width;if(c&&c+sp+v>k){n++;c=v}else c+=(c?sp:0)+v});return n}
  var LN=fr?1.38:1.58;/* exact line height: Kufi's own line is very tall */
  function hgt(z,n){return n*z*10*LN}
  function run(t,z,c,b){return'<w:r><w:rPr>'+(b?'<w:b/><w:bCs/>':'')+'<w:color w:val="'+c+'"/><w:sz w:val="'+z+'"/><w:szCs w:val="'+z+'"/>'+(fr?'':'<w:rtl/>')+'</w:rPr><w:t xml:space="preserve">'+esc(txt(t,fr))+'</w:t></w:r>'}
  function par(r,o){o=o||{};return'<w:p><w:pPr>'+(o.kn?'<w:keepNext/>':'')+(o.dot?'<w:pBdr><w:bottom w:val="dotted" w:sz="6" w:space="1" w:color="BFA3B0"/><w:between w:val="dotted" w:sz="6" w:space="1" w:color="BFA3B0"/></w:pBdr>':'')+(fr?'':'<w:bidi/>')+'<w:spacing w:before="'+(o.a||0)+'" w:after="'+(o.z||0)+'" w:line="'+(o.h||Math.round(10*LN*(+(/w:sz w:val="(\d+)"/.exec(r)||[0,22])[1])))+'" w:lineRule="exact"/>'+(o.i?'<w:ind w:left="'+o.i+'" w:hanging="'+o.i+'"/>':'')+(o.c?'<w:jc w:val="center"/>':'')+'</w:pPr>'+r+'</w:p>'}
  function gap(h){return'<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="'+h+'" w:lineRule="exact"/><w:rPr><w:sz w:val="2"/></w:rPr></w:pPr></w:p>'}
  function bd(o){return'<w:tcBorders>'+['top','left','bottom','right'].map(function(s){var v=o[s];return'<w:'+s+(v?' w:val="single" w:sz="'+v[0]+'" w:space="0" w:color="'+v[1]+'"/>':' w:val="nil"/>')}).join('')+'</w:tcBorders>'}
  function cell(w,inner,o){o=o||{};return'<w:tc><w:tcPr><w:tcW w:w="'+w+'" w:type="dxa"/>'+(o.span?'<w:gridSpan w:val="'+o.span+'"/>':'')+bd(o.b||{})+(o.f?'<w:shd w:val="clear" w:color="auto" w:fill="'+o.f+'"/>':'')+'<w:tcMar><w:top w:w="'+(o.pt==null?70:o.pt)+'" w:type="dxa"/><w:left w:w="150" w:type="dxa"/><w:bottom w:w="'+(o.pb==null?70:o.pb)+'" w:type="dxa"/><w:right w:w="150" w:type="dxa"/></w:tcMar>'+(o.v?'<w:vAlign w:val="'+o.v+'"/>':'')+'</w:tcPr>'+inner+'</w:tc>'}
  function row(c,o){o=o||{};return'<w:tr><w:trPr><w:cantSplit/>'+(o.h?'<w:tblHeader/>':'')+'</w:trPr>'+c+'</w:tr>'}
  function tbl(ws,rows){return'<w:tbl><w:tblPr>'+(fr?'':'<w:bidiVisual/>')+'<w:tblW w:w="'+ws.reduce(function(a,b){return a+b})+'" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>'+ws.map(function(w){return'<w:gridCol w:w="'+w+'"/>'}).join('')+'</w:tblGrid>'+rows+'</w:tbl>'}
  var mins=x.s.some(function(s){return s[1]}),all=x.s.every(function(s){return s[1]||/maison/.test(s[0])}),sum=x.s.reduce(function(a,s){return a+(s[1]||0)},0);
  var W=mins?[2900,6206,1100]:[3000,7206],aw=W[1]-300,nw=W[0]-300;
  var T=x.t.split(' · ');
  /* facts: "المرحلة 2" -> small label + value */
  var facts=x.p.slice(2).map(function(p){var m=/^(.*?) (\d+)$/.exec(p);return m?[m[1],m[2]]:['',p]});if(all&&sum)facts.push([L.t,sum+L.min]);facts.push([L.d,'']);
  function G_(z){return (x.g||[]).map(function(y){return y[0]==='§'?par(run(y.slice(1),z,B,1),{a:20}):par(run('•  ',z,G,1)+run(y+(fr&&!/[.!?]$/.test(y)?'.':''),z,INK),{i:220})}).join('')}
  var R=x.h[1];
  function rec(z){return R.map(function(y){var c=y.slice(0,2),q=y.slice(2),m;
    if(c==='# ')return par(run(q,z,B,1),{a:50,kn:1});if(c==='- ')return par(run('•  ',z,G,1)+run(q,z,INK),{i:220});
    if(c==='= ')return par(run(q.replace(/ \| /g,'  ·  '),z,INK));if(c==='? ')return par(run(q,z,INK,1));if(c==='> ')return par(run(q,z,'2E6B3A'));
    if((m=/^(\d+)\. (.*)/.exec(y)))return par(run(m[1]+'.  ',z,B,1)+run(m[2],z,INK),{i:300});return par(run(y,z,INK))}).join('')}
  /* recall in two columns when it is long */
  var half=0;if(R.length>7){var len=R.map(function(y){return 1+Math.floor(y.length/52)}),tot=len.reduce(function(a,b){return a+b},0),c=0,best=1e9,H=R.some(function(y,i){return i>1&&/^# /.test(y)});
    for(var i=0;i<R.length;i++){if(i>1&&(H?/^# /.test(R[i]):1)&&!/^# /.test(R[i-1])&&Math.abs(tot-2*c)<best){best=Math.abs(tot-2*c);half=i}c+=len[i]}}
  function total(z){var h=0,a=z-1;
    h+=T.reduce(function(q,t){return q+hgt(36,lines(t,36,WD-500,1))},0)+hgt(20,1)+330;/* title */
    h+=hgt(16,1)+hgt(22,1)+170;/* facts */
    h+=(x.g||[]).reduce(function(q,y){return q+hgt(z,lines('•  '+y,z,7886))},0)+140+hgt(z,lines(x.o,z,8106))+140;
    h+=hgt(a,1)+100;
    x.s.forEach(function(s,i){var l=hgt(z+2,lines((i+1)+'.  '+s[0],z+2,nw,1))+(s[2].length?hgt(a,lines(s[2].join(' · '),a,nw)):0),r=s[3].reduce(function(q,y){return q+hgt(z,lines('•  '+y,z,aw-220))+20},0);h+=Math.max(l,r)+150});
    var q=function(A,w){return A.reduce(function(u,y){return u+hgt(z,lines(y,z,w))+(/^# /.test(y)?50:0)},0)};
    if(R.length)h+=hgt(z+2,1)+200+(half?Math.max(q(R.slice(0,half),4500),q(R.slice(half),4500)):q(R,9500));
    return h+600}
  var room=16838-620-560,z=24;while(z>18&&total(z)>room)z--;if(total(z)>room)z=21;/* too long for one page: two readable pages */
  var left=room-total(z),a=z-1,LB={top:[4,LINE]};
  var head=tbl([WD],row(cell(WD,par(run([L.k].concat(x.p.slice(0,2)).join('   ·   '),20,'F6D48A',1),{z:30})+T.map(function(t){return par(run(t,36,'FFFFFF',1))}).join(''),{f:B,pt:150,pb:150,b:{bottom:[36,G]}})));
  var fw=facts.map(function(f){return f[0]===L.d?2.1:1}),fs=fw.reduce(function(u,v){return u+v},0),fc=fw.map(function(v){return Math.floor(WD*v/fs)});
  var fact=tbl(fc,row(facts.map(function(f,i){return cell(fc[i],f[0]===L.d?par(run(f[0],16,SOFT),{c:1})+par(run('.... / .... / ........',22,SOFT),{c:1}):f[0]?par(run(f[0],16,SOFT),{c:1})+par(run(f[1],22,B,1),{c:1}):par(run(f[1],22,B,1),{c:1}),{f:ROSE,v:'center',b:i?{left:[6,'FFFFFF']}:{}})}).join('')));
  var goal=tbl([1800,8406],row(cell(1800,par(run(L.g,z,B,1)))+cell(8406,G_(z)))+row(cell(1800,par(run(L.o,z,B,1)),{b:LB})+cell(8406,par(run(x.o,z,INK)),{b:LB})));
  var HB={b:{bottom:[12,B]},pt:40,pb:60};
  var steps=tbl(W,row([L.s,L.a].concat(mins?[L.m]:[]).map(function(t,i){return cell(W[i],par(run(t,a,SOFT,1),{c:i===2}),HB)}).join(''),{h:1})+x.s.map(function(s,i){var o={b:i<x.s.length-1?{bottom:[4,LINE]}:{bottom:[12,B]}};
    return row(cell(W[0],par(run((i+1)+'.  ',z+2,'C98A12',1)+run(s[0],z+2,B,1),{i:360})+(s[2].length?par(run(s[2].join(' · '),a,SOFT)):''),Object.assign({f:ROSE},o))+
      cell(W[1],s[3].map(function(y){var e=y.slice(0,2)==='- ';return par(run('•  ',z,G,1)+run(e?y.slice(2):y,z,e?B:INK,e),{i:220,z:20})}).join('')||par(''),o)+
      (mins?cell(W[2],s[1]?par(run(s[1]+L.min,z,B,1),{c:1}):par(''),o):''))}).join(''));
  var BB={left:[36,G]};/* in a right-to-left table Word's "left" is the right edge */
  var recall='';if(R.length){var ob={f:CREAM,b:BB,pt:90,pb:half?0:110},all_=R;
    if(half){recall=tbl([5103,5103],row(cell(WD,par(run(x.h[0],z+2,B,1),{kn:1}),Object.assign({span:2},ob)))+row(cell(5103,(all_=R.slice(0,half),R=all_,rec(z)),{f:CREAM,b:BB,pt:0,pb:110})+cell(5103,(R=x.h[1].slice(half),rec(z)),{f:CREAM,pt:0,pb:110})));R=x.h[1]}
    else recall=tbl([WD],row(cell(WD,par(run(x.h[0],z+2,B,1),{z:20})+rec(z),ob)))}
  var note='',nl=Math.min(5,Math.floor((left-hgt(z,1)-150)/460));if(nl>1){note=gap(200)+par(run(L.n,z,B,1),{kn:1});for(var j=0;j<nl;j++)note+=par(run(' ',22,INK),{dot:1,h:430})}
  var body=head+gap(110)+fact+gap(110)+goal+gap(130)+steps+gap(190)+recall+(note||gap(20));
  var N='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"',X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',O='http://schemas.openxmlformats.org/officeDocument/2006/relationships/',P='http://schemas.openxmlformats.org/package/2006/',M='application/vnd.openxmlformats-officedocument.wordprocessingml.';
  var K=['5D0C6F6A-3B1E-4C57-9A52-7F0E1B2C3D41','5D0C6F6A-3B1E-4C57-9A52-7F0E1B2C3D42'];
  function hide(buf,k){var u=new Uint8Array(buf.slice(0)),h=k.replace(/-/g,''),i;for(i=0;i<32;i++)u[i]^=parseInt(h.substr(30-2*(i%16),2),16);return u}
  function rels(a){return X+'<Relationships xmlns="'+P+'relationships">'+a.map(function(r,i){return'<Relationship Id="rId'+(i+1)+'" Type="'+r[0]+'" Target="'+r[1]+'"/>'}).join('')+'</Relationships>'}
  var fonts=F&&F.r&&F.b;
  var files=[['[Content_Types].xml',X+'<Types xmlns="'+P+'content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="odttf" ContentType="application/vnd.openxmlformats-officedocument.obfuscatedFont"/><Override PartName="/word/document.xml" ContentType="'+M+'document.main+xml"/><Override PartName="/word/styles.xml" ContentType="'+M+'styles+xml"/><Override PartName="/word/settings.xml" ContentType="'+M+'settings+xml"/><Override PartName="/word/fontTable.xml" ContentType="'+M+'fontTable+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>'],
   ['_rels/.rels',rels([[O+'officeDocument','word/document.xml'],[P+'relationships/metadata/core-properties','docProps/core.xml']])],
   ['docProps/core.xml',X+'<cp:coreProperties xmlns:cp="'+P+'metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>'+esc(FAECard.name(S,x))+'</dc:title></cp:coreProperties>'],
   ['word/_rels/document.xml.rels',rels([[O+'styles','styles.xml'],[O+'settings','settings.xml'],[O+'fontTable','fontTable.xml']])],
   ['word/styles.xml',X+'<w:styles '+N+'><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="'+fam+'" w:hAnsi="'+fam+'" w:cs="'+fam+'" w:eastAsia="'+fam+'"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="fr-FR" w:bidi="ar-MA"/></w:rPr></w:rPrDefault><w:pPrDefault/></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>'],
   ['word/settings.xml',X+'<w:settings '+N+'><w:embedTrueTypeFonts/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>'],
   ['word/fontTable.xml',X+'<w:fonts '+N+'><w:font w:name="'+fam+'"><w:altName w:val="'+(fr?'Calibri':'Segoe UI')+'"/>'+(fonts?'<w:embedRegular r:id="rId1" w:fontKey="{'+K[0]+'}"/><w:embedBold r:id="rId2" w:fontKey="{'+K[1]+'}"/>':'')+'</w:font></w:fonts>'],
   ['word/document.xml',X+'<w:document '+N+'><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="620" w:right="850" w:bottom="560" w:left="850" w:header="0" w:footer="0" w:gutter="0"/>'+(fr?'':'<w:bidi/>')+'</w:sectPr></w:body></w:document>']];
  if(fonts)files.push(['word/_rels/fontTable.xml.rels',rels([[O+'font','fonts/font1.odttf'],[O+'font','fonts/font2.odttf']])],['word/fonts/font1.odttf',hide(F.r,K[0])],['word/fonts/font2.odttf',hide(F.b,K[1])]);
  var out=FAECard.zip(files);out.z=z;out.left=left;return out}
return{docx:docx}})();
