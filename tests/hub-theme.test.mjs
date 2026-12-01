import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';

const source = await readFile(new URL('../src/hub/theme.js', import.meta.url), 'utf8');
function mount(saved, dark = true, blocked = false) {
  const { document, window: dom } = parseHTML('<html><head><meta name="theme-color"></head><body><button id="themeToggle"></button></body></html>');
  const window = new dom.EventTarget();
  const values = new Map(saved ? [['strgo:hub:theme:v1', saved]] : []);
  const media = { matches: dark, addEventListener(_name, cb) { this.onchange = cb; } };
  window.matchMedia = () => media;
  window.localStorage = { getItem(key) { if (blocked) throw Error('blocked'); return values.get(key) ?? null; }, setItem(key, value) { if (blocked) throw Error('blocked'); values.set(key, value); } };
  vm.runInContext(source, vm.createContext({ window, document }));
  return { document, window, values, media };
}

test('theme follows the system initially, saves explicit choice and restores it', () => {
  const page = mount(null, true);
  assert.equal(page.document.documentElement.dataset.hubTheme, 'dark');
  page.window.STRGO_HUB_THEME.toggle();
  assert.equal(page.document.documentElement.dataset.hubTheme, 'light');
  assert.equal(page.values.get('strgo:hub:theme:v1'), 'light');
  assert.equal(page.document.querySelector('#themeToggle').getAttribute('aria-label'), '切换为暗色模式');
  const reloaded = mount(page.values.get('strgo:hub:theme:v1'), true);
  assert.equal(reloaded.document.documentElement.dataset.hubTheme, 'light');
  assert.equal(reloaded.document.querySelector('meta[name="theme-color"]').getAttribute('content'), '#f5f8f7');
});

test('theme remains usable when browser storage is blocked', () => {
  const page = mount(null, false, true);
  page.window.STRGO_HUB_THEME.toggle();
  assert.equal(page.document.documentElement.dataset.hubTheme, 'dark');
});
