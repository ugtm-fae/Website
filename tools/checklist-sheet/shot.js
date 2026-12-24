const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:794,height:1123},deviceScaleFactor:2});
await p.goto('file:///tmp/ck/share.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
const h=await p.evaluate(()=>{const c=[...document.querySelectorAll('.grid>div')].map(e=>e.getBoundingClientRect().bottom);return {cols:c,ft:document.querySelector('.ft').getBoundingClientRect().top}});console.log(JSON.stringify(h));
await p.screenshot({path:'/tmp/ck/share.png',fullPage:false});
await p.pdf({path:'/tmp/ck/share.pdf',format:'A4',printBackground:true,preferCSSPageSize:true});await b.close();})();
