// NusaLens charts: small, dependency-free SVG charts drawn from data.
// Every chart is built as a string of SVG markup, so the pages stay fast
// and the whole site works with no network request at all.

function fmtTick(v, unit) {
  if (Math.abs(v) >= 1000) return v.toLocaleString("en-US");
  if (Number.isInteger(v)) return String(v);
  return String(Math.round(v * 100) / 100);
}

function niceMax(values) {
  const m = Math.max(...values.map((v) => Math.abs(v)));
  if (m <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(m)));
  const n = m / p;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * p;
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Vertical bars, one per label. Negative values hang below the zero line.
export function barChart(trend, color) {
  const W = 640;
  const H = 300;
  const padL = 56;
  const padR = 12;
  const padT = 18;
  const padB = 44;
  const vals = trend.values;
  const max = niceMax(vals);
  const min = Math.min(0, ...vals);
  const span = max - min;
  const iw = W - padL - padR;
  const ih = H - padT - padB;
  const y = (v) => padT + ((max - v) / span) * ih;
  const zeroY = y(0);
  const slot = iw / vals.length;
  const bw = Math.min(64, slot * 0.58);
  let bars = "";
  let labels = "";
  vals.forEach((v, i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    const top = Math.min(y(v), zeroY);
    const h = Math.max(2, Math.abs(zeroY - y(v)));
    const neg = v < 0;
    bars += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${neg ? "#b3402e" : color}"/>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#12212b">${fmtTick(v)}</text>`;
    labels += `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${(H - 14).toFixed(1)}" text-anchor="middle" font-size="12" fill="#5a6b76">${esc(trend.labels[i])}</text>`;
  });
  const grid = [0, 0.5, 1]
    .map((f) => {
      const v = min + span * f;
      return `<line x1="${padL}" y1="${y(v).toFixed(1)}" x2="${W - padR}" y2="${y(v).toFixed(1)}" stroke="#e3e0d8" stroke-width="1"/><text x="${padL - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#8a97a1">${fmtTick(Math.round(v * 100) / 100)}</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart: ${esc(trend.labels.join(", "))}" class="chart">${grid}<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${W - padR}" y2="${zeroY.toFixed(1)}" stroke="#c9c4b8" stroke-width="1.5"/>${bars}${labels}</svg>`;
}

// Line chart with dots and value labels, for a series over time.
export function lineChart(trend, color) {
  const W = 640;
  const H = 300;
  const padL = 56;
  const padR = 20;
  const padT = 24;
  const padB = 44;
  const vals = trend.values;
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const pad = (hi - lo) * 0.18 || 1;
  const ymin = lo - pad;
  const ymax = hi + pad;
  const iw = W - padL - padR;
  const ih = H - padT - padB;
  const x = (i) => padL + (i / (vals.length - 1)) * iw;
  const y = (v) => padT + ((ymax - v) / (ymax - ymin)) * ih;
  const pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  let dots = "";
  vals.forEach((v, i) => {
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="5" fill="${color}" stroke="#fff" stroke-width="2"/>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 11).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#12212b">${fmtTick(v)}</text>`;
  });
  const grid = [0, 0.5, 1]
    .map((f) => {
      const v = ymin + (ymax - ymin) * f;
      return `<line x1="${padL}" y1="${y(v).toFixed(1)}" x2="${W - padR}" y2="${y(v).toFixed(1)}" stroke="#e3e0d8" stroke-width="1"/><text x="${padL - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#8a97a1">${fmtTick(Math.round(v * 100) / 100)}</text>`;
    })
    .join("");
  let labels = "";
  vals.forEach((v, i) => {
    const anchor = i === 0 ? "start" : i === vals.length - 1 ? "end" : "middle";
    labels += `<text x="${x(i).toFixed(1)}" y="${(H - 14).toFixed(1)}" text-anchor="${anchor}" font-size="12" fill="#5a6b76">${esc(trend.labels[i])}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart: ${esc(trend.labels.join(", "))}" class="chart">${grid}<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labels}</svg>`;
}

// Donut for a two-part split, with a legend and the first share in the middle.
export function donutChart(trend, color) {
  const W = 640;
  const H = 300;
  const cx = 170;
  const cy = 150;
  const r = 105;
  const inner = 68;
  const total = trend.values.reduce((a, b) => a + b, 0);
  const a0 = (trend.values[0] / total) * Math.PI * 2;
  const large = a0 > Math.PI ? 1 : 0;
  const x1 = cx + r * Math.sin(a0);
  const y1 = cy - r * Math.cos(a0);
  const second = "#c9c4b8";
  const arc = `M ${cx} ${cy - r} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${cx} ${cy} Z`;
  const rest = `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large ? 0 : 1} 0 ${cx} ${cy - r} L ${cx} ${cy} Z`;
  const hole = `<circle cx="${cx}" cy="${cy}" r="${inner}" fill="#fff"/>`;
  const legend = trend.labels
    .map(
      (lab, i) =>
        `<g><rect x="330" y="${105 + i * 44}" width="16" height="16" rx="3" fill="${i === 0 ? color : second}"/><text x="356" y="${118 + i * 44}" font-size="15" font-weight="700" fill="#12212b">${esc(lab)} — ${fmtTick(trend.values[i])}%</text></g>`,
    )
    .join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Donut chart: ${esc(trend.labels.join(" vs "))}" class="chart"><path d="${arc}" fill="${color}"/>${total - trend.values[0] > 0 ? `<path d="${rest}" fill="${second}"/>` : ""}${hole}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="30" font-weight="800" fill="#12212b">${fmtTick(trend.values[0])}%</text><text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="13" fill="#5a6b76">${esc(trend.labels[0])}</text>${legend}</svg>`;
}

// Pick the right chart for a trend object.
export function renderTrend(trend, color) {
  if (!trend) return "";
  if (trend.kind === "line") return lineChart(trend, color);
  if (trend.kind === "donut") return donutChart(trend, color);
  return barChart(trend, color);
}
