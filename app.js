/* ==========================================================================
   ZAKAYO RESIDENCES — Gallery, Lightbox, Drawing Set & Theme Controls
   ========================================================================== */
(function () {
  // 1. Light / Dark Theme Toggle
  const themeBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    if (themeBtn) themeBtn.textContent = t === 'dark' ? '☀ Light Mode' : '☾ Dark Mode';
    try { localStorage.setItem('zakayo-theme', t); } catch (_) {}
  }
  const saved = (() => { try { return localStorage.getItem('zakayo-theme'); } catch (_) { return null; } })();
  applyTheme(saved || 'light');
  themeBtn?.addEventListener('click', () => {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  // 2. Hero Backdrop Switcher
  const heroBg = document.getElementById('hero-bg');
  document.querySelectorAll('.hero-scene-tabs button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.hero;
      if (heroBg && src) heroBg.src = src;
      document.querySelectorAll('.hero-scene-tabs button').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  // 3. Gallery Category Filter
  const filterBtns = document.querySelectorAll('.filter-pills button');
  const cards = document.querySelectorAll('#gallery-grid .render-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      cards.forEach((c) => {
        c.style.display = (f === 'all' || c.dataset.cat === f) ? '' : 'none';
      });
    });
  });

  // 4. Full-Screen Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  const lbDl = document.getElementById('lb-dl');
  function openLB(src, cap) {
    if (!lb || !lbImg) return;
    lbImg.src = src;
    if (lbCap) lbCap.textContent = cap || '';
    if (lbDl) lbDl.href = src;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLB() {
    lb?.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const img = el.querySelector('img');
      openLB(el.dataset.full || img?.src || '', el.dataset.caption || img?.alt || '');
    });
  });
  document.getElementById('lb-close')?.addEventListener('click', closeLB);
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeLB(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLB(); });

  // 5. Scaled Vector Architectural Drawing Set (A-01 .. A-06)
  const SHEETS = [
    {
      code: 'A-01 · SCALE 1:250', label: 'A-01 Master Site Plan',
      title: 'Zakayo Residences Master Site Plan (4,772 m²)',
      desc: '16 detached 90° honed Roman travertine villas on a 52.00 × 91.77 m gated parcel, 2.25 m fluted walnut & moss privacy walls, olive-tree courtyard, and glass-front hotel rooftop pool.',
      svg: 'assets/plans/a01_master_site_plan.svg',
      specs: [['Total Plot Area', '4,772 m² (52.00 × 91.77 m)'], ['16 Travertine Villas', '16 × 160 m² (17.65 × 8.625 m)'], ['Hotel Rooftop Pool', '9.80 × 5.40 m Glass-Front + Jacuzzi'], ['Landscape & Parking', 'Olive Gardens · 38 Parking Spaces']],
    },
    {
      code: 'A-02 · SCALE 1:50', label: 'A-02 Villa Ground Floor',
      title: 'Villa Ground Floor, Portal Entrance & Private Garden',
      desc: '4-step illuminated travertine stairs, double-height 7.20 m entrance portal, integrated carport, 6.05 m dark-bronze sliding glass, covered outdoor dining veranda, 1.60 × 6.60 m waterfall plunge pool, and 2.25 m privacy wall.',
      svg: 'assets/plans/a02_villa_ground_floor.svg',
      specs: [['Entrance Portal', 'H = 7.20 m Honed Travertine'], ['Panoramic Living', '39.2 m² + 6.05 m Sliding Glass'], ['Private Plunge Pool', '1.60 × 6.60 m + Stone Waterfall'], ['Courtyard Boundary', '2.25 m Fluted Walnut & Moss Wall']],
    },
    {
      code: 'A-03 · SCALE 1:50', label: 'A-03 Villa First Floor',
      title: 'Villa First Floor (90° Travertine & Corner Bronze Glazing)',
      desc: 'Crisp 90° vein-cut honed Roman travertine 14.00 × 7.07 m upper volume, double-height entry gallery void, 90° corner wrap-around dark-bronze panoramic glazing, and 6.05 m master suite windows.',
      svg: 'assets/plans/a03_villa_first_floor.svg',
      specs: [['Master Suite', '35.2 m² + Walk-In Closet & Bath'], ['Front Corner Suite', '23.8 m² + 90° Corner Glazing'], ['Bedroom 3', '19.4 m² + Atrium Gallery Void'], ['Balconies', 'Frameless Tempered Glass']],
    },
    {
      code: 'A-04 · SCALE 1:50', label: 'A-04 Villa Roof Terrace',
      title: 'Villa Roof Terrace, Concealed Solar, Jacuzzi & Teak Pergola',
      desc: 'Front +7.20 m portal cap and solar array concealed behind travertine parapets; rear 47.0 m² oiled teak sky lounge, travertine jacuzzi, and 9-beam teak slatted pergola.',
      svg: 'assets/plans/a04_villa_roof_terrace.svg',
      specs: [['Front Utility Zone', 'Concealed Solar behind Parapet'], ['Rear Sky Deck', '47.0 m² Oiled Teak + Jacuzzi'], ['Overhead Shading', '9-Beam Natural Teak Pergola'], ['Balustrades', 'Frameless Tempered Glass']],
    },
    {
      code: 'A-05 · SCALE 1:100', label: 'A-05 Hotel & Rooftop Pool',
      title: 'North Hotel Block & Glass-Front Rooftop Pool + Jacuzzi',
      desc: 'South cantilever edge transparent glass-front infinity pool (9.80 × 5.40 m), adjacent east white square jacuzzi, 6 sun loungers + 3 parasols + Sky Bar behind the pool, and 2 symmetrical teak-pergola penthouses.',
      svg: 'assets/plans/a05_hotel_rooftop_pool_plan.svg',
      specs: [['Glass-Front Pool', '9.80 × 5.40 m (South Edge)'], ['Rooftop Jacuzzi', '2.27 × 2.35 m White Square Tub'], ['Sun Deck Layout', '6 Loungers + 3 Parasols + Sky Bar'], ['2 Penthouses', '2 × 80 m² + 9-Beam Teak Pergolas']],
    },
    {
      code: 'A-06 · SCALE 1:100', label: 'A-06 Section & Privacy',
      title: 'Longitudinal Section (A–A) & Sightline Privacy Analysis',
      desc: 'Architectural elevation levels (±0.00 / +3.35 / +6.65 / +7.20 m) demonstrating that a 1.70 m pedestrian walking along the communal garden path has 0% visibility into the private villa backyard behind the 2.25 m wall.',
      svg: 'assets/plans/a06_privacy_section.svg',
      specs: [['Elevation Levels', '±0.00 / +3.35 / +6.65 / +7.20 m'], ['Pedestrian Eye Level', '+1.70 m (Communal Garden Path)'], ['Privacy Wall Height', '+2.25 m Opaque Fluted + Moss'], ['Backyard Visibility', '0% (Complete Visual Privacy)']],
    },
  ];

  const cadTabs = document.getElementById('cad-tabs');
  const cadImg = document.getElementById('cad-img');
  const cadCode = document.getElementById('cad-code');
  const cadTitle = document.getElementById('cad-title');
  const cadDesc = document.getElementById('cad-desc');
  const cadSpecs = document.getElementById('cad-specs');
  const cadDl = document.getElementById('cad-dl');

  function selectSheet(i) {
    const s = SHEETS[i];
    if (cadImg) { cadImg.src = s.svg; cadImg.alt = s.title; }
    if (cadCode) cadCode.textContent = s.code;
    if (cadTitle) cadTitle.textContent = s.title;
    if (cadDesc) cadDesc.textContent = s.desc;
    if (cadSpecs) cadSpecs.innerHTML = s.specs.map(([k, v]) => `<div class="spec-row"><span>${k}</span><strong>${v}</strong></div>`).join('');
    if (cadDl) cadDl.href = s.svg;
    cadTabs?.querySelectorAll('button').forEach((b, idx) => b.classList.toggle('active', idx === i));
  }

  if (cadTabs) {
    cadTabs.innerHTML = SHEETS.map((s, i) => `<button type="button" class="${i === 0 ? 'active' : ''}">${s.label}</button>`).join('');
    cadTabs.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) selectSheet(Array.from(cadTabs.children).indexOf(b));
    });
    selectSheet(0);
  }
  cadImg?.addEventListener('click', () => openLB(cadImg.src, cadTitle?.textContent || ''));
})();
