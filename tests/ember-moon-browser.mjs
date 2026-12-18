import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { startPreview } from '../scripts/preview.mjs';

const live = process.argv.includes('--live');
const preview = live ? null : await startPreview(0);
const origin = live ? 'https://strgo.com' : preview.origin;
const folder = 'artifacts/ember-moon/' + (live ? 'live' : 'preview');
await mkdir(folder, { recursive: true });
const policy = (await readFile('deploy.sh', 'utf8')).match(/add_header Content-Security-Policy "([^"]+)"/)[1];
let browser;
try {
  browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel:'chrome' });
  for (const [width, height] of [[1440,900], [390,844]]) {
    const mobile = width < 600;
    const page = await browser.newPage({ viewport:{width,height}, hasTouch:mobile, isMobile:mobile, locale:'zh-CN' });
    page.setDefaultTimeout(live ? 25000 : 8500);
    const errors = [], files = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type()==='error' && !m.location().url.includes('/api/')) errors.push(m.text().slice(0,250)); });
    page.on('response', r => {
      const url = new URL(r.url());
      if (url.pathname.startsWith('/ember-moon/')) files.push(url.pathname);
      if (r.status()>=400 && !url.pathname.startsWith('/api/')) errors.push(url.pathname+' '+r.status());
    });
    if (!live) {
      await page.route('**/*', async route => {
        const req = route.request();
        if (req.url().includes('/api/image/session')) return route.fulfill({ json:{user:null} });
        if (req.url().includes('/api/image/hub/order')) return route.fulfill({ json:{order:[],revision:0} });
        if (req.resourceType() !== 'document') return route.continue();
        const res = await route.fetch();
        await route.fulfill({ response:res, headers:{...res.headers(), 'content-security-policy':policy} });
      });
    }
    const snap = async name => {
      await page.waitForTimeout(400);
      await page.screenshot({path:folder+'/'+width+'-'+name+'.jpg',quality:90});
    };
    const state = name => page.waitForFunction(s => document.body.dataset.state === s,name);
    const action = name => page.locator('[data-action="'+name+'"]:visible').first().click();
    try {
      await page.goto(origin+'/#spaces');
      const card = page.locator('.space-card[data-open="S13"]');
      await card.scrollIntoViewIfNeeded();
      await card.locator('img').evaluate(img=>img.decode());
      assert.match(await card.innerText(),/烬月行/);
      assert.ok(files.length && files.every(f=>f.endsWith('/card.webp')));
      await snap('spaces');
      if (!mobile) {
        await card.click();
        await page.waitForURL('**/#space-ember-moon');
        await snap('detail');
      }
      await page.locator('a[data-entry="S13"]:visible').first().click();
      await page.waitForURL(origin+'/ember-moon/');
      await state('home');
      await page.evaluate(()=>document.fonts.ready);
      assert.ok(await page.evaluate(()=>document.querySelector('.logo img').naturalWidth > 800 && !window.__test));
      await snap('title');
      if (!mobile) {
        await page.locator('strgo-navigation .trigger').click();
        await page.locator('strgo-navigation input').fill('ember moon');
        await page.locator('strgo-navigation [data-entry="S13"]').waitFor();
        await page.keyboard.press('Escape');
        await action('journal');
        await page.locator('[data-key="relic"]').click();
        const positions = await page.locator('.relicArt').evaluateAll(items=>items.map(e=>getComputedStyle(e).backgroundPosition));
        assert.equal(new Set(positions).size,6);
        await snap('relics');
        await page.keyboard.press('Escape');
      }
      await action('start');
      await state('play');
      assert.ok(await page.evaluate(()=>!!document.querySelector('#world').getContext('webgl2')));
      await page.waitForTimeout(1180);
      if (mobile) await page.locator('[data-skill="skill"]').tap();
      else {
        await page.keyboard.down('d');
        await page.keyboard.press('Space');
        await page.waitForTimeout(310);
        await page.keyboard.up('d');
        await page.keyboard.press('e');
      }
      await page.waitForFunction(()=>document.getElementById('skillVal').textContent!=='');
      await snap('battle');
      await action('pause');
      await state('paused');
      const save = () => page.evaluate(()=>JSON.parse(localStorage.getItem('ember-moon:v1')).run);
      const before = await save();
      assert.ok(before.p.skillCD > 0);
      if (!mobile) assert.ok(before.p.dashCD>0 && before.p.x>4);
      await page.reload();
      await action('continue');
      await state('play');
      await page.waitForTimeout(300);
      await action('pause');
      assert.equal((await save()).originalSeed,before.originalSeed);
      await action('home');
      await page.locator('a[href="/#spaces"]').click();
      await page.waitForURL(origin+'/#spaces');
      await card.waitFor();
      assert.deepEqual(errors,[]);
      console.log(origin, width, 'PASS: portal, game, WebGL 2, controls, save, resume, return');
    } catch (e) {
      console.error('Errors:',errors,'assets:',files);
      await snap('error');
      throw e;
    } finally { await page.close(); }
  }
} finally {
  await browser?.close();
  preview?.server.close();
}
