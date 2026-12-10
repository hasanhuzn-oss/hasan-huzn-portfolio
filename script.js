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

document.addEventListener('click', (event) => {
  if (!siteNav?.classList.contains('is-open')) return;
  if (!siteNav.contains(event.target) && !menuToggle?.contains(event.target)) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav?.classList.contains('is-open')) {
    event.preventDefault();
    closeMenu({ restoreFocus: true });
  }
});

const aboutSection = document.querySelector('#about');
const languageButtons = document.querySelectorAll('[data-language-button]');
const languageStatus = document.querySelector('#about-language-status');
const englishAboutTitle = aboutSection?.querySelector('.section-title[data-about-language="en"]');
if (englishAboutTitle) englishAboutTitle.id = 'about-title-en';

const setAboutLanguage = (language) => {
  if (!aboutSection || !['id', 'en'].includes(language)) return;
  aboutSection.querySelectorAll('[data-about-language]').forEach((content) => {
    content.hidden = content.dataset.aboutLanguage !== language;
  });
  aboutSection.lang = language;
  aboutSection.setAttribute('aria-labelledby', language === 'en' ? 'about-title-en' : 'about-title');
  languageButtons.forEach((button) => {
    const isSelected = button.dataset.languageButton === language;
    button.setAttribute('aria-pressed', String(isSelected));
    button.classList.toggle('button-light', isSelected);
  });
  if (languageStatus) {
    languageStatus.lang = language;
    languageStatus.textContent = language === 'en' ? 'English' : 'Bahasa Indonesia';
  }
};

languageButtons.forEach((button) => {
  button.addEventListener('click', () => setAboutLanguage(button.dataset.languageButton));
});
setAboutLanguage('id');

const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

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
  document.querySelectorAll('.section-title, .work-card, .fashion-portfolio-card, .timeline-item, .journal-note').forEach((element) => revealObserver.observe(element));
}
