export function mountHomePage(container, { models, onSelectModel }) {
  container.innerHTML = '';

  const model = models[0];
  const page = document.createElement('div');
  page.className = 'jn-site';

  page.innerHTML = `
    <!-- TOP NAVBAR -->
    <header class="jn-navbar">
      <div class="jn-container jn-nav-inner">
        <a href="#top" class="jn-brand">
          <svg class="jn-logo-svg" viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 22L18 9L26 16L34 8L40 14" stroke="#9be642" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M10 17V30H35V14" stroke="#f4f7fb" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="15" y="19" width="7" height="11" stroke="#9be642" stroke-width="1.8"/>
          </svg>
          <span class="jn-brand-text"><strong>JN</strong>Builders</span>
        </a>

        <nav class="jn-nav-links" aria-label="Main Navigation">
          <a href="#top" class="jn-nav-link active">Home</a>
          <a href="#jn-models" class="jn-nav-link">House Models</a>
          <a href="#jn-services" class="jn-nav-link">Our Services</a>
          <a href="#jn-models" class="jn-nav-link">Projects</a>
          <a href="#jn-about" class="jn-nav-link">About</a>
          <a href="#jn-contact" class="jn-nav-link">Contact</a>
        </nav>

        <div class="jn-nav-actions">
          <a href="tel:+919876543210" class="jn-phone-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            +91 98765 43210
          </a>
          <button type="button" class="jn-lime-btn" data-open-quote>Get a Quote →</button>
        </div>
      </div>
    </header>

    <!-- HERO SHOWCASE SECTION -->
    <section class="jn-hero" id="top">
      <div class="jn-hero-bg">
        <img src="./images/hero-villa.jpg" alt="Modern Tropical Home Exterior" class="jn-hero-img" />
        <div class="jn-hero-scrim"></div>
      </div>

      <div class="jn-container jn-hero-content">
        <div class="jn-eyebrow-row">
          <span>BUILD</span><span class="jn-pipe">|</span><span>DESIGN</span><span class="jn-pipe">|</span><span>DELIVER</span>
          <span class="jn-eyebrow-line"></span>
        </div>

        <h1 class="jn-hero-title">
          Build Your<br />
          Dream Home<br />
          with <span class="jn-lime-text">JN Builders</span>
        </h1>

        <p class="jn-hero-desc">
          Modern, durable and customized homes. Explore our ready-to-build house models, view 3D designs and choose the one that fits your land and lifestyle.
        </p>

        <div class="jn-hero-btns">
          <a href="#jn-models" class="jn-lime-btn jn-lime-btn-lg">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
              <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>
            </svg>
            Explore House Models →
          </a>
          <button type="button" class="jn-ghost-btn jn-ghost-btn-lg" data-launch-3d>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>
            </svg>
            3D Walkthrough
          </button>
        </div>
      </div>
    </section>

    <!-- 4-COLUMN FEATURE STRIP -->
    <section class="jn-feature-strip" id="jn-about">
      <div class="jn-container jn-strip-grid">
        <div class="jn-strip-item" data-launch-3d>
          <div class="jn-strip-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
            </svg>
          </div>
          <div>
            <strong>3D House Models</strong>
            <span>Explore in Detail</span>
          </div>
        </div>

        <div class="jn-strip-item" data-open-details>
          <div class="jn-strip-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 11h11v10"/><path d="M14 3v8h7"/>
            </svg>
          </div>
          <div>
            <strong>Floor Plans</strong>
            <span>2D &amp; 3D Layouts</span>
          </div>
        </div>

        <div class="jn-strip-item" data-open-quote>
          <div class="jn-strip-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/>
              <line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/>
              <line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/>
              <line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>
            </svg>
          </div>
          <div>
            <strong>Customizable Designs</strong>
            <span>Modify as You Need</span>
          </div>
        </div>

        <div class="jn-strip-item" data-open-quote>
          <div class="jn-strip-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>
            </svg>
          </div>
          <div>
            <strong>Quality Construction</strong>
            <span>On-Time Delivery</span>
          </div>
        </div>
      </div>
    </section>

    <!-- HOUSE MODELS SECTION -->
    <section class="jn-section" id="jn-models">
      <div class="jn-container">
        <div class="jn-section-head">
          <div>
            <span class="jn-section-eyebrow">OUR HOUSE MODELS</span>
            <h2>Explore Ready House Designs</h2>
          </div>
          <button type="button" class="jn-link-arrow" data-launch-3d>Launch 3D Studio →</button>
        </div>

        <div class="jn-models-grid">
          <!-- ACTIVE MODEL 01 -->
          <article class="jn-model-card">
            <div class="jn-model-media" data-launch-3d>
              <img src="./images/hero-villa.jpg" alt="${model.name}" />
              <span class="jn-model-pill">${model.code}</span>
            </div>
            <div class="jn-model-body">
              <div class="jn-model-title-row">
                <h3>${model.name}</h3>
                <button type="button" class="jn-fav-btn" aria-label="Favorite model" title="Save to favorites">♡</button>
              </div>
              <div class="jn-model-specs">
                <span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7v11m0-4h18m0 4v-8a2 2 0 0 0-2-2H7"/></svg>
                  ${model.bedsBaths}
                </span>
                <span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                  ${model.plotSize}
                </span>
                <span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
                  ${model.builtUp}
                </span>
              </div>
              <div class="jn-model-actions">
                <button type="button" class="jn-lime-btn jn-flex-1" data-open-details>View Details →</button>
                <button type="button" class="jn-ghost-btn jn-flex-1" data-launch-3d>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                  View in 3D
                </button>
              </div>
            </div>
          </article>

          <!-- CUSTOM PLOT CARD -->
          <article class="jn-model-card jn-custom-card">
            <div class="jn-model-media jn-custom-media" data-open-quote>
              <img src="./images/cta-sketch.jpg" alt="Custom House Plan Architecture" />
              <span class="jn-model-pill jn-pill-dark">Custom Plot</span>
            </div>
            <div class="jn-model-body">
              <div class="jn-model-title-row">
                <h3>Need a Custom Plan?</h3>
              </div>
              <p class="jn-custom-copy">
                Share your plot dimensions, setback orientation, and room preferences — we tailor 2D architectural drawings, 3D sun-shading, and turnkey estimates to match your exact site.
              </p>
              <div class="jn-model-actions">
                <button type="button" class="jn-lime-btn jn-flex-1" data-open-quote>Request Custom Quote →</button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- SERVICES SECTION -->
    <section class="jn-section" id="jn-services">
      <div class="jn-container">
        <div class="jn-services-panel">
          <div class="jn-services-intro">
            <span class="jn-section-eyebrow">OUR SERVICES</span>
            <h2>From Design to<br />Handover</h2>
            <span class="jn-services-bar"></span>
          </div>

          <div class="jn-services-grid">
            <div class="jn-service-tile" data-service="Architectural Design (2D / 3D)">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9be642" stroke-width="1.8"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>
              <span>Architectural Design<br />(2D / 3D)</span>
            </div>
            <div class="jn-service-tile" data-service="Structural & Construction">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9be642" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
              <span>Structural &amp;<br />Construction</span>
            </div>
            <div class="jn-service-tile" data-service="Interior Design">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9be642" stroke-width="1.8"><path d="M5 10V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 10h18v7H3z"/><path d="M6 17v3M18 17v3"/></svg>
              <span>Interior<br />Design</span>
            </div>
            <div class="jn-service-tile" data-service="Landscape & Elevation">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9be642" stroke-width="1.8"><path d="M12 22v-7"/><path d="M12 15a5 5 0 1 0-4.9-6A4 4 0 1 0 7 15h10a3.5 3.5 0 1 0-.4-6.97A5 5 0 0 0 12 15z"/></svg>
              <span>Landscape &amp;<br />Elevation</span>
            </div>
            <div class="jn-service-tile" data-service="Turnkey Projects">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9be642" stroke-width="1.8"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M21 2l-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/></svg>
              <span>Turnkey<br />Projects</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CONSULTATION CTA BANNER -->
    <section class="jn-section jn-cta-wrap" id="jn-contact">
      <div class="jn-container">
        <div class="jn-cta-card">
          <div class="jn-cta-sketch">
            <img src="./images/cta-sketch.jpg" alt="Architectural Consultation Sketch" />
            <div class="jn-cta-fade"></div>
          </div>
          <div class="jn-cta-body">
            <span class="jn-cta-rule"></span>
            <div>
              <h2>Plan Your Dream Home Today</h2>
              <p>Tell us your land size, requirements and budget. Our team will help you choose the best model and provide a custom quote.</p>
            </div>
          </div>
          <button type="button" class="jn-lime-btn jn-lime-btn-lg jn-cta-btn" data-open-quote>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            Book a Consultation →
          </button>
        </div>
      </div>
    </section>

    <!-- DETAILS MODAL & QUOTE MODAL (Hidden by default) -->
    <div class="jn-modal-backdrop" id="jn-modal-backdrop" style="display:none;"></div>
  `;

  container.appendChild(page);

  const backdrop = page.querySelector('#jn-modal-backdrop');

  function closeModal() {
    backdrop.style.display = 'none';
    backdrop.innerHTML = '';
  }

  function openDetailsModal() {
    backdrop.style.display = 'flex';
    backdrop.innerHTML = `
      <div class="jn-modal">
        <div class="jn-modal-head">
          <div>
            <span class="jn-section-eyebrow">${model.code} · ARCHITECTURAL SPECIFICATION</span>
            <h3>${model.name} (${model.plotSize})</h3>
          </div>
          <button type="button" class="jn-ghost-btn" id="jn-close-modal">Close ✕</button>
        </div>
        <p class="jn-modal-sub">${model.tagline}</p>
        <div class="jn-spec-grid">
          <div class="jn-spec-box"><strong>Ground Floor</strong><span>Master 17'×16' · Att. Bath 8'×16' (Private) · Room 11'×13' · Hall 28'×15' · Sitout 7'×18' · Kitchen · Dining · Carport</span></div>
          <div class="jn-spec-box"><strong>First Floor &amp; Staircase</strong><span>Connected Upper Stair Hall · 1F Bedroom 17'×16' · 18-Blade Pergola Balcony · 3-step + 90° LEFT Granite L-Staircase</span></div>
          <div class="jn-spec-box"><strong>Climate &amp; Rooftop</strong><span>Tamil Nadu Chajjas &amp; Teak Fins · 3000K Warm LEDs · 3'-0" Coping Parapet · Concealed RCC Overhead Water Tank</span></div>
          <div class="jn-spec-box"><strong>4-Side Orientation</strong><span>GREEN = Front · RED = Right · YELLOW = Left · BLUE = Back · Compound Wall &amp; Sliding Gate "36"</span></div>
        </div>
        <ul class="jn-highlights-list">
          ${model.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
        <div class="jn-modal-footer">
          <button type="button" class="jn-ghost-btn" id="jn-quote-from-details">Request Custom Quote</button>
          <button type="button" class="jn-lime-btn" id="jn-launch-from-details">Open Interactive 3D Studio →</button>
        </div>
      </div>
    `;
    backdrop.querySelector('#jn-close-modal').addEventListener('click', closeModal);
    backdrop.querySelector('#jn-quote-from-details').addEventListener('click', () => openQuoteModal(model.name));
    backdrop.querySelector('#jn-launch-from-details').addEventListener('click', () => {
      closeModal();
      onSelectModel?.(model.id);
    });
  }

  function openQuoteModal(preselectedService = 'Modern Tropical Home (36\' × 42\')') {
    backdrop.style.display = 'flex';
    backdrop.innerHTML = `
      <div class="jn-modal">
        <div class="jn-modal-head">
          <div>
            <span class="jn-section-eyebrow">JN BUILDERS · CONSULTATION</span>
            <h3>Book a Consultation &amp; Quote</h3>
          </div>
          <button type="button" class="jn-ghost-btn" id="jn-close-modal">Close ✕</button>
        </div>
        <form id="jn-quote-form" class="jn-quote-form">
          <div class="jn-form-row">
            <label>Your Name<input type="text" required placeholder="e.g. Karthik / Abin" /></label>
            <label>Phone / WhatsApp<input type="tel" required placeholder="+91 98765 43210" /></label>
          </div>
          <div class="jn-form-row">
            <label>Plot Dimensions<input type="text" value="36' × 42' (Approx. 5.5–6 Cents)" /></label>
            <label>Requirement / Service<input type="text" value="${preselectedService}" /></label>
          </div>
          <label>Project Notes &amp; Budget<textarea rows="3" placeholder="Tell us about your site location, preferred rooms, or timeline..."></textarea></label>
          <div class="jn-modal-footer">
            <button type="button" class="jn-ghost-btn" id="jn-cancel-quote">Cancel</button>
            <button type="submit" class="jn-lime-btn">Submit Consultation Request →</button>
          </div>
        </form>
      </div>
    `;
    backdrop.querySelector('#jn-close-modal').addEventListener('click', closeModal);
    backdrop.querySelector('#jn-cancel-quote').addEventListener('click', closeModal);
    backdrop.querySelector('#jn-quote-form').addEventListener('submit', (e) => {
      e.preventDefault();
      backdrop.querySelector('.jn-modal').innerHTML = `
        <div class="jn-modal-head">
          <div>
            <span class="jn-section-eyebrow">REQUEST RECEIVED</span>
            <h3>Thank You — JN Builders</h3>
          </div>
          <button type="button" class="jn-ghost-btn" id="jn-done-modal">Done</button>
        </div>
        <p class="jn-modal-sub">Your consultation request for <b>${preselectedService}</b> has been noted. You can explore the complete 3D model and floor plans anytime using <b>View in 3D</b>.</p>
        <div class="jn-modal-footer">
          <button type="button" class="jn-lime-btn" id="jn-open3d-after">Explore Model 01 in 3D →</button>
        </div>
      `;
      backdrop.querySelector('#jn-done-modal').addEventListener('click', closeModal);
      backdrop.querySelector('#jn-open3d-after').addEventListener('click', () => {
        closeModal();
        onSelectModel?.(model.id);
      });
    });
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  page.querySelectorAll('[data-launch-3d]').forEach((el) => {
    el.addEventListener('click', () => onSelectModel?.(model.id));
  });
  page.querySelectorAll('[data-open-details]').forEach((el) => {
    el.addEventListener('click', openDetailsModal);
  });
  page.querySelectorAll('[data-open-quote]').forEach((el) => {
    el.addEventListener('click', () => openQuoteModal());
  });
  page.querySelectorAll('[data-service]').forEach((el) => {
    el.addEventListener('click', () => openQuoteModal(el.getAttribute('data-service')));
  });

  const favBtn = page.querySelector('.jn-fav-btn');
  favBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const active = favBtn.classList.toggle('active');
    favBtn.textContent = active ? '♥' : '♡';
  });

  return {
    dispose() {
      page.remove();
    }
  };
}
