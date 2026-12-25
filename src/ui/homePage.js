function getModelIllustration(modelId) {
  if (modelId === 'arch-36x42') {
    return `
      <svg viewBox="0 0 360 180" class="card-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#172033"/><stop offset="100%" stop-color="#2c3d59"/>
          </linearGradient>
        </defs>
        <rect width="360" height="180" fill="url(#skyA)"/>
        <rect x="0" y="142" width="360" height="38" fill="#141923"/>
        <!-- Front-Left Stone Tower + Double Crown -->
        <rect x="44" y="24" width="24" height="118" fill="#4f5258"/>
        <line x1="56" y1="26" x2="56" y2="140" stroke="#ffc77d" stroke-width="2"/>
        <rect x="40" y="20" width="96" height="6" fill="#f4efe7"/>
        <rect x="68" y="26" width="64" height="8" fill="#6b3e1f"/>
        <!-- Main Connected White Villa Frame -->
        <rect x="68" y="34" width="248" height="108" fill="#f2ede4"/>
        <!-- 1F Left Bedroom Window + Chajja + Fin -->
        <rect x="78" y="44" width="44" height="32" fill="#2a3548" stroke="#1b1e23" stroke-width="2"/>
        <rect x="74" y="41" width="52" height="4" fill="#1b1e23"/>
        <!-- 1F Open Balcony Pergola + Glass Railing -->
        <rect x="142" y="42" width="166" height="42" fill="#1b2434"/>
        <rect x="142" y="36" width="174" height="6" fill="#f4efe7"/>
        <rect x="148" y="42" width="154" height="5" fill="#7c4722"/>
        <rect x="142" y="72" width="166" height="14" fill="#9bc6db" fill-opacity="0.34" stroke="#1b1e23" stroke-width="1.2"/>
        <!-- Extended Carport & Sitout Canopy -->
        <rect x="140" y="88" width="178" height="6" fill="#f4efe7"/>
        <rect x="142" y="94" width="172" height="3" fill="#ffca7a"/>
        <!-- GF Master Window, Teak Screen, Sitout & Carport SUV -->
        <rect x="76" y="98" width="44" height="32" fill="#2a3548" stroke="#1b1e23" stroke-width="2"/>
        <rect x="122" y="94" width="18" height="46" fill="#6b3e1f"/>
        <rect x="146" y="98" width="84" height="42" fill="#202530"/>
        <rect x="178" y="106" width="22" height="32" fill="#8b552e"/>
        <rect x="234" y="98" width="76" height="42" fill="#1c2028"/>
        <rect x="248" y="118" width="48" height="18" rx="4" fill="#141820"/>
        <!-- Front Compound Wall + Plaque "36" + Sliding Gate -->
        <rect x="24" y="132" width="130" height="14" fill="#4f5258"/>
        <rect x="154" y="128" width="18" height="18" fill="#3a3d42"/>
        <rect x="158" y="133" width="10" height="6" fill="#ffc77d"/>
        <rect x="174" y="132" width="144" height="14" fill="#6e4223" stroke="#1b1e23" stroke-width="1.2"/>
      </svg>`;
  }
  if (modelId === 'model-1') {
    return `
      <svg viewBox="0 0 360 180" class="card-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1e273d"/><stop offset="100%" stop-color="#35415e"/>
          </linearGradient>
          <linearGradient id="glow1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#f2b76b" stop-opacity="0.95"/><stop offset="100%" stop-color="#ffdba8" stop-opacity="0.5"/>
          </linearGradient>
        </defs>
        <rect width="360" height="180" fill="url(#sky1)"/>
        <rect x="0" y="142" width="360" height="38" fill="#18202c"/>
        <!-- Villa G+1 silhouette -->
        <rect x="52" y="92" width="110" height="50" fill="#e9e2d6"/>
        <rect x="162" y="88" width="128" height="54" fill="#f3ede3"/>
        <rect x="266" y="42" width="36" height="100" fill="#6f6e6a"/>
        <!-- Upper Balcony & Wood Soffit -->
        <rect x="56" y="42" width="210" height="46" fill="#ebe4d8"/>
        <rect x="64" y="48" width="140" height="8" fill="#8f5b34"/>
        <rect x="60" y="72" width="196" height="14" fill="#9bc3d9" fill-opacity="0.32" stroke="#1e2024" stroke-width="1.5"/>
        <!-- Warm LED glows -->
        <rect x="66" y="94" width="88" height="3" fill="url(#glow1)"/>
        <rect x="174" y="98" width="44" height="44" fill="#8b5933" stroke="#1e2024" stroke-width="1.5"/>
        <rect x="224" y="98" width="32" height="44" fill="#f2b76b" fill-opacity="0.35" stroke="#1e2024" stroke-width="1.5"/>
        <!-- Carport SUV -->
        <rect x="78" y="122" width="60" height="18" rx="5" fill="#232a35"/>
        <circle cx="92" cy="141" r="5" fill="#111"/><circle cx="124" cy="141" r="5" fill="#111"/>
        <!-- Compound wall & gate -->
        <rect x="24" y="132" width="312" height="14" fill="#dcd5c9" fill-opacity="0.85"/>
        <rect x="72" y="130" width="86" height="16" fill="#8f5b34" stroke="#1e2024" stroke-width="1.5"/>
      </svg>`;
  }
  if (modelId === 'model-2') {
    return `
      <svg viewBox="0 0 360 180" class="card-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky2d" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#13161e"/><stop offset="100%" stop-color="#262b38"/>
          </linearGradient>
        </defs>
        <rect width="360" height="180" fill="url(#sky2d)"/>
        <rect x="0" y="142" width="360" height="38" fill="#101218"/>
        <!-- Obsidian Dark Villa G+1 -->
        <rect x="46" y="42" width="268" height="100" fill="#2d3037"/>
        <!-- Dark Stone Towers -->
        <rect x="116" y="42" width="26" height="100" fill="#1f2024"/>
        <rect x="280" y="42" width="34" height="100" fill="#1f2024"/>
        <!-- Upper Walnut Louver Wings -->
        <rect x="52" y="46" width="58" height="36" fill="#6f3e1d"/>
        <rect x="242" y="46" width="36" height="36" fill="#6f3e1d"/>
        <!-- Balcony Glass & LED Fascia -->
        <rect x="142" y="54" width="96" height="28" fill="#f2b76b" fill-opacity="0.24" stroke="#14161a" stroke-width="1.5"/>
        <rect x="42" y="84" width="276" height="3" fill="#f2b76b"/>
        <rect x="56" y="38" width="248" height="3" fill="#f2b76b"/>
        <!-- Walnut Main Door & Living Showcase Window -->
        <rect x="150" y="96" width="40" height="44" fill="#7c4722" stroke="#f2b76b" stroke-width="1"/>
        <rect x="206" y="94" width="66" height="42" fill="#f2b76b" fill-opacity="0.22" stroke="#14161a" stroke-width="1.5"/>
        <ellipse cx="239" cy="110" rx="14" ry="5" fill="none" stroke="#ffd89c" stroke-width="1.5"/>
        <!-- Dark SUV in Carport -->
        <rect x="64" y="120" width="48" height="18" rx="4" fill="#14171d"/>
        <rect x="140" y="140" width="60" height="3" fill="#f2b76b"/>
      </svg>`;
  }
  if (modelId === 'model-5') {
    return `
      <svg viewBox="0 0 360 180" class="card-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#27242c"/><stop offset="100%" stop-color="#3e3942"/>
          </linearGradient>
        </defs>
        <rect width="360" height="180" fill="url(#sky5)"/>
        <!-- Room Interior Perspective SVG -->
        <polygon points="0,180 65,132 295,132 360,180" fill="#8b9096"/>
        <rect x="65" y="28" width="230" height="104" fill="#8a6c70"/>
        <polygon points="0,0 65,28 65,132 0,180" fill="#e6ded6"/>
        <polygon points="360,0 295,28 295,132 360,180" fill="#dcd3ca"/>
        <!-- Wash Alcove Doorway & Sink -->
        <rect x="218" y="48" width="54" height="84" fill="#6d5357"/>
        <rect x="234" y="88" width="22" height="12" rx="2" fill="#f7f5f0"/>
        <!-- Grilled Window on East Wall -->
        <rect x="306" y="46" width="38" height="62" fill="#9bd1db" fill-opacity="0.55" stroke="#fff" stroke-width="1.5"/>
        <rect x="306" y="46" width="14" height="72" fill="#2a7a8c" fill-opacity="0.82"/>
        <!-- Ceiling Fan & Tube Light -->
        <rect x="135" y="42" width="70" height="4" rx="2" fill="#fff3dc"/>
        <line x1="180" y1="0" x2="180" y2="16" stroke="#3a2419" stroke-width="3"/>
        <line x1="145" y1="16" x2="215" y2="16" stroke="#4a2e20" stroke-width="4"/>
        <!-- Color Swatches Strip (Paint Studio Indicator) -->
        <circle cx="88" cy="152" r="9" fill="#ece4dc" stroke="#fff" stroke-width="1.5"/>
        <circle cx="112" cy="152" r="9" fill="#8fa38e" stroke="#fff" stroke-width="1.5"/>
        <circle cx="136" cy="152" r="9" fill="#4e7c86" stroke="#fff" stroke-width="1.5"/>
        <circle cx="160" cy="152" r="9" fill="#8a6c70" stroke="#fff" stroke-width="1.5"/>
        <circle cx="184" cy="152" r="9" fill="#b86b52" stroke="#fff" stroke-width="1.5"/>
      </svg>`;
  }
  if (modelId === 'model-4') {
    return `
      <svg viewBox="0 0 360 180" class="card-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#192a36"/><stop offset="100%" stop-color="#2c4654"/>
          </linearGradient>
        </defs>
        <rect width="360" height="180" fill="url(#sky2)"/>
        <rect x="0" y="142" width="360" height="38" fill="#17222b"/>
        <!-- Sprawling Single Floor Pavilion -->
        <rect x="34" y="76" width="292" height="10" fill="#f4efe7"/>
        <rect x="42" y="86" width="276" height="5" fill="#8f5b34"/>
        <rect x="46" y="91" width="95" height="51" fill="#eae2d6"/>
        <!-- Central Courtyard Glass & Palm -->
        <rect x="141" y="91" width="76" height="51" fill="#7fc8d6" fill-opacity="0.28" stroke="#1e2024" stroke-width="1.5"/>
        <rect x="176" y="102" width="6" height="40" fill="#5a361b"/>
        <circle cx="179" cy="96" r="14" fill="#4f833b" fill-opacity="0.85"/>
        <rect x="217" y="91" width="98" height="51" fill="#f2ece1"/>
        <rect x="234" y="98" width="44" height="44" fill="#8b5933"/>
        <rect x="284" y="98" width="24" height="32" fill="#f2b76b" fill-opacity="0.4"/>
        <rect x="46" y="138" width="268" height="4" fill="#f2b76b" fill-opacity="0.7"/>
      </svg>`;
  }
  return `
    <svg viewBox="0 0 360 180" class="card-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1b2234"/><stop offset="100%" stop-color="#3a4966"/>
        </linearGradient>
      </defs>
      <rect width="360" height="180" fill="url(#sky3)"/>
      <rect x="0" y="142" width="360" height="38" fill="#182026"/>
      <!-- Pitched Gable Roof & Wood Soffit -->
      <polygon points="150,40 245,14 330,48 324,56 245,24 154,48" fill="#23262d"/>
      <polygon points="156,48 245,24 320,54 320,142 156,142" fill="#ece3d5"/>
      <!-- Tall Center Stone Tower -->
      <rect x="226" y="28" width="24" height="114" fill="#5e5d59"/>
      <!-- Sloped Double-Height Glass Curtain Wall + 3-Ring Chandelier -->
      <polygon points="252,32 314,56 314,140 252,140" fill="#f2b76b" fill-opacity="0.32" stroke="#1e2024" stroke-width="2"/>
      <ellipse cx="283" cy="64" rx="14" ry="4" fill="none" stroke="#ffe1ae" stroke-width="1.5"/>
      <ellipse cx="283" cy="76" rx="10" ry="3.5" fill="none" stroke="#ffe1ae" stroke-width="1.5"/>
      <!-- Iconic Curved White Balcony Ribbon -->
      <path d="M52 94 L52 54 Q52 38 72 38 L226 38 L226 48 L74 48 Q64 48 64 56 L64 84 L226 84 L226 94 Z" fill="#f4efe7"/>
      <rect x="64" y="68" width="160" height="16" fill="#9bc6db" fill-opacity="0.34" stroke="#1e2024" stroke-width="1.2"/>
      <!-- Carport + SUV + Staggered LED Steps + Bonsai -->
      <rect x="52" y="94" width="84" height="48" fill="#20242c"/>
      <rect x="66" y="118" width="52" height="20" rx="5" fill="#13161c"/>
      <rect x="148" y="96" width="38" height="40" fill="#8b5933"/>
      <rect x="190" y="96" width="28" height="42" fill="#6f4120"/>
      <rect x="144" y="136" width="48" height="3" fill="#f2b76b"/>
      <rect x="140" y="140" width="56" height="3" fill="#f2b76b"/>
      <circle cx="212" cy="118" r="11" fill="#5b7a3c"/>
    </svg>`;
}

