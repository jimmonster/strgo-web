import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { startPreview } from '../scripts/preview.mjs';

const root = fileURLToPath(new URL('../', import.meta.url)), directory = fileURLToPath(new URL('../artifacts/ai-browser/', import.meta.url));
await mkdir(directory, { recursive: true }); process.env.STRGO_IMAGE_API = '1';
const { server, origin } = await startPreview(0);
const fixture = spawn(process.env.STRGO_PYTHON || 'python3', ['tests/admin-preview.py', '--demo', '--origin', origin, '--with-ai'], { cwd: root, env: { ...process.env, PYTHONUTF8: '1' }, stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true });
const exit = new Promise(resolve => fixture.once('exit', resolve));
let browser, page, stderr = ''; const errors = [], sizes = [], failedResponses = [], failedRequests = [];
fixture.stderr.on('data', chunk => { stderr += chunk; });
try {
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('AI fixture timeout: ' + stderr)), 15000);
    fixture.once('error', error => { clearTimeout(timeout); reject(error); });
    fixture.once('exit', code => { clearTimeout(timeout); reject(new Error('AI fixture exited ' + code + ': ' + stderr)); });
    fixture.stdout.on('data', chunk => { if (String(chunk).includes('READY')) { clearTimeout(timeout); resolve(); } });
  });
  const executablePath = process.env.CHROME_PATH || ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/opt/google/chrome/chrome', '/usr/bin/google-chrome'].find(existsSync);
  browser = await chromium.launch({ executablePath, headless: true });
  page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, locale: 'zh-CN' }); page.on('pageerror', error => errors.push(error.message));
  page.on('response', async response => { if (response.status() >= 400) failedResponses.push([new URL(response.url()).pathname, response.status(), await response.text().catch(() => '')]); });
  page.on('requestfailed', request => failedRequests.push([new URL(request.url()).pathname, request.failure()?.errorText]));
  await page.goto(origin + '/ai/login/'); await page.locator('#login-form').waitFor();
  await page.fill('[name=username]', 'admin-demo'); await page.fill('[name=password]', 'admin-demo-only-2026'); await page.click('#login-form button[type=submit]');
  await page.locator('.overview-heading').waitFor();
  // These public routes now use the hub's 24-item replacement pages. Keep
  // testing the complete history and duplicate boundaries instead of the old
  // AI-only 20-item append controls that are no longer served at these URLs.
  async function collectPages(selector, attribute = null) {
    const seen = new Set();
    while (true) {
      await page.locator(selector).first().waitFor();
      const keys = attribute
        ? await page.locator(selector).evaluateAll((items, name) => items.map(item => item.getAttribute(name)), attribute)
        : await page.locator(selector).allTextContents();
      assert.ok(keys.length > 0 && keys.length <= 24);
      for (const key of keys) { assert.ok(key); assert.equal(seen.has(key), false, `Duplicate across pages: ${key}`); seen.add(key); }
      if (!await page.locator('#nextPage').count()) break;
      await page.locator('#nextPage').click();
      await page.waitForFunction(({ selector, attribute, previous }) => {
        const item = document.querySelector(selector);
        return item && (attribute ? item.getAttribute(attribute) : item.textContent) !== previous;
      }, { selector, attribute, previous: keys[0] });
    }
    return seen;
  }
  await page.goto(origin + '/ai/tasks/'); await page.locator('tbody tr').first().waitFor();
  assert.equal(await page.locator('tbody tr').count(), 24);
  assert.equal((await collectPages('tbody tr td:first-child small')).size, 106);
  await page.goto(origin + '/ai/assets/'); await page.locator('.asset-item').first().waitFor();
  assert.equal(await page.locator('.asset-item').count(), 24);
  assert.equal((await collectPages('.asset-item audio', 'src')).size, 106);
  await page.goto(origin + '/ai/chat/'); await page.locator('.history-row').first().waitFor();
  assert.equal(await page.locator('.history-row').count(), 20); await page.getByRole('button', { name: '加载更早记录', exact: true }).click();
  await page.waitForFunction(() => document.querySelectorAll('.history-row').length === 40);
  await page.fill('#search-chats', '历史对话 100'); await page.waitForFunction(() => document.querySelectorAll('.history-row').length === 1);
  await page.locator('strgo-assistant textarea').fill('请写一句温暖的开场白'); await page.locator('strgo-assistant button.send').click();
  await page.waitForFunction(() => document.querySelector('strgo-assistant').shadowRoot.textContent.includes('可以用钢琴与弦乐'));
  await page.setViewportSize({ width: 375, height: 820 });
  let discoveries = 0, replies = 0;
  await page.route('**/api/ai/v1/quick-chat/models', async route => {
    const body = route.request().postDataJSON();
    assert.equal(body.endpoint, 'https://public.example.test/v1');
    assert.equal(body.api_key, 'synthetic-browser-key');
    discoveries++;
    await route.fulfill({ json: { data: { models: ['text-preview'] } } });
  });
  await page.route('**/api/ai/v1/quick-chat/reply', async route => {
    const body = route.request().postDataJSON();
    assert.equal(body.model, 'text-preview');
    assert.equal(body.messages.length, replies === 0 ? 1 : 3);
    replies++;
    await route.fulfill({ json: { data: { content: '<b>fixture response</b>' } } });
  });
  await page.goto(origin + '/ai/chat/?connection=api');
  await page.fill('#quick-connect [name=endpoint]', 'https://public.example.test/v1');
  await page.fill('#quick-connect [name=api_key]', 'synthetic-browser-key');
  await page.waitForFunction(() => document.querySelector('#quick-connect [name=model]').value === 'text-preview');
  assert.equal(discoveries, 1);
  await page.click('#quick-connect button[type=submit]');
  assert.equal(await page.locator('#quick-connect [name=api_key]').inputValue(), '');
  for (const content of ['hello', 'again']) {
    await page.fill('#quick-compose textarea', content);
    await page.click('#quick-compose button[type=submit]');
    await page.waitForFunction(() => document.querySelector('#quick-compose textarea').value === '');
  }
  assert.equal(replies, 2);
  assert.equal(await page.locator('.quick-messages b').count(), 0);
  assert.match(await page.locator('.quick-messages').innerText(), /<b>fixture response<.b>/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
  assert.equal(await page.evaluate(() => Object.values(localStorage).concat(Object.values(sessionStorage)).some(value => value.includes('synthetic-browser-key'))), false);
  await page.click('.quick-reset');
  assert.equal(await page.locator('#quick-connect [name=api_key]').inputValue(), '');
  assert.equal(await page.locator('.quick-messages article').count(), 0);
  let savedConnection = null;
  await page.route('**/api/ai/v1/quick-chat/connection', async route => {
    if (route.request().method() === 'PUT') {
      const body = route.request().postDataJSON();
      assert.equal(body.api_key, 'synthetic-browser-key');
      savedConnection = { id: 'generated-fixture-id', endpoint: body.endpoint, model: body.model };
    }
    if (route.request().method() === 'DELETE') savedConnection = null;
    await route.fulfill({ json: { data: savedConnection } });
  });
  await page.fill('#quick-connect [name=api_key]', 'synthetic-browser-key');
  await page.fill('#quick-connect [name=model]', 'text-preview');
  await page.check('#quick-connect [name=remember]');
  await page.click('#quick-connect button[type=submit]');
  await page.locator('#quick-compose textarea').waitFor();
  assert.ok(savedConnection);
  await page.reload();
  await page.waitForFunction(() => document.querySelector('#quick-connect [name=model]')?.value === 'text-preview');
  assert.equal(await page.locator('#quick-connect [name=api_key]').inputValue(), '');
  await page.click('#quick-connect button[type=submit]');
  await page.locator('#quick-compose textarea').waitFor();
  await page.click('.quick-reset');
  page.once('dialog', dialog => dialog.accept());
  await page.click('.quick-forget');
  await page.locator('.quick-forget').waitFor({state: 'hidden'});
  assert.equal(savedConnection, null);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/ai/', '/ai/music/', '/ai/chat/', '/ai/assets/', '/ai/tasks/', '/ai/settings/', '/admin/ai/']) {
      await page.goto(origin + path); await page.locator('#main h1, #main .chat-layout').first().waitFor();
      if (path === '/ai/tasks/') await page.locator('tbody tr').first().waitFor();
      if (path === '/ai/assets/') await page.locator('.asset-item').first().waitFor();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      assert.equal(overflow, false, `${width} ${path} overflow`);
    }
    await page.screenshot({ path: directory + `ai-admin-${width}.png`, fullPage: true }); sizes.push(width);
  }
  assert.deepEqual(errors, []);
  await writeFile(directory + 'report.json', JSON.stringify({ passed: true, sizes, pages: 7, pagination: '106 tasks/assets across 24-item hub pages, 40 conversations, server search', api: 'real HTTP/SQLite; fake text/silent audio only', errors }, null, 2));
  console.log('AI real HTTP browser regression passed: pagination, search, streaming and 5 widths × 7 routes.');
} catch (error) {
  if (page) { await page.screenshot({ path: directory + 'failure.png', fullPage: true }).catch(() => {}); console.error(page.url(), errors, failedResponses.slice(-10), failedRequests.slice(-10)); console.error(await page.locator('body').innerText().catch(() => 'page unavailable')); }
  console.error(stderr); throw error;
} finally {
  await browser?.close(); fixture.stdin.end();
  await Promise.race([exit, new Promise(resolve => setTimeout(resolve, 5000))]); if (fixture.exitCode === null) fixture.kill();
  await new Promise(resolve => server.close(resolve));
}
