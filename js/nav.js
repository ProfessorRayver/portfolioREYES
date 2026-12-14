/* Header: border on scroll, mobile menu, and the active section link. */

export function initNav() {
  const header = document.getElementById('mainNavbar');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navbarContent');
  if (!header || !toggle || !menu) return;

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  highlightActiveSection();
}

function highlightActiveSection() {
  if (!('IntersectionObserver' in window)) return;

  const links = Array.from(document.querySelectorAll('.nav-links a[data-section]'));
  const watched = ['hero', ...links.map((a) => a.dataset.section), 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => {
        const on = a.dataset.section === entry.target.id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  watched.forEach((el) => spy.observe(el));
}
