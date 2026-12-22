// node tools/guide-card/shot.js in.html out.jpg  → 2160x2700 JPG (1080x1350 at 2x)
const {chromium} = require('playwright');
const [, , inp, out] = process.argv;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 1080, height: 1350}, deviceScaleFactor: 2});
  await p.goto('file://' + require('path').resolve(inp), {waitUntil: 'networkidle'});
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  await p.screenshot({path: out, type: 'jpeg', quality: 90});
  await b.close();
})();
