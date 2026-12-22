// node tools/thumbs/shot.js <dir with id.html> <out dir>  -> <out dir>/<id>.jpg at 800x500 (2x)
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const [, , inp, out] = process.argv;
(async () => {
  fs.mkdirSync(out, {recursive: true});
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 400, height: 250}, deviceScaleFactor: 2});
  for (const f of fs.readdirSync(inp).filter(f => f.endsWith('.html')).sort()) {
    await p.goto('file://' + path.resolve(inp, f), {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(200);
    const w = await p.evaluate(() => [...document.querySelectorAll('.bg,.sm')].some(el => el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > 400 || el.getBoundingClientRect().left < 0));
    if (w) console.log('WARNING overflow', f);
    await p.screenshot({path: path.join(out, f.replace(/\.html$/, '.jpg')), type: 'jpeg', quality: 84});
  }
  await b.close();
})();
