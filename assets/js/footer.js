/**
 * LabSphere Reusable Footer Component
 * Dark Forest (#103631) editorial footer with muted ivory typography and copper accents.
 */
(function () {
  function renderFooter() {
    const mount = document.getElementById('ls-footer-mount');
    if (!mount) return;

    mount.innerHTML = `
      <footer class="ls-footer">
        <div class="ls-footer-copper-bar" aria-hidden="true"></div>
        <div class="container position-relative">
          <div class="row g-4 g-lg-5 ls-footer-top">
            <!-- Brand & Introduction -->
            <div class="col-lg-4 col-md-6">
              <a href="index.html" class="ls-footer-brand" aria-label="LabSphere Home">
                <svg class="ls-brand-svg" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="2" y="2" width="38" height="38" rx="6" fill="#174B46" stroke="#B77B54" stroke-width="1.4"/>
                  <path d="M17.5 10.5H24.5M19 10.5V16L13.6 26.1C12.9 27.4 13.8 29 15.3 29H26.7C28.2 29 29.1 27.4 28.4 26.1L23 16V10.5" stroke="#F6F2E9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M15.6 24.8H26.4" stroke="#B77B54" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
                <span class="ls-footer-wordmark">Lab<span>Sphere</span></span>
              </a>
              <p class="ls-footer-intro">
                Advancing scientific understanding through precision, research and laboratory innovation.
              </p>
              <div class="ls-footer-socials" aria-label="Social Media Links">
                <a href="#linkedin" class="ls-social-btn" aria-label="LinkedIn">
                  <i class="bi bi-linkedin" aria-hidden="true"></i>
                </a>
                <a href="#x" class="ls-social-btn" aria-label="X">
                  <i class="bi bi-twitter-x" aria-hidden="true"></i>
                </a>
                <a href="#research" class="ls-social-btn" aria-label="Scientific Network">
                  <i class="bi bi-globe2" aria-hidden="true"></i>
                </a>
              </div>
            </div>

            <!-- Quick Navigation -->
            <div class="col-lg-2 col-md-6 col-6">
              <h3 class="ls-footer-title">Navigation</h3>
              <ul class="ls-footer-list">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="service.html">Laboratory</a></li>
                <li><a href="research.html">Research Projects</a></li>
                <li><a href="equipments.html">Equipment</a></li>
                <li><a href="blog.html">Publications</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>

            <!-- Laboratory Services -->
            <div class="col-lg-3 col-md-6 col-6">
              <h3 class="ls-footer-title">Laboratory Services</h3>
              <ul class="ls-footer-list">
                <li><a href="service.html">Chemical Analysis</a></li>
                <li><a href="service.html">Material Testing</a></li>
                <li><a href="service.html">Environmental Testing</a></li>
                <li><a href="service.html">Sample Analysis</a></li>
                <li><a href="testing-request.html">Testing Request</a></li>
              </ul>
            </div>

            <!-- Research, Publications & Contact -->
            <div class="col-lg-3 col-md-6">
              <h3 class="ls-footer-title">Research &amp; Contact</h3>
              <ul class="ls-footer-list mb-3">
                <li><a href="research.html#materials-science">Materials Science</a></li>
                <li><a href="research.html#environmental-science">Environmental Science</a></li>
                <li><a href="research.html#analytical-chemistry">Analytical Chemistry</a></li>
                <li><a href="blog.html">Insights &amp; Publications</a></li>
              </ul>
              <div class="ls-footer-contact">
                <a href="mailto:research@labsphere-sci.com" class="ls-footer-contact-row">
                  <i class="bi bi-envelope" aria-hidden="true"></i>
                  <span>research@labsphere-sci.com</span>
                </a>
                <a href="tel:+16175550194" class="ls-footer-contact-row">
                  <i class="bi bi-telephone" aria-hidden="true"></i>
                  <span>+1 (617) 555-0194</span>
                </a>
                <div class="ls-footer-contact-row">
                  <i class="bi bi-geo-alt" aria-hidden="true"></i>
                  <span>420 Discovery Way, Suite 300, Cambridge, MA 02142</span>
                </div>
              </div>
            </div>
          </div>

          <div class="ls-footer-bottom">
            <p class="mb-0">
              &copy; <span id="lsFooterYear"></span> LabSphere. Advancing Science Through Precision &amp; Innovation.
            </p>
            <div class="ls-footer-legal">
              <a href="#privacy-policy">Privacy Policy</a>
              <a href="#terms-of-service">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    `;

    const yearEl = document.getElementById('lsFooterYear');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  document.addEventListener('DOMContentLoaded', renderFooter);
})();
