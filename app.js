/* ==========================================================================
   ZAKAYO RESIDENCES — Galeri, 4K Lightbox, CAD Pafta Çekmecesi & Tema Kontrolü
   ========================================================================== */
(function () {
  // 1. Açık / Koyu Tema Geçişi
  const themeBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    if (themeBtn) themeBtn.textContent = t === 'dark' ? '☀ Açık Tema' : '☾ Koyu Tema';
    try { localStorage.setItem('zakayo-theme', t); } catch (_) {}
  }
  const saved = (() => { try { return localStorage.getItem('zakayo-theme'); } catch (_) { return null; } })();
  applyTheme(saved || 'light');
  themeBtn?.addEventListener('click', () => {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  // 2. Hero Arka Plan Sahne Seçici
  const heroBg = document.getElementById('hero-bg');
  document.querySelectorAll('.hero-scene-tabs button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.hero;
      if (heroBg && src) heroBg.src = src;
      document.querySelectorAll('.hero-scene-tabs button').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  // 3. 4K Galeri Kategori Filtresi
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

  // 4. 4K Ultra-HD Tam Ekran Lightbox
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

  // 5. Blender 5.3 OptiX 4K vs. Yapay Zeka Real-ESRGAN 4K Sürgüsü
  const stage = document.getElementById('compare-stage');
  const afterEl = document.getElementById('compare-after');
  const lineEl = document.getElementById('compare-line');
  const knobEl = document.getElementById('compare-knob');
  const selEl = document.getElementById('compare-select');

  function setSplit(pct) {
    const p = Math.max(4, Math.min(96, pct));
    if (afterEl) afterEl.style.clipPath = `inset(0 ${(100 - p).toFixed(2)}% 0 0)`;
    if (lineEl) lineEl.style.left = p + '%';
    if (knobEl) knobEl.style.left = p + '%';
  }
  if (stage) {
    let drag = false;
    const mv = (cx) => {
      const r = stage.getBoundingClientRect();
      setSplit(((cx - r.left) / r.width) * 100);
    };
    stage.addEventListener('pointerdown', (e) => { drag = true; mv(e.clientX); stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', (e) => { if (drag) mv(e.clientX); });
    stage.addEventListener('pointerup', () => { drag = false; });
    setSplit(54);
  }
  selEl?.addEventListener('change', () => {
    const base = selEl.value;
    const bImg = document.getElementById('compare-before-img');
    const aImg = document.getElementById('compare-after-img');
    if (bImg) bImg.src = `assets/blender_4k/${base}_4K.jpg`;
    if (aImg) aImg.src = `assets/renders_4k/${base}_4K.jpg`;
  });

  // 6. A-01 .. A-06 Ölçekli SVG Mimari Pafta Seçici
  const SHEETS = [
    {
      code: 'A-01 · ÖLÇEK 1:250', label: 'A-01 Vaziyet Planı',
      title: 'Zakayo Residences Genel Vaziyet Planı (4.772 m²)',
      desc: '52,00×91,77 m parsel üzerinde 16 honlu Roma traverteni & 2700K LED portallı müstakil villa, 2,25 m mahremiyet duvarları, zeytin ağaçlı ortak bahçe ve cam ön kenarlı otel çatı havuzu.',
      svg: 'assets/plans/01_vaziyet_plani.svg',
      specs: [['Toplam Arsa', '4.772 m² (52,00 × 91,77 m)'], ['16 Traverten Villa', '16 × 160 m² (17,65 × 8,625 m)'], ['Otel Çatı Havuzu', '9,80 × 5,40 m Cam Önlü + Jakuzi'], ['Peyzaj & Otopark', '%100 Zeytin (0 Palmiye) · 38 Araç']],
    },
    {
      code: 'A-02 · ÖLÇEK 1:50', label: 'A-02 Villa Zemin Kat',
      title: 'Villa_160 Zemin Kat, LED Portal Giriş & Mahrem Bahçe',
      desc: 'LED aydınlatmalı 4 basamaklı traverten merdiven, iki katlı 2700K LED giriş portali, SUV otoparkı, 6,05 m koyu bronz sürme camlar, BBQ veranda, 1,6×6,6 m şelaleli özel havuz ve 2,25 m mahremiyet duvarı.',
      svg: 'assets/plans/02_villa_zemin_kat.svg',
      specs: [['Giriş Portali', 'H = 7,20 m + 2700K Gömme LED'], ['Panoramik Salon', '39,2 m² + 6,05 m Sürme Cam'], ['Özel Şelaleli Havuz', '1,60 × 6,60 m + Traverten Şelale'], ['Mahremiyet Sınırı', '2,25 m Çıtalı Ceviz + Yosun + LED']],
    },
    {
      code: 'A-03 · ÖLÇEK 1:50', label: 'A-03 Villa 1. Kat',
      title: 'Villa_160 1. Kat (90° Honlu Traverten & Köşe Bronz Cam)',
      desc: 'Keskin 90° honlu damarlı Roma traverteni 14,00×7,07 m üst kütle, iki katlı giriş galeri boşluğu, ön köşede 90° dönüşlü koyu bronz panoramik cam ve arkada 6,05 m ebeveyn süiti camı.',
      svg: 'assets/plans/03_villa_birinci_kat.svg',
      specs: [['Ebeveyn Süiti', '35,2 m² + Giyinme & Banyo'], ['Ön Köşe Süit', '23,8 m² + 90° Köşe Dönüşlü Cam'], ['Yatak Odası 3', '19,4 m² + Galeri Boşluğu'], ['Saçak Aydınlatma', 'Kesintisiz 2700K Lineer LED']],
    },
    {
      code: 'A-04 · ÖLÇEK 1:50', label: 'A-04 Villa Çatı Terası',
      title: 'Villa_160 Çatı Terası, Gizli Solar, Jakuzi & Tik Pergola',
      desc: 'Ön cephede +7,20 m portal kulesi ve traverten parapet arkasında gizli güneş panelleri; arkada 47 m² tik teras, traverten jakuzi ve 9 kirişli tik pergola.',
      svg: 'assets/plans/04_villa_cati_terasi.svg',
      specs: [['Ön Teknik Bölge', 'Parapet Arkası Gizli Solar'], ['Arka Çatı Terası', '47,0 m² Tik Güverte + Jakuzi'], ['Üst Örtü', '9 Kirişli Doğal Tik Pergola'], ['Korkuluk', 'Çerçevesiz Temperli Cam']],
    },
    {
      code: 'A-05 · ÖLÇEK 1:100', label: 'A-05 Otel & Çatı Havuzu',
      title: 'Kuzey Otel Bloğu & Cam Ön Kenarlı Çatı Havuzu + Jakuzi',
      desc: 'Güney konsol kenarında şeffaf cam ön duvarlı sonsuzluk havuzu (9,8×5,4 m), doğu bitişiğinde kare beyaz jakuzi, havuz arkasında 6 şezlong + 3 şemsiye ve 2 tik pergolalı penthouse.',
      svg: 'assets/plans/05_daire_kat_plani.svg',
      specs: [['Cam Önlü Çatı Havuzu', '9,80 × 5,40 m (Güney Kenar)'], ['Çatı Jakuzisi', '2,27 × 2,35 m Kare Beyaz Jakuzi'], ['Güneşlenme Terası', '6 Şezlong + 3 Şemsiye + Sky Bar'], ['2 Penthouse', '2 × 80 m² + 9 Kiriş Tik Pergola']],
    },
    {
      code: 'A-06 · ÖLÇEK 1:100', label: 'A-06 Kesit & Mahremiyet',
      title: 'Boyuna Mimari Kesit (A–A) & %0 Arka Bahçe Görüş Kanıtı',
      desc: 'Ortak bahçe yürüyüş yolundaki 1,70 m göz hizalı yayanın 2,25 m çıtalı ceviz + yosun + LED mahremiyet duvarı sayesinde villa arka bahçesini %0 gördüğünü doğrulayan kesit.',
      svg: 'assets/plans/06_mimari_kesit_cephe.svg',
      specs: [['Kat Kotları', '±0,00 / +3,35 / +6,65 / +7,20 m'], ['Yaya Göz Kotu', '+1,70 m (Zeytin Bahçesi Yolu)'], ['Duvar Yüksekliği', '+2,25 m Opak Çıtalı + Yosun'], ['Arka Bahçe Görüşü', '%0 (Tam Mahremiyet)']],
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
