/**
 * LabSphere Theme Manager
 * Persists and applies light/dark theme preferences using localStorage.
 */
(function () {
  const STORAGE_KEY = 'labsphere-theme';

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch (_) {
      // Ignore storage access errors
    }
    return 'light';
  }

  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);

    try {
      localStorage.setItem(STORAGE_KEY, resolved);
    } catch (_) {
      // Ignore storage access errors
    }

    updateToggleUI(resolved);
  }

  function updateToggleUI(theme) {
    const buttons = document.querySelectorAll('[data-ls-theme-toggle]');
    buttons.forEach((btn) => {
      const moon = btn.querySelector('.ls-icon-moon');
      const sun = btn.querySelector('.ls-icon-sun');
      const label = btn.querySelector('.ls-theme-label');

      if (moon && sun) {
        moon.style.display = theme === 'dark' ? 'none' : 'inline-block';
        sun.style.display = theme === 'dark' ? 'inline-block' : 'none';
      }

      if (label) {
        label.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
      }

      btn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    });
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  function init() {
    const theme = getPreferredTheme();
    applyTheme(theme);

    document.querySelectorAll('[data-ls-theme-toggle]').forEach((btn) => {
      if (btn.dataset.lsThemeBound === 'true') return;
      btn.dataset.lsThemeBound = 'true';
      btn.addEventListener('click', toggleTheme);
    });
  }

  // Apply immediately before first paint to prevent theme flash
  applyTheme(getPreferredTheme());

  window.LabSphereTheme = {
    init,
    applyTheme,
    toggleTheme,
    getPreferredTheme
  };
})();
