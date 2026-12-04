import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';
import { EXPERIMENT_GROUP, escapeHTML as esc, readPreferences, writePreferences, filterEntries, sortEntries, siteOrder, moveEntryOrder, allowedAction } from '../src/hub/core.js';
import { icon } from '../src/shared/icons.js';

const registry = JSON.parse(await readFile(new URL('../dist/hub/registry.json', import.meta.url), 'utf8'));
const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const source = (await readFile(new URL('../dist/hub/app.js', import.meta.url), 'utf8')).replace(/^import .*$/gm, '');
const tick = async () => { for (let i = 0; i < 6; i++) await new Promise(resolve => setImmediate(resolve)); };

async function mount(role = 'guest') {
  const { document, window: dom } = parseHTML(html);
  const window = new dom.EventTarget();
  const data = new Map();
  window.STRGO = registry;
  window.localStorage = { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) };
  window.scrollTo = () => {};
  document.querySelector('#main').focus = () => {};
  const modal = document.querySelector('#modal');
  modal.close = () => { modal.open = false; }; modal.showModal = () => { modal.open = true; };
  let server = { order: [], revision: 0 }, writes = [], deferNext = false, releaseOrder;
  const location = { pathname: '/', hash: '', assign() {}, replace() {} };
  const requestJSON = async (path, options = {}) => {
    if (path.endsWith('/session')) return { user: role === 'guest' ? null : { id: 'user1', username: 'owner', role }, csrf: 'csrf' };
    if (path.endsWith('/hub/order')) {
      const snapshot = { ...server, order: [...server.order] };
      if (deferNext) { deferNext = false; return await new Promise(resolve => { releaseOrder = () => resolve(snapshot); }); }
      return snapshot;
    }
    if (path.endsWith('/admin/hub-order')) {
      assert.equal(options.csrf, 'csrf');
      assert.equal(options.body.revision, server.revision);
      writes.push(options.body);
      server = { order: [...options.body.order], revision: server.revision + 1 };
      return { ...server, order: [...server.order] };
    }
    throw new Error('Unexpected endpoint: ' + path);
  };
  const context = vm.createContext({ window, document, location, EXPERIMENT_GROUP, esc, icon, readPreferences, writePreferences,
    filterEntries, sortEntries, siteOrder, moveEntryOrder, allowedAction, requestJSON, startOrbit:()=>()=>{}, art:()=>'',
    URLSearchParams, AbortController, Date, setTimeout, clearTimeout, matchMedia:()=>({matches:false,addEventListener(){}}) });
  vm.runInContext(source, context);
  await tick();
  const click = selector => {
    const element = document.querySelector(selector); assert.ok(element, selector);
    element.dispatchEvent(new dom.Event('click', { bubbles:true, cancelable:true }));
  };
  const ids = selector => [...document.querySelectorAll(selector + ' > [data-sort-item]')].map(item => item.dataset.sortItem);
  return { document, dom, window, location, click, ids, data,
    deferNextOrder() { deferNext = true; }, releaseOrder() { releaseOrder(); },
    get writes() { return writes; }, get server() { return server; } };
}

test('only an administrator can edit and explicitly save the site-wide order', async () => {
  const guest = await mount();
  assert.equal(guest.document.querySelector('[data-sort-toggle]'), null);
  const admin = await mount('admin');
  assert.deepEqual(admin.ids('.tool-grid').slice(0, 2), ['C01', 'C02']);
  const untouched = admin.ids('.tool-grid').slice(2);
  const otherGroups = [...admin.document.querySelectorAll('.home-links')].map(group => [...group.querySelectorAll('[data-sort-item]')].map(item => item.dataset.sortItem));
  admin.click('[data-sort-toggle]');
  admin.click('[data-move-id="C01"][data-move="down"]');
  assert.deepEqual(admin.ids('.tool-grid').slice(0, 2), ['C02', 'C01']);
  assert.deepEqual(admin.ids('.tool-grid').slice(2), untouched);
  assert.deepEqual([...admin.document.querySelectorAll('.home-links')].map(group => [...group.querySelectorAll('[data-sort-item]')].map(item => item.dataset.sortItem)), otherGroups, 'moving one feature does not reorder other groups');
  admin.click('[data-move-id="G01"][data-move="down"]');
  assert.deepEqual([...admin.document.querySelectorAll('.home-links')].at(-1).querySelectorAll('[data-sort-item]')[1].dataset.sortItem, 'G01');
  assert.equal(admin.writes.length, 0, 'changes remain a draft until saved');
  admin.click('[data-sort-save]'); await tick();
  assert.equal(admin.writes.length, 1);
  assert.deepEqual(admin.server.order.slice(0, 2), ['C02', 'C01']);
  assert.ok(admin.server.order.includes('G01'), 'the experiments-directory link also has a site-wide position');
  assert.equal(admin.server.revision, 1);
  assert.equal(admin.document.querySelector('[data-sort-save]'), null);
  assert.ok([...admin.data.keys()].every(key => !key.includes('order')), 'site order is not stored as a browser preference');
  admin.location.hash = '#catalog'; admin.window.dispatchEvent(new admin.dom.Event('hashchange'));
  assert.deepEqual(admin.ids('#catalogResults').slice(0, 2), ['C02', 'C01']);
  admin.location.hash = '#spaces'; admin.window.dispatchEvent(new admin.dom.Event('hashchange'));
  admin.click('[data-sort-toggle]'); admin.click('[data-move-id="S01"][data-move="down"]');
  assert.deepEqual(admin.ids('.space-grid').slice(0, 2), ['S02', 'S01']);
  admin.click('[data-sort-save]'); await tick();
  assert.equal(admin.server.revision, 2);
});

test('reordering preserves unknown server entries and appends new registry entries', () => {
  const entries = [{ id: 'C01' }, { id: 'C02' }, { id: 'C03' }];
  const moved = moveEntryOrder(entries, ['C01', 'X99', 'C02'], 'C01', 'C02', true);
  assert.deepEqual(moved, ['X99', 'C02', 'C01', 'C03']);
  assert.deepEqual(sortEntries(entries, moved).map(entry => entry.id), ['C02', 'C01', 'C03']);
});

test('an old order response cannot replace a newer administrator save', async () => {
  const admin = await mount('admin');
  admin.deferNextOrder();
  admin.document.dispatchEvent(new admin.dom.Event('visibilitychange'));
  await tick();
  admin.click('[data-sort-toggle]');
  admin.click('[data-move-id="C01"][data-move="down"]');
  admin.click('[data-sort-save]'); await tick();
  admin.releaseOrder(); await tick();
  assert.deepEqual(admin.ids('.tool-grid').slice(0, 2), ['C02', 'C01']);
  assert.equal(admin.server.revision, 1);
});
