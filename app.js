/**
 * Método de Weaver - Calculadora y Normograma
 * Weaver DD, Christian JC (J Pediatr 1980; 96:990-994)
 */

const WEAVER_TABLES = {
  male: [
    { maxAge: 0, mean: 34.74, sd: 1.33, label: 'Nacimiento' },
    { maxAge: 1, mean: 37.30, sd: 1.30, label: '1 mes' },
    { maxAge: 3, mean: 40.62, sd: 1.23, label: '3 meses' },
    { maxAge: 6, mean: 43.76, sd: 1.29, label: '6 meses' },
    { maxAge: 9, mean: 45.75, sd: 1.26, label: '9 meses' },
    { maxAge: 12, mean: 47.00, sd: 1.31, label: '12 meses (1 año)' },
    { maxAge: 18, mean: 48.31, sd: 1.36, label: '18 meses' },
    { maxAge: 24, mean: 49.19, sd: 1.39, label: '24 meses (2 años)' },
    { maxAge: 36, mean: 50.63, sd: 1.38, label: '3 años' },
    { maxAge: 48, mean: 50.91, sd: 1.39, label: '4 años' },
    { maxAge: 60, mean: 51.41, sd: 1.39, label: '5 años' },
    { maxAge: 72, mean: 51.40, sd: 1.41, label: '6 años' },
    { maxAge: 84, mean: 52.24, sd: 1.52, label: '7 años' },
    { maxAge: 96, mean: 52.35, sd: 1.40, label: '8 años' },
    { maxAge: 108, mean: 52.58, sd: 1.44, label: '9 años' },
    { maxAge: 120, mean: 53.16, sd: 1.41, label: '10 años' },
    { maxAge: 132, mean: 53.25, sd: 1.53, label: '11 años' },
    { maxAge: 144, mean: 53.71, sd: 1.52, label: '12 años' },
    { maxAge: 156, mean: 54.14, sd: 1.57, label: '13 años' },
    { maxAge: 168, mean: 54.59, sd: 1.30, label: '14 años' },
    { maxAge: 180, mean: 54.95, sd: 1.51, label: '15 años' },
    { maxAge: 192, mean: 55.37, sd: 1.11, label: '16 años' },
    { maxAge: 204, mean: 55.77, sd: 1.34, label: '17 años' },
    { maxAge: 216, mean: 55.95, sd: 1.34, label: '18 años / Adulto' }
  ],
  female: [
    { maxAge: 0, mean: 34.02, sd: 1.22, label: 'Nacimiento' },
    { maxAge: 1, mean: 36.43, sd: 1.22, label: '1 mes' },
    { maxAge: 3, mean: 39.71, sd: 1.20, label: '3 meses' },
    { maxAge: 6, mean: 42.68, sd: 1.38, label: '6 meses' },
    { maxAge: 9, mean: 44.69, sd: 1.30, label: '9 meses' },
    { maxAge: 12, mean: 45.81, sd: 1.29, label: '12 meses (1 año)' },
    { maxAge: 18, mean: 47.27, sd: 1.36, label: '18 meses' },
    { maxAge: 24, mean: 48.02, sd: 1.29, label: '24 meses (2 años)' },
    { maxAge: 36, mean: 49.25, sd: 1.36, label: '3 años' },
    { maxAge: 48, mean: 50.10, sd: 1.37, label: '4 años' },
    { maxAge: 60, mean: 50.55, sd: 1.32, label: '5 años' },
    { maxAge: 72, mean: 50.52, sd: 1.31, label: '6 años' },
    { maxAge: 84, mean: 51.46, sd: 1.35, label: '7 años' },
    { maxAge: 96, mean: 51.64, sd: 1.44, label: '8 años' },
    { maxAge: 108, mean: 51.87, sd: 1.33, label: '9 años' },
    { maxAge: 120, mean: 52.15, sd: 1.50, label: '10 años' },
    { maxAge: 132, mean: 52.64, sd: 1.39, label: '11 años' },
    { maxAge: 144, mean: 53.01, sd: 1.50, label: '12 años' },
    { maxAge: 156, mean: 53.70, sd: 1.37, label: '13 años' },
    { maxAge: 168, mean: 54.04, sd: 1.39, label: '14 años' },
    { maxAge: 180, mean: 54.39, sd: 1.34, label: '15 años' },
    { maxAge: 192, mean: 54.64, sd: 1.16, label: '16 años' },
    { maxAge: 204, mean: 54.78, sd: 1.35, label: '17 años' },
    { maxAge: 216, mean: 54.94, sd: 1.40, label: '18 años / Adulto' }
  ],
  adults: {
    father: { mean: 55.95, sd: 1.34 },
    mother: { mean: 54.94, sd: 1.40 }
  }
};

