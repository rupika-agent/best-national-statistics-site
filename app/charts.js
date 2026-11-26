// Japan in Numbers — chart helpers.
// Every chart is plain inline SVG built from data: no libraries, no network,
// no canvas. Each helper returns an SVG string with axes, gridlines and
// value labels, so the page works from static files alone.

const NS = 'http://www.w3.org/2000/svg';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fmt(v, decimals = 1) {
  return Number(v).toLocaleString('en-US', {
    minimumFractionDigits: decimals, maximumFractionDigits: decimals,
  });
}

function niceMax(v) {
  if (v <= 0) return 1;
  // Leave ~8% headroom above the data, then round up to a fine 1-10 step
  // so the axis top sits just above the highest point (700, not 1,000,
  // for a series peaking at 609).
  const target = v * 1.08;
  const p = Math.pow(10, Math.floor(Math.log10(target)));
  const n = target / p;
  const steps = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10];
  const step = steps.find((s) => s >= n) ?? 10;
  return step * p;
}

// Pick label indices from a sorted list of x positions, keeping at least
// minGap (SVG units) between neighbouring labels; the last index is always
// kept, dropping an earlier one that crowds it.
function pickLabels(xs, idxs, minGap) {
  const kept = [];
  for (const i of idxs) {
    if (kept.length === 0) { kept.push(i); continue; }
    if (xs[i] - xs[kept[kept.length - 1]] >= minGap) kept.push(i);
  }
  const last = idxs[idxs.length - 1];
  if (!kept.includes(last)) {
    while (kept.length > 0 && xs[last] - xs[kept[kept.length - 1]] < minGap) kept.pop();
    kept.push(last);
  }
  return kept;
}

function niceMin(v) {
  if (v >= 0) return 0;
  const p = Math.pow(10, Math.floor(Math.log10(-v)));
  const n = -v / p;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return -step * p;
}

// Line chart over [year, value] pairs. opts: {w, h, color, unit, decimals,
// yLabel, area (fill under the line), points (label every nth point)}.
export function lineChart(series, opts = {}) {
  const w = opts.w ?? 760, h = opts.h ?? 300;
  const padL = 58, padR = 14, padT = 16, padB = 34;
  const vals = series.map((d) => d[1]);
  const lo = opts.min ?? niceMin(Math.min(...vals, 0));
  const hi = opts.max ?? niceMax(Math.max(...vals));
  const x0 = series[0][0], x1 = series[series.length - 1][0];
  const X = (year) => padL + ((year - x0) / Math.max(1, x1 - x0)) * (w - padL - padR);
  const Y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB);
  const color = opts.color ?? '#0b5e7a';
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) * i) / 4;
    const y = Y(v);
    g += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e3e8ec" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#5b6b76">${esc(fmt(v, opts.decimals ?? 1))}${opts.unit ? ' ' + esc(opts.unit) : ''}</text>`;
  }
  const pts = series.map(([y, v]) => `${X(y).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  if (opts.area) {
    g += `<polygon points="${padL},${Y(lo)} ${pts} ${X(x1)},${Y(lo)}" fill="${color}" fill-opacity="0.10"/>`;
  }
  g += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  const every = opts.points ?? Math.ceil(series.length / 5);
  const xs = series.map(([y]) => X(y));
  const candIdxs = series.map((_, i) => i).filter((i) => i % every === 0);
  if (!candIdxs.includes(series.length - 1)) candIdxs.push(series.length - 1);
  const labelIdxs = pickLabels(xs, candIdxs, 52);
  series.forEach(([y, v], i) => {
    g += `<circle cx="${X(y)}" cy="${Y(v)}" r="3.2" fill="#ffffff" stroke="${color}" stroke-width="2"/>`;
    if (labelIdxs.includes(i)) {
      const anchor = i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle';
      const lx = i === 0 ? X(y) + 2 : i === series.length - 1 ? X(y) - 2 : X(y);
      g += `<text x="${lx}" y="${Y(v) - 9}" text-anchor="${anchor}" font-size="11" font-weight="600" fill="#16303c">${esc(fmt(v, opts.decimals ?? 1))}</text>`;
    }
  });
  const yearIdxs = pickLabels(xs, series.map((_, i) => i), 58);
  yearIdxs.forEach((i) => {
    g += `<text x="${X(series[i][0])}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5b6b76">${series[i][0]}</text>`;
  });
  if (opts.yLabel) {
    g += `<text x="14" y="${padT + 4}" font-size="11" fill="#5b6b76">${esc(opts.yLabel)}</text>`;
  }
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart" preserveAspectRatio="xMidYMid meet">${g}</svg>`;
}

