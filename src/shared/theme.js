// Applied before the stylesheets to avoid flashing the wrong theme on load.
(() => {
  if (window.STRGO_THEME) return;
  const key = 'strgo:hub:theme:v1';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let choice;
  try { choice = window.localStorage.getItem(key); } catch { /* Storage can be unavailable. */ }
  if (!['light', 'dark'].includes(choice)) choice = null;

  function apply() {
    const theme = choice || (system.matches ? 'dark' : 'light');
    root.dataset.hubTheme = theme;
    root.dataset.strgoTheme = theme;
    const label = theme === 'dark' ? '切换为亮色模式' : '切换为暗色模式';
    for (const button of document.querySelectorAll('#themeToggle, [data-strgo-theme-toggle]')) {
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      button.setAttribute('aria-pressed', String(theme === 'light'));
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f5f8f7' : '#070b10');
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme);
    window.dispatchEvent(new CustomEvent('strgo:themechange', { detail: { theme } }));
  }
  function toggle() {
    choice = root.dataset.hubTheme === 'dark' ? 'light' : 'dark';
    try { window.localStorage.setItem(key, choice); } catch { /* Continue for this page. */ }
    apply();
  }
  window.STRGO_THEME = Object.freeze({ toggle, getTheme: () => root.dataset.strgoTheme });
  window.STRGO_HUB_THEME = window.STRGO_THEME;
  document.addEventListener('click', event => {
    if (event.target.closest('[data-strgo-theme-toggle]')) toggle();
  });
  window.addEventListener('storage', event => {
    if (event.key !== key) return;
    choice = ['light', 'dark'].includes(event.newValue) ? event.newValue : null;
    apply();
  });
  system.addEventListener('change', () => { if (!choice) apply(); });
  document.addEventListener('DOMContentLoaded', apply, { once: true });
  apply();
})();
