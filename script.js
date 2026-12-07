const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
const menuIcon = menuToggle?.querySelector('.menu-icon');

const setMenuOpen = (isOpen) => {
  if (!menuToggle || !siteNav) return;

  siteNav.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));

  if (menuIcon) {
    menuIcon.textContent = isOpen ? '×' : '＋';
  }
};

const closeMenu = ({ restoreFocus = false } = {}) => {
  setMenuOpen(false);

  if (restoreFocus) {
    menuToggle?.focus();
  }
};

menuToggle?.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => closeMenu());
});

document.addEventListener('click', (event) => {
  if (!siteNav?.classList.contains('is-open')) return;

  if (
    !siteNav.contains(event.target) &&
    !menuToggle?.contains(event.target)
  ) {
    closeMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav?.classList.contains('is-open')) {
    event.preventDefault();
    closeMenu({ restoreFocus: true });
  }
});

const languageButtons = document.querySelectorAll('[data-lang-btn]');
const languageStatus = document.querySelector('#lang-status');
const languageTitles = document.querySelectorAll('[data-lang]');

const setLanguage = (language) => {
  if (!['id', 'en'].includes(language)) return;

  languageTitles.forEach((content) => {
    content.hidden = content.dataset.lang !== language;
  });

  languageButtons.forEach((button) => {
    const selected = button.dataset.langBtn === language;

    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });

  if (languageStatus) {
    languageStatus.lang = language;
    languageStatus.textContent =
      language === 'en' ? 'English' : 'Bahasa Indonesia';
  }

  document.documentElement.lang = language;
};

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.langBtn);
  });
});

setLanguage('id');

const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (!reducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('reveal');
      instance.unobserve(entry.target);
    });
  }, {
    threshold: 0.12
  });

  document.querySelectorAll(
    '.manifesto-title, .fashion-gallery-card, .technology-card, .timeline-row, .journal-tile, .contact-main'
  ).forEach((element) => {
    observer.observe(element);
  });
}