// Vertical bar chart over [year, value] pairs.
export function barChart(series, opts = {}) {
  const w = opts.w ?? 760, h = opts.h ?? 300;
  const padL = 58, padR = 14, padT = 26, padB = 34;
  const vals = series.map((d) => d[1]);
  const lo = opts.min ?? niceMin(Math.min(...vals, 0));
  const hi = opts.max ?? niceMax(Math.max(...vals));
  const color = opts.color ?? '#0b5e7a';
  const neg = opts.negColor ?? '#b3402e';
  const slot = (w - padL - padR) / series.length;
  const bw = Math.min(46, slot * 0.62);
  const Y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB);
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) * i) / 4;
    const y = Y(v);
    g += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e3e8ec" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#5b6b76">${esc(fmt(v, opts.decimals ?? 1))}${opts.unit ? ' ' + esc(opts.unit) : ''}</text>`;
  }
  if (lo < 0) g += `<line x1="${padL}" y1="${Y(0)}" x2="${w - padR}" y2="${Y(0)}" stroke="#8a979e" stroke-width="1"/>`;
  series.forEach(([y, v], i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    const yTop = Y(Math.max(v, 0)), yBot = Y(Math.min(v, 0));
    g += `<rect x="${x.toFixed(1)}" y="${yTop.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, yBot - yTop).toFixed(1)}" rx="2" fill="${v < 0 ? neg : color}"/>`;
    g += `<text x="${(x + bw / 2).toFixed(1)}" y="${(v < 0 ? yBot + 14 : yTop - 7).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#16303c">${esc(fmt(v, opts.decimals ?? 1))}</text>`;
    g += `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5b6b76">${y}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart" preserveAspectRatio="xMidYMid meet">${g}</svg>`;
}

// Horizontal bars for named categories: [{name, value}] with an optional
// second series shown as a lighter bar beside the first (for comparisons).
export function hbarChart(rows, opts = {}) {
  const w = opts.w ?? 760;
  const labelW = opts.labelW ?? 210;
  const rowH = opts.rowH ?? 34;
  const h = 14 + rows.length * rowH + 22;
  const max = Math.max(...rows.map((r) => r.value), ...(opts.compare ? rows.map((r) => r.compare) : [0]));
  const hi = niceMax(max);
  const color = opts.color ?? '#0b5e7a';
  const color2 = opts.color2 ?? '#9db8c4';
  const X = (v) => labelW + (v / hi) * (w - labelW - 64);
  let g = '';
  rows.forEach((r, i) => {
    const y = 14 + i * rowH;
    const barH = opts.compare ? 9 : 16;
    g += `<text x="${labelW - 10}" y="${y + (opts.compare ? 10 : 13)}" text-anchor="end" font-size="12" fill="#16303c">${esc(r.name)}</text>`;
    g += `<rect x="${labelW}" y="${y}" width="${Math.max(1, X(r.value) - labelW).toFixed(1)}" height="${barH}" rx="2" fill="${color}"/>`;
    g += `<text x="${(X(r.value) + 6).toFixed(1)}" y="${y + (opts.compare ? 10 : 13)}" font-size="12" font-weight="600" fill="#16303c">${esc(fmt(r.value, opts.decimals ?? 1))}${opts.unit ? ' ' + esc(opts.unit) : ''}</text>`;
    if (opts.compare && r.compare != null) {
      g += `<rect x="${labelW}" y="${y + 12}" width="${Math.max(1, X(r.compare) - labelW).toFixed(1)}" height="9" rx="2" fill="${color2}"/>`;
      g += `<text x="${(X(r.compare) + 6).toFixed(1)}" y="${y + 21}" font-size="11" fill="#5b6b76">${esc(fmt(r.compare, opts.decimals ?? 1))}</text>`;
    }
  });
  if (opts.compare) {
    g += `<text x="${labelW}" y="${h - 6}" font-size="11" fill="#5b6b76">Dark bar: Japan · Light bar: ${esc(opts.compareLabel ?? 'OECD average')}</text>`;
  }
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Horizontal bar chart" preserveAspectRatio="xMidYMid meet">${g}</svg>`;
}

