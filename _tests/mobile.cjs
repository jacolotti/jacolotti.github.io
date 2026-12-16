// Run with playwright-core and CHROME_PATH. Serve only files in the repository.
// Intercept external requests to keep analytics, photos and accounts offline.
const {chromium} = require('playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname,'..');
const origin = 'https://ac.test';
const files = fs.readdirSync(root).filter(f => f.endsWith('.html') &&
  fs.readFileSync(path.join(root,f),'utf8').includes('onclick="calculateAndTrack()"'));
async function test(browser) {
  const page = await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on('pageerror',e => {if (!/supabase/i.test(e.message)) errors.push([page.url(),e.message]);});
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    const local = path.resolve(root,'.'+(url.pathname === '/' ? '/index.html' : url.pathname));
    if (url.origin !== origin || !local.startsWith(root+path.sep) || !fs.existsSync(local)) return route.abort();
    return route.fulfill({path:local});
  });
  const go = async file => {await page.goto(origin+'/'+file); await page.waitForSelector('#siteNavbar');};
  const calc = page.locator('[onclick^="calculateAndTrack"]');
  for (const route of ['','automation-calculators.html']) {
    await go(route);
    for (const width of [320,390,768,1251,1350]) {
      await page.setViewportSize({width,height:844});
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),route+' / '+width);
    }
    await page.setViewportSize({width:390,height:844});
    await page.click('.nav-search');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'ac-query');
    await page.click('#menuToggle');
    assert.equal(await page.getAttribute('#menuToggle','aria-expanded'),'true');
    await page.click('#menuToggle');
  }
  await go('');
  assert.equal(await page.isVisible('#ac-recent'),false);
  for (const [query,expected] of [['4-20mA','analog-scaling'],['M8','metric-tap-drill-chart'],['fla','motor-fla-calculator']]) {
    await page.fill('#ac-query',query);
    assert.equal(await page.locator('#ac-matches a').first().getAttribute('href'),'/'+expected+'.html#tool-inputs');
  }
  await page.fill('#ac-query','calculator');
  assert.equal(await page.locator('#ac-matches a').count(),files.length);
  await page.fill('#ac-query','zzzzzz');
  assert.match(await page.innerText('#ac-count'),/No matches/);
  await page.fill('#ac-query','');
  await page.click('a[href="/pneumatic.html#tool-inputs"]');
  await calc.click();
  await page.locator('.ac-transfer').first().click();
  await page.waitForURL('**/air-consumption.html#tool-inputs');
  assert.ok(Math.abs(Number(await page.inputValue('#bore')) - 50/25.4)<0.000001);
  assert.ok(Math.abs(Number(await page.inputValue('#pressure'))-87.02264)<0.0001);
  assert.equal(await page.inputValue('#cpm'),'');
  await page.fill('#cpm','15');
  await calc.click();
  await page.locator('.ac-transfer').click();
  await page.waitForURL('**/pneumatic-speed.html#tool-inputs');
  assert.equal(await page.inputValue('#stroke'),'3.937008');
  for(const key of ['chamberPsi','scfm']) assert.equal(await page.inputValue('#'+key),'');
  await page.click('#ac-find');
  assert.ok(await page.isVisible('.ac-dialog[open]'));
  assert.equal(await page.locator('#ac-recent a').count(),2);
  await page.click('#ac-recent button');
  assert.equal(await page.isVisible('#ac-recent'),false);
  await page.keyboard.press('Escape');
  assert.equal(await page.isVisible('.ac-dialog'),false);
  console.log('Search, recent tools, dialog and cylinder transfer passed');
  await go('pneumatic.html#tool-inputs');
  await page.selectOption('#lengthUnit','inch');
  await page.selectOption('#pressureUnit','psi');
  await page.selectOption('#cylinderType','single');
  for (const [field,value] of Object.entries({bore:'2',rod:'0.5',stroke:'4',pressure:'90'})) await page.fill('#'+field,value);
  await calc.click();
  assert.equal(await page.locator('.ac-transfer').count(),1);
  await page.locator('.ac-transfer').click();
  await page.waitForURL('**/air-consumption.html#tool-inputs');
  for(const [field,value] of Object.entries({bore:'2',rod:'0.5',stroke:'4',pressure:'90',doubleActing:'no'}))
    assert.equal(await page.inputValue('#'+field),value);
  await page.fill('#bore','-1');
  await calc.click();
  assert.equal(await page.isVisible('#ac-next'),false);
  const issues = [];
  for(const file of files) {
    await go(file+'#tool-inputs');
    await page.evaluate(() => {
      document.querySelector('[onclick^="load" i]:not([onclick*="Saved"])')?.click();
      if (location.pathname.includes('labor-savings')) for (const field of document.querySelectorAll('input[type=number]')) field.value=2;
      document.querySelector('[onclick^="calculateAndTrack"]').click();
    });
    const links = await page.locator('#ac-next a').evaluateAll(nodes => nodes.map(a=>a.pathname.slice(1)));
    assert.equal(links.length,3,file);
    assert.ok(links.every(f=>f!==file && fs.existsSync(path.join(root,f))),file);
    for(const width of [320,390,768,1251,1350]) {
      await page.setViewportSize({width,height:844});
      const result = await page.evaluate(() => {
        const rect = s => document.querySelector(s).getBoundingClientRect();
        const zone = document.getElementById('tool-inputs');
        zone.scrollIntoView({behavior:'instant'});
        return [document.documentElement.scrollWidth-innerWidth,Math.round(rect('#siteNavbar').bottom-rect('#tool-inputs').top),
          Math.round(rect('#tool-inputs input, #tool-inputs select').top), Math.round(rect('#ac-next').width)];
      });
      if (result[0]>1 || result[1]>1 || result[2]>700 || result[3]<120) issues.push([file,width,result]);
    }
    await page.locator('#tool-inputs input, #tool-inputs select').first().dispatchEvent('input');
    assert.equal(await page.isVisible('#ac-next'),false,file);
  }
  console.log(files.length+' calculators at 5 widths',JSON.stringify(issues),JSON.stringify(errors));
  assert.deepEqual(errors,[]);
  assert.deepEqual(issues,[]);
}
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH});
  try {await test(browser);} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
