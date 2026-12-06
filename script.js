const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
const menuIcon = menuToggle?.querySelector('span');

const setMenuOpen = (isOpen) => {
  if (!menuToggle || !siteNav) return;

  siteNav.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  if (menuIcon) menuIcon.textContent = isOpen ? '×' : '＋';
};

const closeMenu = ({ restoreFocus = false } = {}) => {
  if (!menuToggle || !siteNav) return;

  setMenuOpen(false);
  if (restoreFocus) menuToggle.focus();
};

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  setMenuOpen(!isOpen);
});

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => closeMenu());
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav?.classList.contains('is-open')) {
    event.preventDefault();
    closeMenu({ restoreFocus: true });
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.section-title, .work-card, .timeline-item, .journal-note').forEach((element) => revealObserver.observe(element));
}