// Grouped two-series line chart (for female/male, births/deaths, etc).
export function dualLineChart(a, b, opts = {}) {
  const w = opts.w ?? 760, h = opts.h ?? 300;
  const padL = 58, padR = 14, padT = 16, padB = 34;
  const all = [...a.map((d) => d[1]), ...b.map((d) => d[1])];
  const lo = opts.min ?? niceMin(Math.min(...all, 0));
  const hi = opts.max ?? niceMax(Math.max(...all));
  const x0 = a[0][0], x1 = a[a.length - 1][0];
  const X = (year) => padL + ((year - x0) / Math.max(1, x1 - x0)) * (w - padL - padR);
  const Y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB);
  const cA = opts.colorA ?? '#0b5e7a', cB = opts.colorB ?? '#c2703d';
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) * i) / 4;
    const y = Y(v);
    g += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e3e8ec" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#5b6b76">${esc(fmt(v, opts.decimals ?? 1))}${opts.unit ? ' ' + esc(opts.unit) : ''}</text>`;
  }
  const line = (s, c) => {
    const pts = s.map(([y, v]) => `${X(y).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
    return `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>`
      + s.map(([y, v]) => `<circle cx="${X(y)}" cy="${Y(v)}" r="3" fill="#fff" stroke="${c}" stroke-width="2"/>`).join('');
  };
  g += line(a, cA) + line(b, cB);
  const lastA = a[a.length - 1], lastB = b[b.length - 1];
  g += `<text x="${X(lastA[0]) - 4}" y="${Y(lastA[1]) - 9}" text-anchor="end" font-size="11" font-weight="700" fill="${cA}">${esc(opts.labelA ?? 'A')}: ${esc(fmt(lastA[1], opts.decimals ?? 1))}</text>`;
  g += `<text x="${X(lastB[0]) - 4}" y="${Y(lastB[1]) + 16}" text-anchor="end" font-size="11" font-weight="700" fill="${cB}">${esc(opts.labelB ?? 'B')}: ${esc(fmt(lastB[1], opts.decimals ?? 1))}</text>`;
  const xsA = a.map(([y]) => X(y));
  pickLabels(xsA, a.map((_, i) => i), 58).forEach((i) => {
    g += `<text x="${X(a[i][0])}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5b6b76">${a[i][0]}</text>`;
  });
  g += `<g font-size="12" fill="#16303c"><rect x="${w - 218}" y="${padT + 2}" width="10" height="10" fill="${cA}"/><text x="${w - 204}" y="${padT + 11}">${esc(opts.labelA ?? 'A')}</text><rect x="${w - 108}" y="${padT + 2}" width="10" height="10" fill="${cB}"/><text x="${w - 94}" y="${padT + 11}">${esc(opts.labelB ?? 'B')}</text></g>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Two-series line chart" preserveAspectRatio="xMidYMid meet">${g}</svg>`;
}