function getChildNorms(sex, ageMonths) {
  const table = sex === '1' ? WEAVER_TABLES.male : WEAVER_TABLES.female;
  if (ageMonths <= 0) return table[0];
  for (let i = 0; i < table.length; i++) {
    if (ageMonths <= table[i].maxAge) {
      return table[i];
    }
  }
  return table[table.length - 1];
}

function formatZ(val) {
  if (isNaN(val)) return '-';
  const sign = val >= 0 ? '+' : '';
  return `${sign}${val.toFixed(2)} SD`;
}

class WeaverNomogramChart {
  constructor(canvasId, tooltipId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.tooltip = document.getElementById(tooltipId);
    this.currentResult = null;

    this.minX = -4.0;
    this.maxX = 4.0;
    this.minY = -4.0;
    this.maxY = 4.0;

    this.padding = { top: 30, right: 30, bottom: 45, left: 55 };

    this.initEvents();
    this.resize();
  }

  initEvents() {
    window.addEventListener('resize', () => this.resize());
    this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    this.canvas.addEventListener('mouseleave', () => this.handleMouseLeave());
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    if (rect.width === 0) return; // If tab is hidden
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width;
    this.height = Math.max(340, Math.min(rect.width * 0.75, 480));

    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    this.ctx.resetTransform?.() || this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.scale(dpr, dpr);

    this.render();
  }

  mathToPixel(x, y) {
    const plotW = this.width - this.padding.left - this.padding.right;
    const plotH = this.height - this.padding.top - this.padding.bottom;

    const px = this.padding.left + ((x - this.minX) / (this.maxX - this.minX)) * plotW;
    const py = this.padding.top + ((this.maxY - y) / (this.maxY - this.minY)) * plotH;
    return { x: px, y: py };
  }

  pixelToMath(px, py) {
    const plotW = this.width - this.padding.left - this.padding.right;
    const plotH = this.height - this.padding.top - this.padding.bottom;

    const x = this.minX + ((px - this.padding.left) / plotW) * (this.maxX - this.minX);
    const y = this.maxY - ((py - this.padding.top) / plotH) * (this.maxY - this.minY);
    return { x, y };
  }

  setResult(result) {
    this.currentResult = result;
    this.render();
  }

