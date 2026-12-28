export function mountHomePage(container, { models, onSelectModel }) {
  container.innerHTML = '';

  const activeModel = models[0];
  const showcaseModels = [
    {
      id: activeModel.id,
      code: activeModel.code,
      name: activeModel.name,
      beds: activeModel.bedsBaths,
      size: activeModel.plotSize,
      area: activeModel.builtUp,
      image: './images/hero-villa.jpg',
      interactive3D: true,
      note: activeModel.tagline
    },
    {
      id: 'contemporary-home',
      code: 'Model 02',
      name: 'Contemporary Home',
      beds: '4 BHK',
      size: "40' × 50'",
      area: '~3,200 sq.ft',
      image: './images/villa-contemporary.jpg',
      interactive3D: false,
      note: 'Custom contemporary design concept with cantilevered terrace slabs, double carport, and floor-to-ceiling glazing.'
    },
    {
      id: 'compact-duplex',
      code: 'Model 03',
      name: 'Compact Duplex',
      beds: '3 BHK',
      size: "30' × 40'",
      area: '~1,800 sq.ft',
      image: './images/villa-duplex.jpg',
      interactive3D: false,
      note: 'Smart compact urban duplex crafted for 30×40 plots with natural cross-ventilation and warm wood overhangs.'
    }
  ];

  const projects = [
    { city: 'Kanyakumari', title: 'Modern Tropical Residence', spec: "36' × 42' · G+1 Villa", image: './images/hero-villa.jpg', pos: 'center center' },
    { city: 'Nagercoil', title: 'Cantilevered Contemporary Villa', spec: "40' × 50' · Turnkey Build", image: './images/villa-contemporary.jpg', pos: 'center center' },
    { city: 'Ooty', title: 'Timber & Stone Hill Duplex', spec: "30' × 40' · Slope-Roof", image: './images/villa-duplex.jpg', pos: 'center center' },
    { city: 'Kumbakonam', title: 'Sun-Shaded Courtyard Residence', spec: "38' × 45' · Heritage Modern", image: './images/hero-villa.jpg', pos: 'right center' }
  ];

  const testimonials = [
    {
      quote:
        '“JN Builders turned our dream home into reality. The design, quality and support throughout the project were excellent.”',
      name: 'Arun Prakash',
      role: 'Homeowner, Nagercoil',
      initials: 'AP'
    },
    {
      quote:
        '“Previewing our 36×42 house in 3D before starting foundation work saved weeks of revisions. Delivered right on schedule.”',
      name: 'Meenakshi Sundaram',
      role: 'Homeowner, Kanyakumari',
      initials: 'MS'
    },
    {
      quote:
        '“Transparent engineering estimates, crisp sun-shading details for Tamil Nadu heat, and neat turnkey finishing.”',
      name: 'Karthikeyan R.',
      role: 'Villa Owner, Tirunelveli',
      initials: 'KR'
    }
  ];

  let testimonialIdx = 0;

  const page = document.createElement('div');
  page.className = 'jn-site';

  page.innerHTML = `
    <!-- TOP NAVBAR -->
    <header class="jn-navbar">
      <div class="jn-container jn-nav-inner">
        <a href="#top" class="jn-brand">
          <img src="./images/jn-logo.jpg" alt="JN Builders Logo" class="jn-logo-img" />
          <span class="jn-brand-text"><strong>JN</strong>Builders</span>
        </a>

        <nav class="jn-nav-links" aria-label="Main Navigation">
          <a href="#top" class="jn-nav-link active">Home</a>
          <a href="#jn-models" class="jn-nav-link">House Models</a>
          <a href="#jn-services" class="jn-nav-link">Our Services</a>
          <a href="#jn-projects" class="jn-nav-link">Projects</a>
          <a href="#jn-about" class="jn-nav-link">About</a>
          <a href="#jn-contact" class="jn-nav-link">Contact</a>
        </nav>

        <div class="jn-nav-actions">
          <a href="tel:+919385763586" class="jn-phone-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            +91 93857 63586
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

        <!-- HERO TRUST KPI ROW -->
        <div class="jn-hero-kpis">
          <div class="jn-kpi-item">
            <span class="jn-kpi-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </span>
            <div><strong>150+</strong><span>Homes Built</span></div>
          </div>
          <div class="jn-kpi-item">
            <span class="jn-kpi-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </span>
            <div><strong>10+</strong><span>Years Experience</span></div>
          </div>
          <div class="jn-kpi-item">
            <span class="jn-kpi-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M7 8V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/></svg>
            </span>
            <div><strong>100%</strong><span>Client Satisfaction</span></div>
          </div>
          <div class="jn-kpi-item">
            <span class="jn-kpi-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
            </span>
            <div><strong>On-Time</strong><span>Project Delivery</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTAINED 4-COLUMN FEATURE STRIP -->
    <section class="jn-feature-strip-wrap">
      <div class="jn-container">
        <div class="jn-strip-card">
          <div class="jn-strip-item" data-launch-3d>
            <div class="jn-strip-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            </div>
            <div>
              <strong>3D House Models</strong>
              <span>Explore in Detail</span>
            </div>
          </div>

          <div class="jn-strip-item" data-open-details="0">
            <div class="jn-strip-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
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
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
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
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>
              </svg>
            </div>
            <div>
              <strong>Quality Construction</strong>
              <span>On-Time Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- HOUSE MODELS SECTION (3-COLUMN) -->
    <section class="jn-section" id="jn-models">
      <div class="jn-container">
        <div class="jn-section-head">
          <div>
            <span class="jn-section-eyebrow">OUR HOUSE MODELS</span>
            <h2>Explore Ready House Designs</h2>
          </div>
          <button type="button" class="jn-link-arrow" data-launch-3d>View All Models →</button>
        </div>

        <div class="jn-models-grid-3">
          ${showcaseModels
            .map(
              (m, idx) => `
            <article class="jn-model-card-v2" data-model-idx="${idx}">
              <div class="jn-model-media-v2">
                <img src="${m.image}" alt="${m.name}" />
                <span class="jn-model-pill">${m.code}</span>
                <button type="button" class="jn-fav-btn-v2" aria-label="Favorite model" title="Save to favorites">♡</button>
                <div class="jn-model-v2-overlay">
                  <div class="jn-model-v2-meta">
                    <h3>${m.name}</h3>
                    <div class="jn-model-specs-v2">
                      <span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7v11m0-4h18m0 4v-8a2 2 0 0 0-2-2H7"/></svg>
                        ${m.beds}
                      </span>
                      <span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                        ${m.size}
                      </span>
                      <span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
                        ${m.area}
                      </span>
                    </div>
                  </div>
                  <button type="button" class="jn-circle-go-btn" title="${m.interactive3D ? 'Open in 3D' : 'View Design Details'}">→</button>
                </div>
              </div>
            </article>`
            )
            .join('')}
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
    <section class="jn-section">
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

    <!-- RECENT COMPLETED PROJECTS (4-COLUMN) -->
    <section class="jn-section" id="jn-projects">
      <div class="jn-container">
        <div class="jn-section-head">
          <div>
            <span class="jn-section-eyebrow">OUR PROJECTS</span>
            <h2>Recent Completed Projects</h2>
          </div>
          <button type="button" class="jn-link-arrow" data-open-quote>View All Projects →</button>
        </div>

        <div class="jn-projects-grid">
          ${projects
            .map(
              (p, idx) => `
            <article class="jn-project-card" data-project-idx="${idx}">
              <img src="${p.image}" alt="${p.title} in ${p.city}" style="object-position:${p.pos};" />
              <div class="jn-project-scrim"></div>
              <span class="jn-project-pin">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                ${p.city}
              </span>
            </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- ABOUT JN BUILDERS + TESTIMONIAL SPLIT -->
    <section class="jn-section" id="jn-about">
      <div class="jn-container">
        <div class="jn-about-grid">
          <div class="jn-about-left">
            <div class="jn-about-photo">
              <img src="./images/about-engineer.jpg" alt="JN Builders Site Engineer Reviewing Architectural Blueprint" />
              <span class="jn-engineer-tag">JN Builders</span>
            </div>

            <div class="jn-about-copy">
              <span class="jn-section-eyebrow">ABOUT JN BUILDERS</span>
              <h2>Building More Than Homes</h2>
              <p>
                We are a design-build company dedicated to creating modern, functional and long-lasting homes. With a customer-first approach, we deliver complete building solutions from planning to handover.
              </p>

              <div class="jn-about-stats">
                <div class="jn-stat-cell">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9be642" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="13" y2="12"/></svg>
                  <div><strong>10+</strong><span>Years</span></div>
                </div>
                <div class="jn-stat-cell">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9be642" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
                  <div><strong>150+</strong><span>Projects</span></div>
                </div>
                <div class="jn-stat-cell">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9be642" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                  <div><strong>50+</strong><span>Team Members</span></div>
                </div>
              </div>
            </div>
          </div>

          <div class="jn-testimonial-card">
            <div class="jn-quote-mark">“</div>
            <p class="jn-testimonial-text" id="jn-test-quote">${testimonials[0].quote}</p>
            <div class="jn-testimonial-footer">
              <div class="jn-client-info">
                <div class="jn-client-avatar" id="jn-test-avatar">${testimonials[0].initials}</div>
                <div>
                  <strong id="jn-test-name">${testimonials[0].name}</strong>
                  <span id="jn-test-role">${testimonials[0].role}</span>
                </div>
              </div>
              <div class="jn-test-nav">
                <button type="button" class="jn-test-arrow" id="jn-test-prev" aria-label="Previous review">‹</button>
                <button type="button" class="jn-test-arrow" id="jn-test-next" aria-label="Next review">›</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- DIRECT CONTACT / WHATSAPP STRIP -->
    <section class="jn-section" id="jn-contact">
      <div class="jn-container">
        <div class="jn-contact-strip">
          <h2>Let&apos;s Build Your<br />Dream Home Together</h2>

          <a href="tel:+919385763586" class="jn-contact-channel">
            <span class="jn-ch-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </span>
            <div><span>Call Us</span><strong>+91 93857 63586</strong></div>
          </a>

          <a href="https://wa.me/919385763586" target="_blank" rel="noopener noreferrer" class="jn-contact-channel">
            <span class="jn-ch-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            </span>
            <div><span>WhatsApp</span><strong>+91 93857 63586</strong></div>
          </a>

          <button type="button" class="jn-lime-btn jn-lime-btn-lg" data-open-quote>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22 6 12 13 2 6"/></svg>
            Get in Touch →
          </button>
        </div>
      </div>
    </section>

    <!-- FOOTER WITH ARCHITECTURAL LINE WATERMARK -->
    <footer class="jn-footer">
      <svg class="jn-footer-watermark" viewBox="0 0 320 200" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1">
        <path d="M30 180 L30 70 L170 20 L290 70 L290 180 Z" />
        <line x1="170" y1="20" x2="170" y2="180" />
        <line x1="30" y1="115" x2="290" y2="115" />
        <rect x="65" y="130" width="55" height="50" />
        <rect x="200" y="75" width="60" height="35" />
      </svg>

      <div class="jn-container">
        <div class="jn-footer-grid">
          <div class="jn-footer-brand">
            <a href="#top" class="jn-brand">
              <img src="./images/jn-logo.jpg" alt="JN Builders Logo" class="jn-logo-img" />
              <span class="jn-brand-text"><strong>JN</strong>Builders</span>
            </a>
            <p>Modern homes, trusted construction and complete building solutions.</p>
          </div>

          <div class="jn-footer-col">
            <h4>Quick Links</h4>
            <a href="#top">Home</a>
            <a href="#jn-models">House Models</a>
            <a href="#jn-services">Our Services</a>
            <a href="#jn-projects">Projects</a>
            <a href="#jn-about">About</a>
            <a href="#jn-contact">Contact</a>
          </div>

          <div class="jn-footer-col">
            <h4>Our Services</h4>
            <a href="#jn-services" data-service="Architectural Design (2D / 3D)">Architectural Design</a>
            <a href="#jn-services" data-service="Structural & Construction">Construction</a>
            <a href="#jn-services" data-service="Interior Design">Interior Design</a>
            <a href="#jn-services" data-service="Landscape & Elevation">Landscape &amp; Elevation</a>
            <a href="#jn-services" data-service="Turnkey Projects">Turnkey Projects</a>
          </div>

          <div class="jn-footer-col">
            <h4>Stay Connected</h4>
            <div class="jn-social-row">
              <a href="#jn-contact" class="jn-social-btn" aria-label="Instagram" data-open-quote>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
              </a>
              <a href="#jn-contact" class="jn-social-btn" aria-label="YouTube" data-open-quote>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 16 12 10 15 10 9"/></svg>
              </a>
              <a href="#jn-contact" class="jn-social-btn" aria-label="Facebook" data-open-quote>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#jn-contact" class="jn-social-btn" aria-label="LinkedIn" data-open-quote>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
            <p class="jn-footer-loc">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Kanyakumari, Tamil Nadu – 629001
            </p>
          </div>
        </div>

        <div class="jn-footer-bottom">
          <span>© 2026 JN Builders. All Rights Reserved.</span>
          <div class="jn-footer-legal">
            <a href="#jn-contact">Privacy Policy</a>
            <span>|</span>
            <a href="#jn-contact">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>

    <!-- DETAILS MODAL & QUOTE MODAL (Hidden by default) -->
    <div class="jn-modal-backdrop" id="jn-modal-backdrop" style="display:none;"></div>
  `;

  container.appendChild(page);

  const backdrop = page.querySelector('#jn-modal-backdrop');

  function closeModal() {
    backdrop.style.display = 'none';
    backdrop.innerHTML = '';
  }

  function openDetailsModal(idx = 0) {
    const m = showcaseModels[idx] || showcaseModels[0];
    backdrop.style.display = 'flex';
    backdrop.innerHTML = `
      <div class="jn-modal">
        <div class="jn-modal-head">
          <div>
            <span class="jn-section-eyebrow">${m.code} · ${m.interactive3D ? 'INTERACTIVE 3D ARCHITECTURE' : 'CUSTOM DESIGN CONCEPT'}</span>
            <h3>${m.name} (${m.size})</h3>
          </div>
          <button type="button" class="jn-ghost-btn" id="jn-close-modal">Close ✕</button>
        </div>
        <p class="jn-modal-sub">${m.note}</p>
        <div class="jn-spec-grid">
          <div class="jn-spec-box"><strong>Plot &amp; Layout</strong><span>${m.size} · ${m.beds} · ${m.area} Built-Up Area</span></div>
          <div class="jn-spec-box"><strong>Climate Engineering</strong><span>Tamil Nadu cantilevered chajjas, vertical shading louvers, 3000K lighting &amp; natural cross-ventilation</span></div>
        </div>
        <div class="jn-modal-footer">
          <button type="button" class="jn-ghost-btn" id="jn-quote-from-details">Request Quote</button>
          ${
            m.interactive3D
              ? `<button type="button" class="jn-lime-btn" id="jn-launch-from-details">Open Interactive 3D Studio →</button>`
              : `<button type="button" class="jn-lime-btn" id="jn-launch-from-details">Preview Model 01 in 3D →</button>`
          }
        </div>
      </div>
    `;
    backdrop.querySelector('#jn-close-modal').addEventListener('click', closeModal);
    backdrop.querySelector('#jn-quote-from-details').addEventListener('click', () => openQuoteModal(`${m.code} - ${m.name} (${m.size})`));
    backdrop.querySelector('#jn-launch-from-details').addEventListener('click', () => {
      closeModal();
      onSelectModel?.(activeModel.id);
    });
  }

  function openQuoteModal(preselectedService = "Modern Tropical Home (36' × 42')") {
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
            <label>Your Name<input type="text" required placeholder="e.g. Arun / Karthik" /></label>
            <label>Phone / WhatsApp<input type="tel" required placeholder="+91 93857 63586" /></label>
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
        <p class="jn-modal-sub">Your consultation request for <b>${preselectedService}</b> has been noted. Call or WhatsApp <b>+91 93857 63586</b> anytime, or explore Model 01 in 3D.</p>
        <div class="jn-modal-footer">
          <button type="button" class="jn-lime-btn" id="jn-open3d-after">Explore Model 01 in 3D →</button>
        </div>
      `;
      backdrop.querySelector('#jn-done-modal').addEventListener('click', closeModal);
      backdrop.querySelector('#jn-open3d-after').addEventListener('click', () => {
        closeModal();
        onSelectModel?.(activeModel.id);
      });
    });
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  page.querySelectorAll('[data-launch-3d]').forEach((el) => {
    el.addEventListener('click', () => onSelectModel?.(activeModel.id));
  });
  page.querySelectorAll('[data-open-details]').forEach((el) => {
    const idx = Number(el.getAttribute('data-open-details') || 0);
    el.addEventListener('click', () => openDetailsModal(idx));
  });
  page.querySelectorAll('[data-open-quote]').forEach((el) => {
    el.addEventListener('click', () => openQuoteModal());
  });
  page.querySelectorAll('[data-service]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openQuoteModal(el.getAttribute('data-service'));
    });
  });

  page.querySelectorAll('.jn-model-card-v2').forEach((card) => {
    const idx = Number(card.getAttribute('data-model-idx') || 0);
    const m = showcaseModels[idx];
    const fav = card.querySelector('.jn-fav-btn-v2');
    fav?.addEventListener('click', (e) => {
      e.stopPropagation();
      const active = fav.classList.toggle('active');
      fav.textContent = active ? '♥' : '♡';
    });
    card.addEventListener('click', () => {
      if (m.interactive3D) onSelectModel?.(activeModel.id);
      else openDetailsModal(idx);
    });
  });

  page.querySelectorAll('.jn-project-card').forEach((card) => {
    const idx = Number(card.getAttribute('data-project-idx') || 0);
    const p = projects[idx];
    card.addEventListener('click', () => openQuoteModal(`Similar Project in ${p.city} (${p.spec})`));
  });

  const renderTestimonial = () => {
    const t = testimonials[testimonialIdx];
    page.querySelector('#jn-test-quote').textContent = t.quote;
    page.querySelector('#jn-test-avatar').textContent = t.initials;
    page.querySelector('#jn-test-name').textContent = t.name;
    page.querySelector('#jn-test-role').textContent = t.role;
  };
  page.querySelector('#jn-test-prev')?.addEventListener('click', () => {
    testimonialIdx = (testimonialIdx - 1 + testimonials.length) % testimonials.length;
    renderTestimonial();
  });
  page.querySelector('#jn-test-next')?.addEventListener('click', () => {
    testimonialIdx = (testimonialIdx + 1) % testimonials.length;
    renderTestimonial();
  });

  return {
    dispose() {
      page.remove();
    }
  };
}
