import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';

const source = await readFile(new URL('../src/shared/theme.js', import.meta.url), 'utf8');
const key = 'strgo:hub:theme:v1';
function mount(values = new Map(), { dark = true, blocked = false } = {}) {
  const { document, window: dom } = parseHTML('<html><head><meta name="theme-color"><meta name="color-scheme"></head><body><button data-strgo-theme-toggle><span>theme</span></button></body></html>');
  const window = new dom.EventTarget();
  const media = { matches: dark, addEventListener(_name, callback) { this.change = callback; } };
  window.matchMedia = () => media;
  window.localStorage = { getItem(k) { if (blocked) throw Error('blocked'); return values.get(k) ?? null; }, setItem(k, v) { if (blocked) throw Error('blocked'); values.set(k, v); } };
  class CustomEvent extends dom.Event { constructor(type, options = {}) { super(type); this.detail = options.detail; } }
  vm.runInContext(source, vm.createContext({ window, document, CustomEvent }));
  return { window, document, media, dom };
}

test('the choice follows the user across pages and updates open tabs', () => {
  const values = new Map();
  const homepage = mount(values), video = mount(values);
  assert.equal(homepage.document.documentElement.dataset.strgoTheme, 'dark');
  homepage.document.querySelector('button span').dispatchEvent(new homepage.dom.Event('click', { bubbles: true }));
  assert.equal(values.get(key), 'light');
  assert.equal(homepage.document.documentElement.dataset.hubTheme, 'light');
  assert.equal(homepage.document.documentElement.dataset.strgoTheme, 'light');
  assert.equal(homepage.document.querySelector('button').getAttribute('aria-label'), '切换为暗色模式');
  const storage = new video.dom.Event('storage'); storage.key = key; storage.newValue = 'light';
  video.window.dispatchEvent(storage);
  assert.equal(video.window.STRGO_THEME.getTheme(), 'light');
  assert.equal(mount(values).window.STRGO_THEME.getTheme(), 'light');
  assert.equal(video.document.querySelector('meta[name="color-scheme"]').getAttribute('content'), 'light');
});

test('theme responds to system changes until chosen and works without storage', () => {
  const page = mount(new Map(), { dark: false, blocked: true });
  assert.equal(page.window.STRGO_THEME.getTheme(), 'light');
  page.media.matches = true; page.media.change();
  assert.equal(page.window.STRGO_THEME.getTheme(), 'dark');
  page.window.STRGO_THEME.toggle();
  page.media.change();
  assert.equal(page.window.STRGO_THEME.getTheme(), 'light');
});
