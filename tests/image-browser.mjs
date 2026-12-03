import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const directory = fileURLToPath(new URL('../artifacts/image-playground/', import.meta.url));
const original = await readFile(resolve(root, 'assets/panoramas/campus.webp'));
const thumbnail = await readFile(resolve(root, 'assets/panoramas/campus-thumb.webp'));
const imageId = 'c'.repeat(32), asset = '/api/image/assets/' + imageId;
const savedJob = {
  id: 'b'.repeat(32), userId: 'test', prompt: 'Test gallery image', model: 'test-model',
  size: '2048x1024', quality: '', count: 1, status: 'complete', error: '', created: 1700000000,
  images: [{ id: imageId, state: 'saved', favorite: false, error: '', url: asset, thumbnailUrl: asset + '/thumbnail', downloadUrl: asset + '?download=1' }],
};
const report = { status: 'running', mode: 'browser UI with mocked API; no model or remote storage requests', checks: [] };
const viewportHeight = 920;
const fitted = { scale: 1, x: 0, y: 0 };

function previewTransform(page) {
  return page.locator('#preview-image').evaluate(image => {
    const transform = getComputedStyle(image).transform;
    const matrix = new DOMMatrixReadOnly(transform === 'none' ? undefined : transform);
    return { scale: matrix.a, x: matrix.e, y: matrix.f };
  });
}

function waitForPreviewTransform(page, expected) {
  return page.waitForFunction(({ scale, x, y }) => {
    const transform = getComputedStyle(document.querySelector('#preview-image')).transform;
    const matrix = new DOMMatrixReadOnly(transform === 'none' ? undefined : transform);
    return Math.abs(matrix.a - scale) < 0.02 && Math.abs(matrix.e - x) < 0.02 && Math.abs(matrix.f - y) < 0.02;
  }, expected);
}

