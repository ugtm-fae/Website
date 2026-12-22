// node tools/mental-card/shots.js <html_dir> <list.json> [workers=4]
// Many cards at once: list.json = [{html, pdf, jpg?}]; one browser, several tabs. Prints every card that does not fit its page.
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const [, , dir, list, workers = '4'] = process.argv;
(async () => {
  const jobs = JSON.parse(fs.readFileSync(list, 'utf8')), b = await chromium.launch(), total = jobs.length;
  let bad = 0, small = 0;
  await Promise.all(Array.from({length: +workers}, async () => {
    const p = await b.newPage({viewport: {width: 1200, height: 1697}});
    for (let j; (j = jobs.shift());) {
      await p.goto('file://' + path.resolve(dir, j.html), {waitUntil: 'load'});
      const r = await p.evaluate(async () => {
        await document.fonts.ready; await new Promise(f => setTimeout(f, 60));
        const wide = [...document.querySelectorAll('.bx,.hub,.meta,.kv,.fr')].some(x => x.scrollWidth > x.clientWidth + 1 || x.getBoundingClientRect().left < 0);
        return {k: +(document.body.dataset.k || 1), over: document.documentElement.scrollHeight > 1697 || document.querySelector('.map').getBoundingClientRect().bottom > 1698 || wide, font: document.documentElement.dir === 'ltr' ? document.fonts.check('700 20px "Nunito"', 'é') : document.fonts.check('700 20px "Noto Kufi Arabic"', 'ع')};
      });
      if (r.over || !r.font) { bad++; console.log('BAD', j.html, JSON.stringify(r)); } else if (r.k < .74) { small++; console.log('small', j.html, r.k); }
      if (j.jpg) { fs.mkdirSync(path.dirname(j.jpg), {recursive: true}); await p.screenshot({path: j.jpg, type: 'jpeg', quality: 80}); }
      if (j.pdf) { fs.mkdirSync(path.dirname(j.pdf), {recursive: true}); await p.pdf({path: j.pdf, width: '1200px', height: '1697px', printBackground: true, pageRanges: '1'}); }
    }
  }));
  await b.close(); console.log('cards', total, 'not fitting', bad, 'small text', small);
})();
