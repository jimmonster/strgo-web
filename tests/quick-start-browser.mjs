import assert from 'node:assert/strict';

// Exercise the real home and editor layouts without submitting any model requests.
export async function checkQuickStart(browser, origin, directory) {
  for (const width of [390, 1440, 320, 768]) {
    const page = await browser.newPage({ viewport: { width, height: 880 }, locale: 'zh-CN', reducedMotion: 'reduce',
      colorScheme: width === 1440 || width === 320 ? 'dark' : 'light', hasTouch: width < 768 });
    page.setDefaultTimeout(30000);
    page.setDefaultNavigationTimeout(45000);
    const errors = [], writes = [];
    page.on('pageerror', e => { console.error(e.message); errors.push(e.message); });
    const user = { id: 'fixture', username: '星野', role: width === 1440 ? 'admin' : 'member' };
    const id = 'a'.repeat(32);
    const workflows = [
      { id:'photo', title:'图片动画', fields:[{name:'photo',kind:'image',slot:0,required:true}] },
      { id:'words', title:'文字短片', fields:[{name:'prompt',kind:'text',required:true}] },
    ];
    let signedIn = width !== 320;
    await page.route('**/api/**', route => {
      const path = new URL(route.request().url()).pathname;
      if (route.request().method() !== 'GET') writes.push(path);
      const response = {
        '/api/image/session': { user: signedIn ? user : null, csrf:'fixture', storageReady:true, config:{} },
        '/api/image/hub/order': {order:[],revision:0},
        '/api/image/hub/tasks': { user_id:user.id, sources:[], items:[{ id, source:'image', status:'unknown', status_label:'待核实', title:'云间的山谷', href:'/image-playground/?job='+id, actions:[] }] },
        '/api/image/jobs': {jobs:[]}, '/api/image/preset-inspirations': {presets:[]},
        '/api/image/generation-quota': {remaining:3, used:0, dailyImageLimit:3},
        '/api/image/video/workflows': {allowed:true,ready:true,workflows},
        '/api/image/video/inputs': {inputs:[]}, '/api/image/video/jobs': {jobs:[]},
      }[path];
      return route.fulfill({json: response || {}});
    });
    async function inspect(name) {
      await page.screenshot({path:`${directory}/${width}-${name}.png`, fullPage:name === 'portal', timeout:45000});
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, `${name} overflows at ${width}`);
    }
    try {
      await page.goto(new URL('/hub/', origin).href);
      await page.locator(signedIn ? '.start-links [data-entry="U02"]' : '.workspace-login').waitFor();
      await page.waitForFunction(() => {
        const c = document.querySelector('#orbital');
        return c.width > 0 && c.getContext('2d').getImageData(c.width * .55, c.height * .49, 1, 1).data[3] > 0;
      });
      await inspect('portal');
      await page.locator('.tool-grid [data-fav="C01"]').click();
      await page.locator('[data-home-tab="favorites"]').click();
      assert.equal(await page.locator('.tool-grid .tool-card').count(), 1);
      await page.locator('#searchOpen').click(); await page.locator('#globalSearch').fill('帮我写首歌');
      assert.equal(await page.locator('#searchResults button').first().getAttribute('data-open'), 'C03');
      await page.keyboard.press('Escape');
      signedIn = true;
      await page.goto(new URL('/ai/tasks/', origin).href);
      await page.locator('.task-row').filter({hasText:'避免重复生成'}).waitFor(); await inspect('tasks');
      await page.goto(new URL('/image-playground/', origin).href);
      await page.locator('#prompt').fill('需要保留的描述'); await page.locator('#example-prompt').click();
      await page.locator('#undo-example').click(); await inspect('image');
      await page.locator('#setup-image').click(); await page.locator('#endpoint:focus').waitFor();
      await page.locator('[data-view=create]').click(); assert.equal(await page.locator('#prompt').inputValue(),'需要保留的描述');
      await page.locator('#prompt').fill('');
      await page.goto(new URL('/video/', origin).href);
      await page.locator('[data-input-type=text]').click();
      await page.locator('#video-example').click(); assert.ok(await page.locator('#prompt').inputValue());
      await inspect('video');
      await page.locator('[data-input-type=image]').click(); await page.locator('#generate-button').click();
      await page.locator('.slot-button:focus').waitFor();
      assert.deepEqual(errors, []); assert.deepEqual(writes, []);
      console.log(`Quick start passed at ${width}px`);
    } finally { await page.close(); }
  }
}
