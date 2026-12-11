const themeStorageKey = 'mesud-portfolio-theme';
const validThemes = new Set(['cream', 'gray', 'blue', 'dark']);
const themeButtons = document.querySelectorAll('[data-theme-choice]');

try {
  const savedTheme = localStorage.getItem(themeStorageKey);
  if (validThemes.has(savedTheme)) {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch {
  // Theme selection still works for the current page when storage is unavailable.
}

themeButtons.forEach((button) => {
  button.setAttribute('aria-pressed', String(button.dataset.themeChoice === (document.documentElement.dataset.theme || 'cream')));
  button.addEventListener('click', () => {
    const theme = button.dataset.themeChoice;
    if (!validThemes.has(theme)) return;

    document.documentElement.dataset.theme = theme;
    themeButtons.forEach((themeButton) => {
      themeButton.setAttribute('aria-pressed', String(themeButton === button));
    });

    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch {
      // Keep the selected theme for this page when storage is unavailable.
    }
  });
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll('main section, main .page-heading, main .project-card');
  revealTargets.forEach((target) => target.classList.add('reveal'));
  document.documentElement.classList.add('js-motion');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

  revealTargets.forEach((target) => revealObserver.observe(target));
}

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-navigation');

if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    navigation.classList.toggle('is-open', !isExpanded);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuToggle.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }
  });
}

document.querySelectorAll('[data-current-year]').forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});