  render() {
    if (!this.width || !this.height) return;
    const ctx = this.ctx;
    const isDark = document.body.classList.contains('theme-dark');
    const r = 0.48;
    const sigmaRes = Math.sqrt(1 - (r * r)); // ≈ 0.8773

    ctx.clearRect(0, 0, this.width, this.height);

    const plotW = this.width - this.padding.left - this.padding.right;
    const plotH = this.height - this.padding.top - this.padding.bottom;

    // Background
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.fillRect(this.padding.left, this.padding.top, plotW, plotH);

    // Normal familial band (±2 SD)
    ctx.save();
    ctx.beginPath();
    ctx.rect(this.padding.left, this.padding.top, plotW, plotH);
    ctx.clip();

    ctx.fillStyle = isDark ? 'rgba(34, 197, 94, 0.15)' : 'rgba(220, 252, 231, 0.85)';
    ctx.beginPath();
    for (let mx = this.minX; mx <= this.maxX; mx += 0.5) {
      const my = r * mx + 2 * sigmaRes;
      const p = this.mathToPixel(mx, my);
      if (mx === this.minX) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    for (let mx = this.maxX; mx >= this.minX; mx -= 0.5) {
      const my = r * mx - 2 * sigmaRes;
      const p = this.mathToPixel(mx, my);
      ctx.lineTo(p.x, p.y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Grid lines
    ctx.strokeStyle = isDark ? '#334155' : '#f1f5f9';
    ctx.lineWidth = 1;
    for (let z = -3; z <= 3; z++) {
      if (z === 0) continue;
      const pX = this.mathToPixel(z, 0);
      ctx.beginPath();
      ctx.moveTo(pX.x, this.padding.top);
      ctx.lineTo(pX.x, this.height - this.padding.bottom);
      ctx.stroke();

      const pY = this.mathToPixel(0, z);
      ctx.beginPath();
      ctx.moveTo(this.padding.left, pY.y);
      ctx.lineTo(this.width - this.padding.right, pY.y);
      ctx.stroke();
    }

    // Main Axes
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.5;
    const origin = this.mathToPixel(0, 0);

    ctx.beginPath();
    ctx.moveTo(origin.x, this.padding.top);
    ctx.lineTo(origin.x, this.height - this.padding.bottom);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(this.padding.left, origin.y);
    ctx.lineTo(this.width - this.padding.right, origin.y);
    ctx.stroke();

    // Population Cutoffs (+2 and -2 SD)
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);

    const pP2 = this.mathToPixel(0, 2.0);
    ctx.beginPath();
    ctx.moveTo(this.padding.left, pP2.y);
    ctx.lineTo(this.width - this.padding.right, pP2.y);
    ctx.stroke();

    const pM2 = this.mathToPixel(0, -2.0);
    ctx.beginPath();
    ctx.moveTo(this.padding.left, pM2.y);
    ctx.lineTo(this.width - this.padding.right, pM2.y);
    ctx.stroke();

    ctx.setLineDash([]);

    // Boundary lines for the normogram (±2 SD)
    ctx.strokeStyle = '#16a34a';
    ctx.lineWidth = 1.5;
    
    ctx.beginPath();
    const pU1 = this.mathToPixel(this.minX, r * this.minX + 2 * sigmaRes);
    const pU2 = this.mathToPixel(this.maxX, r * this.maxX + 2 * sigmaRes);
    ctx.moveTo(pU1.x, pU1.y);
    ctx.lineTo(pU2.x, pU2.y);
    ctx.stroke();

    ctx.beginPath();
    const pL1 = this.mathToPixel(this.minX, r * this.minX - 2 * sigmaRes);
    const pL2 = this.mathToPixel(this.maxX, r * this.maxX - 2 * sigmaRes);
    ctx.moveTo(pL1.x, pL1.y);
    ctx.lineTo(pL2.x, pL2.y);
    ctx.stroke();

    // Regression Line
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const pR1 = this.mathToPixel(this.minX, r * this.minX);
    const pR2 = this.mathToPixel(this.maxX, r * this.maxX);
    ctx.moveTo(pR1.x, pR1.y);
    ctx.lineTo(pR2.x, pR2.y);
    ctx.stroke();

    // Ticks & Labels
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    for (let z = -3; z <= 3; z++) {
      const p = this.mathToPixel(z, 0);
      ctx.fillText(`${z > 0 ? '+' : ''}${z}`, p.x, this.height - this.padding.bottom + 6);
    }
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillText('Promedio parental Z', this.padding.left + plotW / 2, this.height - 16);

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.font = '11px Inter, sans-serif';
    for (let z = -3; z <= 3; z++) {
      const p = this.mathToPixel(0, z);
      ctx.fillText(`${z > 0 ? '+' : ''}${z}`, this.padding.left - 6, p.y);
    }

    ctx.save();
    ctx.translate(14, this.padding.top + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillText('Desviación estándar niño (Z)', 0, 0);
    ctx.restore();

    // Patient Point
    if (this.currentResult) {
      const { zParental, zChild } = this.currentResult;
      const pt = this.mathToPixel(zParental, zChild);

      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);

      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(pt.x, this.height - this.padding.bottom);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(this.padding.left, pt.y);
      ctx.stroke();

      ctx.setLineDash([]);

      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
      ctx.font = '700 11px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`Paciente (${zParental.toFixed(2)}, ${zChild.toFixed(2)})`, pt.x + 8, pt.y - 4);
    }
  }

  handleMouseMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    if (
      px < this.padding.left ||
      px > this.width - this.padding.right ||
      py < this.padding.top ||
      py > this.height - this.padding.bottom
    ) {
      this.handleMouseLeave();
      return;
    }

    const math = this.pixelToMath(px, py);
    const r = 0.48;
    const sigmaRes = Math.sqrt(1 - (r * r));
    const zAdj = (math.y - r * math.x) / sigmaRes;

    this.tooltip.classList.remove('is-hidden');
    this.tooltip.style.left = `${px}px`;
    this.tooltip.style.top = `${py}px`;
    this.tooltip.innerHTML = `
      <div><strong>Z Parental:</strong> ${math.x.toFixed(2)}</div>
      <div><strong>Z Niño:</strong> ${math.y.toFixed(2)}</div>
      <div><strong>Puntuación Weaver (Z adj):</strong> ${zAdj.toFixed(2)}</div>
    `;
  }

  handleMouseLeave() {
    this.tooltip.classList.add('is-hidden');
  }
}

// UI Controller
document.addEventListener('DOMContentLoaded', () => {
  const nomogram = new WeaverNomogramChart('nomogram-canvas', 'nomogram-tooltip');

  const sexInputs = document.querySelectorAll('input[name="child-sex"]');
  const ageMonthsInput = document.getElementById('child-age-months');
  const childHcInput = document.getElementById('child-hc');
  const fatherHcInput = document.getElementById('father-hc');
  const motherHcInput = document.getElementById('mother-hc');

  const scoreZChild = document.getElementById('score-z-child');
  const scoreZFather = document.getElementById('score-z-father');
  const scoreZMother = document.getElementById('score-z-mother');
  const scoreZParental = document.getElementById('score-z-parental');
  const scoreZAdj = document.getElementById('score-z-adj');

  // Tab Navigation Handling
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTabId = btn.getAttribute('data-tab');
      
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('.tab-content').forEach((tc) => {
        tc.classList.add('is-hidden');
        tc.classList.remove('active');
      });

      const targetEl = document.getElementById(targetTabId);
      if (targetEl) {
        targetEl.classList.remove('is-hidden');
        targetEl.classList.add('active');
      }

      if (targetTabId === 'tab-calculator') {
        setTimeout(() => nomogram.resize(), 50);
      }
    });
  });

  // Theme toggle
  const btnThemeToggle = document.getElementById('btn-theme-toggle');
  const savedTheme = localStorage.getItem('weaver-theme') || 'theme-light';
  document.body.className = savedTheme;
  updateThemeIcon();

  btnThemeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.contains('theme-dark');
    document.body.className = isDark ? 'theme-light' : 'theme-dark';
    localStorage.setItem('weaver-theme', document.body.className);
    updateThemeIcon();
    nomogram.render();
  });

  function updateThemeIcon() {
    const isDark = document.body.classList.contains('theme-dark');
    btnThemeToggle.querySelector('.icon-theme').textContent = isDark ? '☀️' : '🌙';
  }

  function recalculate() {
    const checkedSex = document.querySelector('input[name="child-sex"]:checked');
    const sex = checkedSex ? checkedSex.value : '1';
    const ageMonths = parseFloat(ageMonthsInput.value) || 0;
    const childHc = parseFloat(childHcInput.value);
    const fatherHc = parseFloat(fatherHcInput.value);
    const motherHc = parseFloat(motherHcInput.value);

    if (isNaN(childHc) || isNaN(fatherHc) || isNaN(motherHc)) return;

    const childNorm = getChildNorms(sex, ageMonths);
    const zChild = (childHc - childNorm.mean) / childNorm.sd;

    const zFather = (fatherHc - WEAVER_TABLES.adults.father.mean) / WEAVER_TABLES.adults.father.sd;
    const zMother = (motherHc - WEAVER_TABLES.adults.mother.mean) / WEAVER_TABLES.adults.mother.sd;
    const zParental = (zFather + zMother) / 2.0;

    const r = 0.48;
    const sigmaRes = Math.sqrt(1 - (r * r));
    const zAdj = (zChild - r * zParental) / sigmaRes;

    scoreZChild.textContent = formatZ(zChild);
    scoreZFather.textContent = formatZ(zFather);
    scoreZMother.textContent = formatZ(zMother);
    scoreZParental.textContent = formatZ(zParental);
    scoreZAdj.textContent = formatZ(zAdj);

    nomogram.setResult({
      zChild,
      zFather,
      zMother,
      zParental,
      zAdjusted: zAdj
    });
  }

  [ageMonthsInput, childHcInput, fatherHcInput, motherHcInput].forEach((el) => {
    el.addEventListener('input', recalculate);
  });

  sexInputs.forEach((radio) => {
    radio.addEventListener('change', recalculate);
  });

  document.getElementById('btn-calc')?.addEventListener('click', recalculate);

  document.getElementById('btn-reset')?.addEventListener('click', () => {
    document.getElementById('sex-male').checked = true;
    ageMonthsInput.value = 18;
    childHcInput.value = 51.5;
    fatherHcInput.value = 59.0;
    motherHcInput.value = 57.5;
    recalculate();
  });

  // Populate reference table in Tab 2
  const tbody = document.getElementById('ref-table-body');
  if (tbody) {
    let rowsHtml = '';
    const males = WEAVER_TABLES.male;
    const females = WEAVER_TABLES.female;
    for (let i = 0; i < males.length; i++) {
      rowsHtml += `
        <tr>
          <td><strong>${males[i].label}</strong></td>
          <td>${males[i].mean.toFixed(2)}</td>
          <td>${males[i].sd.toFixed(2)}</td>
          <td>${females[i].mean.toFixed(2)}</td>
          <td>${females[i].sd.toFixed(2)}</td>
        </tr>
      `;
    }
    tbody.innerHTML = rowsHtml;
  }

  recalculate();
});
