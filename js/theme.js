/* Light/dark toggle. The initial theme is set inline in <head> to avoid a flash. */

export function initTheme() {
  const btn = document.getElementById('themeToggle');
  const root = document.documentElement;
  if (!btn) return;

  const sync = () => btn.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  sync();

  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    sync();
  });
}
