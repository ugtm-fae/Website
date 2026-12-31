// Staff-room posters as PDF: node tools/poster-pdf.js <id> [<id>…]  →  p/pdf/<id>.pdf (called by tools/build-posts.py)
// Prints the id of every poster made. The page p/<id>.html#poster must already be built.
const {execSync}=require('child_process'),path=require('path'),fs=require('fs'),http=require('http');
let pw;try{pw=require('playwright')}catch(e){pw=require(path.join(execSync('npm root -g').toString().trim(),'playwright'))}
const ROOT=path.resolve(__dirname,'..'),T={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));
  if(!f.startsWith(ROOT+path.sep))return r.writeHead(403).end();
  fs.readFile(f,(e,d)=>{if(e)return r.writeHead(404).end();r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,'127.0.0.1',async()=>{const base='http://127.0.0.1:'+srv.address().port,ids=process.argv.slice(2),b=await pw.chromium.launch();
  const work=async()=>{const c=await b.newContext({viewport:{width:900,height:1250}});await c.route(/goatcounter|gc\.zgo/,r=>r.abort());
    for(let id;id=ids.shift();)for(let n=1;n<4;n++){const p=await c.newPage();try{
      await p.goto(base+'/p/'+id+'.html#poster');await p.waitForFunction(()=>document.getElementById('pst').dataset.ok,null,{timeout:20000});
      /* the fonts can arrive a moment after the page is ready */
      await p.waitForFunction(()=>[...document.fonts].some(f=>/Noto Kufi/.test(f.family)&&f.status==='loaded')&&document.querySelector('.pst-q svg'),null,{timeout:15000}).catch(()=>{});
      const good=await p.evaluate(()=>{const g=document.querySelector('.pst-t');document.title='ملصق - '+g.textContent;
        return document.fonts.check('700 20px "Noto Kufi Arabic"','ملصق')&&[...document.fonts].some(f=>/Noto Kufi/.test(f.family)&&f.status==='loaded')&&!!document.querySelector('.pst-q svg')});
      if(!good)throw new Error('fonts or QR missing');
      await p.pdf({path:path.join(ROOT,'p/pdf',id+'.pdf'),preferCSSPageSize:true,printBackground:true});console.log(id);n=9}
      catch(e){if(n===3)console.error(id,e.message)}await p.close()}};
  await Promise.all([1,2,3,4,5,6].map(work));await b.close();srv.close()});
