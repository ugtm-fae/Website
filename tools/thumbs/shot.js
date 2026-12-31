// node tools/thumbs/shot.js <dir with id.html> <out dir>  -> <out dir>/<id>.jpg
// 400x250 pages at 4x = 1600x1000; 400x225 (news, "h":225) at 6x = 2400x1350. FAE_THUMB_SCALE overrides.
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const [, , inp, out] = process.argv;
(async () => {
  fs.mkdirSync(out, {recursive: true});
  const b = await chromium.launch();
  for (const f of fs.readdirSync(inp).filter(f => f.endsWith('.html')).sort()) {
    const h = +(fs.readFileSync(path.resolve(inp, f), 'utf8').match(/html,body\{width:400px;height:(\d+)px/) || [0, 250])[1];
    const sc = +process.env.FAE_THUMB_SCALE || (h === 225 ? 6 : h === 210 ? 3 : 4);
    const p = await b.newPage({viewport: {width: 400, height: h}, deviceScaleFactor: sc});
    await p.goto('file://' + path.resolve(inp, f), {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(200);
    const w = await p.evaluate(() => [...document.querySelectorAll('.bg,.sm')].some(el => el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > 400 || el.getBoundingClientRect().left < 0));
    if (w) console.log('WARNING overflow', f);
    await p.screenshot({path: path.join(out, f.replace(/\.html$/, '.jpg')), type: 'jpeg', quality: 84});
    await p.close();
  }
  await b.close();
})();
