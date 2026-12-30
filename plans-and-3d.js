/* ==========================================================================
   ZAKAYO RESIDENCES — 2B Ölçekli Vektörel Planlar, Alan Grafiği & 3B WebGL Model
   Orijinal Bali–Ibiza HTML yapısının Zakayo Residences (Honlu Roma Traverteni +
   2700K LED Portal Villalar + Cam Önlü Otel Çatı Havuzu + Sıfır Palmiye) sürümü
   ========================================================================== */
(function () {
  const W = 52, L = 91.77, P = 8.625, Y0 = 9.2, PW = 8.625;
  const frame = (o, i, z0, z1, m) => [
    [o[0], o[1], z0, o[2], i[1], z1, m],
    [o[0], i[3], z0, o[2], o[3], z1, m],
    [o[0], i[1], z0, i[0], i[3], z1, m],
    [i[2], i[1], z0, o[2], i[3], z1, m],
  ];

  const COL = {
    render: '#f6f3ec', travertine: '#dfd1b8', timber: '#8a552c', deck: '#a67648',
    stone: '#e5dac5', coping: '#ede5d4', water: '#29b3cc', sea: '#1c6d96',
    glass: '#23201c', grass: '#4f7b38', soil: '#8f7d60', road: '#76736d',
    line: '#f7f5ef', hedge: '#2e6325', tree: '#5e7a42', trunk: '#73573d',
    agave: '#44786b', cushion: '#f2ece1', rattan: '#e6dbc6', solar: '#1f2f4d',
    rail: '#8cd6e6', car: '#2c3036', pad: '#bfb7a8', lamp: '#ffd07a', darkframe: '#1f1a16',
  };

  // ---------------- 1. Masterplan Site Geometry ----------------
  const SITE = [
    [-110, -80, -0.35, W + 110, 195, -0.05, 'grass'],
    [-260, 195, -1.5, W + 260, 480, -0.25, 'sea'],
    [-90, -14, -0.03, W + 90, -2.0, 0.01, 'road'],
    [0, 0, -0.3, W, L, 0, 'soil'],
    [0, 0, 0, 0.2, L, 2, 'render'], [W - 0.2, 0, 0, W, L, 2, 'render'], [0.2, L - 0.2, 0, W - 0.2, L, 2, 'render'],
    [0.2, 0, 0, 23.5, 0.2, 1, 'travertine'], [28.5, 0, 0, W - 0.2, 0.2, 1, 'travertine'],
    [0.2, 0.05, 1, 23.5, 0.15, 1.8, 'timber'], [28.5, 0.05, 1, W - 0.2, 0.15, 1.8, 'timber'],
    [23.5, 0.2, 0, 28.5, 5.2, 0.03, 'road'],
    [25.3, 1.2, 0.03, 26.7, 3.8, 2.85, 'travertine'], [25.05, 0.95, 2.85, 26.95, 4.05, 3.08, 'travertine'],
    [25.1, 1.0, 2.82, 26.9, 4.0, 2.85, 'lamp'],
    [23.6, 4.3, 0.9, 25.3, 4.4, 1, 'line'], [26.7, 4.3, 0.9, 28.4, 4.4, 1, 'line'],
    [0.2, 5.2, 0, W - 0.2, 9.2, 0.03, 'road'],
    [0.2, 9.2, 0, 3.4, L - 0.2, 0.03, 'road'], [W - 3.4, 9.2, 0, W - 0.2, L - 0.2, 0.03, 'road'],
    [5, 0.2, 0, 21, 5.2, 0.03, 'road'], [31, 0.2, 0, 47, 5.2, 0.03, 'road'],
    [3.4, 79.2, 0, 8.2, 91.2, 0.03, 'road'], [W - 8.2, 79.2, 0, W - 3.4, 91.2, 0.03, 'road'],
    [0.2, 0.2, 0, 5, 5.2, 0.05, 'grass'], [21, 0.2, 0, 23.5, 5.2, 0.05, 'grass'],
    [28.5, 0.2, 0, 31, 5.2, 0.05, 'grass'], [47, 0.2, 0, W - 0.2, 5.2, 0.05, 'grass'],
    [0.2, 5, 0, 5, 5.2, 0.35, 'travertine'], [21, 5, 0, 23.5, 5.2, 0.35, 'travertine'],
    [28.5, 5, 0, 31, 5.2, 0.35, 'travertine'], [47, 5, 0, W - 0.2, 5.2, 0.35, 'travertine'],
    [21.05, 9.2, 0, 22.25, 78.2, 0.05, 'stone'], [29.75, 9.2, 0, 30.95, 78.2, 0.05, 'stone'],
    [22.25, 9.2, 0, 29.75, 45, 0.03, 'grass'],
    [27.6, 20.5, 0.03, 28.1, 22.1, 0.45, 'timber'], [22.6, 31, 0.03, 23.1, 32.6, 0.45, 'timber'], [28.4, 40, 0.03, 28.9, 41.6, 0.45, 'timber'],
    [23.25, 48, 0, 28.75, 73, 0.06, 'water'],
    ...frame([23, 47.75, 29, 73.25], [23.25, 48, 28.75, 73], 0, 0.12, 'coping'),
    ...frame([22.25, 45, 29.75, 76.2], [23, 47.75, 29, 73.25], 0, 0.09, 'deck'),
    [24.2, 76.2, 0, 27.8, 80.2, 0.16, 'stone'],
    [8.4, 77.2, 0, 24.0, 78.3, 0.45, 'hedge'], [28.0, 77.2, 0, 43.6, 78.3, 0.45, 'hedge'],
    [8.4, 78.35, 0, 24.0, 79.45, 0.82, 'hedge'], [28.0, 78.35, 0, 43.6, 79.45, 0.82, 'hedge'],
    [8.2, 90.8, 0, W - 8.2, L - 0.2, 0.03, 'grass'],
  ];
  for (let s = 0; s < 32; s++) {
    const t = (s + 0.5) / 32;
    const yy0 = 9.2 + (s / 32) * 35.8, yy1 = 9.2 + ((s + 1) / 32) * 35.8 + 0.12;
    const cx = 26 - 1.65 * Math.sin(t * Math.PI * 2 * 1.15);
    SITE.push([cx - 0.65, yy0, 0.03, cx + 0.65, yy1, 0.065, 'stone']);
  }
  for (let i = 0; i < 7; i++) SITE.push([5.2 + i * 2.6, 0.6, 0.03, 5.3 + i * 2.6, 5, 0.035, 'line'], [31.2 + i * 2.6, 0.6, 0.03, 31.3 + i * 2.6, 5, 0.035, 'line']);
  for (let i = 0; i < 6; i++) { const y = 79.2 + i * 2.4; SITE.push([3.6, y, 0.03, 8, y + 0.1, 0.035, 'line'], [W - 8, y, 0.03, W - 3.6, y + 0.1, 0.035, 'line']); }

  // ---------------- 2. Honed Roman Travertine + 2700K LED Portal Villa_160 ----------------
  const VILLA = [
    [0.0, 0.85, 0.0, 2.35, 3.65, 0.05, 'pad'],
    [0.0, 0.80, 0.04, 2.35, 0.85, 0.06, 'lamp'],
    [0.25, 1.15, 0.22, 2.15, 3.35, 0.90, 'car'], [0.38, 1.50, 0.90, 2.02, 3.00, 1.40, 'glass'],
    [0.10, 0.78, 0.0, 0.45, 1.12, 3.05, 'travertine'],
    [0.18, 0.90, 2.98, 2.32, 3.65, 3.05, 'timber'],
    [0.20, 3.75, 0.00, 2.35, 7.35, 0.08, 'stone'],
    [0.58, 3.75, 0.08, 2.35, 7.35, 0.16, 'stone'],
    [0.96, 3.75, 0.16, 2.35, 7.35, 0.23, 'stone'],
    [1.34, 3.75, 0.23, 2.35, 7.35, 0.30, 'stone'],
    [0.56, 3.80, 0.13, 0.60, 7.30, 0.15, 'lamp'],
    [0.94, 3.80, 0.20, 0.98, 7.30, 0.22, 'lamp'],
    [0.12, 7.35, 0.00, 1.95, 8.20, 0.46, 'travertine'],
    [0.22, 7.45, 0.46, 1.85, 8.10, 0.90, 'agave'],
    [1.45, 4.55, 0.30, 2.45, 5.15, 7.20, 'travertine'],
    [1.45, 7.25, 0.30, 2.45, 7.85, 7.20, 'travertine'],
    [1.45, 4.55, 6.55, 2.45, 7.85, 7.20, 'travertine'],
    [1.60, 5.14, 0.32, 1.68, 5.19, 6.54, 'lamp'],
    [1.60, 7.21, 0.32, 1.68, 7.26, 6.54, 'lamp'],
    [1.60, 5.15, 6.50, 1.68, 7.25, 6.55, 'lamp'],
    [1.68, 5.15, 6.45, 2.38, 7.25, 6.55, 'timber'],
    [2.26, 5.15, 3.02, 2.40, 7.25, 3.36, 'darkframe'],
    [2.30, 5.22, 0.30, 2.38, 6.18, 3.02, 'timber'],
    [2.30, 6.18, 0.30, 2.38, 7.22, 3.02, 'glass'],
    [2.30, 5.18, 3.36, 2.38, 7.22, 6.45, 'glass'],
    [2.35, 0.85, 0.00, 11.75, 7.85, 3.05, 'travertine'],
    [0.10, 0.78, 3.05, 14.10, 7.85, 3.35, 'travertine'],
    [0.12, 0.80, 3.00, 14.08, 4.55, 3.05, 'darkframe'],
    [0.42, 0.85, 3.35, 13.95, 7.80, 6.18, 'travertine'],
    [0.10, 0.78, 6.18, 14.15, 7.85, 6.65, 'travertine'],
    [0.15, 0.88, 6.14, 0.22, 4.55, 6.18, 'lamp'],
    [14.03, 0.88, 6.14, 14.10, 7.75, 6.18, 'lamp'],
    [11.75, 0.90, 2.98, 14.05, 7.75, 3.05, 'timber'],
    [2.31, 1.10, 0.30, 2.39, 4.45, 3.00, 'glass'],
    [0.38, 0.90, 3.35, 0.46, 4.48, 6.16, 'glass'],
    [0.44, 0.82, 3.35, 3.60, 0.90, 6.16, 'glass'],
    [0.36, 0.84, 3.35, 0.48, 0.94, 6.18, 'darkframe'],
    [0.14, 0.88, 3.35, 0.19, 4.52, 4.32, 'rail'],
    [3.40, 0.82, 0.30, 5.20, 0.90, 6.16, 'glass'],
    [7.10, 0.82, 0.30, 10.90, 0.90, 3.00, 'glass'],
    [7.10, 0.82, 3.35, 12.60, 0.90, 6.16, 'glass'],
    [5.60, 7.76, 0.30, 11.10, 7.86, 3.00, 'glass'],
    [5.60, 7.76, 3.35, 12.80, 7.86, 6.16, 'glass'],
    [11.71, 1.30, 0.30, 11.79, 7.35, 3.00, 'glass'],
    [13.90, 1.30, 3.35, 13.98, 7.35, 6.16, 'glass'],
    [14.05, 0.90, 3.35, 14.10, 7.75, 4.32, 'rail'],
    [0.10, 0.78, 6.65, 7.20, 0.96, 7.25, 'travertine'],
    [0.10, 0.78, 6.65, 0.28, 4.55, 7.25, 'travertine'],
    [2.45, 7.66, 6.65, 7.20, 7.85, 7.25, 'travertine'],
    [0.45, 1.25, 6.68, 2.75, 7.15, 6.79, 'solar'],
    [3.20, 1.05, 6.68, 5.80, 2.95, 8.75, 'travertine'],
    [7.20, 0.92, 6.65, 14.02, 7.72, 6.73, 'deck'],
    [7.20, 0.82, 6.68, 14.08, 0.87, 7.65, 'rail'],
    [7.20, 7.76, 6.68, 14.08, 7.81, 7.65, 'rail'],
    [14.04, 0.87, 6.68, 14.09, 7.76, 7.65, 'rail'],
    [11.65, 5.25, 6.73, 13.75, 7.35, 7.28, 'travertine'],
    [11.83, 5.43, 7.24, 13.57, 7.17, 7.29, 'water'],
    [7.45, 1.20, 6.73, 7.58, 1.33, 8.85, 'timber'], [11.10, 1.20, 6.73, 11.23, 1.33, 8.85, 'timber'],
    [7.45, 4.85, 6.73, 7.58, 4.98, 8.85, 'timber'], [11.10, 4.85, 6.73, 11.23, 4.98, 8.85, 'timber'],
    [7.40, 1.15, 8.82, 11.20, 1.28, 8.96, 'timber'], [7.40, 4.82, 8.82, 11.20, 4.95, 8.96, 'timber'],
    [7.80, 1.60, 6.73, 10.20, 3.60, 7.12, 'cushion'],
    [11.75, 0.85, 0.0, 14.05, 7.85, 0.25, 'stone'],
    [11.85, 0.88, 0.25, 14.00, 1.02, 2.98, 'timber'],
    [11.92, 1.40, 0.25, 12.72, 3.65, 0.68, 'cushion'],
    [12.40, 4.30, 0.25, 13.58, 6.05, 0.96, 'deck'],
    [11.85, 7.12, 0.25, 13.95, 7.75, 1.15, 'travertine'],
    [13.10, 7.05, 1.15, 13.95, 7.75, 2.75, 'travertine'],
    [14.05, 0.40, 0.0, 15.45, 8.225, 0.03, 'grass'],
    [2.35, 0.0, 0.0, 14.05, 0.85, 0.03, 'grass'],
    [15.65, 1.00, 0.0, 17.25, 7.60, 0.09, 'water'],
    ...frame([15.45, 0.80, 17.42, 7.80], [15.65, 1.00, 17.25, 7.60], 0.0, 0.13, 'coping'),
    [15.45, 0.40, 0.0, 17.42, 0.80, 1.60, 'travertine'],
    [16.02, 0.80, 0.09, 16.88, 0.86, 1.28, 'water'],
    [15.60, 0.80, 1.38, 17.28, 0.84, 1.42, 'lamp'],
    [0.00, 8.225, 0.0, 17.55, 8.625, 2.25, 'hedge'],
    [14.05, 0.00, 0.0, 17.55, 0.40, 2.25, 'hedge'],
    [17.44, 0.00, 0.0, 17.61, 8.625, 2.25, 'timber'],
    [17.41, 2.75, 0.48, 17.63, 3.55, 2.23, 'hedge'],
    [17.41, 5.55, 0.48, 17.63, 6.35, 2.23, 'hedge'],
    [17.60, 1.53, 0.65, 17.64, 1.58, 1.65, 'lamp'],
    [17.60, 2.23, 1.05, 17.64, 2.28, 2.05, 'lamp'],
    [17.60, 4.13, 0.85, 17.64, 4.18, 1.95, 'lamp'],
    [17.60, 6.93, 0.95, 17.64, 6.98, 2.02, 'lamp'],
    [17.60, 7.73, 0.65, 17.64, 7.78, 1.68, 'lamp'],
    [17.58, 1.22, 0.0, 17.96, 8.52, 0.50, 'timber'],
    [17.64, 1.40, 0.50, 17.92, 8.35, 1.05, 'agave'],
  ];
  for (let si = 0; si < 9; si++) VILLA.push([7.55 + si * 0.43, 1.20, 8.85, 7.65 + si * 0.43, 4.90, 8.97, 'timber']);
  for (let i = 0; i < 6; i++) VILLA.push([14.52, 1.05 + i * 1.20, 0.03, 15.22, 1.73 + i * 1.20, 0.068, 'coping']);
  for (let i = 0; i < 9; i++) VILLA.push([2.65 + i * 1.20, 0.16, 0.03, 3.15 + i * 1.20, 0.58, 0.065, 'stone']);

  // ---------------- 3. North Hotel & Glass-Front Rooftop Pool + Jacuzzi ----------------
  const APT = [];
  {
    APT.push(
      [8.2, 80.55, 0, 43.8, 90.5, 10.4, 'render'],
      [8.2, 80.0, 0, 8.65, 90.8, 10.4, 'render'],
      [43.35, 80.0, 0, 43.8, 90.8, 10.4, 'render'],
      [23.6, 79.0, 3.5, 28.4, 80.5, 3.75, 'render'],
      [8.0, 78.35, 10.4, 44.0, 90.9, 10.65, 'render'],
      [8.0, 90.72, 10.65, 44.0, 90.9, 11.55, 'render'],
      [17.55, 79.85, 0, 20.25, 80.55, 10.4, 'travertine'],
      [31.75, 79.85, 0, 34.45, 80.55, 10.4, 'travertine'],
      [18.80, 78.40, 10.65, 33.20, 90.70, 10.72, 'deck'],
      [20.35, 78.12, 10.65, 30.35, 78.26, 11.42, 'rail'],
      [20.15, 78.15, 10.72, 20.45, 83.85, 11.38, 'coping'],
      [20.15, 83.60, 10.72, 30.45, 83.88, 11.38, 'coping'],
      [30.25, 78.15, 10.72, 30.48, 83.85, 11.38, 'coping'],
      [20.45, 78.26, 10.72, 30.25, 83.60, 11.32, 'water'],
      [30.48, 80.30, 10.72, 32.75, 82.65, 11.55, 'render'],
      [30.68, 80.50, 11.46, 32.55, 82.45, 11.56, 'water'],
      [15.20, 78.38, 10.65, 20.15, 79.18, 11.12, 'render'],
      [15.28, 78.45, 11.12, 20.07, 79.10, 11.48, 'hedge'],
      [30.48, 78.38, 10.65, 36.80, 79.18, 11.12, 'render'],
      [30.56, 78.45, 11.12, 36.72, 79.10, 11.48, 'hedge'],
      [18.90, 80.00, 10.72, 20.00, 82.20, 11.12, 'cushion'],
      [32.95, 80.20, 10.72, 34.35, 82.40, 11.12, 'cushion'],
      [29.20, 88.60, 10.72, 32.90, 89.40, 11.80, 'timber']
    );
    for (const [wx0, wx1, wy0] of [[8.0, 17.55, 78.35], [20.25, 31.75, 78.15], [34.45, 44.0, 78.35]]) {
      for (const fz of [3.65, 6.95]) {
        APT.push(
          [wx0, wy0, fz, wx1, 80.3, fz + 0.3, 'render'],
          [wx0, wy0, fz + 0.3, wx1, wy0 + 0.05, fz + 1.25, 'rail'],
          [wx0 + 0.45, 80.18, fz + 0.3, wx1 - 0.45, 80.24, fz + 3.1, 'glass']
        );
      }
      APT.push([wx0 - 0.1, wy0 - 0.1, 10.2, wx1 + 0.1, 80.55, 10.65, 'render']);
    }
    for (const [a, b] of [[8.7, 17.4], [20.4, 24.1], [24.3, 27.7], [27.9, 31.6], [34.6, 43.3]]) {
      APT.push([a, 80.12, 0.15, b, 80.18, 3.45, 'glass']);
    }
    for (const sgn of [-1, 1]) {
      const pm = (d) => 26.0 + sgn * d;
      const sb = (d0, d1, y0, y1, z0, z1, m) => APT.push([Math.min(pm(d0), pm(d1)), y0, z0, Math.max(pm(d0), pm(d1)), y1, z1, m]);
      sb(8.15, 11.20, 80.30, 90.60, 10.65, 13.55, 'render');
      sb(11.20, 15.70, 83.10, 90.60, 10.65, 13.55, 'render');
      sb(8.05, 15.80, 80.15, 90.70, 13.40, 13.62, 'render');
      sb(9.25, 10.05, 84.00, 84.80, 13.62, 14.42, 'render');
      sb(7.15, 8.15, 82.00, 90.50, 10.65, 12.90, 'render');
      sb(8.55, 11.00, 80.26, 80.32, 10.75, 13.10, 'glass');
      sb(11.55, 15.35, 83.06, 83.12, 10.75, 13.15, 'glass');
      sb(11.30, 15.65, 78.65, 78.80, 13.22, 13.38, 'timber');
      sb(11.30, 11.44, 78.65, 78.79, 10.65, 13.25, 'timber');
      sb(15.51, 15.65, 78.65, 78.79, 10.65, 13.25, 'timber');
      for (let si = 0; si < 9; si++) sb(11.48 + si * 0.50, 11.60 + si * 0.50, 78.65, 83.10, 13.35, 13.48, 'timber');
      sb(11.20, 15.70, 78.38, 78.44, 10.65, 11.65, 'rail');
      sb(12.00, 14.80, 79.60, 81.60, 10.68, 11.10, 'cushion');
    }
  }

  const VT = [];
  for (const side of [0, 1]) for (let k = 0; k < 8; k++) VT.push({ sx: side ? -1 : 1, tx: side ? W - 3.4 : 3.4, sy: 1, ty: Y0 + k * P });

  // STRICTLY ZERO PALM TREES — Mediterranean Olive Trees Only
  const TREES = [
    [23.4, 12.5, 1], [28.5, 14, 0.9], [28.4, 23.8, 1.08], [23, 31.5, 1],
    [28.6, 32.2, 0.92], [23.3, 41.8, 0.96], [23.1, 19.2, 0.95], [28.5, 38.4, 0.94],
    [22.6, 76.8, 0.92], [29.4, 76.8, 0.92], [2.6, 2.6, 1], [49.4, 2.6, 1],
    [22.2, 2.6, 0.85], [29.8, 2.6, 0.85], [5.9, 91.0, 0.85], [46.1, 91.0, 0.85],
  ];
  const CONTEXT_TREES = [];
  for (let py = 4; py < 95; py += 14) CONTEXT_TREES.push([-8, py, 1.2], [W + 8, py, 1.2]);

  const LOUNGERS = [], UMBRELLAS = [];
  for (const x of [23.3, 24.4, 25.5, 26.6, 27.7]) LOUNGERS.push([x, 45.5], [x, 74.0]);
  for (const y of [50, 55.5, 61, 66.5]) LOUNGERS.push([22.28, y], [29.02, y]);
  for (const x of [23.9, 26, 28.1]) UMBRELLAS.push([x, 45.9, 0.09], [x, 75.3, 0.09]);
  for (const rx of [21.9, 25.3, 28.7]) UMBRELLAS.push([rx, 87.1, 10.72]);

  // ---------------- 4. Programmatic 2D Vector SVG Plans (Original HTML architecture upgraded to v8) ----------------
  const NS = 'http://www.w3.org/2000/svg';
  function el(svg, tag, a) {
    const e = document.createElementNS(NS, tag);
    let st = '';
    for (const k in a) {
      const v = String(a[k]);
      if ((k === 'fill' || k === 'stroke') && v.startsWith('var(')) st += `${k}:${v};`;
      else e.setAttribute(k, v);
    }
    if (st) e.setAttribute('style', st);
    svg.appendChild(e);
    return e;
  }
  function txt(svg, x, y, s, size, a = {}) {
    const t = el(svg, 'text', { x, y, 'font-size': size, 'text-anchor': 'middle', 'dominant-baseline': 'middle', fill: 'currentColor', ...a });
    t.textContent = s;
    return t;
  }
  function rect(svg, x0, y0, x1, y1, fill, a = {}) {
    return el(svg, 'rect', { x: Math.min(x0, x1), y: Math.min(y0, y1), width: Math.abs(x1 - x0), height: Math.abs(y1 - y0), fill, ...a });
  }
  function scalebar(svg, x, y, len, size) {
    rect(svg, x, y, x + len, y + size * 0.25, 'currentColor');
    txt(svg, x + len / 2, y + size * 0.95, len + ' m', size);
  }

  // 4A. Scaled Site Plan (#site)
  const siteSvg = document.getElementById('site');
  if (siteSvg) {
    const pad = 1.6;
    siteSvg.setAttribute('viewBox', `${-pad} ${-pad - 1.6} ${W + 2 * pad} ${L + 2 * pad + 4.8}`);
    const Y = (y) => L - y;
    rect(siteSvg, 0, Y(0), W, Y(L), '#e7e2d8', { stroke: '#293423', 'stroke-width': 0.22 });
    for (const b of SITE) {
      if (b[0] < 0 || b[3] > W || b[1] < 0 || b[4] > L) continue;
      if (b[2] < 0 || b[5] - b[2] > 1.5) continue;
      rect(siteSvg, b[0], Y(b[1]), b[3], Y(b[4]), COL[b[6]] || '#ddd6c8');
    }
    // 16 Honed Travertine Villas + 2700K Portal + Private Pools + 2.25 m Privacy Walls
    for (let k = 0; k < 8; k++) {
      const y0 = Y0 + k * P;
      for (const [wx0, sgn, lbl] of [[3.4, 1, 'V' + (k + 1)], [48.6, -1, 'V' + (k + 9)]]) {
        const vx = (lx) => wx0 + sgn * lx;
        rect(siteSvg, vx(0), Y(y0), vx(17.65), Y(y0 + P), '#f4f0e7', { stroke: '#b8ae9c', 'stroke-width': 0.06 });
        rect(siteSvg, vx(0), Y(y0 + 0.85), vx(2.35), Y(y0 + 3.65), COL.pad);
        rect(siteSvg, vx(0.2), Y(y0 + 3.75), vx(2.35), Y(y0 + 7.35), '#e8decb');
        rect(siteSvg, vx(14.05), Y(y0 + 0.4), vx(17.45), Y(y0 + 8.225), '#789e58');
        rect(siteSvg, vx(15.65), Y(y0 + 1.0), vx(17.25), Y(y0 + 7.6), COL.water);
        rect(siteSvg, vx(0.1), Y(y0 + 0.85), vx(14.1), Y(y0 + 7.85), '#efe5d2', { stroke: '#5c4b37', 'stroke-width': 0.09 });
        rect(siteSvg, vx(1.45), Y(y0 + 4.55), vx(2.45), Y(y0 + 7.85), '#d4bc96', { stroke: '#8c582e', 'stroke-width': 0.08 });
        rect(siteSvg, vx(7.4), Y(y0 + 1.2), vx(11.2), Y(y0 + 4.9), '#c89b6e');
        rect(siteSvg, vx(0.45), Y(y0 + 1.25), vx(2.75), Y(y0 + 7.15), COL.solar, { opacity: 0.78 });
        rect(siteSvg, vx(17.42), Y(y0), vx(17.68), Y(y0 + P), '#5c3417');
        txt(siteSvg, vx(6.0), Y(y0 + 4.4), lbl, 1.32, { fill: '#1c241e', 'font-weight': 700 });
      }
    }
    // North Hotel + South-Edge Glass-Front Rooftop Pool + East Square White Jacuzzi + 2 Teak-Pergola Penthouses
    rect(siteSvg, 8.0, Y(78.35), 44.0, Y(90.8), '#ffffff', { stroke: '#293423', 'stroke-width': 0.14 });
    rect(siteSvg, 18.8, Y(78.4), 33.2, Y(90.7), COL.deck);
    rect(siteSvg, 20.45, Y(78.25), 30.25, Y(83.6), COL.water, { stroke: '#9beeff', 'stroke-width': 0.18 });
    rect(siteSvg, 30.48, Y(80.3), 32.75, Y(82.65), COL.water, { stroke: '#ffffff', 'stroke-width': 0.16 });
    rect(siteSvg, 15.2, Y(78.4), 20.15, Y(79.18), COL.hedge);
    rect(siteSvg, 30.48, Y(78.4), 36.8, Y(79.18), COL.hedge);
    for (let li = 0; li < 6; li++) rect(siteSvg, 20.65 + li * 1.68, Y(84.55), 21.37 + li * 1.68, Y(86.45), '#faf6ed');
    for (const ux of [21.9, 25.3, 28.7]) el(siteSvg, 'circle', { cx: ux, cy: Y(87.2), r: 1.0, fill: '#f4ede0', stroke: '#8c6d46', 'stroke-width': 0.08 });
    for (const [px0, pg0, plb] of [[10.3, 10.35, 'PH 1'], [34.15, 37.3, 'PH 2']]) {
      rect(siteSvg, px0, Y(80.3), px0 + 7.55, Y(90.6), '#f8f4ec', { stroke: '#5c4b37', 'stroke-width': 0.09 });
      rect(siteSvg, pg0, Y(78.65), pg0 + 4.35, Y(83.1), '#c89b6e');
      txt(siteSvg, px0 + 3.8, Y(86.6), plb, 1.05, { fill: '#1c241e', 'font-weight': 700 });
    }
    // Olive Trees ONLY (Zero palms)
    for (const [x, y, k] of TREES) el(siteSvg, 'circle', { cx: x, cy: Y(y), r: 1.55 * k, fill: '#5e7a42', opacity: 0.9 });

    const lab = (x, y, t, sz = 1.2, a = {}) => txt(siteSvg, x, Y(y), t, sz, { fill: '#1c241e', ...a });
    lab(26, 60.5, 'Ortak Havuz (5,5×25 m)', 1.22, { transform: `rotate(-90 26 ${Y(60.5)})`, fill: '#ffffff', 'font-weight': 700 });
    lab(26, 28.5, 'Zeytin Bahçesi', 1.2, { 'font-weight': 700, fill: '#1c2b18' });
    lab(1.8, 45, 'Servis Yolu (3,2 m)', 1.1, { transform: `rotate(-90 1.8 ${Y(45)})`, fill: '#ffffff' });
    lab(50.2, 45, 'Servis Yolu (3,2 m)', 1.1, { transform: `rotate(-90 50.2 ${Y(45)})`, fill: '#ffffff' });
    lab(25.35, 80.9, 'Cam Önlü Çatı Havuzu', 0.88, { fill: '#052b35', 'font-weight': 700 });
    lab(26, 89.5, 'Otel & Rezidans · 10 Süit', 0.95, { fill: '#ffffff', 'font-weight': 700 });
    lab(13, 2.7, 'Misafir · 6 Araç', 1.0, { fill: '#ffffff' });
    lab(39, 2.7, 'Misafir · 6 Araç', 1.0, { fill: '#ffffff' });
    lab(26, -1.1, 'Güvenlikli Giriş & Nizamiye', 1.12, { 'font-weight': 700, fill: 'currentColor' });
    const g = el(siteSvg, 'g', { style: 'color:var(--ink)' });
    scalebar(g, 0, L + 1.6, 10, 1.2);
    el(g, 'path', { d: `M${W - 1.5} ${L + 3.3} l1 -2.6 l1 2.6 z`, fill: 'currentColor' });
    txt(g, W - 0.5, L + 0.2, 'K', 1.1, { 'font-weight': 700 });
  }

  // 4B. Villa 3-Floor Inline Plans (#gf, #ff, #rf)
  const d = 0.5125, hy0 = 0.4 + d, hy1 = 7.2 + d;
  const GF_ROOMS = [
    [0, 0, 6.8, 5.6, 'Panoramik Salon + Yemek'],
    [2.6, 5.6, 6.8, 8.2, 'Açık Mutfak'],
    [0, 5.6, 1.25, 9.5, 'Merdiven'],
    [1.25, 5.6, 2.6, 7.6, 'Kiler'],
    [1.25, 7.6, 2.6, 9.5, 'Banyo/WC'],
    [0, 9.5, 3.1, 11.75, '2700K LED Portal Antre'],
    [3.1, 8.2, 6.8, 11.75, 'Misafir Süiti / Oda 3'],
  ];
  const FF_ROOMS = [
    [0, 0, 6.8, 4.2, 'Ebeveyn Süiti (Havuz Cephe)'],
    [2.6, 4.2, 6.8, 6.1, 'Ebeveyn Banyo'],
    [0, 4.2, 1.25, 5.6, 'Giyinme'],
    [0, 5.6, 1.25, 9.5, 'Merdiven'],
    [1.25, 4.2, 2.6, 9.5, 'Galeri Hol'],
    [2.6, 6.1, 6.8, 8.0, 'Genel Banyo'],
    [2.6, 8.0, 6.8, 11.75, 'Köşe Camlı Oda 2'],
    [0, 9.5, 2.6, 11.75, 'Portal Galeri Boşluğu'],
  ];
  const RF_ROOMS = [
    [0, 0, 6.8, 5.6, ''],
    [0, 5.6, 2.6, 9.6, 'Çatı Çıkış Kulesi'],
    [2.6, 5.6, 6.8, 11.75, ''],
    [0, 9.6, 2.6, 11.75, ''],
  ];

  function drawRooms(s, list, ox, oy, fills) {
    for (const [w0, d0, w1, d1, n] of list) {
      const x0 = ox + w0, y0 = oy + d0, x1 = ox + w1, y1 = oy + d1;
      rect(s, x0, y0, x1, y1, (fills && fills[n]) || 'var(--surface)', { stroke: 'currentColor', 'stroke-width': 0.08 });
      if (!n) continue;
      const a = (w1 - w0) * (d1 - d0), wd = w1 - w0, ht = d1 - d0, vert = ht > wd * 1.6 && wd < 1.5;
      const span = vert ? ht : wd;
      const sz = Math.min(0.38, span / (n.length * 0.62));
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      txt(s, cx, cy - (vert ? 0 : sz * 0.55), n, sz, vert ? { transform: `rotate(-90 ${cx} ${cy})`, 'font-weight': 600 } : { 'font-weight': 600 });
      if (!vert && a > 4.5) txt(s, cx, cy + sz * 0.8, a.toFixed(1) + ' m²', sz * 0.86, { fill: 'var(--mute)' });
    }
  }

  function buildVillaPlan(id, list, mode) {
    const s = document.getElementById(id);
    if (!s) return;
    s.setAttribute('viewBox', '-0.6 -1.6 9.8 22.2');
    s.style.color = 'var(--ink)';
    const cx = PW / 2, ox = hy0, gx = (v) => v + d;
    txt(s, cx, -0.85, 'Ortak Bahçe & 2,25 m Mahremiyet Sınırı ↑', 0.38, { fill: 'var(--pool)', 'font-weight': 700 });
    rect(s, 0, 0, PW, 17.65, 'none', { stroke: 'var(--mute)', 'stroke-width': 0.04, 'stroke-dasharray': '0.2 0.15' });
    if (mode === 'gf') {
      rect(s, 0, 3.6, hy0, 15.35, '#789e58');
      rect(s, hy1, 3.6, PW - 0.4, 15.35, '#789e58');
      for (let i = 0; i < 9; i++) { const y = 17.65 - (2.65 + i * 1.2); rect(s, 0.2, y - 0.5, 0.68, y, COL.stone); }
      // Covered BBQ Veranda + Stepping Stones + Waterfall Private Pool + 2.25 m Fluted/Moss/LED Wall
      rect(s, 0.4, 0.22, PW - 0.4, 3.6, '#e7dcc8');
      rect(s, 1.0, 0.35, 7.6, 2.25, COL.coping);
      rect(s, 1.2, 0.50, 7.4, 2.10, COL.water);
      txt(s, 4.3, 1.3, 'Şelaleli Özel Havuz 1,6 × 6,6 m', 0.34, { fill: '#052b35', 'font-weight': 700 });
      // 2.25 m Privacy Wall at y=0..0.22
      rect(s, 0, 0, PW, 0.22, '#5a3316');
      rect(s, 2.6, 0, 3.5, 0.22, '#2f7d28');
      rect(s, 5.4, 0, 6.3, 0.22, '#2f7d28');
      rect(s, PW - 0.4, 0.22, PW, 17.65, COL.hedge);
      // Front Stepped Travertine LED Stairs (left) & Travertine Carport (right)
      rect(s, 0.85, 15.35, 4.3, 17.55, '#e8decb', { stroke: '#b8863b', 'stroke-width': 0.05 });
      txt(s, 2.55, 16.45, 'LED Basamaklı Giriş', 0.31, { fill: '#4a351b', 'font-weight': 700 });
      rect(s, 4.45, 15.35, 7.75, 17.65, COL.pad);
      rect(s, 4.85, 15.6, 7.35, 17.35, '#3b4047', { rx: 0.25 });
      txt(s, 6.1, 16.48, 'SUV Otopark', 0.30, { fill: '#ffffff', 'font-weight': 600 });
      rect(s, -0.6, 17.65, PW + 0.6, 19.35, COL.road);
      txt(s, cx, 18.5, 'Servis Yolu (3,2 m)', 0.40, { fill: '#ffffff', 'font-weight': 600 });
    } else {
      rect(s, hy0 - 0.12, 3.45, hy1 + 0.12, 15.5, '#dfd1b8');
    }
    if (mode === 'rf') rect(s, hy0, 3.6, hy1, 9.2, '#d8b48a');
    drawRooms(s, list, ox, 3.6, mode === 'rf' ? { '': 'none' } : null);
    if (mode === 'gf') {
      rect(s, gx(0.6), 3.55, gx(6.6), 3.65, '#1c96c5');
      rect(s, gx(3.2), 15.3, gx(6.6), 15.4, '#1c96c5');
    }
    if (mode === 'ff') {
      // Highlight 90-deg corner wrap-around dark-bronze glazing + rear 6m panoramic glass
      rect(s, gx(0.6), 3.52, gx(6.6), 3.64, '#1c96c5');
      rect(s, gx(3.0), 15.32, gx(6.8), 15.45, '#1c96c5');
      rect(s, gx(6.74), 12.2, gx(6.86), 15.45, '#1c96c5');
      txt(s, cx, 2.75, '6,05 m koyu bronz panoramik cam & cam korkuluk', 0.31, { fill: 'var(--mute)' });
    }
    if (mode === 'rf') {
      txt(s, 2.95, 6.2, 'Tik Teras + 9 Kiriş Pergola', 0.36, { 'font-weight': 700, fill: '#1c241e' });
      txt(s, 2.95, 6.8, '47,0 m² Açık Lounge', 0.32, { fill: '#4a3d2e' });
      rect(s, gx(4.65), 4.05, gx(6.75), 6.15, '#dfd1b8', { stroke: '#6e5d49', 'stroke-width': 0.05 });
      rect(s, gx(4.82), 4.22, gx(6.58), 5.98, COL.water);
      txt(s, gx(5.7), 5.1, 'Jakuzi', 0.32, { fill: '#052b35', 'font-weight': 700 });
      for (let i = 0; i < 9; i++) {
        const y = 4.1 + i * 0.55;
        rect(s, gx(0.5), y, gx(4.2), y + 0.11, COL.timber, { opacity: 0.7 });
      }
      rect(s, gx(0.7), 13.3, gx(6.6), 15.0, COL.solar);
      txt(s, cx, 14.15, 'Traverten Parapet Arkası Gizli Solar', 0.31, { fill: '#ffffff', 'font-weight': 600 });
      rect(s, gx(0.0), 15.05, gx(3.1), 15.5, '#c9ae84', { stroke: '#8c582e', 'stroke-width': 0.06 });
      txt(s, gx(1.55), 15.28, '+7,20 m LED Portal', 0.24, { fill: '#1c241e', 'font-weight': 700 });
    }
    if (mode !== 'gf') txt(s, cx, 18.5, 'Servis Yolu Cephesi ↓', 0.40, { fill: 'var(--mute)' });
    scalebar(s, 0, 19.9, 2, 0.4);
  }
  buildVillaPlan('gf', GF_ROOMS, 'gf');
  buildVillaPlan('ff', FF_ROOMS, 'ff');
  buildVillaPlan('rf', RF_ROOMS, 'rf');

  // 4C. North Hotel Typical Floor (#apt) & Reference Glass-Front Rooftop Pool Floor (#apt-roof)
  const aptSvg = document.getElementById('apt');
  if (aptSvg) {
    aptSvg.setAttribute('viewBox', '-0.6 -3.2 36.8 16.6');
    aptSvg.style.color = 'var(--ink)';
    txt(aptSvg, 17.8, -2.5, 'Ortak Havuz & Zeytin Bahçesi Cephesi ↑', 0.58, { fill: 'var(--pool)', 'font-weight': 700 });
    const U = [
      [0, 4.8, 3, 6.9, 'Hol'], [3, 4.8, 5.2, 6.9, 'Banyo 1'], [5.2, 4.8, 7.4, 6.9, 'Banyo 2'],
      [0, 0, 7.4, 4.8, 'Salon + Açık Mutfak'], [0, 6.9, 3.9, 10.8, 'Yatak Odası 1'], [3.9, 6.9, 7.4, 10.8, 'Yatak Odası 2'],
    ];
    const place = (ux, flip) => U.map(([a, b, c, e, n]) => (flip ? [ux + 7.4 - c, b, ux + 7.4 - a, e, n] : [ux + a, b, ux + c, e, n]));
    const UX = [[0, true], [10.4, false], [17.8, true], [28.2, false]];
    for (const [ux] of UX) rect(aptSvg, ux + 0.1, -1.5, ux + 7.3, 0, '#e6dfd1');
    drawRooms(aptSvg, UX.flatMap(([ux, f]) => place(ux, f)), 0, 0, null);
    rect(aptSvg, 0, -0.05, 35.6, 0.05, '#1c96c5');
    for (const cx of [7.4, 25.2]) {
      rect(aptSvg, cx, 0, cx + 3, 10.8, '#dfd1b8', { stroke: 'currentColor', 'stroke-width': 0.06 });
      txt(aptSvg, cx + 1.5, 5.0, 'Traverten Aks', 0.40, { 'font-weight': 700, fill: '#1c241e' });
      txt(aptSvg, cx + 1.5, 5.8, 'Merdiven + Asansör', 0.34, { fill: '#3d352a' });
    }
    UX.forEach(([ux], i) => {
      txt(aptSvg, ux + 3.7, -0.75, 'Konsol Balkon 1,5 m', 0.38, { fill: '#3d352a' });
      txt(aptSvg, ux + 3.7, 11.7, `Otel / Rezidans Süit ${i + 1} · 80 m²`, 0.48, { 'font-weight': 700 });
    });
    scalebar(aptSvg, 0, 12.6, 5, 0.45);
  }

  const roofSvg = document.getElementById('apt-roof');
  if (roofSvg) {
    roofSvg.setAttribute('viewBox', '-0.6 -2.4 37.2 16.4');
    roofSvg.style.color = 'var(--ink)';
    txt(roofSvg, 18.0, -1.6, 'Güney Konsol Kenarı · Şeffaf Cam Önlü Sonsuzluk Çatı Havuzu ↑', 0.56, { fill: 'var(--pool)', 'font-weight': 700 });
    rect(roofSvg, 0, 0, 36.0, 12.5, '#ede4d3', { stroke: 'currentColor', 'stroke-width': 0.1 });
    rect(roofSvg, 10.8, 0.1, 25.2, 12.4, '#c79a6b');
    // Glass-front rooftop pool at front south edge (y=0..5.4) + East white square jacuzzi
    rect(roofSvg, 12.45, 0.15, 22.25, 5.5, COL.water, { stroke: '#ffffff', 'stroke-width': 0.16 });
    rect(roofSvg, 12.35, 0.0, 22.35, 0.22, '#7ce8ff');
    txt(roofSvg, 17.35, 2.8, 'Cam Önlü Çatı Havuzu (9,8 × 5,4 m)', 0.48, { fill: '#ffffff', 'font-weight': 700 });
    rect(roofSvg, 22.5, 2.1, 24.8, 4.45, '#ffffff', { stroke: '#1c241e', 'stroke-width': 0.08 });
    rect(roofSvg, 22.7, 2.3, 24.6, 4.25, COL.water);
    txt(roofSvg, 23.65, 5.0, 'Kare Beyaz Jakuzi', 0.34, { fill: '#1c241e', 'font-weight': 700 });
    // Green hedge parapet troughs
    rect(roofSvg, 7.2, 0.15, 12.15, 0.95, COL.hedge);
    rect(roofSvg, 22.5, 0.15, 28.8, 0.95, COL.hedge);
    // 6 Loungers + 3 Parasols behind pool + Sky Bar
    for (let i = 0; i < 6; i++) rect(roofSvg, 12.65 + i * 1.68, 6.4, 13.37 + i * 1.68, 8.3, '#faf6ed', { stroke: '#6e5a42', 'stroke-width': 0.05 });
    for (const ux of [13.9, 17.3, 20.7]) el(roofSvg, 'circle', { cx: ux, cy: 9.2, r: 1.05, fill: '#f5efe2', stroke: '#8c6d46', 'stroke-width': 0.08 });
    rect(roofSvg, 21.2, 10.2, 24.9, 12.0, '#8a552c');
    txt(roofSvg, 23.05, 11.1, 'Sky Bar', 0.38, { fill: '#ffffff', 'font-weight': 700 });
    // Symmetrical West & East Stepped Ibiza Penthouses + 9-Beam Teak Pergolas
    for (const [px0, pg0, lbl] of [[2.3, 2.35, 'Penthouse PH-1 (80 m²)'], [26.15, 29.3, 'Penthouse PH-2 (80 m²)']]){
      rect(roofSvg, px0, 2.0, px0 + 7.55, 12.3, 'var(--surface)', { stroke: 'currentColor', 'stroke-width': 0.1 });
      rect(roofSvg, pg0, 0.4, pg0 + 4.35, 4.85, '#b88352', { stroke: '#5c3614', 'stroke-width': 0.08 });
      for (let s = 0; s < 9; s++) rect(roofSvg, pg0 + 0.15 + s * 0.48, 0.4, pg0 + 0.27 + s * 0.48, 4.85, '#6e4119');
      txt(roofSvg, px0 + 3.8, 8.2, lbl, 0.46, { 'font-weight': 700 });
      txt(roofSvg, pg0 + 2.18, 5.45, '9 Kirişli Tik Pergola', 0.34, { fill: 'var(--mute)' });
    }
    scalebar(roofSvg, 0, 13.2, 5, 0.45);
  }

  // 4D. Area Breakdown Bars (#bars)
  const barsEl = document.getElementById('bars');
  if (barsEl) {
    const AREA_DATA = [
      ['16 Villa parseli (otopark + honlu traverten villa + özel havuz)', 2436, '#dfd1b8'],
      ['Erişim yolları + otopark alanları (38 araç)', 1034, '#8b877f'],
      ['Zeytin ağaçlı ortak bahçe, 5,5×25 m havuz & giriş peyzajı', 756, '#29b3cc'],
      ['Kuzey otel / rezidans bloğu (cam önlü çatı havuzu & jakuzi dahil)', 489, '#a67648'],
      ['Çevre ihata duvarları', 57, '#293423'],
    ];
    barsEl.innerHTML = AREA_DATA.map(([n, v, c]) =>
      `<div class="bar"><span>${n}</span><i style="width:${(v / 2436 * 100).toFixed(1)}%;background:${c};outline:1px solid var(--line)"></i><span>${v.toLocaleString('tr-TR')} m² · %${Math.round(v / 4772 * 100)}</span></div>`
    ).join('');
  }

  // ---------------- 5. Interactive Three.js 3D WebGL Model (#view) ----------------
  const canvas = document.getElementById('view');
  const loading = document.getElementById('loading');
  if (!canvas || !window.THREE) {
    if (loading) loading.textContent = '3B görüntüleyici yüklenemedi; aşağıdaki 4K görselleri ve planları inceleyebilirsiniz.';
    return;
  }

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.5, 950);
  const controls = new THREE.OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minDistance = 5;
  controls.maxDistance = 230;

  const hemi = new THREE.HemisphereLight('#fffaf0', '#706045', 0.75);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff2da', 1.25);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -65, right: 65, top: 65, bottom: -65, near: 1, far: 260 });
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  const mats = {};
  for (const k in COL) {
    const opts = { color: new THREE.Color(COL[k]), roughness: 0.68, metalness: 0.0 };
    if (k === 'travertine') opts.roughness = 0.45;
    if (k === 'glass') { opts.roughness = 0.10; opts.metalness = 0.35; opts.emissive = new THREE.Color('#2a1d10'); }
    if (k === 'water' || k === 'sea') { opts.roughness = 0.07; opts.metalness = 0.18; opts.emissive = new THREE.Color('#0c697c'); opts.emissiveIntensity = 0.42; }
    if (k === 'rail') { opts.transparent = true; opts.opacity = 0.44; opts.roughness = 0.08; }
    if (k === 'lamp') { opts.emissive = new THREE.Color('#ffbe66'); opts.emissiveIntensity = 1.9; }
    mats[k] = new THREE.MeshStandardMaterial(opts);
  }

  const buckets = {};
  function addBox(x0, y0, z0, x1, y1, z1, m) {
    const b = buckets[m] || (buckets[m] = { p: [], n: [], i: [] });
    const X0 = Math.min(x0, x1) - 26, X1 = Math.max(x0, x1) - 26, Y0b = z0, Y1b = z1, Z0 = 45.9 - Math.max(y0, y1), Z1 = 45.9 - Math.min(y0, y1);
    const F = [
      [[X1, Y0b, Z1], [X1, Y0b, Z0], [X1, Y1b, Z0], [X1, Y1b, Z1], [1, 0, 0]],
      [[X0, Y0b, Z0], [X0, Y0b, Z1], [X0, Y1b, Z1], [X0, Y1b, Z0], [-1, 0, 0]],
      [[X0, Y1b, Z1], [X1, Y1b, Z1], [X1, Y1b, Z0], [X0, Y1b, Z0], [0, 1, 0]],
      [[X0, Y0b, Z0], [X1, Y0b, Z0], [X1, Y0b, Z1], [X0, Y0b, Z1], [0, -1, 0]],
      [[X0, Y0b, Z1], [X1, Y0b, Z1], [X1, Y1b, Z1], [X0, Y1b, Z1], [0, 0, 1]],
      [[X1, Y0b, Z0], [X0, Y0b, Z0], [X0, Y1b, Z0], [X1, Y1b, Z0], [0, 0, -1]],
    ];
    for (const f of F) {
      const s = b.p.length / 3;
      for (let v = 0; v < 4; v++) { b.p.push(...f[v]); b.n.push(...f[4]); }
      b.i.push(s, s + 1, s + 2, s, s + 2, s + 3);
    }
  }
  for (const b of SITE) addBox(...b);
  for (const b of APT) addBox(...b);
  for (const t of VT) for (const b of VILLA) addBox(t.tx + t.sx * b[0], t.ty + t.sy * b[1], b[2], t.tx + t.sx * b[3], t.ty + t.sy * b[4], b[5], b[6]);
  for (const [x, y] of LOUNGERS) addBox(x, y, 0.09, x + 0.72, y + 1.9, 0.42, 'cushion');
  for (let i = 0; i < 6; i++) addBox(20.65 + i * 1.68, 84.55, 10.72, 21.37 + i * 1.68, 86.45, 11.06, 'cushion');

  for (const m in buckets) {
    const b = buckets[m], g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
    g.setIndex(b.i);
    const mesh = new THREE.Mesh(g, mats[m]);
    mesh.castShadow = m !== 'soil' && m !== 'grass' && m !== 'rail' && m !== 'water' && m !== 'sea';
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  const T = (x, y, z) => new THREE.Vector3(x - 26, z, 45.9 - y);
  const dummy = new THREE.Object3D();
  function instanced(geo, mat, list, fn) {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((it, i) => { fn(dummy, it, i); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.castShadow = true;
    im.receiveShadow = true;
    scene.add(im);
  }
  const ALL_TREES = [...TREES, ...CONTEXT_TREES];
  instanced(new THREE.BoxGeometry(0.25, 2, 0.25).translate(0, 1, 0), mats.trunk, ALL_TREES, (o, [x, y, k]) => { o.position.copy(T(x, y, 0)); o.scale.setScalar(k); });
  instanced(new THREE.SphereGeometry(1.55, 12, 10).translate(0, 2.8, 0), mats.tree, ALL_TREES, (o, [x, y, k]) => { o.position.copy(T(x, y, 0)); o.scale.set(k * 1.05, k * 0.85, k * 1.05); });
  instanced(new THREE.ConeGeometry(1.15, 0.38, 12).translate(0, 2.35, 0), mats.rattan, UMBRELLAS, (o, [x, y, z]) => { o.position.copy(T(x, y, z)); o.scale.setScalar(1); });
  instanced(new THREE.CylinderGeometry(0.035, 0.035, 2.25, 6).translate(0, 1.12, 0), mats.timber, UMBRELLAS, (o, [x, y, z]) => { o.position.copy(T(x, y, z)); o.scale.setScalar(1); });

  function setMood(mood) {
    if (mood === 'dusk') {
      scene.background = new THREE.Color('#1a2f44'); scene.fog = new THREE.Fog('#1a2f44', 120, 320);
      hemi.color.set('#4c7196'); hemi.groundColor.set('#282018'); hemi.intensity = 0.42;
      sun.color.set('#ffb078'); sun.intensity = 0.55; sun.position.set(-45, 16, 40);
      mats.glass.emissive.set('#ffb866'); mats.glass.emissiveIntensity = 0.95;
      mats.water.emissive.set('#1cd0eb'); mats.water.emissiveIntensity = 0.78;
      mats.lamp.emissiveIntensity = 3.8;
    } else if (mood === 'golden') {
      scene.background = new THREE.Color('#efc99f'); scene.fog = new THREE.Fog('#ecd0b2', 145, 340);
      hemi.color.set('#ffe4c4'); hemi.groundColor.set('#6e5339'); hemi.intensity = 0.65;
      sun.color.set('#ffd096'); sun.intensity = 1.45; sun.position.set(-55, 28, 25);
      mats.glass.emissive.set('#ffbc70'); mats.glass.emissiveIntensity = 0.34;
      mats.water.emissive.set('#0e7c94'); mats.water.emissiveIntensity = 0.44;
      mats.lamp.emissiveIntensity = 1.8;
    } else {
      scene.background = new THREE.Color('#cfe5ee'); scene.fog = new THREE.Fog('#cfe5ee', 165, 380);
      hemi.color.set('#ffffff'); hemi.groundColor.set('#8f8066'); hemi.intensity = 0.80;
      sun.color.set('#fff5e4'); sun.intensity = 1.25; sun.position.set(-42, 68, 32);
      mats.glass.emissive.set('#1a140e'); mats.glass.emissiveIntensity = 0.14;
      mats.water.emissive.set('#0b6b7e'); mats.water.emissiveIntensity = 0.36;
      mats.lamp.emissiveIntensity = 1.1;
    }
    document.querySelectorAll('.mood-pills button').forEach((b) => b.classList.toggle('active', b.dataset.mood === mood));
  }
  setMood('day');
  document.querySelectorAll('.mood-pills button').forEach((b) => b.addEventListener('click', () => setMood(b.dataset.mood)));

  const VIEWS = [
    ['Kuşbakışı Genel', 'Zakayo Residences · 4.772 m² Masterplan', '16 adet honlu traverten & 2700K LED portallı villa, zeytin ağaçlı avlu ve cam önlü otel çatı havuzu.', T(26, -42, 50), T(26, 46, 1)],
    ['Villa Ön Cephe', 'Honlu Roma Traverteni & 2700K LED Giriş Portali', '7,20 m iki katlı gömme LED portal, 90° köşe dönüşlü koyu bronz camlar, basamaklı giriş ve SUV otoparkı.', T(-6.5, 20.6, 2.8), T(7.0, 22.4, 3.6)],
    ['Otel Çatı Havuzu', 'Cam Ön Kenarlı Sonsuzluk Havuzu & Kare Beyaz Jakuzi', 'Güney konsol kenarında şeffaf cam duvarlı çatı havuzu, doğu bitişik jakuzi, 6 şezlong/3 şemsiye ve 2 tik pergolalı penthouse.', T(26, 51, 24.5), T(26, 84, 10.8)],
    ['Ortak Havuz & Otel', '5,5 × 25 m Ortak Havuzdan Otele Bakış', 'İki yanda 2,25 m mahremiyet duvarları ve traverten villalar, karşıda parlayan cam önlü otel çatı havuzu.', T(26, 46.5, 2.6), T(26, 80, 6.2)],
    ['Mahrem Arka Bahçe', 'Traverten Şelaleli Havuz & BBQ Veranda', '1,60×6,60 m özel havuz, adım taşlı çim, örtülü veranda ve 2,25 m çıtalı ceviz/yosun/LED mahremiyet duvarı.', T(19.8, 34.4, 4.0), T(14.5, 29.8, 1.8)],
    ['Zeytin Avlu (%0 Görüş)', '1,70 m Yaya Göz Hizasından Ortak Bahçe', 'Zeytin ağaçlı yürüyüş yolundan 2,25 m mahremiyet duvarları sayesinde villa arka bahçeleri hiç görünmez.', T(25.2, 16.5, 1.70), T(22.8, 36.0, 1.85)],
    ['Giriş & Nizamiye', 'Güney Güvenlikli Giriş & 12 Misafir Otoparkı', 'Honlu traverten güvenlik kulübesi, çift bariyer ve iki yanda 6+6 misafir otoparkı.', T(26, -14, 13), T(26, 16, 1.5)],
    ['90° Dik Vaziyet', 'Ortofoto Vaziyet Görünüşü', '52,00 × 91,77 m parselin tam dik yerleşim görünümü.', T(26, 45.8, 138), T(26, 45.9, 0)],
  ];

  const vb = document.getElementById('views');
  const cIdx = document.getElementById('tour-idx');
  const cTitle = document.getElementById('tour-title');
  const cDesc = document.getElementById('tour-desc');
  let tween = null, cur = 0, autoT = null;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function go(i, instant) {
    cur = i;
    const [label, title, desc, p, t] = VIEWS[i];
    vb?.querySelectorAll('button[data-i]').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.i) === i ? 'true' : 'false'));
    if (cIdx) cIdx.textContent = `KAMERA ${i + 1} / ${VIEWS.length} · ${label.toUpperCase()}`;
    if (cTitle) cTitle.textContent = title;
    if (cDesc) cDesc.textContent = desc;
    if (instant || reduce) { camera.position.copy(p); controls.target.copy(t); tween = null; return; }
    tween = { p0: camera.position.clone(), t0: controls.target.clone(), p, t, s: performance.now() };
  }

  function stopAuto() {
    if (autoT) { clearInterval(autoT); autoT = null; }
    const ab = document.getElementById('tour-auto');
    if (ab) ab.textContent = '▶ Otomatik Tur';
  }

  if (vb) {
    vb.innerHTML = VIEWS.map((v, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}">${v[0]}</button>`).join('')
      + `<button type="button" id="tour-auto">▶ Otomatik Tur</button>`;
    vb.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-i]');
      if (b) { stopAuto(); go(Number(b.dataset.i)); }
      if (e.target.closest('#tour-auto')) {
        const ab = document.getElementById('tour-auto');
        if (autoT) { stopAuto(); }
        else {
          go((cur + 1) % VIEWS.length);
          autoT = setInterval(() => go((cur + 1) % VIEWS.length), 4200);
          if (ab) ab.textContent = '⏸ Duraklat';
        }
      }
    });
  }
  canvas.addEventListener('pointerdown', stopAuto);
  go(0, true);

  function resize() {
    const w = canvas.clientWidth || 800, h = canvas.clientHeight || 520;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 640 ? 50 : 38;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();
  loading?.remove();

  function loop(now) {
    requestAnimationFrame(loop);
    if (tween) {
      const k = Math.min(1, (now - tween.s) / 1200);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      camera.position.lerpVectors(tween.p0, tween.p, e);
      controls.target.lerpVectors(tween.t0, tween.t, e);
      if (k >= 1) tween = null;
    }
    controls.update();
    renderer.render(scene, camera);
  }
  requestAnimationFrame(loop);
})();