export function mountHomePage(container, { models, onSelectModel }) {
  container.innerHTML = '';

  const page = document.createElement('div');
  page.className = 'catalog-page';
  page.innerHTML = `
    <header class="catalog-header">
      <div class="catalog-brand">
        <div class="brand-mark">3D</div>
        <div>
          <h1>ArchVista 3D Home Studio</h1>
          <p>Interactive Real-Time House Walkthroughs · Rotate, Open Doors & Walk in FPS</p>
        </div>
      </div>
      <div class="catalog-filters" id="catalog-filters">
        <button class="filter-pill active" data-filter="all">Model Catalog (${models.length})</button>
      </div>
    </header>

    <section class="catalog-hero">
      <div class="hero-copy">
        <span class="hero-eyebrow">INTERACTIVE ARCHITECTURAL 3D GALLERY</span>
        <h2>Explore Your Custom 3D House Model</h2>
        <p>Click Model 1 below to launch the interactive 3D studio. Inspect exterior Tamil Nadu sun-shading &amp; rooftop water tank, slice 2D/3D floors, switch <b>Day / Dusk / Night</b> lighting, toggle the compound wall, or climb the <b>3-step + 90° left L-staircase</b> in FPS Walkthrough mode.</p>
      </div>
      <div class="hero-badges">
        <div class="feature-chip"><span>360°</span> Orbit & Cutaway Plans</div>
        <div class="feature-chip"><span>FPS</span> WASD + Mouse Look</div>
        <div class="feature-chip"><span>E</span> Open Doors & Gates</div>
        <div class="feature-chip"><span>CGI</span> Bloom & Reflections</div>
      </div>
    </section>

    <main class="catalog-grid" id="catalog-grid"></main>
  `;
  container.appendChild(page);

  const gridEl = page.querySelector('#catalog-grid');
  let activeFilter = 'all';

  function renderCards() {
    const filtered = activeFilter === 'all' ? models : models.filter((m) => m.category === activeFilter);
    gridEl.innerHTML = '';

    filtered.forEach((model) => {
      const card = document.createElement('article');
      card.className = 'model-card';
      card.innerHTML = `
        <div class="model-thumb">
          ${getModelIllustration(model.id)}
          <span class="model-code-badge">${model.code}</span>
          <span class="model-floor-badge">${model.floorsLabel}</span>
        </div>
        <div class="model-body">
          <h3>${model.name}</h3>
          <p class="model-tagline">${model.tagline}</p>
          <div class="model-specs">
            <div class="spec-item"><span class="spec-label">Plot</span><span class="spec-val">${model.plotSize}</span></div>
            <div class="spec-item"><span class="spec-label">Built-up</span><span class="spec-val">${model.builtUp}</span></div>
            <div class="spec-item"><span class="spec-label">Layout</span><span class="spec-val">${model.bedsBaths}</span></div>
          </div>
          <ul class="model-highlights">
            ${model.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
          <button class="launch-3d-btn">Explore ${model.code} in 3D →</button>
        </div>
      `;
      card.addEventListener('click', () => onSelectModel?.(model.id));
      gridEl.appendChild(card);
    });
  }

  page.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      page.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderCards();
    });
  });

  renderCards();

  return {
    dispose() {
      page.remove();
    }
  };
}
