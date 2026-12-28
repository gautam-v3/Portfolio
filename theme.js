/* Use the system preference by default; remember an explicit user choice. */
(() => {
  'use strict';

  const root = document.documentElement;
  const toggle = document.querySelector('#theme-toggle');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'gautam-portfolio-theme';

  function readPreference() {
    try {
      const value = localStorage.getItem(storageKey);
      return value === 'dark' || value === 'light' ? value : null;
    } catch {
      return null;
    }
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    toggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
    toggle.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode');
  }

  if (!toggle) return;
  toggle.hidden = false;
  let preference = readPreference();
  applyTheme(preference || (systemTheme.matches ? 'dark' : 'light'));

  toggle.addEventListener('click', () => {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(preference);
    try { localStorage.setItem(storageKey, preference); } catch { /* Storage is optional. */ }
  });

  systemTheme.addEventListener('change', event => {
    if (!preference) applyTheme(event.matches ? 'dark' : 'light');
  });
})();
