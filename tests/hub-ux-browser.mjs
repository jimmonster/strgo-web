import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { startPreview } from '../scripts/preview.mjs';

const { origin, server } = await startPreview(0);
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.STRGO_CHROME || process.env.CHROME_PATH || '/opt/google/chrome/chrome', args: ['--no-sandbox'] });
  for (const [width, role] of [[320, 'guest'], [375, 'member'], [768, 'member'], [1440, 'admin']]) {
    const page = await browser.newPage({ viewport: { width, height: 880 }, locale: 'zh-CN', reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const user = role === 'guest' ? null : { id: 'ux-test', username: 'ux-test', role };
    let sessionUser = user;
    await page.route('**/api/image/session', route => route.fulfill({ json: { user: sessionUser, csrf: 'test' } }));
    await page.route('**/api/image/hub/order', route => route.fulfill({ json: { order: [], revision: 0 } }));
    await page.goto(origin);
    await page.locator('#accountStatus').filter({ hasText: user ? 'ux-test' : /访客|Guest/ }).waitFor();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    assert.equal(overflow, false, String(width));
    assert.ok((await page.locator('#searchOpen').boundingBox()).height >= 44);
    assert.equal(await page.locator('.workspace-login').count(), user ? 0 : 1);
    assert.equal(await page.locator('.home-links [data-entry="U01"]').count(), user ? 1 : 0);
    const manage = page.locator('.home-management');
    assert.equal(await manage.count(), role === 'admin' ? 1 : 0);
    if (role === 'admin') {
      assert.equal(await manage.locator('[data-entry="A02"]').isVisible(), false);
      await manage.locator('summary').click();
      assert.equal(await manage.locator('[data-entry="A02"]').isVisible(), true);
      assert.match(await manage.locator('[data-entry="A02"]').innerText(), /二次验证|verification/i);
    }
    assert.ok(await page.locator('#searchOpen').getAttribute('aria-label'));
    await page.locator('#searchOpen').click();
    await page.locator('#globalSearch').fill('/admin/ai/');
    assert.equal(await page.locator('#searchResults [data-open="A02"]').count(), role === 'admin' ? 1 : 0);
    await page.locator('#globalSearch').fill('３６０');
    assert.equal(await page.locator('[data-search-result]').first().getAttribute('data-open'), 'S09');
    await page.locator('#globalSearch').dispatchEvent('keydown', {key:'Enter', isComposing:true, bubbles:true});
    assert.equal(await page.locator('#modal').isVisible(), true);
    assert.match(await page.locator('#searchResults [data-open="S09"]').innerText(), /公开|Public/i);
    await page.keyboard.press('ArrowDown');
    assert.equal(await page.locator('[data-search-result]:focus').count(), 1);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#modal').isVisible(), false);
    await page.locator('#searchOpen:focus').waitFor();
    if (role === 'member') {
      let mutations = 0, assetReads = 0, releaseFailure;
      const pausedMutation = new Promise(resolve => { releaseFailure = resolve; });
      const id = 'a'.repeat(32);
      const endpoint = '/api/image/images/' + id;
      await page.route('**/api/image/hub/assets?*', route => { assetReads++; return route.fulfill({ json: {
        user_id: sessionUser.id, sources: [], items: sessionUser.id !== user.id ? [] : [{ id, key: 'fixture', source: 'image', status_label: '已完成', title: '<b>Fixture</b>',
          preview_url: '/favicon.svg', download_url: '/favicon.svg', reuse_href: '/image-playground/',
          actions: [{ type: 'delete_asset', label: '删除', endpoint }] }]
      } }); });
      await page.route('**' + endpoint, async route => { mutations++; await pausedMutation; return route.fulfill({ status: 503, json: { error: 'Fixture unavailable' } }); });
      await page.goto(origin + '/ai/assets/');
      await page.locator('[data-action-type="delete_asset"]').click();
      await page.locator('#dismissConfirm:focus').waitFor();
      assert.equal(await page.locator('#modal [data-strgo-user-content]').innerText(), '<b>Fixture</b>');
      await page.keyboard.press('Control+k');
      assert.equal(await page.locator('#globalSearch').count(), 0);
      await page.keyboard.press('Enter');
      await page.locator('[data-action-type="delete_asset"]:focus').waitFor();
      assert.equal(mutations, 0);
      await page.locator('[data-action-type="delete_asset"]').click();
      await page.locator('#confirmAction').click();
      await page.locator('#modal[aria-busy="true"]').waitFor();
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#modal').isVisible(), true);
      assert.equal(await page.locator('#confirmAction').isDisabled(), true);
      assert.equal(await page.locator('#dismissConfirm').isDisabled(), true);
      releaseFailure();
      await page.locator('#actionFeedback').filter({ hasText: 'Fixture unavailable' }).waitFor();
      assert.equal(mutations, 1);
      assert.equal(await page.locator('#modal').isVisible(), true);
      assert.equal(await page.locator('#confirmAction').isDisabled(), true);
      const refreshed = page.waitForResponse('**/api/image/hub/assets?*');
      await page.locator('#dismissConfirm').click();
      await refreshed;
      assert.equal(assetReads, 2);
      assert.equal(mutations, 1);
      await page.locator('[data-action-type="delete_asset"]').click();
      sessionUser = { ...user, id:'other-account' };
      await page.locator('#confirmAction').click();
      await page.locator('#modal').waitFor({state:'hidden'});
      await page.locator('#toast').filter({hasText:/账号已变化|account has changed/i}).waitFor();
      assert.equal(mutations, 1, 'a changed session must not reach the mutation');

    }
    assert.deepEqual(errors, []);
    console.log(`Passed: ${width}px ${role}`);
    await page.close();
  }
} finally {
  await browser?.close();
  server.close();
}
