// Tiny SVG chart builders. Each returns an SVG string drawn
// from plain data: no library, no canvas, no network. All charts
// carry axis labels and value labels so a screenshot of one
// still reads on its own.

const INK = '#1d2433';
const FAINT = '#6a7285';
const ACCENT = '#2b4acb';
const ACCENT2 = '#c2497d';
const GRID = '#d9dce4';

function fmt(n) {
  return n.toLocaleString('en-US');
}

/** Vertical bars: items = [{label, value}], value formatted by fmtValue. */
export function barChart(items, { width = 640, height = 300, color = ACCENT, fmtValue = fmt, unit = '' } = {}) {
  const padL = 8, padR = 8, padT = 26, padB = 34;
  const max = Math.max(...items.map((d) => d.value)) * 1.12;
  const bw = (width - padL - padR) / items.length;
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  s += `<line x1="${padL}" y1="${height - padB}" x2="${width - padR}" y2="${height - padB}" stroke="${GRID}" stroke-width="2"/>`;
  items.forEach((d, i) => {
    const h = ((height - padT - padB) * d.value) / max;
    const x = padL + i * bw + bw * 0.16;
    const w = bw * 0.68;
    const y = height - padB - h;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${color}" rx="3"/>`;
    s += `<text x="${(x + w / 2).toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" class="cv">${fmtValue(d.value)}${unit}</text>`;
    s += `<text x="${(x + w / 2).toFixed(1)}" y="${height - padB + 20}" text-anchor="middle" class="cl">${d.label}</text>`;
  });
  return s + '</svg>';
}

/** Two-series line chart: rows = [{year, a, b}] with series names. */
export function lineChart(rows, { width = 640, height = 300, nameA = 'A', nameB = 'B' } = {}) {
  const padL = 44, padR = 14, padT = 30, padB = 34;
  const vals = rows.flatMap((r) => [r.a, r.b]);
  const min = Math.floor(Math.min(...vals) - 1);
  const max = Math.ceil(Math.max(...vals) + 1);
  const X = (i) => padL + (i * (width - padL - padR)) / (rows.length - 1);
  const Y = (v) => padT + ((max - v) * (height - padT - padB)) / (max - min);
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  for (let g = min; g <= max; g += 2) {
    s += `<line x1="${padL}" y1="${Y(g)}" x2="${width - padR}" y2="${Y(g)}" stroke="${GRID}"/>`;
    s += `<text x="${padL - 6}" y="${Y(g) + 4}" text-anchor="end" class="cl">${g}</text>`;
  }
  const path = (key) => rows.map((r, i) => `${i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(r[key]).toFixed(1)}`).join(' ');
  s += `<path d="${path('a')}" fill="none" stroke="${ACCENT}" stroke-width="2.5"/>`;
  s += `<path d="${path('b')}" fill="none" stroke="${ACCENT2}" stroke-width="2.5"/>`;
  rows.forEach((r, i) => {
    s += `<circle cx="${X(i)}" cy="${Y(r.a)}" r="3.5" fill="${ACCENT}"/>`;
    s += `<circle cx="${X(i)}" cy="${Y(r.b)}" r="3.5" fill="${ACCENT2}"/>`;
    s += `<text x="${X(i)}" y="${height - padB + 20}" text-anchor="middle" class="cl">${r.year}</text>`;
  });
  s += `<circle cx="${padL + 4}" cy="12" r="4" fill="${ACCENT}"/><text x="${padL + 14}" y="16" class="cl">${nameA}</text>`;
  s += `<circle cx="${padL + 90}" cy="12" r="4" fill="${ACCENT2}"/><text x="${padL + 100}" y="16" class="cl">${nameB}</text>`;
  return s + '</svg>';
}

/** Horizontal bars for ranked lists: items = [{label, value}]. */
export function hbarChart(items, { width = 640, rowH = 34, color = ACCENT, fmtValue = fmt } = {}) {
  const padL = 96, padR = 92, padT = 6;
  const height = padT * 2 + items.length * rowH;
  const max = Math.max(...items.map((d) => d.value));
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  items.forEach((d, i) => {
    const y = padT + i * rowH;
    const w = ((width - padL - padR) * d.value) / max;
    s += `<text x="${padL - 8}" y="${y + rowH / 2 + 4}" text-anchor="end" class="cl">${d.label}</text>`;
    s += `<rect x="${padL}" y="${y + 5}" width="${w.toFixed(1)}" height="${rowH - 12}" fill="${color}" rx="3"/>`;
    s += `<text x="${padL + w + 7}" y="${y + rowH / 2 + 4}" class="cv">${fmtValue(d.value)}</text>`;
  });
  return s + '</svg>';
}

/** Donut of shares: parts = [{label, share, color}]. */
export function donut(parts, { size = 260 } = {}) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 8, inner = r * 0.58;
  let angle = -Math.PI / 2;
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" class="chart donut">`;
  for (const p of parts) {
    const sweep = (p.share / 100) * Math.PI * 2;
    const a0 = angle, a1 = angle + sweep;
    const large = sweep > Math.PI ? 1 : 0;
    const P = (rad, ang) => `${(cx + rad * Math.cos(ang)).toFixed(1)},${(cy + rad * Math.sin(ang)).toFixed(1)}`;
    s += `<path d="M${P(r, a0)} A${r},${r} 0 ${large} 1 ${P(r, a1)} L${P(inner, a1)} A${inner},${inner} 0 ${large} 0 ${P(inner, a0)} Z" fill="${p.color}"/>`;
    angle = a1;
  }
  return s + '</svg>';
}

export const COLORS = { ink: INK, faint: FAINT, accent: ACCENT, accent2: ACCENT2 };