await mkdir(directory, { recursive: true });
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.STRGO_CHROME || '/opt/google/chrome/chrome', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  for (const width of [320, 390, 768, 1440]) {
    const phone = width === 390;
    const context = await browser.newContext({ viewport: { width, height: viewportHeight }, reducedMotion: 'reduce', isMobile: phone, hasTouch: phone });
    let loggedIn = false, submittedReference = null, submittedJob = null;
    let originalRequests = 0;
    const presets = [{ id: 'd'.repeat(32), title: '自然美颜', description: '保留真实皮肤纹理', prompt: '保持人物身份与自然光线。', sortOrder: 10, created: 1700000000, updated: 1700000000 }];
    await context.route('https://strgo.test/**', async route => {
      const request = route.request(), path = new URL(request.url()).pathname;
      if (path.startsWith('/api/image/')) {
        if (path === asset || path === asset + '/thumbnail') {
          if (path === asset) originalRequests++;
          return route.fulfill({ contentType: 'image/webp', body: path === asset ? original : thumbnail });
        }
        let value;
        if (path.endsWith('/login') || path.endsWith('/register')) { loggedIn = true; value = { user: { id: 'test', username: 'creator', role: 'admin' }, csrf: 'test' }; }
        else if (path.endsWith('/session')) value = { user: loggedIn ? { id: 'test', username: 'creator', role: 'admin' } : null, csrf: 'test', storageReady: true, config: { endpoint: 'https://api.example/v1/images/generations', model: 'test-model', hasKey: true }, generationQuota: loggedIn ? { dailyImageLimit: null, used: 0, remaining: null, exempt: true, resetsAt: 1790000000, timezone: 'Asia/Shanghai' } : null };
        else if (path.endsWith('/generation-quota')) value = { dailyImageLimit: null, used: 0, remaining: null, exempt: true, resetsAt: 1790000000, timezone: 'Asia/Shanghai' };
        else if (path.endsWith('/generation-policy')) value = { dailyImageLimit: request.postDataJSON().dailyImageLimit, used: 0, remaining: null, exempt: true, resetsAt: 1790000000, timezone: 'Asia/Shanghai' };
        else if (path.includes('/preset-inspirations')) {
          if (request.method() === 'GET') value = { presets: [...presets] };
          else if (request.method() === 'POST') {
            value = { id: 'f'.repeat(32), created: 1700000001, updated: 1700000001, ...request.postDataJSON() }; presets.push(value);
          } else if (request.method() === 'PUT') {
            const index = presets.findIndex(item => path.endsWith('/' + item.id));
            value = { ...presets[index], ...request.postDataJSON(), updated: presets[index].updated + 1 }; presets[index] = value;
          } else if (request.method() === 'DELETE') {
            presets.splice(presets.findIndex(item => path.endsWith('/' + item.id)), 1); value = { ok: true };
          }
        }
        else if (path.endsWith('/config')) value = { ...request.postDataJSON(), hasKey: true };
        else if (path.endsWith('/jobs') && request.method() === 'POST') {
          const body = request.postDataJSON(); submittedReference = body.referenceImage; submittedJob = body;
          value = { id: 'a'.repeat(32), prompt: body.prompt, model: 'test-model', size: body.size, count: body.count, hasReference: true, status: 'queued', error: '', created: 1700000000, images: [] };
        }
        else if (path.endsWith('/inspirations')) value = { inspirations: [], hasMore: false };
        else if (path.endsWith('/jobs')) value = { jobs: [savedJob], hasMore: false };
        else value = { jobs: [], hasMore: false };
        return route.fulfill({ status: 200, json: value });
      }
      const filename = resolve(root, '.' + path + (path.endsWith('/') ? 'index.html' : ''));
      if (!filename.startsWith(root)) return route.abort();
      const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
      try { await route.fulfill({ body: await readFile(filename), contentType: types[extname(filename)] || 'application/octet-stream' }); }
      catch { await route.fulfill({ status: 404, body: 'Missing fixture resource' }); }
    });
    const page = await context.newPage(), errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('https://strgo.test/image-playground/');
    await page.locator('#auth-submit').waitFor({ state: 'visible' });
    await page.screenshot({ path: directory + `${width}-login.png`, fullPage: true });
    await page.locator('[data-auth=register]').click(); await page.locator('#invite').fill('TEST-INVITE');
    await page.locator('#username').fill('creator'); await page.locator('#password').fill('test-private-password');
    await page.locator('#auth-submit').click(); await page.locator('#workspace').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#current-output .image-open img').getAttribute('src'), asset + '/thumbnail');
    assert.deepEqual(await page.locator('[data-size]').evaluateAll(nodes => nodes.map(node => node.dataset.size)), ['3840x2160', '2160x3840', 'custom']);
    assert.equal(await page.locator('#quality').inputValue(), 'xhigh');
    await page.locator('[data-size="custom"]').click();
    await page.locator('#size-width').fill('2049'); await page.locator('#size-height').fill('751');
    assert.equal(await page.locator('#size-width').evaluate(input => input.checkValidity()), true);
    assert.equal(await page.locator('#size-height').evaluate(input => input.checkValidity()), true);
    await page.locator('#size-width').fill('3841');
    assert.equal(await page.locator('#size-width').evaluate(input => input.checkValidity()), false);
    await page.locator('[data-size="3840x2160"]').click();
    assert.equal(await page.locator('#size-width').isDisabled(), true);
    assert.equal(await page.locator('#size-height').isDisabled(), true);
    for (const view of ['create', 'library', 'inspirations', 'settings']) {
      await page.locator(`[data-view=${view}]`).click();
      const overflow = await page.evaluate(() => {
        if (document.documentElement.scrollWidth <= innerWidth + 1) return [];
        return Array.from(document.querySelectorAll('body *'))
          .filter(element => element.getBoundingClientRect().right > innerWidth + 1)
          .map(element => element.id || element.getAttribute('class') || element.localName).slice(0, 12);
      });
      assert.deepEqual(overflow, [], width + ' ' + view + ' overflow');
      await page.screenshot({ path: directory + `${width}-${view}.png`, fullPage: true });
    }
    await page.locator('[data-view=library]').click();
    const card = page.locator('#library-list .image-open');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForFunction(() => document.querySelector('#library-list .image-open img')?.naturalWidth === 320);
    assert.equal(originalRequests, 0);
    await card.click();
    await page.locator('#preview-image').evaluate(image => image.decode());
    assert.equal(await page.locator('#preview-image').evaluate(image => image.naturalWidth), 1774);
    assert.equal(originalRequests, 1);
    const fullViewport = { x: 0, y: 0, width, height: viewportHeight };
    assert.deepEqual(await page.locator('#image-dialog').boundingBox(), fullViewport);
    assert.deepEqual(await page.locator('#preview-viewport').boundingBox(), fullViewport);
    assert.deepEqual(await previewTransform(page), fitted);
    assert.equal(await page.locator('#preview-image').evaluate(image => getComputedStyle(image).objectFit), 'contain');
    assert.equal(await page.locator('#download-image').getAttribute('href'), asset + '?download=1');
    assert.equal(await page.locator('#panorama-image').getAttribute('href'), `/360/?image=${imageId}`);
    await page.screenshot({ path: directory + `${width}-fullscreen-preview.png` });
    const details = page.locator('#preview-details summary');
    await details.click();
    assert.equal(await page.locator('#preview-prompt').isVisible(), true);
    assert.equal(await page.locator('#preview-prompt').textContent(), savedJob.prompt);
    await details.click();
    if (width === 1440) {
      const x = width / 2 + 120, y = viewportHeight / 2;
      const scroll = await page.evaluate(() => window.scrollY);
      await page.mouse.move(x, y);
      await page.mouse.wheel(0, -300);
      await page.waitForSelector('#preview-viewport.is-zoomed');
      const zoomed = await previewTransform(page);
      assert.ok(zoomed.scale > 1);
      assert.ok(Math.abs(zoomed.x + 120 * (zoomed.scale - 1)) < 0.02, 'wheel zoom stays under the cursor');
      await page.mouse.down();
      await page.mouse.move(x + 70, y + 12, { steps: 3 });
      await page.mouse.up();
      const panned = await previewTransform(page);
      assert.equal(panned.scale, zoomed.scale);
      assert.ok(Math.abs(panned.x - zoomed.x - 70) < 0.02);
      assert.ok(Math.abs(panned.y - zoomed.y - 12) < 0.02);
      assert.equal(await page.evaluate(() => window.scrollY), scroll);
      await page.mouse.wheel(0, 300);
      await page.waitForSelector('#preview-viewport:not(.is-zoomed)');
      assert.deepEqual(await previewTransform(page), fitted);
      await page.mouse.wheel(0, -300);
      await page.waitForSelector('#preview-viewport.is-zoomed');
      report.checks.push({ name: 'wheel zoom anchors at cursor, mouse drags the image and the page stays still', width, status: 'passed' });
    }
    if (phone) {
      const cdp = await context.newCDPSession(page);
      const x = width / 2, y = viewportHeight / 2;
      const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
      const fingers = (spread, dx = 0, dy = 0) => [
        { id: 1, x: x - spread + dx, y: y + dy },
        { id: 2, x: x + spread + dx, y: y + dy },
      ];
      await touch('touchStart', fingers(16));
      await touch('touchMove', fingers(93));
      const scale = 93 / 16;
      await waitForPreviewTransform(page, { scale, x: 0, y: 0 });
      await touch('touchMove', fingers(93, 35, 40));
      await waitForPreviewTransform(page, { scale, x: 35, y: 40 });
      await touch('touchEnd', []);
      await touch('touchStart', [{ id: 1, x, y }]);
      await touch('touchMove', [{ id: 1, x: x + 20, y: y + 25 }]);
      await touch('touchEnd', []);
      await waitForPreviewTransform(page, { scale, x: 55, y: 65 });
      assert.equal(await page.evaluate(() => window.visualViewport.scale), 1);
      await cdp.detach();
      report.checks.push({ name: 'pinch zoom and one- or two-finger dragging stay within the full-screen preview', width, status: 'passed' });
    }
    await page.locator('#close-image').click();
    await page.waitForFunction(() => !document.querySelector('#preview-image').hasAttribute('src'));
    if (width === 1440 || phone) {
      await page.locator('[data-view=create]').click();
      await page.locator('#current-output .image-open').click();
      await page.locator('#image-dialog').waitFor();
      assert.deepEqual(await previewTransform(page), fitted);
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('#image-dialog').open && !document.querySelector('#preview-image').hasAttribute('src'));
    }
    report.checks.push({ name: 'results and library load thumbnails, full-screen preview loads the original', width, status: 'passed' });
    await page.locator('[data-view=inspirations]').click();
    await page.locator('.edit-preset').waitFor({ state: 'visible' });
    await page.locator('#new-preset').click();
    await page.locator('#preset-title').fill('管理员自定义灵感');
    await page.locator('#preset-description').fill('保留原图构图和人物特征');
    await page.locator('#preset-prompt').fill('请保留人物身份、姿态和光线，只修整临时瑕疵。');
    await page.locator('#preset-sort').fill('0');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, width + ' preset editor overflow');
    await page.screenshot({ path: directory + `${width}-preset-editor.png`, fullPage: true });
    await page.locator('#preset-save').click();
    await page.locator('#preset-editor').waitFor({ state: 'hidden' });
    const added = page.locator('[data-preset-id="' + 'f'.repeat(32) + '"]');
    await added.locator('.edit-preset').click();
    await page.locator('#preset-title').fill('修改后的灵感');
    await page.locator('#preset-save').click();
    await page.locator('#preset-editor').waitFor({ state: 'hidden' });
    assert.equal(await added.locator('h3').textContent(), '修改后的灵感');
    await page.locator('#preset-search').fill('修改后');
    assert.equal(await page.locator('.shared-preset').count(), 1);
    page.once('dialog', dialog => dialog.accept());
    await added.locator('.delete-preset').click();
    await added.waitFor({ state: 'detached' });
    await page.locator('#preset-search').fill('');
    assert.equal(await page.locator('.shared-preset').count(), 1);
    report.checks.push({ name: 'administrator preset create, edit, search and delete', width, status: 'passed' });
    if (width === 1440) {
      await page.locator('[data-view=create]').click();
      const originalBytes = await page.evaluate(async () => {
        const canvas = document.createElement('canvas'); canvas.width = 4608; canvas.height = 1152;
        const context = canvas.getContext('2d'), pixels = context.createImageData(canvas.width, canvas.height);
        let seed = 17;
        for (let index = 0; index < pixels.data.length; index += 4) {
          for (let channel = 0; channel < 3; channel++) {
            seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
            pixels.data[index + channel] = seed >>> 24;
          }
          pixels.data[index + 3] = 255;
        }
        context.putImageData(pixels, 0, 0);
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
        const transfer = new DataTransfer(); transfer.items.add(new File([blob], 'large-reference.png', { type: blob.type }));
        const input = document.querySelector('#reference-image'); input.files = transfer.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        canvas.width = 1; canvas.height = 1;
        return blob.size;
      });
      assert.ok(originalBytes > 2_000_000);
      await page.locator('#reference-status:is(.success,.error)').waitFor();
      assert.equal(await page.locator('#reference-status.success').count(), 1, await page.locator('#reference-status').textContent());
      await page.locator('#reference-thumbnail').evaluate(image => image.decode());
      const compressed = await page.locator('#reference-thumbnail').evaluate(image => ({
        width: image.naturalWidth, height: image.naturalHeight,
        mime: image.src.slice(5, image.src.indexOf(';')),
        data: image.src.split(',')[1], bytes: atob(image.src.split(',')[1]).length,
      }));
      assert.ok(Math.max(compressed.width, compressed.height) <= 4096);
      assert.ok(Math.abs(compressed.width / compressed.height - 4) < 0.02);
      assert.ok(compressed.bytes <= 2_000_000 && compressed.bytes < originalBytes);
      assert.ok(['image/webp', 'image/jpeg'].includes(compressed.mime));
      await page.locator('#prompt').fill('Retouch the reference while preserving identity and composition.');
      await page.locator('#generate').click();
      await page.locator('#generation-message:is(.success,.error)').waitFor();
      assert.equal(await page.locator('#generation-message.success').count(), 1, await page.locator('#generation-message').textContent());
      assert.equal(submittedJob.size, '3840x2160');
      assert.equal(submittedJob.quality, 'xhigh');
      assert.deepEqual(submittedReference, { mime: compressed.mime, data: compressed.data });
      await page.screenshot({ path: directory + '1440-reference-compressed.png', fullPage: true });
      report.checks.push({ name: 'real canvas compression and upload', originalBytes, compressedBytes: compressed.bytes, width: compressed.width, height: compressed.height, status: 'passed' });
    }
    assert.deepEqual(errors, []); report.checks.push({ width, status: 'passed' }); await context.close();
  }
  report.status = 'passed';
} catch (error) {
  report.status = /EPERM|EACCES|Operation not permitted|browserType.launch|socket/.test(String(error)) ? 'blocked' : 'failed';
  report.error = String(error); process.exitCode = 1;
} finally {
  await browser?.close(); await writeFile(directory + 'browser-report.json', JSON.stringify(report, null, 2));
}
console.log(JSON.stringify(report, null, 2));
