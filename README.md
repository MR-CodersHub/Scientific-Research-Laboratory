# LabSphere — Scientific Research & Laboratory Solutions (Homepage Redesign)

Editorial redesign of the LabSphere homepage built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **Bootstrap 5.3.3**, and **Bootstrap Icons 1.11.3**.

## Visual Identity

- **Primary Deep Teal**: `#174B46`
- **Dark Forest**: `#103631`
- **Warm Ivory**: `#F6F2E9`
- **Soft Sage**: `#DCE5DA`
- **Copper Accent**: `#B77B54`
- **Charcoal**: `#303A36`
- **Typography**: `Manrope` (headings), `Inter` (body), `DM Serif Display` (editorial accents)

## File Structure

- `index.html` — Redesigned LabSphere homepage preserving all original services, advantages, research domains, equipment categories, publications, and testing intake content.
- `assets/css/style.css` — Core design tokens, light/dark mode variables, alternating ivory/white/dark-forest/sage/deep-teal sections, asymmetric hero, image-led service cards, overlapping About section, featured research & equipment layouts, and footer.
- `assets/css/animations.css` — Word-by-word hero headline reveal, clip-path image reveals, directional scroll reveals, and `prefers-reduced-motion` support.
- `assets/css/responsive.css` — Responsive layouts tested for `1920px`, `1440px`, `1024px`, `768px`, `425px`, and `375px`.
- `assets/js/theme.js` — `localStorage`-persisted light/dark theme toggle applied before paint.
- `assets/js/navbar.js` — Reusable sticky navbar (`#ls-navbar-mount`) with copper hover underlines, theme toggle, Testing Request trigger, and mobile drawer.
- `assets/js/footer.js` — Reusable Dark Forest footer (`#ls-footer-mount`).
- `assets/js/animations.js` — Hero word sequencer, `IntersectionObserver` scroll reveals, and `requestAnimationFrame` scroll parallax.
- `assets/js/main.js` — Sticky header scroll state, back-to-top button, and Testing Request modal.
