/**
 * LabSphere Main Controller
 * Manages sticky header scroll state, back-to-top button, and Testing Request modal.
 */
(function () {
  function initHeaderScroll() {
    const header = document.getElementById('lsHeader');
    if (!header) return;

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initBackToTop() {
    const btn = document.getElementById('lsBackToTop');
    if (!btn) return;

    function toggleVisibility() {
      btn.classList.toggle('is-visible', window.scrollY > 420);
    }

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();
  }

  function ensureTestingModal() {
    if (document.getElementById('lsTestingModal')) return;

    const modalHTML = `
      <div class="modal fade" id="lsTestingModal" tabindex="-1" aria-labelledby="lsTestingModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content ls-modal-content">
            <div class="modal-header border-bottom" style="border-color: var(--border-subtle) !important;">
              <div>
                <span class="ls-eyebrow mb-1">LABORATORY INTAKE</span>
                <h2 class="modal-title h4 mb-0" id="lsTestingModalLabel">Submit Testing Request</h2>
              </div>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form id="lsTestingRequestForm" novalidate>
              <div class="modal-body p-4">
                <div class="row g-3">
                  <div class="col-md-6">
                    <label for="lsReqName" class="form-label fw-semibold small">Full Name</label>
                    <input type="text" class="form-control" id="lsReqName" placeholder="Dr. / Researcher Name" required>
                  </div>
                  <div class="col-md-6">
                    <label for="lsReqOrg" class="form-label fw-semibold small">Organization / Institution</label>
                    <input type="text" class="form-control" id="lsReqOrg" placeholder="University or Industrial Partner" required>
                  </div>
                  <div class="col-md-6">
                    <label for="lsReqEmail" class="form-label fw-semibold small">Email Address</label>
                    <input type="email" class="form-control" id="lsReqEmail" placeholder="name@organization.com" required>
                  </div>
                  <div class="col-md-6">
                    <label for="lsReqService" class="form-label fw-semibold small">Laboratory Service Category</label>
                    <select class="form-select" id="lsReqService" required>
                      <option value="">Select service...</option>
                      <option value="Chemical Analysis">Chemical Analysis</option>
                      <option value="Material Testing">Material Testing</option>
                      <option value="Environmental Testing">Environmental Testing</option>
                      <option value="Sample Analysis">Sample Analysis</option>
                    </select>
                  </div>
                  <div class="col-12">
                    <label for="lsReqDetails" class="form-label fw-semibold small">Sample &amp; Testing Requirements</label>
                    <textarea class="form-control" id="lsReqDetails" rows="3" placeholder="Describe sample matrix, analytical objective, and testing requirements..." required></textarea>
                  </div>
                </div>
                <div id="lsTestingFeedback" class="mt-3 small fw-semibold" aria-live="polite"></div>
              </div>
              <div class="modal-footer border-top" style="border-color: var(--border-subtle) !important;">
                <button type="button" class="ls-btn ls-btn-outline-dark" data-bs-dismiss="modal">Close</button>
                <button type="submit" class="ls-btn ls-btn-teal">
                  <span>Submit Request</span>
                  <i class="bi bi-arrow-right ls-btn-arrow" aria-hidden="true"></i>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const form = document.getElementById('lsTestingRequestForm');
    const feedback = document.getElementById('lsTestingFeedback');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        feedback.textContent = 'Please complete all required sample and contact fields.';
        feedback.style.color = '#C94A4A';
        return;
      }

      feedback.textContent =
        'Your testing enquiry has been recorded. Our laboratory intake team will review your requirements.';
      feedback.style.color = '#174B46';
      form.reset();
    });
  }

  function bindTestingTriggers() {
    ensureTestingModal();
    const modalEl = document.getElementById('lsTestingModal');
    if (!modalEl || typeof bootstrap === 'undefined') return;

    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-ls-open-testing]');
      if (!trigger) return;
      e.preventDefault();
      modalInstance.show();
    });
  }

  function bindLightbox() {
    const triggers = document.querySelectorAll('[data-ls-lightbox]');
    if (!triggers.length || typeof bootstrap === 'undefined') return;

    if (!document.getElementById('lsLightboxModal')) {
      const lbHTML = `
        <div class="modal fade" id="lsLightboxModal" tabindex="-1" aria-labelledby="lsLightboxTitle" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-xl">
            <div class="modal-content ls-modal-content">
              <div class="modal-header border-bottom" style="border-color: var(--border-subtle) !important;">
                <div>
                  <span class="ls-eyebrow mb-1" id="lsLightboxCat">LABORATORY FACILITY</span>
                  <h2 class="modal-title h5 mb-0" id="lsLightboxTitle">Equipment View</h2>
                </div>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body p-0 bg-dark">
                <img src="" alt="" id="lsLightboxImg" style="width:100%;max-height:76vh;object-fit:contain;display:block;margin:0 auto;">
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', lbHTML);
    }

    const modalEl = document.getElementById('lsLightboxModal');
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    const imgEl = document.getElementById('lsLightboxImg');
    const titleEl = document.getElementById('lsLightboxTitle');
    const catEl = document.getElementById('lsLightboxCat');

    triggers.forEach((item) => {
      item.addEventListener('click', function () {
        const src = item.getAttribute('data-ls-lightbox');
        const title = item.getAttribute('data-ls-lightbox-title') || 'LabSphere Facility';
        const cat = item.getAttribute('data-ls-lightbox-cat') || 'LABORATORY FACILITY';
        if (!src) return;
        imgEl.src = src;
        imgEl.alt = title;
        titleEl.textContent = title;
        catEl.textContent = cat;
        modal.show();
      });
    });
  }

  function initTestingPageForm() {
    const form = document.getElementById('lsFullTestingForm');
    if (!form) return;

    const submitBtn = document.getElementById('trSubmitBtn');
    const resetBtn = document.getElementById('trResetBtn');
    const resetAfterBtn = document.getElementById('trPrepareAnotherBtn');
    const errorBanner = document.getElementById('trErrorBanner');
    const confirmBox = document.getElementById('trConfirmation');

    // Allow service reference cards to pre-select a service
    document.querySelectorAll('[data-select-service]').forEach((btn) => {
      btn.addEventListener('click', function () {
        const serviceName = btn.getAttribute('data-select-service');
        const selectEl = document.getElementById('trService');
        if (selectEl && serviceName) {
          selectEl.value = serviceName;
        }
        const formSection = document.getElementById('testing-form-section');
        if (formSection) {
          formSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    function resetFormState() {
      form.reset();
      form.classList.remove('was-validated');
      if (errorBanner) errorBanner.classList.add('d-none');
      if (confirmBox) confirmBox.classList.remove('is-visible');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = 'Submit Testing Request';
      }
    }

    if (resetBtn) resetBtn.addEventListener('click', resetFormState);
    if (resetAfterBtn) resetAfterBtn.addEventListener('click', resetFormState);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitBtn && submitBtn.disabled) return;

      form.classList.add('was-validated');

      if (!form.checkValidity()) {
        if (errorBanner) errorBanner.classList.remove('d-none');
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (errorBanner) errorBanner.classList.add('d-none');

      // Populate honest frontend summary
      const nameVal = document.getElementById('trFullName').value.trim();
      const orgVal = document.getElementById('trOrg').value.trim();
      const emailVal = document.getElementById('trEmail').value.trim();
      const serviceVal = document.getElementById('trService').value;
      const sampleVal = document.getElementById('trSampleName').value.trim();
      const contactMethod = document.getElementById('trContactMethod').value || 'Email';

      document.getElementById('trSumContact').textContent = `${nameVal} (${orgVal})`;
      document.getElementById('trSumEmail').textContent = `${emailVal} • Preferred: ${contactMethod}`;
      document.getElementById('trSumService').textContent = serviceVal;
      document.getElementById('trSumSample').textContent = sampleVal;

      if (confirmBox) {
        confirmBox.classList.add('is-visible');
        confirmBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Request Prepared';
      }
    });
  }

  function initContactPageForm() {
    const form = document.getElementById('lsContactForm');
    if (!form) return;

    const submitBtn = document.getElementById('ctSubmitBtn');
    const resetBtn = document.getElementById('ctResetBtn');
    const resetAfterBtn = document.getElementById('ctPrepareAnotherBtn');
    const errorBanner = document.getElementById('ctErrorBanner');
    const confirmBox = document.getElementById('ctConfirmation');

    function resetContactForm() {
      form.reset();
      form.classList.remove('was-validated');
      if (errorBanner) errorBanner.classList.add('d-none');
      if (confirmBox) confirmBox.classList.remove('is-visible');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = 'Send Message';
      }
    }

    if (resetBtn) resetBtn.addEventListener('click', resetContactForm);
    if (resetAfterBtn) resetAfterBtn.addEventListener('click', resetContactForm);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitBtn && submitBtn.disabled) return;

      form.classList.add('was-validated');

      if (!form.checkValidity()) {
        if (errorBanner) errorBanner.classList.remove('d-none');
        const firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (errorBanner) errorBanner.classList.add('d-none');

      const nameVal = document.getElementById('ctFullName').value.trim();
      const emailVal = document.getElementById('ctEmail').value.trim();
      const subjectVal = document.getElementById('ctSubject').value.trim();
      const typeVal = document.getElementById('ctType').value;

      document.getElementById('ctSumName').textContent = nameVal;
      document.getElementById('ctSumEmail').textContent = emailVal;
      document.getElementById('ctSumType').textContent = typeVal;
      document.getElementById('ctSumSubject').textContent = subjectVal;

      if (confirmBox) {
        confirmBox.classList.add('is-visible');
        confirmBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Message Prepared';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initBackToTop();
    bindTestingTriggers();
    bindLightbox();
    initTestingPageForm();
    initContactPageForm();
  });
})();
