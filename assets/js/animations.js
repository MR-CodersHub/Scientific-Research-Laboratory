/**
 * LabSphere Animation Engine
 * Handles word-by-word hero title reveal, IntersectionObserver viewport animations,
 * and requestAnimationFrame-driven image parallax.
 */
(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initHeroWordReveal() {
    const titleEl = document.querySelector('[data-hero-words]');
    if (!titleEl || prefersReducedMotion) return;

    let wordIndex = 0;
    const nodes = Array.from(titleEl.childNodes);
    const fragment = document.createDocumentFragment();

    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            fragment.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement('span');
            span.className = 'ls-hero-word';
            span.style.setProperty('--word-i', wordIndex++);
            span.textContent = part;
            fragment.appendChild(span);
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        node.classList.add('ls-hero-word');
        node.style.setProperty('--word-i', wordIndex++);
        fragment.appendChild(node);
      }
    });

    titleEl.textContent = '';
    titleEl.appendChild(fragment);
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll('[data-anim]');
    if (!targets.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    targets.forEach((el) => {
      const delay = el.getAttribute('data-delay');
      if (delay) {
        el.style.setProperty('--anim-delay', `${delay}ms`);
      }
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px'
      }
    );

    targets.forEach((el) => observer.observe(el));

    // Fallback check so fast-scrolled or tall elements never remain unrevealed
    function revealVisibleFallback() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      targets.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > 0) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      });
    }

    window.addEventListener('scroll', revealVisibleFallback, { passive: true });
    revealVisibleFallback();
  }

  function initParallax() {
    if (prefersReducedMotion) return;

    const parallaxEls = document.querySelectorAll('[data-parallax]');
    if (!parallaxEls.length) return;

    let ticking = false;

    function updateParallax() {
      const viewportH = window.innerHeight;
      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewportH) return;
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.08;
        const centerOffset = (rect.top + rect.height / 2 - viewportH / 2) * speed;
        const clamped = Math.max(-28, Math.min(28, centerOffset));
        el.style.transform = `translate3d(0, ${clamped.toFixed(2)}px, 0) scale(1.06)`;
      });
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateParallax();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeroWordReveal();
    initScrollReveals();
    initParallax();
  });
})();
