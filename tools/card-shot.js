// Link pictures of the guide cards: node tools/card-shot.js <dir with <id>.html>  →  s/img/<id>.jpg (called by tools/build-cards.py). Prints every id made.
const {execSync}=require('child_process'),path=require('path'),fs=require('fs'),http=require('http');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(execSync('npm root -g').toString().trim(),'playwright'))}
const ROOT=path.resolve(__dirname,'..'),DIR=path.resolve(process.argv[2]),ids=fs.readdirSync(DIR).map(f=>f.replace(/\.html$/,''));
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url),f=u==='/assets/emblem.png'?path.join(ROOT,u):path.join(DIR,path.basename(u));
  fs.readFile(f,(e,d)=>{if(e)return r.writeHead(404).end();r.writeHead(200,{'Content-Type':/png$/.test(f)?'image/png':'text/html; charset=utf-8'});r.end(d)})});
srv.listen(0,'127.0.0.1',async()=>{const base='http://127.0.0.1:'+srv.address().port,b=await pw.chromium.launch();
  const work=async()=>{const p=await (await b.newContext({viewport:{width:1200,height:630}})).newPage();
    for(let id;id=ids.shift();)for(let n=1;n<4;n++)try{
      await p.goto(base+'/'+id+'.html',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
      const bad=await p.evaluate(()=>{for(const f of ['700 40px "El Messiri"','700 30px "Noto Kufi Arabic"'])if(!document.fonts.check(f,'بطاقة')||![...document.fonts].some(x=>f.includes(x.family.replace(/"/g,''))&&x.status==='loaded'))return 'fonts';
        const pg=document.querySelector('.pg'),h=document.querySelector('h1');let s=74;
        const over=()=>pg.scrollHeight>pg.clientHeight||[...pg.children].reduce((a,x)=>a+x.offsetHeight,0)+52+60>pg.clientHeight||h.offsetHeight>s*1.3*2+4;
        while(over()&&s>44){s-=3;h.style.fontSize=s+'px'}return over()?'too long':''});
      if(bad)throw new Error(bad);
      await p.screenshot({path:path.join(ROOT,'s/img',id+'.jpg'),type:'jpeg',quality:84});console.log(id);n=9}
      catch(e){if(n===3)console.error(id,e.message)}};
  await Promise.all([1,2,3,4,5,6].map(work));await b.close();srv.close()});
