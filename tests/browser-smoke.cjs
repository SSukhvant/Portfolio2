const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
(async () => {
  fs.mkdirSync('qa-screenshots', { recursive: true });
  const browser = await chromium.launch({headless:true});
  try {
    for (const [name, viewport] of Object.entries({desktop:{width:1440,height:900},mobile:{width:390,height:844}})) {
      const page = await browser.newPage({viewport});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const response = await page.goto('http://localhost:3000/', {waitUntil:'networkidle'});
      assert.equal(response.status(),200);
      assert.match(await page.title(), /Sukhvant Singh/);
      assert.match(await page.locator('body').innerText(), /MyDocsLab/);
      for (const dark of [true,false]) {
        await page.evaluate(dark => document.documentElement.classList.toggle('dark',dark),dark);
        await page.screenshot({path:'qa-screenshots/'+name+'-'+(dark?'dark':'light')+'.png',fullPage:true});
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+2),'Horizontal overflow');
      }
      assert.deepEqual(errors,[]);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exit(1)});
