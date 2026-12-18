/**
 * LabSphere Reusable Navbar Component
 * Sticky Warm-Ivory header with Deep Teal branding, Copper hover underlines,
 * Testing Request CTA, theme toggle, and animated mobile navigation drawer.
 */
(function () {
  const NAV_LINKS = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'about', label: 'About', href: 'about.html' },
    { id: 'services', label: 'Laboratory', href: 'service.html' },
    { id: 'research', label: 'Research Projects', href: 'research.html' },
    { id: 'equipment', label: 'Equipment', href: 'equipments.html' },
    { id: 'testing', label: 'Testing Request', href: 'testing-request.html' },
    { id: 'publications', label: 'Publications', href: 'blog.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' }
  ];

  function getLogoSVG() {
    return `
      <svg class="ls-brand-svg" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="2" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
        <path d="M17.5 10.5H24.5M19 10.5V16L13.6 26.1C12.9 27.4 13.8 29 15.3 29H26.7C28.2 29 29.1 27.4 28.4 26.1L23 16V10.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M15.6 24.8H26.4" stroke="#B77B54" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="29.5" cy="13.5" r="2.1" fill="#B77B54"/>
      </svg>
    `;
  }

  function renderNavbar() {
    const mount = document.getElementById('ls-navbar-mount');
    if (!mount) return;

    const activePage = mount.dataset.activePage || 'home';

    const desktopLinks = NAV_LINKS.map((item) => {
      const activeClass = item.id === activePage ? 'is-active' : '';
      const testingAttr = item.isTestingTrigger ? 'data-ls-open-testing' : '';
      return `
        <li class="ls-nav-item">
          <a class="ls-nav-link ${activeClass}" href="${item.href}" ${testingAttr}>
            <span>${item.label}</span>
          </a>
        </li>
      `;
    }).join('');

    const mobileLinks = NAV_LINKS.map((item) => {
      const activeClass = item.id === activePage ? 'is-active' : '';
      const testingAttr = item.isTestingTrigger
        ? 'data-ls-open-testing data-ls-mobile-close'
        : 'data-ls-mobile-close';
      return `
        <a class="ls-mobile-link ${activeClass}" href="${item.href}" ${testingAttr}>
          <span>${item.label}</span>
          <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </a>
      `;
    }).join('');

    mount.innerHTML = `
      <header class="ls-header" id="lsHeader">
        <div class="container ls-header-inner">
          <a href="index.html" class="ls-brand" aria-label="LabSphere Home">
            ${getLogoSVG()}
            <span class="ls-brand-wordmark">Lab<span class="ls-brand-accent">Sphere</span></span>
          </a>

          <nav class="ls-nav" aria-label="Primary Navigation">
            <ul class="ls-nav-list">
              ${desktopLinks}
            </ul>
          </nav>

          <div class="ls-header-actions">
            <button type="button" class="ls-theme-btn" data-ls-theme-toggle aria-label="Switch to dark theme">
              <i class="bi bi-moon-stars ls-icon-moon" aria-hidden="true"></i>
              <i class="bi bi-sun ls-icon-sun" style="display:none;" aria-hidden="true"></i>
            </button>

            <button type="button" class="ls-btn ls-btn-teal ls-nav-cta" data-ls-open-testing>
              <span>Testing Request</span>
              <i class="bi bi-arrow-right ls-btn-arrow" aria-hidden="true"></i>
            </button>

            <button type="button" class="ls-mobile-trigger" id="lsMobileTrigger" aria-label="Open menu" aria-expanded="false" aria-controls="lsMobileDrawer">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div class="ls-mobile-backdrop" id="lsMobileBackdrop" aria-hidden="true"></div>
      <aside class="ls-mobile-drawer" id="lsMobileDrawer" aria-label="Mobile Navigation" aria-hidden="true">
        <div class="ls-mobile-drawer-head">
          <a href="index.html" class="ls-brand" aria-label="LabSphere Home">
            ${getLogoSVG()}
            <span class="ls-brand-wordmark">Lab<span class="ls-brand-accent">Sphere</span></span>
          </a>
          <button type="button" class="ls-drawer-close" id="lsMobileClose" aria-label="Close menu">
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>

        <nav class="ls-mobile-nav" aria-label="Mobile Links">
          ${mobileLinks}
        </nav>

        <div class="ls-mobile-drawer-foot">
          <button type="button" class="ls-theme-btn ls-theme-btn--full" data-ls-theme-toggle>
            <i class="bi bi-moon-stars ls-icon-moon" aria-hidden="true"></i>
            <i class="bi bi-sun ls-icon-sun" style="display:none;" aria-hidden="true"></i>
            <span class="ls-theme-label">Dark Mode</span>
          </button>
          <button type="button" class="ls-btn ls-btn-teal w-100 justify-content-center" data-ls-open-testing data-ls-mobile-close>
            <span>Submit Testing Request</span>
            <i class="bi bi-arrow-right ls-btn-arrow" aria-hidden="true"></i>
          </button>
        </div>
      </aside>
    `;

    bindMobileDrawer();
  }

  function bindMobileDrawer() {
    const trigger = document.getElementById('lsMobileTrigger');
    const drawer = document.getElementById('lsMobileDrawer');
    const backdrop = document.getElementById('lsMobileBackdrop');
    const closeBtn = document.getElementById('lsMobileClose');

    if (!trigger || !drawer || !backdrop) return;

    function setDrawerState(open) {
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      trigger.classList.toggle('is-active', open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.classList.toggle('ls-drawer-open', open);
    }

    trigger.addEventListener('click', function () {
      setDrawerState(!drawer.classList.contains('is-open'));
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setDrawerState(false);
      });
    }

    backdrop.addEventListener('click', function () {
      setDrawerState(false);
    });

    drawer.querySelectorAll('[data-ls-mobile-close]').forEach((el) => {
      el.addEventListener('click', function () {
        setDrawerState(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerState(false);
      }
    });
  }

  function ensureFavicon() {
    if (!document.querySelector('link[rel="icon"]')) {
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/svg+xml';
      link.href = 'assets/images/favicon.svg';
      document.head.appendChild(link);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    ensureFavicon();
    renderNavbar();
    if (window.LabSphereTheme) window.LabSphereTheme.init();
  });
})();
