// Hàm dựng hình minh họa dạng HTML/SVG thuần (không cần JavaScript phía trình duyệt).

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const fmt = (n) => (Number.isInteger(n) ? n.toLocaleString('vi-VN') : n.toLocaleString('vi-VN', { maximumFractionDigits: 2 }));

// Song ngữ: trả về span tiếng Việt + span tiếng Anh (ẩn khi tắt chế độ song ngữ)
export const bi = (vi, en) => (en ? `<span class="l-vi">${esc(vi)}</span><span class="l-en">${esc(en)}</span>` : esc(vi));

function figure(title, inner, source, kind, title_en) {
  return `<figure class="viz viz-${kind}"><figcaption class="viz-title"><span>${bi(title, title_en)}</span></figcaption>${inner}${
    source ? `<p class="viz-src">Nguồn: ${esc(source)}</p>` : ''
  }</figure>`;
}

export function renderVisual(v) {
  if (!v) return '';
  if (v.type === 'bar') {
    const max = Math.max(...v.data.map((d) => d.value), 1);
    const rows = v.data
      .map(
        (d) =>
          `<div class="bar-row"><span class="bar-label">${bi(d.label, d.label_en)}</span><span class="bar-track"><span class="bar-fill" style="width:${((d.value / max) * 100).toFixed(1)}%"></span></span><span class="bar-val">${fmt(d.value)}${esc(v.unit)}</span></div>`
      )
      .join('');
    return figure(v.title, `<div class="bars">${rows}</div>`, v.source, 'bar', v.title_en);
  }
  if (v.type === 'compare') {
    const max = Math.max(...v.data.flatMap((d) => d.values), 1);
    const legend = `<div class="legend"><span><i class="s0"></i>${esc(v.series[0])}</span><span><i class="s1"></i>${esc(v.series[1])}</span></div>`;
    const rows = v.data
      .map(
        (d) =>
          `<div class="cmp-row"><span class="bar-label">${bi(d.label, d.label_en)}</span><span class="cmp-bars">${d.values
            .map(
              (x, i) =>
                `<span class="cmp-line"><span class="bar-track"><span class="bar-fill s${i}" style="width:${((x / max) * 100).toFixed(1)}%"></span></span><span class="bar-val">${fmt(x)}${esc(v.unit)}</span></span>`
            )
            .join('')}</span></div>`
      )
      .join('');
    return figure(v.title, legend + `<div class="bars">${rows}</div>`, v.source, 'compare', v.title_en);
  }
  if (v.type === 'flow') {
    const steps = v.steps
      .map((s, i) => `<li><span class="step-n">${i + 1}</span><strong>${bi(s.title, s.title_en)}</strong>${s.text ? `<span>${bi(s.text, s.text_en)}</span>` : ''}</li>`)
      .join('');
    return figure(v.title, `<ol class="flow">${steps}</ol>`, v.source, 'flow', v.title_en);
  }
  if (v.type === 'cards') {
    const items = v.items
      .map((s) => `<div class="vcard">${s.tag ? `<span class="vtag">${bi(s.tag, s.tag_en)}</span>` : ''}<strong>${esc(s.title)}</strong><p>${bi(s.text, s.text_en)}</p></div>`)
      .join('');
    return figure(v.title, `<div class="vcards">${items}</div>`, v.source, 'cards', v.title_en);
  }
  return '';
}

export function renderStats(stats) {
  if (!stats?.length) return '';
  return `<div class="stats">${stats
    .map((s) => `<div class="stat"><span class="stat-v">${esc(s.value)}</span><span class="stat-l">${bi(s.label, s.label_en)}</span></div>`)
    .join('')}</div>`;
}

// ---- Ảnh bìa sinh tự động theo chuyên mục + mã bài ----
export const PALETTE = {
  'xu-huong': ['#7A0019', '#EE0033', '#FF8FA6'],
  'giai-phap': ['#4A0012', '#A3002A', '#FF6680'],
  'ky-nang': ['#2B3036', '#5B6670', '#FF4D70'],
  'thi-truong': ['#15181B', '#3D4247', '#EE0033'],
  'hang-khong': ['#0B2A4A', '#1F5A96', '#EE0033'],
  'kien-thuc': ['#2A1F4A', '#5B4A9E', '#EE0033'],
};

function rng(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
}

export function coverSvg(slug, category) {
  const [dark, mid, light] = PALETTE[category] || PALETTE['xu-huong'];
  const r = rng(slug);
  const W = 1200, H = 520;
  const style = Math.floor(r() * 3);
  let shapes = '';
  if (style === 0) {
    // lưới chấm dữ liệu
    for (let x = 0; x < 24; x++)
      for (let y = 0; y < 10; y++) {
        const v = r();
        if (v < 0.35) continue;
        const rad = 3 + v * 14 * (0.4 + (x / 24) * 0.8);
        shapes += `<circle cx="${30 + x * 50}" cy="${30 + y * 52}" r="${rad.toFixed(1)}" fill="${v > 0.85 ? light : mid}" opacity="${(0.25 + v * 0.7).toFixed(2)}"/>`;
      }
  } else if (style === 1) {
    // cột biểu đồ
    const n = 28;
    for (let i = 0; i < n; i++) {
      const h = 60 + r() * 360 * (0.35 + i / n);
      shapes += `<rect x="${20 + i * 42}" y="${H - h}" width="28" height="${h.toFixed(0)}" rx="4" fill="${r() > 0.82 ? light : mid}" opacity="${(0.35 + r() * 0.6).toFixed(2)}"/>`;
    }
  } else {
    // đường kết nối mạng lưới
    const pts = Array.from({ length: 26 }, () => [40 + r() * (W - 80), 40 + r() * (H - 80)]);
    pts.forEach((p, i) => {
      pts.slice(i + 1).forEach((q) => {
        const d = Math.hypot(p[0] - q[0], p[1] - q[1]);
        if (d < 260) shapes += `<line x1="${p[0].toFixed(0)}" y1="${p[1].toFixed(0)}" x2="${q[0].toFixed(0)}" y2="${q[1].toFixed(0)}" stroke="${mid}" stroke-width="1.5" opacity="${(0.9 - d / 300).toFixed(2)}"/>`;
      });
    });
    pts.forEach((p, i) => (shapes += `<circle cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${i % 5 === 0 ? 11 : 5}" fill="${i % 5 === 0 ? light : mid}"/>`));
  }
  const id = 'g' + slug.replace(/[^a-z0-9]/gi, '').slice(-10);
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${dark}"/><stop offset="1" stop-color="${mid}" stop-opacity=".55"/></linearGradient></defs><rect width="${W}" height="${H}" fill="${dark}"/><rect width="${W}" height="${H}" fill="url(#${id})"/>${shapes}</svg>`;
}
