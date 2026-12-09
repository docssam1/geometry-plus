// 지오메트리 Plus 전용 문제 생성기 — 문제은행에 없던 사고력 세기 유형(원장 2026-12-08 「관련된 학습문제도」).
// 학습지(sheet.js)가 문제은행 유형과 같은 꼴로 부른다: GP_TYPES[id] = { id, label, middle, generator }, generator({ difficulty }) → { prompt, answer, visual }.
// 답은 그림과 같은 모형에서 따로 세어 맞춰 본다(맞지 않으면 그 문제는 버린다).
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto" role="img">${body}</svg>`;
const INK = "#191511", SOFT = "#7a6f5c";

// 선 n개(평행 없음, 세 선이 한 점에서 만나지 않음)를 한 원의 접선으로 그린다
function linesFigure(n) {
  const cx = 130, cy = 95, r = 34, body = [];
  for (let i = 0; i < n; i += 1) {
    const a = (200 + (135 / Math.max(1, n - 1)) * i) * Math.PI / 180, nx = Math.cos(a), ny = Math.sin(a);
    const qx = cx + nx * r, qy = cy + ny * r, dx = -ny, dy = nx;
    body.push(`<line x1="${(qx - dx * 120).toFixed(1)}" y1="${(qy - dy * 120).toFixed(1)}" x2="${(qx + dx * 120).toFixed(1)}" y2="${(qy + dy * 120).toFixed(1)}" stroke="${INK}" stroke-width="1.8"/>`);
  }
  return svg(260, 190, `<defs><clipPath id="gpc"><rect width="260" height="190"/></clipPath></defs><g clip-path="url(#gpc)">${body.join("")}</g>`);
}
// 한 점에서 나온 반직선 n개
function raysFigure(n) {
  const ox = 130, oy = 150, body = [];
  for (let i = 0; i < n; i += 1) {
    const a = (200 + (140 / Math.max(1, n - 1)) * i) * Math.PI / 180;
    const x = ox + Math.cos(a) * 110, y = oy + Math.sin(a) * 110;
    body.push(`<line x1="${ox}" y1="${oy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${INK}" stroke-width="1.8"/>`);
    const hx = Math.cos(a), hy = Math.sin(a);
    body.push(`<path d="M${(x - hx * 9 - hy * 5).toFixed(1)} ${(y - hy * 9 + hx * 5).toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)} L${(x - hx * 9 + hy * 5).toFixed(1)} ${(y - hy * 9 - hx * 5).toFixed(1)}" fill="none" stroke="${INK}" stroke-width="1.8"/>`);
  }
  return svg(260, 170, `${body.join("")}<circle cx="${ox}" cy="${oy}" r="3.5" fill="${INK}"/>`);
}
// 가로 w칸 · 세로 h칸 모눈, (c, r) 칸에 별
function starGrid(w, h, c, r) {
  const u = 34, x0 = 10, y0 = 10, body = [];
  for (let i = 0; i <= w; i += 1) body.push(`<line x1="${x0 + i * u}" y1="${y0}" x2="${x0 + i * u}" y2="${y0 + h * u}" stroke="${INK}" stroke-width="1.6"/>`);
  for (let j = 0; j <= h; j += 1) body.push(`<line x1="${x0}" y1="${y0 + j * u}" x2="${x0 + w * u}" y2="${y0 + j * u}" stroke="${INK}" stroke-width="1.6"/>`);
  const sx = x0 + c * u + u / 2, sy = y0 + r * u + u / 2, pts = Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 5.5 : 12; return `${(sx + Math.cos(a) * rr).toFixed(1)},${(sy + Math.sin(a) * rr).toFixed(1)}`; }).join(" ");
  return svg(w * u + 20, h * u + 20, `${body.join("")}<polygon points="${pts}" fill="#f5c342" stroke="#a87c22" stroke-width="1"/>`);
}
// 별이 들어간 직사각형을 하나하나 세기(검산)
function countStar(w, h, c, r) {
  let n = 0;
  for (let x1 = 0; x1 < w; x1 += 1) for (let x2 = x1; x2 < w; x2 += 1) for (let y1 = 0; y1 < h; y1 += 1) for (let y2 = y1; y2 < h; y2 += 1) if (x1 <= c && c <= x2 && y1 <= r && r <= y2) n += 1;
  return n;
}
// 교점을 실제로 세기(접선 n개의 서로 다른 교점 수)
const countPairs = (n) => { let k = 0; for (let i = 0; i < n; i += 1) for (let j = i + 1; j < n; j += 1) k += 1; return k; };
const fig = (html) => ({ kind: "c2", html });

export const GP_TYPES = {
  "gp-intersection-count": {
    id: "gp-intersection-count", label: "선이 만나서 생기는 교점의 최대 개수", middle: "사고력 세기",
    generator({ difficulty = 2 }) {
      if (difficulty <= 1) { const n = rnd(3, 5); return { prompt: `직선 ${n}개가 그림처럼 서로 만납니다. 교점은 모두 몇 개인가요?`, answer: `${countPairs(n)}개`, visual: fig(linesFigure(n)) }; }
      if (difficulty === 2) { const n = rnd(6, 12); return { prompt: `직선 ${n}개를 그었습니다. 어느 두 직선도 평행하지 않고, 세 직선이 한 점에서 만나지 않을 때 교점은 모두 몇 개인가요?`, answer: `${countPairs(n)}개`, visual: null }; }
      const n = rnd(8, 20), m = countPairs(n); return { prompt: `어느 두 직선도 평행하지 않고 세 직선이 한 점에서 만나지 않도록 직선을 그었더니 교점이 ${m}개 생겼습니다. 직선은 몇 개인가요?`, answer: `${n}개`, visual: null };
    }
  },
  "gp-region-count": {
    id: "gp-region-count", label: "원을 곧은 선으로 자를 때 생기는 조각(영역)의 수", middle: "사고력 세기",
    generator({ difficulty = 2 }) {
      const most = (n) => 1 + countPairs(n + 1);   // 1 + (1 + 2 + … + n)
      if (difficulty <= 1) { const n = rnd(3, 5); return { prompt: `피자를 곧은 칼로 ${n}번 잘랐습니다. 조각이 가장 많을 때 몇 조각인가요?`, answer: `${most(n)}조각`, visual: null }; }
      if (difficulty === 2) { const n = rnd(6, 12); return { prompt: `피자를 곧은 칼로 ${n}번 자를 때 생기는 조각은 가장 적으면 몇 조각, 가장 많으면 몇 조각인가요?`, answer: `가장 적으면 ${n + 1}조각, 가장 많으면 ${most(n)}조각`, visual: null }; }
      const n = rnd(7, 15); return { prompt: `피자를 곧은 칼로 몇 번 잘랐더니 조각이 가장 많을 때 ${most(n)}조각이 되었습니다. 몇 번 자른 것인가요?`, answer: `${n}번`, visual: null };
    }
  },
  "gp-angle-count": {
    id: "gp-angle-count", label: "한 점에서 그은 반직선이 만드는 크고 작은 각의 수", middle: "사고력 세기",
    generator({ difficulty = 2 }) {
      if (difficulty <= 1) { const n = rnd(3, 5); return { prompt: `한 점에서 반직선 ${n}개를 그렸습니다. 그림에서 찾을 수 있는 크고 작은 각은 모두 몇 개인가요?`, answer: `${countPairs(n)}개`, visual: fig(raysFigure(n)) }; }
      if (difficulty === 2) { const n = rnd(6, 12); return { prompt: `한 점에서 반직선 ${n}개를 그렸습니다. 반직선 두 개로 만들어지는 크고 작은 각은 모두 몇 개인가요?`, answer: `${countPairs(n)}개`, visual: null }; }
      const n = rnd(7, 16); return { prompt: `한 점에서 반직선을 몇 개 그렸더니 크고 작은 각이 모두 ${countPairs(n)}개 생겼습니다. 반직선은 몇 개인가요?`, answer: `${n}개`, visual: null };
    }
  },
  "gp-star-cell": {
    id: "gp-star-cell", label: "별 칸이 들어간 크고 작은 사각형의 수", middle: "사고력 세기",
    generator({ difficulty = 2 }) {
      const [w, h] = difficulty <= 1 ? pick([[3, 2], [3, 3], [4, 2]]) : difficulty === 2 ? pick([[4, 3], [5, 3], [4, 4]]) : pick([[5, 4], [6, 4], [5, 5]]);
      const c = rnd(0, w - 1), r = rnd(0, h - 1), want = (c + 1) * (w - c) * (r + 1) * (h - r);
      if (want !== countStar(w, h, c, r)) return null;   // 곱으로 센 것과 하나하나 센 것이 다르면 버린다
      return { prompt: "그림에서 별이 그려진 칸을 포함하는 크고 작은 사각형은 모두 몇 개인가요?", answer: `${want}개`, visual: fig(starGrid(w, h, c, r)) };
    }
  }
};

// ───────────────────────────────────────────────────────────────────────────────
// 문제은행에 맞는 유형이 없던 편 25개의 전용 생성기(원장 2026-12-08). 작도·증명 편은 컴퍼스로 직접 그리게 하지 않고
// 「작도한 결과에서 값을 구하거나 작도 순서를 고르는」 문제로 낸다. 그림은 모두 좌표 모형(y가 위)에서 그리고,
// 각 유형의 verify(p)가 p.model 의 좌표로 답을 따로 다시 계산해 맞춰 본다(check.mjs). 안 맞는 문제는 생성 때 null.
const RAD = Math.PI / 180;
const FONT = "Pretendard,'Apple SD Gothic Neo','Malgun Gothic',sans-serif";
const f1 = (v) => Math.round(v * 10) / 10;
const fmt = (v) => String(Math.round(v * 10) / 10);
const close = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const POINTS = "ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ";
const P = (x, y) => ({ x, y });
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const angDeg = (o, a, b) => { const ux = a.x - o.x, uy = a.y - o.y, vx = b.x - o.x, vy = b.y - o.y; return Math.acos(Math.max(-1, Math.min(1, (ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy))))) / RAD; };
const polar = (o, r, deg) => P(o.x + r * Math.cos(deg * RAD), o.y + r * Math.sin(deg * RAD));
const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
const shoelace = (pts) => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p.x * q.y - q.x * p.y; }, 0)) / 2;
const nums = (s) => (String(s).match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const shuffle = (list) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// (a, b, c) 피타고라스 세 수(변 둘 + 빗변), 크기를 곱해 키운다
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
const triple = (maxHyp = 30) => { const base = pick(TRIPLES.filter((b) => b[2] <= maxHyp)); const ks = [1, 2, 3, 4, 5, 6].filter((k) => base[2] * k <= maxHyp); const k = pick(ks); const t = base.map((v) => v * k); return Math.random() < 0.5 ? t : [t[1], t[0], t[2]]; };

// 좌표 모형 → 그림 칸(위가 +y). 늘 같은 비율로 키운다
function fit(points, W, H, { pad = 30, maxScale = 80 } = {}) {
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const s = Math.min(maxScale, (W - 2 * pad) / Math.max(1e-9, x1 - x0), (H - 2 * pad) / Math.max(1e-9, y1 - y0));
  const ox = (W - s * (x1 - x0)) / 2 - s * x0, oy = (H - s * (y1 - y0)) / 2 + s * y1;
  const m = (p) => P(ox + s * p.x, oy - s * p.y);
  m.s = s; return m;
}
const stroke = (w = 1.8, c = INK, dash = "") => `stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""} stroke-linecap="round" stroke-linejoin="round" fill="none"`;
const seg = (a, b, o = {}) => `<line x1="${f1(a.x)}" y1="${f1(a.y)}" x2="${f1(b.x)}" y2="${f1(b.y)}" ${stroke(o.w, o.c, o.dash)}/>`;
const poly = (pts, o = {}) => `<polygon points="${pts.map((p) => `${f1(p.x)},${f1(p.y)}`).join(" ")}" ${stroke(o.w, o.c, o.dash).replace('fill="none"', `fill="${o.fill || "none"}"`)}/>`;
const dot = (p, r = 3, c = INK) => `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${r}" fill="${c}"/>`;
const circ = (c, r, o = {}) => `<circle cx="${f1(c.x)}" cy="${f1(c.y)}" r="${f1(r)}" ${stroke(o.w, o.c, o.dash)}/>`;
const text = (x, y, s, { size = 15, c = INK, weight = 600, anchor = "middle", halo = false } = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" dominant-baseline="central" style="font-family:${FONT};font-size:${size}px;font-weight:${weight};fill:${c};${halo ? "stroke:#fff;stroke-width:4px;paint-order:stroke;stroke-linejoin:round" : "stroke:none"}">${s}</text>`;
// 점 이름: 그림 가운데에서 바깥쪽으로 밀어 낸다
const nameAt = (p, s, from, d = 13) => { let dx = p.x - from.x, dy = p.y - from.y; const l = Math.hypot(dx, dy) || 1; if (l < 1e-6) { dx = 0; dy = -1; } else { dx /= l; dy /= l; } return text(p.x + dx * d, p.y + dy * d, s); };
const dirName = (p, s, ux, uy, d = 13) => { const l = Math.hypot(ux, uy) || 1; return text(p.x + ux / l * d, p.y + uy / l * d, s); };
const rightMark = (o, a, b, s = 8) => { const ux = a.x - o.x, uy = a.y - o.y, vx = b.x - o.x, vy = b.y - o.y, lu = Math.hypot(ux, uy), lv = Math.hypot(vx, vy); const p1 = P(o.x + ux / lu * s, o.y + uy / lu * s), p2 = P(p1.x + vx / lv * s, p1.y + vy / lv * s), p3 = P(o.x + vx / lv * s, o.y + vy / lv * s); return `<path d="M${f1(p1.x)} ${f1(p1.y)} L${f1(p2.x)} ${f1(p2.y)} L${f1(p3.x)} ${f1(p3.y)}" ${stroke(1.2, INK)}/>`; };
// 같은 길이 표시(짧은 가로줄)
const tick = (a, b, n = 1) => { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, l = Math.hypot(b.x - a.x, b.y - a.y) || 1, tx = (b.x - a.x) / l, ty = (b.y - a.y) / l, nx = -ty, ny = tx; let o = ""; for (let i = 0; i < n; i += 1) { const off = (i - (n - 1) / 2) * 4; o += `<line x1="${f1(mx + tx * off + nx * 5)}" y1="${f1(my + ty * off + ny * 5)}" x2="${f1(mx + tx * off - nx * 5)}" y2="${f1(my + ty * off - ny * 5)}" ${stroke(1.3, INK)}/>`; } return o; };
// 각호: o 중심, 두 점 a·b 쪽으로 반지름 r (화면 좌표). 호는 꼭짓점 중심·두 변 위·안쪽 한 방향(스킬 gfield-angle-marks)
const arcMark = (o, a, b, r, o2 = {}) => {
  const ua = Math.atan2(a.y - o.y, a.x - o.x), ub = Math.atan2(b.y - o.y, b.x - o.x);
  const p1 = P(o.x + r * Math.cos(ua), o.y + r * Math.sin(ua)), p2 = P(o.x + r * Math.cos(ub), o.y + r * Math.sin(ub));
  const cross = Math.cos(ua) * Math.sin(ub) - Math.sin(ua) * Math.cos(ub);
  return `<path d="M${f1(p1.x)} ${f1(p1.y)} A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${f1(p2.x)} ${f1(p2.y)}" ${stroke(o2.w || 1.4, o2.c || INK)}/>`;
};
// 각 값 글자는 두 변에서 멀리: 호 바깥쪽 여러 자리를 훑어 가장 한가한 곳에 둔다
function angText(o, a, b, r, label, rays, reach = 62) {
  const ua = Math.atan2(a.y - o.y, a.x - o.x), ub0 = Math.atan2(b.y - o.y, b.x - o.x);
  let d = ub0 - ua; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
  const dirs = (rays || [a, b]).map((p) => { const l = Math.hypot(p.x - o.x, p.y - o.y) || 1; return [(p.x - o.x) / l, (p.y - o.y) / l]; });
  let best = null;
  for (let k = 0; k <= 20; k += 1) for (let rr = r + 11; rr <= r + reach; rr += 5) {
    const t = ua + d * (0.18 + 0.64 * k / 20), x = rr * Math.cos(t), y = rr * Math.sin(t);
    let clear = 99; for (const [ux, uy] of dirs) { const dt = x * ux + y * uy; clear = Math.min(clear, dt > 0 ? Math.abs(x * uy - y * ux) : Math.hypot(x, y)); }
    const score = Math.min(clear, 19) * 10 - Math.abs(k - 10) * 0.6 - (rr - r) * 0.12;
    if (!best || score > best.score) best = { score, x, y };
  }
  return text(o.x + best.x, o.y + best.y, label, { size: 14 });
}
// 길이 표시: 바깥 곡선 점선 + 가운데 끊은 자리에 글자(스킬 gfield-textbook-design 4-3, 문제은행 length-dim.js와 같은 그림)
function dimArc(a, b, bend, label, { size = 13 } = {}) {
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / len, ny = (b.x - a.x) / len;
  const w0 = [...String(label)].reduce((s, ch) => s + (/[0-9.]/.test(ch) ? 0.56 : /[a-z]/i.test(ch) ? 0.58 : /[?]/.test(ch) ? 0.7 : 0.95) * size, 0);
  bend = (Math.sign(bend) || 1) * Math.max(Math.abs(bend), Math.abs(nx) * w0 / 2 + Math.abs(ny) * size * 0.55 + 7);   // 글자 상자가 선분에 닿지 않게 곡선을 바깥으로 밀어 낸다
  const cx = (a.x + b.x) / 2 + nx * bend * 2, cy = (a.y + b.y) / 2 + ny * bend * 2;
  const at = (t) => [(1 - t) ** 2 * a.x + 2 * (1 - t) * t * cx + t * t * b.x, (1 - t) ** 2 * a.y + 2 * (1 - t) * t * cy + t * t * b.y];
  const [mx, my] = at(0.5);
  const w = [...String(label)].reduce((s, ch) => s + (/[0-9.]/.test(ch) ? 0.56 : /[a-z]/i.test(ch) ? 0.58 : /[?]/.test(ch) ? 0.7 : 0.95) * size, 0), h = size * 1.1;
  const outside = w + 8 > len * 0.6, sgn = Math.sign(bend) || 1, reach = Math.abs(nx) * w / 2 + Math.abs(ny) * h / 2 + 3;
  const ax = outside ? mx + nx * sgn * reach : mx, ay = outside ? my + ny * sgn * reach : my;
  const inside = (t) => { const [px, py] = at(t); return Math.abs(px - ax) <= w / 2 + 4 && Math.abs(py - ay) <= h / 2 + 4; };
  let t0 = 0.5, t1 = 0.5;
  if (!outside) { while (t0 > 0 && inside(t0 - 0.002)) t0 -= 0.002; while (t1 < 1 && inside(t1 + 0.002)) t1 += 0.002; }
  const piece = (ta, tb) => { const [sx, sy] = at(ta), [ex, ey] = at(tb); const qx = a.x * (1 - ta) * (1 - tb) + cx * ((1 - ta) * tb + ta * (1 - tb)) + b.x * ta * tb, qy = a.y * (1 - ta) * (1 - tb) + cy * ((1 - ta) * tb + ta * (1 - tb)) + b.y * ta * tb; return `<path d="M${f1(sx)} ${f1(sy)} Q${f1(qx)} ${f1(qy)} ${f1(ex)} ${f1(ey)}" style="fill:none;stroke:#5f6b66;stroke-width:.9px;stroke-dasharray:3.5 2.8;stroke-linecap:round"/>`; };
  return (outside ? piece(0, 1) : piece(0, t0) + piece(t1, 1)) + text(ax, ay + 1, label, { size, weight: 500, c: "#24302b" });
}
// 안쪽 호(compass 자국): 중심 c, 반지름 r, 중심 방향 deg(수학 각) 둘레 ±span 도
const arcAt = (c, r, deg, span, o = {}) => { const p1 = P(c.x + r * Math.cos((deg - span) * RAD), c.y - r * Math.sin((deg - span) * RAD)), p2 = P(c.x + r * Math.cos((deg + span) * RAD), c.y - r * Math.sin((deg + span) * RAD)); return `<path d="M${f1(p1.x)} ${f1(p1.y)} A${f1(r)} ${f1(r)} 0 0 0 ${f1(p2.x)} ${f1(p2.y)}" ${stroke(o.w || 1.2, o.c || SOFT, o.dash)}/>`; };
const arrow = (a, b, o = {}) => { const l = Math.hypot(b.x - a.x, b.y - a.y) || 1, ux = (b.x - a.x) / l, uy = (b.y - a.y) / l; return seg(a, b, o) + `<path d="M${f1(b.x - ux * 9 - uy * 5)} ${f1(b.y - uy * 9 + ux * 5)} L${f1(b.x)} ${f1(b.y)} L${f1(b.x - ux * 9 + uy * 5)} ${f1(b.y - uy * 9 - ux * 5)}" ${stroke(o.w, o.c)}/>`; };
const frame = (W, H, body) => svg(W, H, body);
const midLabel = (a, b, label, dy = 0) => text((a.x + b.x) / 2, (a.y + b.y) / 2 + dy, label, { size: 13, weight: 500, c: "#24302b", halo: true });
// 작도 순서 고르기: steps 는 (가)(나)… 글, deps 는 [앞, 뒤] 쌍. 보기 네 개 중 규칙을 모두 지키는 것은 정확히 하나
const KO = ["가", "나", "다", "라", "마"];
function orderChoice(steps, deps) {
  const n = steps.length, ok = (perm) => deps.every(([a, b]) => perm.indexOf(a) < perm.indexOf(b));
  const all = []; const rec = (cur, rest) => { if (!rest.length) { all.push(cur); return; } rest.forEach((v, i) => rec([...cur, v], rest.filter((_, j) => j !== i))); }; rec([], [...Array(n).keys()]);
  const good = pick(all.filter(ok)), bad = shuffle(all.filter((p) => !ok(p)));
  // 정답과 앞 두 걸음이 같은 오답이 하나쯤 섞이게(그럴듯한 오답)
  bad.sort((p, q) => (Number(q[0] === good[0]) + Number(q[1] === good[1])) - (Number(p[0] === good[0]) + Number(p[1] === good[1])) + (Math.random() - 0.5) * 0.4);
  const opts = shuffle([good, ...bad.slice(0, 3)]);
  const label = (p) => p.map((i) => `(${KO[i]})`).join(" → ");
  return { opts, good, answerNo: opts.findIndex((p) => p === good), text: steps.map((s, i) => `(${KO[i]}) ${s}`).join("\n") + "\n" + opts.map((p, i) => `${"①②③④"[i]} ${label(p)}`).join("\n"), validOptions: opts.filter(ok).length };
}
const orderProblem = (head, steps, deps) => { const o = orderChoice(steps, deps); return { prompt: `${head}\n${o.text}`, answer: `${"①②③④"[o.answerNo]} ${o.opts[o.answerNo].map((i) => `(${KO[i]})`).join(" → ")}`, visual: null, model: { order: { steps: steps.length, deps, opts: o.opts, answerNo: o.answerNo } } }; };
const verifyOrder = (p) => { const o = p.model.order; if (!o) return true; const ok = (perm) => o.deps.every(([a, b]) => perm.indexOf(a) < perm.indexOf(b)); return o.opts.filter(ok).length === 1 && ok(o.opts[o.answerNo]) && o.opts.every((q) => q.length === o.steps); };
const T = (id, label, middle, generator, verify) => ({ id, label, middle, generator, verify });

const add = (t) => { GP_TYPES[t.id] = t; return t; };

// ── basic1:1 점·선·면 ── (개념: 점이 움직이면 선, 선이 움직이면 면, 면이 움직이면 입체 / 꼭짓점·모서리·면)
const MOVE = [["점", "곧게 움직이면", "선분", 0], ["선분", "그 선분과 수직인 방향으로 움직이면", "직사각형(면)", 1], ["직사각형 모양의 면", "그 면과 수직인 방향으로 움직이면", "직육면체(입체)", 2]];
const KIND = ["선", "면", "입체"];
// 기둥·뿔의 꼭짓점·모서리·면 수를 모양을 직접 이어 세어 구한다(공식으로 쓰지 않는다)
function countSolid(kind, n) {
  const base = Array.from({ length: n }, (_, i) => i), edges = new Set(), faces = [];
  if (kind === "prism") {
    const top = base.map((i) => i + n); let v = 2 * n;
    base.forEach((i) => { edges.add(`${i}-${(i + 1) % n}`); edges.add(`${top[i]}-${top[(i + 1) % n]}`); edges.add(`${i}-${top[i]}`); });
    faces.push("b", "t"); base.forEach(() => faces.push("s"));
    return { v, e: edges.size, f: faces.length };
  }
  let v = n + 1;
  base.forEach((i) => { edges.add(`${i}-${(i + 1) % n}`); edges.add(`${i}-apex`); });
  faces.push("b"); base.forEach(() => faces.push("s"));
  return { v, e: edges.size, f: faces.length };
}
add(T("gp-point-line-plane", "점·선·면 — 움직여 만들고, 꼭짓점·모서리·면 세기", "점·선·면", ({ difficulty = 2 }) => {
  if (difficulty <= 1) {
    const q = pick([0, 0, 1, 1, 2]), m = MOVE[q], opts = ["선", "면", "입체"], ansNo = opts.indexOf(KIND[q]);
    // 만들어지는 것을 세 가지 중에서 고른다
    const ask = q === 0 ? "점이 곧게 움직이면 무엇이 만들어지나요?" : q === 1 ? "선분이 그 선분과 수직인 방향으로 움직이면 무엇이 만들어지나요?" : "직사각형 모양의 면이 그 면과 수직인 방향으로 움직이면 무엇이 만들어지나요?";
    return { prompt: `${ask}\n① 선　② 면　③ 입체`, answer: `${"①②③"[ansNo]} ${opts[ansNo]}`, visual: null, model: { kind: "move", q } };
  }
  const n = difficulty === 2 ? pick([3, 4, 5, 6]) : pick([5, 6, 7, 8, 9]), kind = pick(["prism", "pyramid"]);
  const c = countSolid(kind, n), name = kind === "prism" ? `${n}각기둥` : `${n}각뿔`;
  if (difficulty === 2) {
    const ask = pick(["v", "e", "f"]), nm = { v: "꼭짓점", e: "모서리", f: "면" }[ask];
    return { prompt: `${name}의 ${nm}은 모두 몇 개인가요?`, answer: `${c[ask]}개`, visual: null, model: { kind: "solid", solid: kind, n, ask } };
  }
  // 거꾸로: 센 개수로 어떤 입체인지 맞힌다
  const ask = pick(["v", "e"]), nm = { v: "꼭짓점이", e: "모서리가" }[ask];
  return { prompt: `${kind === "prism" ? "각기둥" : "각뿔"}의 ${nm} ${c[ask]}개입니다. 밑면은 몇 각형인가요?`, answer: `${n}각형`, visual: null, model: { kind: "back", solid: kind, n, ask } };
}, (p) => {
  const m = p.model;
  if (m.kind === "move") return p.answer.endsWith(KIND[m.q]);
  const c = countSolid(m.solid, m.n);
  if (m.kind === "solid") return nums(p.answer)[0] === c[m.ask];
  // back: 같은 개수가 되는 밑면은 하나뿐인지 본다
  const target = c[m.ask], hits = []; for (let k = 3; k <= 12; k += 1) if (countSolid(m.solid, k)[m.ask] === target) hits.push(k);
  return hits.length === 1 && hits[0] === nums(p.answer)[0];
}));

// ── basic1:2 선의 종류 ── (개념: 선분·반직선·직선의 끝점과 이름, 같은 선인지 가려내기)
const LINE_NAMES = ["ㄱ", "ㄴ", "ㄷ", "ㄹ"];
const rayOf = (pos, a, b) => `${pos[a]}:${Math.sign(pos[b] - pos[a])}`;
add(T("gp-line-kind", "선분·반직선·직선 — 끝점과 이름, 같은 선인지 가리기", "점·선·면", ({ difficulty = 2 }) => {
  if (difficulty <= 1) {
    const q = pick([0, 1, 2]), def = ["두 점을 곧게 이은 선", "한 점에서 시작하여 한쪽으로 끝없이 늘인 곧은 선", "양쪽으로 끝없이 늘인 곧은 선"][q], nm = ["선분", "반직선", "직선"];
    if (Math.random() < 0.5) return { prompt: `${def}을 무엇이라고 하나요?\n① 선분　② 반직선　③ 직선`, answer: `${"①②③"[q]} ${nm[q]}`, visual: null, model: { kind: "def", q } };
    return { prompt: `${nm[q]}의 끝점은 몇 개인가요? (끝없이 늘어나는 쪽은 끝점이 없습니다)`, answer: `${[2, 1, 0][q]}개`, visual: null, model: { kind: "end", q } };
  }
  // 한 직선 위의 점 세 개: 반직선·선분이 같은지 가린다
  const xs = [0, 1, 2, 3, 4, 5].sort(() => Math.random() - 0.5).slice(0, 3), pos = { ㄱ: xs[0], ㄴ: xs[1], ㄷ: xs[2] };
  const fig3 = (() => { const lo = Math.min(...xs), hi = Math.max(...xs), x = (v) => 40 + ((v - lo) / (hi - lo)) * 200; return fig(frame(280, 90, seg(P(10, 40), P(270, 40), { w: 1.6 }) + ["ㄱ", "ㄴ", "ㄷ"].map((k) => dot(P(x(pos[k]), 40)) + text(x(pos[k]), 66, k)).join(""))); })();
  const pairs = [["ㄱ", "ㄴ", "ㄱ", "ㄷ"], ["ㄴ", "ㄱ", "ㄴ", "ㄷ"], ["ㄷ", "ㄱ", "ㄷ", "ㄴ"]], pr = pick(pairs);
  const same = rayOf(pos, pr[0], pr[1]) === rayOf(pos, pr[2], pr[3]);
  if (difficulty === 2) return { prompt: `직선 위에 점 ㄱ, ㄴ, ㄷ이 그림과 같이 있습니다. 반직선 ${pr[0]}${pr[1]}과 반직선 ${pr[2]}${pr[3]}은 같은 반직선인가요?\n① 같다　② 다르다`, answer: same ? "① 같다" : "② 다르다", visual: fig3, model: { kind: "ray", pos, pr } };
  const a = pick(["선분", "반직선", "직선"]), b = pick(["ㄱㄴ", "ㄴㄱ"]);
  return { prompt: `${a} ${b}과 ${a} ${b.split("").reverse().join("")}은 같은 도형인가요?\n① 같다　② 다르다`, answer: a === "반직선" ? "② 다르다" : "① 같다", visual: null, model: { kind: "same", a, b } };
}, (p) => {
  const m = p.model;
  if (m.kind === "def") return p.answer.endsWith(["선분", "반직선", "직선"][m.q]);
  if (m.kind === "end") return nums(p.answer)[0] === [2, 1, 0][m.q];
  if (m.kind === "ray") return p.answer.startsWith(rayOf(m.pos, m.pr[0], m.pr[1]) === rayOf(m.pos, m.pr[2], m.pr[3]) ? "①" : "②");
  // same: 끝점 집합과 방향으로 따진다
  const [x, y] = m.b.split(""), pos = { [x]: 0, [y]: 1 };
  const eq = m.a === "반직선" ? rayOf(pos, x, y) === rayOf(pos, y, x) : true;
  return p.answer.startsWith(eq ? "①" : "②");
}));

// ── basic2:2 두 직선의 위치 관계 ──
function lineSet(groups) {   // groups: 평행한 직선 묶음마다 직선 수. 서로 다른 묶음의 방향은 달라야 한다
  const dirs = shuffle([12, 38, 63, 88, 112, 140, 165]).slice(0, groups.length), lines = [];
  groups.forEach((cnt, gi) => { for (let k = 0; k < cnt; k += 1) lines.push({ g: gi, ang: dirs[gi], off: (k - (cnt - 1) / 2) * 1.4 + (Math.random() - 0.5) * 0.5 + (Math.random() - 0.5) * 0.8 * (gi + 1) }); });
  return lines;
}
const lineXY = (l) => { const d = P(Math.cos(l.ang * RAD), Math.sin(l.ang * RAD)), n = P(-d.y, d.x); return { p: P(n.x * l.off, n.y * l.off), d }; };
function crossPoints(lines) {
  const pts = []; let pairs = 0;
  for (let i = 0; i < lines.length; i += 1) for (let j = i + 1; j < lines.length; j += 1) {
    const A = lineXY(lines[i]), B = lineXY(lines[j]), den = A.d.x * B.d.y - A.d.y * B.d.x;
    if (Math.abs(den) < 1e-9) continue;
    pairs += 1; const t = ((B.p.x - A.p.x) * B.d.y - (B.p.y - A.p.y) * B.d.x) / den; pts.push(P(A.p.x + A.d.x * t, A.p.y + A.d.y * t));
  }
  const uniq = []; for (const p of pts) if (!uniq.some((q) => dist(p, q) < 0.02)) uniq.push(p);
  return { pairs, distinct: uniq.length, pts: uniq };
}
add(T("gp-line-position", "평행한 직선이 섞여 있을 때 생기는 교점의 수", "위치 관계", ({ difficulty = 2 }) => {
  const choices = difficulty <= 1 ? [[3, 1], [2, 2], [3, 2], [2, 1, 1]] : difficulty === 2 ? [[3, 2, 2], [4, 3], [3, 3, 1], [4, 2, 2], [3, 2, 1, 1]] : [[4, 3, 2], [5, 3, 2], [4, 4, 3], [5, 4, 2], [3, 3, 3, 2]];
  const groups = pick(choices), N = groups.reduce((a, b) => a + b, 0);
  let lines = null, cp = null;
  for (let t = 0; t < 60; t += 1) { lines = lineSet(groups); cp = crossPoints(lines); if (cp.pairs === cp.distinct) break; cp = null; }
  if (!cp) return null;
  const want = N * (N - 1) / 2 - groups.reduce((s, g) => s + g * (g - 1) / 2, 0);
  const par = groups.filter((g) => g > 1).map((g) => `${g}개`);
  let visual = null;
  if (difficulty <= 1) {
    const W = 270, H = 190, m = fit([P(-3.4, -2.4), P(3.4, 2.4)], W, H, { pad: 10 });
    const clip = (p0, d) => { // 직사각형 안으로 자르기
      let t0 = -99, t1 = 99; const lim = [[-3.4, 3.4, "x"], [-2.4, 2.4, "y"]];
      for (const [lo, hi, ax] of lim) { const o = p0[ax], dd = d[ax]; if (Math.abs(dd) < 1e-9) continue; const a1 = (lo - o) / dd, a2 = (hi - o) / dd; t0 = Math.max(t0, Math.min(a1, a2)); t1 = Math.min(t1, Math.max(a1, a2)); }
      return [P(p0.x + d.x * t0, p0.y + d.y * t0), P(p0.x + d.x * t1, p0.y + d.y * t1)];
    };
    visual = fig(frame(W, H, lines.map((l) => { const { p, d } = lineXY(l); const [a, b] = clip(p, d); return seg(m(a), m(b), { w: 1.8 }); }).join("") + cp.pts.map((p) => dot(m(p), 3)).join("")));
    return { prompt: `그림처럼 평면 위에 직선 ${N}개를 그었습니다. 그중 평행한 직선들이 있습니다. 평행하지 않은 두 직선은 모두 한 점에서 만나고, 세 직선이 한 점에서 만나는 곳은 없습니다. 교점은 모두 몇 개인가요?`, answer: `${want}개`, visual, model: { groups, lines } };
  }
  if (difficulty === 2) return { prompt: `평면 위에 직선 ${N}개가 있습니다. 이 중 ${par.join("와 ")}는 각각 서로 평행하고, 서로 다른 묶음의 두 직선은 평행하지 않습니다. 세 직선이 한 점에서 만나는 곳이 없을 때 교점은 모두 몇 개인가요?`, answer: `${want}개`, visual: null, model: { groups, lines } };
  const k = pick([3, 4, 5]), M = rnd(6, 9), cnt = M * (M - 1) / 2 - k * (k - 1) / 2;
  const g2 = [k, ...Array(M - k).fill(1)];
  // 묶음이 많으면 방향이 모자라니 방향을 고르게 나눠 쓴다
  const dirs = Array.from({ length: g2.length }, (_, i) => 5 + i * (170 / g2.length)); let lines3 = [], c3 = null;
  for (let tr = 0; tr < 40; tr += 1) { lines3 = []; g2.forEach((c, gi) => { for (let t = 0; t < c; t += 1) lines3.push({ g: gi, ang: dirs[gi], off: (t - (c - 1) / 2) * 1.3 + (Math.random() - 0.5) * 2.5 }); }); c3 = crossPoints(lines3); if (c3.pairs === c3.distinct) break; c3 = null; }
  if (!c3) return null;
  return { prompt: `평면 위에 직선 ${M}개를 그었더니 교점이 ${cnt}개 생겼습니다. 어느 세 직선도 한 점에서 만나지 않고, 평행한 직선은 서로 평행한 한 묶음뿐입니다. 평행한 직선은 몇 개인가요?`, answer: `${k}개`, visual: null, model: { groups: g2, lines: lines3 } };
}, (p) => {
  const { lines } = p.model, cp = crossPoints(lines), v = nums(p.answer)[0];
  if (cp.pairs !== cp.distinct) return false;
  if (/평행한 직선은 몇 개/.test(p.prompt)) { const groups = {}; lines.forEach((l) => { groups[l.g] = (groups[l.g] || 0) + 1; }); return Math.max(...Object.values(groups)) === v && cp.distinct === nums(p.prompt.match(/교점이 (\d+)개/)[1])[0]; }
  return cp.distinct === v;
}));

// ── basic2:3 점과 직선 사이의 거리 ──
const footOf = (p, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy); return P(a.x + dx * t, a.y + dy * t); };
add(T("gp-point-line-distance", "점과 직선 사이의 거리 — 수직으로 이은 선분의 길이", "위치 관계", ({ difficulty = 2 }) => {
  if (difficulty <= 1) {
    const [h, w, c] = triple(26);   // 점 ㄱ에서 직선까지 거리 h, 수선의 발 ㄴ에서 ㄷ까지 w, ㄱㄷ = c
    const pts = [P(0, 0), P(w, 0), P(0, h)], m = fit([...pts, P(-4.2, -1), P(w + 1.5, -1)], 270, 200, { pad: 30 }), q = pts.map(m);
    const L1 = m(P(-4.2, 0)), L2 = m(P(w + 1.5, 0)), cen = lerp(lerp(q[0], q[1], 0.5), q[2], 0.5);
    const body = seg(L1, L2, { w: 1.8 }) + seg(q[2], q[0], { w: 1.6 }) + seg(q[2], q[1], { w: 1.6 }) + rightMark(q[0], q[1], q[2]) + [q[0], q[1], q[2]].map((p) => dot(p)).join("")
      + dirName(q[0], "ㄴ", -1, 1.1, 14) + dirName(q[1], "ㄷ", 1, 1.1, 14) + dirName(q[2], "ㄱ", 0, -1, 14) + dimArc(q[2], q[1], -14, `${c}cm`) + dimArc(q[0], q[1], 15, `${w}cm`) + text(L1.x + 24, L1.y - 11, "직선 ㅁ", { size: 13, weight: 500, c: SOFT });
    return { prompt: `그림에서 선분 ㄱㄴ은 직선 ㅁ에 수직입니다. 점 ㄱ과 직선 ㅁ 사이의 거리는 몇 cm인가요?`, answer: `${h}cm`, visual: fig(frame(270, 200, body)), model: { pts: { ㄱ: pts[2], ㄴ: pts[0], ㄷ: pts[1] }, c, w } };
  }
  if (difficulty === 2) {
    const [a, b0, c] = pick([[3, 4, 5], [6, 8, 10], [9, 12, 15], [5, 12, 13]]); const x = pick([[a, b0, c], [b0, a, c]]);
    const A = P(0, 0), B = P(x[0], 0), C = P(0, x[1]), m = fit([A, B, C], 250, 200, { pad: 40 }), q = [A, B, C].map(m);
    const F = m(footOf(A, B, C)), want = x[0] * x[1] / x[2];
    const body = poly(q, { w: 1.8 }) + seg(q[0], F, { dash: "5 4", w: 1.4, c: SOFT }) + rightMark(q[0], q[1], q[2]) + dot(F, 2.5) + dirName(q[0], "ㄴ", -1, 1, 14) + dirName(q[1], "ㄷ", 1, 1, 14) + dirName(q[2], "ㄱ", 0, -1, 14) + nameAt(F, "ㅎ", q[0], 12)
      + dimArc(q[0], q[1], 15, `${x[0]}cm`) + dimArc(q[2], q[0], 15, `${x[1]}cm`);
    return { prompt: `직각삼각형 ㄱㄴㄷ에서 각 ㄴ이 직각이고, 변 ㄴㄷ = ${x[0]} cm, 변 ㄱㄴ = ${x[1]} cm, 빗변 ㄱㄷ = ${x[2]} cm입니다. 점 ㄴ과 직선 ㄱㄷ 사이의 거리는 몇 cm인가요? (넓이를 두 가지로 생각해 보세요.)`, answer: `${fmt(want)}cm`, visual: fig(frame(250, 200, body)), model: { pts: { ㄴ: A, ㄷ: B, ㄱ: C }, kind: "foot" } };
  }
  const b = pick([6, 8, 10, 12, 14]), h = pick([3, 4, 5, 6, 8]), A = b * h / 2, off = rnd(1, 4);
  const pts = { ㄴ: P(0, 0), ㄷ: P(b, 0), ㄱ: P(off, h) };
  return { prompt: `삼각형 ㄱㄴㄷ의 넓이는 ${A} cm²이고, 변 ㄴㄷ(길이 ${b} cm)은 직선 위에 있습니다. 점 ㄱ과 이 직선 사이의 거리는 몇 cm인가요?`, answer: `${h}cm`, visual: null, model: { pts, A, b, kind: "area" } };
}, (p) => {
  const { pts, kind } = p.model, v = nums(p.answer)[0];
  if (kind === "foot") return close(dist(pts.ㄴ, footOf(pts.ㄴ, pts.ㄱ, pts.ㄷ)), v, 0.06);
  if (kind === "area") { const area = shoelace([pts.ㄱ, pts.ㄴ, pts.ㄷ]); return close(area, p.model.A) && close(Math.abs(pts.ㄱ.y - 0), v) && close(2 * area / p.model.b, v); }
  const f = footOf(pts.ㄱ, pts.ㄴ, pts.ㄷ); return close(dist(pts.ㄱ, f), v) && close(f.y, 0) && close(dist(pts.ㄱ, pts.ㄷ), p.model.c) && close(dist(pts.ㄴ, pts.ㄷ), p.model.w);
}));

// ── 입체도형(직육면체·삼각기둥·사각뿔) 모형 — 꼬인 위치·정다면체 세기에 쓴다. 좌표는 정수, 그림은 빗각 투영 ──
function shape3D(kind, dims = {}) {
  const w = dims.w || 6, d = dims.d || 4, h = dims.h || 4;
  if (kind === "cuboid") return { name: "직육면체", verts: [[0, 0, 0], [w, 0, 0], [w, 0, h], [0, 0, h], [0, d, 0], [w, d, 0], [w, d, h], [0, d, h]], faces: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]], hidden: 4 };
  if (kind === "prism") return { name: "삼각기둥", verts: [[0, 0, 0], [w, 0, 0], [w / 2, 0, h], [0, d, 0], [w, d, 0], [w / 2, d, h]], faces: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [0, 2, 5, 3], [1, 2, 5, 4]], hidden: 3 };
  return { name: "사각뿔", verts: [[0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0], [w / 2, d / 2, h + 1]], faces: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]], hidden: 3 };
}
const edgesOf = (sh) => { const set = new Map(); sh.faces.forEach((f) => f.forEach((v, i) => { const u = f[(i + 1) % f.length], key = `${Math.min(v, u)}-${Math.max(v, u)}`; set.set(key, [Math.min(v, u), Math.max(v, u)]); })); return [...set.values()]; };
const sub3 = (a, b) => a.map((v, i) => v - b[i]);
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
// 두 모서리를 늘인 직선의 관계: parallel(평행) · meet(끝점을 나눔) · cross(끝점 밖에서 만남) · skew(꼬인 위치)
function relation3(sh, e1, e2) {
  const V = sh.verts, d1 = sub3(V[e1[1]], V[e1[0]]), d2 = sub3(V[e2[1]], V[e2[0]]), c = cross3(d1, d2);
  if (c.every((v) => Math.abs(v) < 1e-9)) return "parallel";
  if (e1.some((v) => e2.includes(v))) return "meet";
  return Math.abs(dot3(c, sub3(V[e2[0]], V[e1[0]]))) < 1e-9 ? "cross" : "skew";
}
function draw3D(sh, { bold = null, label = true } = {}) {
  const proj = (v) => P(v[0] + 0.5 * v[1], v[2] + 0.36 * v[1]), pp = sh.verts.map(proj), m = fit(pp, 270, 210, { pad: 36 }), q = pp.map(m), cen = P(q.reduce((s, p) => s + p.x, 0) / q.length, q.reduce((s, p) => s + p.y, 0) / q.length);
  let body = "";
  edgesOf(sh).forEach(([a, b], i) => { const hid = a === sh.hidden || b === sh.hidden, isBold = bold && bold[0] === a && bold[1] === b; body += seg(q[a], q[b], { w: isBold ? 3.6 : 1.6, dash: hid ? "4 3.5" : "", c: hid && !isBold ? SOFT : INK }); });
  if (label) body += q.map((p, i) => dot(p, 2.4) + nameAt(p, POINTS[i], cen, 13)).join("");
  return frame(270, 210, body);
}
const EDGE_NAME = (e) => `${POINTS[e[0]]}${POINTS[e[1]]}`;
function skewStats(sh) {
  const E = edgesOf(sh), out = { E, cross: 0, byEdge: E.map((e, i) => { const r = { parallel: 0, meet: 0, skew: 0, cross: 0 }; E.forEach((f, j) => { if (i !== j) r[relation3(sh, e, f)] += 1; }); return r; }) };
  out.cross = out.byEdge.reduce((s, r) => s + r.cross, 0); out.pairs = out.byEdge.reduce((s, r) => s + r.skew, 0) / 2; return out;
}
add(T("gp-skew-lines", "공간에서 한 모서리와 평행한·만나는·꼬인 위치에 있는 모서리", "위치 관계", ({ difficulty = 2 }) => {
  const kind = difficulty <= 1 ? "cuboid" : pick(["cuboid", "prism", "pyramid"]), sh = shape3D(kind), st = skewStats(sh);
  if (st.cross) return null;   // 모서리를 늘려야만 만나는 짝이 있으면 말이 흐려져서 버린다
  const idx = rnd(0, st.E.length - 1), e = st.E[idx], r = st.byEdge[idx];
  const fig3 = fig(draw3D(sh, { bold: e }));
  const model = { kind, edge: e };
  if (difficulty <= 1) return { prompt: `그림의 ${sh.name}에서 굵게 그린 모서리 ${EDGE_NAME(e)}과 꼬인 위치에 있는 모서리는 모두 몇 개인가요? (꼬인 위치: 만나지도 않고 평행하지도 않은 위치)`, answer: `${r.skew}개`, visual: fig3, model: { ...model, ask: "skew" } };
  if (difficulty === 2) { const ask = pick(["skew", "parallel", "meet"]), nm = { skew: "꼬인 위치에 있는", parallel: "평행한", meet: "한 점에서 만나는" }[ask]; return { prompt: `그림의 ${sh.name}에서 굵게 그린 모서리 ${EDGE_NAME(e)}과 ${nm} 모서리는 모두 몇 개인가요?`, answer: `${r[ask]}개`, visual: fig3, model: { ...model, ask } }; }
  return { prompt: `그림의 ${sh.name}에서 꼬인 위치에 있는 두 모서리를 한 쌍으로 셉니다. 꼬인 위치에 있는 모서리의 쌍은 모두 몇 쌍인가요? (같은 두 모서리의 짝은 한 번만 셉니다.)`, answer: `${st.pairs}쌍`, visual: fig3, model: { ...model, ask: "pairs" } };
}, (p) => {
  const { kind, edge, ask } = p.model, sh = shape3D(kind), E = edgesOf(sh), v = nums(p.answer)[0];
  if (ask === "pairs") { let c = 0; for (let i = 0; i < E.length; i += 1) for (let j = i + 1; j < E.length; j += 1) if (relation3(sh, E[i], E[j]) === "skew") c += 1; return c === v; }
  let c = 0; E.forEach((f) => { if (f !== E.find((x) => x[0] === edge[0] && x[1] === edge[1]) && relation3(sh, edge, f) === ask) c += 1; });
  return c === v;
}));

// ── basic2:6 정다각형의 대각선 ──
const regularPts = (n, r = 1, start = 90) => Array.from({ length: n }, (_, i) => polar(P(0, 0), r, start + 360 * i / n));
add(T("gp-polygon-diagonals", "정다각형의 대각선 개수 — 한 꼭짓점에서 n − 3개", "다각형", ({ difficulty = 2 }) => {
  let prompt, answer, visual = null, n, kind = "all";
  if (difficulty <= 1) {
    n = rnd(5, 7); const pts = regularPts(n), m = fit(pts, 220, 220, { pad: 26 }), q = pts.map(m), cen = P(110, 110);
    let body = ""; for (let i = 0; i < n; i += 1) for (let j = i + 1; j < n; j += 1) { const side = j === i + 1 || (i === 0 && j === n - 1); body += seg(q[i], q[j], { w: side ? 2.2 : 1.1, c: side ? INK : "#8a8478" }); }
    body += q.map((p, i) => dot(p, 2.6) + nameAt(p, POINTS[i], cen, 13)).join("");
    visual = fig(frame(220, 220, body)); prompt = `그림은 정${n}각형에 대각선을 모두 그은 것입니다. (대각선: 이웃하지 않는 두 꼭짓점을 이은 선분) 대각선은 모두 몇 개인가요?`; answer = `${n * (n - 3) / 2}개`;
  } else if (difficulty === 2) { n = rnd(7, 12); kind = pick(["all", "one"]); if (kind === "all") { prompt = `정${n}각형의 대각선은 모두 몇 개인가요?`; answer = `${n * (n - 3) / 2}개`; } else { prompt = `정${n}각형에서 한 꼭짓점에서 그을 수 있는 대각선은 몇 개이고, 그 대각선으로 정${n}각형은 몇 개의 삼각형으로 나뉘나요?`; answer = `${n - 3}개, 삼각형 ${n - 2}개`; } }
  else { n = rnd(8, 16); const c = n * (n - 3) / 2; kind = "rev"; prompt = `대각선이 모두 ${c}개인 정다각형은 정몇각형인가요?`; answer = `정${n}각형`; }
  return { prompt, answer, visual, model: { n, kind } };
}, (p) => {
  const { n, kind } = p.model; const diag = (k) => { let c = 0; for (let i = 0; i < k; i += 1) for (let j = i + 1; j < k; j += 1) if (j - i !== 1 && !(i === 0 && j === k - 1)) c += 1; return c; };
  const a = nums(p.answer);
  if (kind === "rev") { const given = nums(p.prompt.match(/모두 (\d+)개/)[1])[0]; return diag(a[0]) === given && a[0] === n; }
  if (kind === "one") { let c = 0; for (let j = 1; j < n; j += 1) if (j !== 1 && j !== n - 1) c += 1; return c === a[0] && c + 1 === a[1]; }
  return diag(n) === a[0];
}));

// ── basic2:7 정다면체가 다섯뿐인 이유 ──
const INNER = { 3: 60, 4: 90, 5: 108, 6: 120 };
function fanFigure(p, k) {   // 한 점 O에 정p각형 k개를 이웃끼리 한 변을 맞대어 모은다
  const O = P(0, 0), bits = [], all = [O]; let phi = 0;
  for (let i = 0; i < k; i += 1) {
    const verts = [O]; let c = O, cd = phi;
    for (let j = 0; j < p - 1; j += 1) { c = P(c.x + Math.cos(cd * RAD), c.y + Math.sin(cd * RAD)); verts.push(c); cd += 360 / p; }
    bits.push(verts); all.push(...verts); phi += INNER[p];
  }
  return { bits, all };
}
add(T("gp-platonic-angle", "한 꼭짓점에 모인 각의 합 — 정다면체가 다섯뿐인 이유", "정다면체", ({ difficulty = 2 }) => {
  const p = difficulty <= 1 ? pick([3, 4, 5]) : pick([3, 4, 5, 6]);
  if (difficulty <= 1) {
    const k = p === 3 ? rnd(3, 5) : 3; const f = fanFigure(p, k), m = fit(f.all, 250, 220, { pad: 26, maxScale: 90 }), O = m(P(0, 0));
    let body = f.bits.map((poly0) => poly(poly0.map(m), { w: 1.8, fill: "#f3efe6" })).join("") + dot(O, 3);
    const words = { 3: "정삼각형", 4: "정사각형", 5: "정오각형" }[p], sum = INNER[p] * k;
    return { prompt: `${words} ${k}개를 그림처럼 한 점에 모았습니다. 한 점에 모인 각의 합은 몇 도인가요? (${words}의 한 각은 ${INNER[p]}°입니다.)`, answer: `${sum}°`, visual: fig(frame(250, 220, body)), model: { p, k } };
  }
  const words = { 3: "정삼각형", 4: "정사각형", 5: "정오각형", 6: "정육각형" }[p];
  if (difficulty === 2) { const kMax = (() => { let k = 2; while (INNER[p] * (k + 1) < 360) k += 1; return k; })(); const ok = []; for (let k = 3; INNER[p] * k < 360; k += 1) ok.push(k); return { prompt: `${words}(한 각 ${INNER[p]}°) 면을 한 꼭짓점에 모아 입체의 꼭짓점을 만들려면 모인 각의 합이 360°보다 작아야 하고, 면은 3개 이상 모여야 합니다. ${words} 면은 한 꼭짓점에 가장 많아야 몇 개까지 모을 수 있나요? (3개도 못 모으면 「없음」)`, answer: ok.length ? `${ok[ok.length - 1]}개` : "없음", visual: null, model: { p, kind: "max" } }; }
  let c = 0; for (let k = 3; INNER[p] * k < 360; k += 1) c += 1;
  return { prompt: `모든 면이 ${words}로 같고 한 꼭짓점에 모이는 면의 수도 같은 입체(정다면체)를 만들려고 합니다. 한 꼭짓점에 모이는 면은 3개 이상이고 모인 각의 합은 360°보다 작아야 합니다. ${words} 면으로 만들 수 있는 정다면체는 몇 가지인가요? (모이는 면의 수가 다르면 다른 가지입니다.)`, answer: `${c}가지`, visual: null, model: { p, kind: "count" } };
}, (p) => {
  const m = p.model, a = nums(p.answer);
  const interior = (q) => 180 - 360 / q;   // 안쪽 각은 식으로 다시 계산
  if (m.k) return close(interior(m.p) * m.k, a[0]);
  const ks = []; for (let k = 3; k * interior(m.p) < 360 - 1e-9; k += 1) ks.push(k);
  if (m.kind === "max") return ks.length ? ks[ks.length - 1] === a[0] : /없음/.test(p.answer);
  return ks.length === a[0];
}));

// ── basic2:8 정다면체의 면·모서리·꼭짓점 ──
const PLATONIC = [{ name: "정사면체", F: 4, p: 3, k: 3 }, { name: "정육면체", F: 6, p: 4, k: 3 }, { name: "정팔면체", F: 8, p: 3, k: 4 }, { name: "정십이면체", F: 12, p: 5, k: 3 }, { name: "정이십면체", F: 20, p: 3, k: 5 }];
const PLATONIC_TABLE = { 4: [4, 6, 4], 6: [6, 12, 8], 8: [8, 12, 6], 12: [12, 30, 20], 20: [20, 30, 12] };   // [면, 모서리, 꼭짓점] — 알려진 값(검산용)
add(T("gp-polyhedron-count", "정다면체의 면·모서리·꼭짓점의 수 (오일러: 꼭짓점 − 모서리 + 면 = 2)", "정다면체", ({ difficulty = 2 }) => {
  const WORD = { F: "면", E: "모서리", V: "꼭짓점" };
  if (difficulty <= 1) {
    const sh = shape3D("cuboid", { w: 4, d: 4, h: 4 }), ask = pick(["F", "E", "V"]);
    return { prompt: `그림은 정육면체입니다. 이 정육면체의 ${WORD[ask]}은(는) 모두 몇 개인가요?`, answer: `${{ F: 6, E: 12, V: 8 }[ask]}개`, visual: fig(draw3D(sh, { label: false })), model: { kind: "cube", ask } };
  }
  if (difficulty === 2) {
    const q = pick(PLATONIC), ask = pick(["E", "V"]), E = q.F * q.p / 2, V = q.F * q.p / q.k;
    return { prompt: `${q.name}는 면이 ${q.F}개이고, 모든 면이 정${q.p}각형입니다. 한 꼭짓점에는 면이 ${q.k}개씩 모입니다. ${q.name}의 ${WORD[ask]}은(는) 모두 몇 개인가요? (모서리는 면 2개가 맞닿는 곳입니다.)`, answer: `${ask === "E" ? E : V}개`, visual: null, model: { kind: "plato", F: q.F, ask } };
  }
  const q = pick(PLATONIC), E = q.F * q.p / 2, V = q.F * q.p / q.k, mode = pick(["F", "V", "E"]);
  if (mode === "F") return { prompt: `꼭짓점이 ${V}개, 모서리가 ${E}개인 정다면체의 면은 몇 개인가요? (꼭짓점의 수 − 모서리의 수 + 면의 수 = 2)`, answer: `${q.F}개`, visual: null, model: { kind: "euler", F: q.F, ask: "F" } };
  if (mode === "V") return { prompt: `면이 ${q.F}개, 모서리가 ${E}개인 정다면체의 꼭짓점은 몇 개인가요? (꼭짓점의 수 − 모서리의 수 + 면의 수 = 2)`, answer: `${V}개`, visual: null, model: { kind: "euler", F: q.F, ask: "V" } };
  return { prompt: `면이 ${q.F}개, 꼭짓점이 ${V}개인 정다면체의 모서리는 몇 개인가요? (꼭짓점의 수 − 모서리의 수 + 면의 수 = 2)`, answer: `${E}개`, visual: null, model: { kind: "euler", F: q.F, ask: "E" } };
}, (p) => {
  const m = p.model, v = nums(p.answer)[0];
  if (m.kind === "cube") { const sh = shape3D("cuboid", { w: 4, d: 4, h: 4 }); return { F: sh.faces.length, E: edgesOf(sh).length, V: sh.verts.length }[m.ask] === v && sh.verts.length - edgesOf(sh).length + sh.faces.length === 2; }
  const t = PLATONIC_TABLE[m.F], [F, E, V] = t;
  if (V - E + F !== 2) return false;
  return { F, E, V }[m.ask] === v;
}));

// ── s2:2 선분 옮기기 / s2:3 각 옮기기 ──
add(T("gp-segment-copy", "컴퍼스로 선분의 길이를 옮겨 이어 붙이기", "작도 결과", ({ difficulty = 2 }) => {
  const a = rnd(2, 7); let b = pick([...Array(8).keys()].map((i) => i + 2).filter((v) => v !== a));
  if (difficulty >= 3 && Math.random() < 0.45) return orderProblem("선분 ㄱㄴ과 같은 길이의 선분 ㅇㅅ을 반직선 ㅇㅈ 위에 컴퍼스로 옮겨 그리려고 합니다. 작도 순서를 바르게 나열한 것을 고르세요.", ["컴퍼스를 선분 ㄱㄴ의 양 끝에 맞춰 길이만큼 벌린다", "점 ㅇ에 컴퍼스의 침을 꽂고 반직선 ㅇㅈ 위에 호를 그려 만나는 점을 ㅅ이라 한다", "자로 반직선 ㅇㅈ을 긋고 그 위에 점 ㅇ을 잡는다", "선분 ㅇㅅ이 선분 ㄱㄴ과 같은 길이임을 확인한다"], [[2, 1], [0, 1], [1, 3]]);
  // 앞으로 i번, (d3) 뒤로 j번 옮긴 점의 위치를 따라가 본다
  let steps; // {len, dir}
  if (difficulty <= 1) { const k = rnd(2, 4); steps = Array(k).fill({ len: a, dir: 1, name: "ㄱㄴ" }); }
  else if (difficulty === 2) { steps = [{ len: a, dir: 1, name: "ㄱㄴ" }, ...(Math.random() < 0.5 ? [{ len: a, dir: 1, name: "ㄱㄴ" }] : []), { len: b, dir: 1, name: "ㄷㄹ" }]; }
  else { const i = rnd(2, 4), j = rnd(1, 2); const okB = [...Array(8).keys()].map((v) => v + 2).filter((v) => v !== a && a * i - v * j > 0); if (!okB.length) return null; b = pick(okB); steps = [...Array(i).fill({ len: a, dir: 1, name: "ㄱㄴ" }), ...Array(j).fill({ len: b, dir: -1, name: "ㄷㄹ" })]; if (a * i - b * j <= 0) return null; }
  const pos = [0]; steps.forEach((s) => pos.push(pos[pos.length - 1] + s.len * s.dir));
  const lo = Math.min(0, ...pos), hi = Math.max(...pos), u = Math.min(30, 230 / Math.max(hi - lo, a, b)), x0 = 25 + (-lo) * u + 8;
  const X = (v) => x0 + v * u, Y = 126, nm = "ㅇㅅㅈㅊㅋㅌㅍ";
  let body = seg(P(14, Y), P(Math.max(X(hi), X(Math.max(a, b))) + 26, Y), { w: 1.4 }) + arrow(P(X(hi) + 14, Y), P(X(hi) + 28, Y), { w: 1.4 });
  const refs = [...new Set(steps.map((s) => s.name))];
  refs.forEach((nmz, ri) => { const len = steps.find((s) => s.name === nmz).len, y = 22 + ri * 38; body += seg(P(14, y), P(14 + len * u, y), { w: 2.4 }) + dot(P(14, y), 2.6) + dot(P(14 + len * u, y), 2.6) + text(6, y - 10, nmz[0], { size: 13 }) + text(14 + len * u + 8, y - 10, nmz[1], { size: 13 }) + text(14 + len * u / 2, y + 12, `${len}cm`, { size: 12, weight: 500 }); });
  steps.forEach((s, i) => { const c = P(X(pos[i]), Y), r = s.len * u; body += arcAt(c, r, s.dir > 0 ? 0 : 180, 26, { w: 1.3, c: "#6b6354" }); });
  pos.forEach((v, i) => { body += dot(P(X(v), Y), 2.8) + text(X(v), Y + 17, nm[i], { size: 14 }); });
  const gap = Math.abs(pos[pos.length - 1]);
  const names = refs.length > 1 ? `선분 ${refs[0]}(${a} cm)과 선분 ${refs[1]}(${b} cm)` : `선분 ${refs[0]}(${a} cm)`;
  const seqText = difficulty <= 1 ? `반직선 위의 점 ㅇ에서 시작해 컴퍼스로 선분 ㄱㄴ의 길이를 ${steps.length}번 이어 옮겼더니 마지막 점이 ${nm[steps.length]}이 되었습니다.` : difficulty === 2 ? `반직선 위의 점 ㅇ에서 시작해 선분 ㄱㄴ의 길이를 ${steps.filter((s) => s.name === "ㄱㄴ").length}번 오른쪽으로 옮기고, 이어서 선분 ㄷㄹ의 길이를 한 번 더 오른쪽으로 옮겨 마지막 점이 ${nm[steps.length]}이 되었습니다.` : `점 ㅇ에서 선분 ㄱㄴ의 길이를 ${steps.filter((s) => s.name === "ㄱㄴ").length}번 오른쪽으로 옮긴 다음, 그 끝점에서 선분 ㄷㄹ의 길이를 ${steps.filter((s) => s.name === "ㄷㄹ").length}번 왼쪽으로 옮겨 마지막 점이 ${nm[steps.length]}이 되었습니다.`;
  return { prompt: `${names}이 그림에 있습니다. ${seqText} 선분 ㅇ${nm[steps.length]}의 길이는 몇 cm인가요?`, answer: `${gap}cm`, visual: fig(frame(300, 150, body)), model: { steps, pos } };
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  let x = 0; p.model.steps.forEach((s) => { x += s.dir * s.len; }); return Math.abs(x) === nums(p.answer)[0] && close(p.model.pos[p.model.pos.length - 1], x);
}));

// 선분 바깥쪽(도형 가운데 c의 반대쪽)에 길이 표시를 단다
function dimOut(a, b, c, label, off = 14) {
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / len, ny = (b.x - a.x) / len, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  return dimArc(a, b, ((mx - c.x) * nx + (my - c.y) * ny >= 0 ? 1 : -1) * off, label);
}
// 한 꼭짓점에서 뻗은 반직선 묶음: thetas(수학 각, 도) · names · marks[{a,b,r,label,tick}]
function rayFan(thetas, names, marks, { vname = "ㅇ", len = 1, W = 280, H = 190, extra = [], pad = 34 } = {}) {
  const O = P(0, 0), tips = thetas.map((t) => polar(O, len, t)), m = fit([O, ...tips, ...extra], W, H, { pad }), q = tips.map(m), o = m(O);
  let body = q.map((p) => seg(o, p, { w: 1.8 })).join("") + dot(o, 3) + dirName(o, vname, -0.3, 1, 14) + q.map((p, i) => dot(p, 2.4) + nameAt(p, names[i], o, 12)).join("");
  for (const mk of marks) {
    const r = mk.r || 40; body += arcMark(o, q[mk.a], q[mk.b], r);
    for (let t = 0; t < (mk.tick || 0); t += 1) { const mid = (thetas[mk.a] + thetas[mk.b]) / 2 + (t - ((mk.tick - 1) / 2)) * 5, d = P(Math.cos(mid * RAD), -Math.sin(mid * RAD)); body += `<line x1="${f1(o.x + d.x * (r - 5))}" y1="${f1(o.y + d.y * (r - 5))}" x2="${f1(o.x + d.x * (r + 5))}" y2="${f1(o.y + d.y * (r + 5))}" ${stroke(1.3, INK)}/>`; }
    if (mk.label) body += angText(o, q[mk.a], q[mk.b], r, mk.label, q);
  }
  return { svg: frame(W, H, body), O: o, q, m };
}
const raysAngle = (thetas, i, j) => { const O = P(0, 0); return angDeg(O, polar(O, 1, thetas[i]), polar(O, 1, thetas[j])); };

add(T("gp-angle-copy", "컴퍼스로 옮긴 같은 크기의 각을 이어 붙인 큰 각", "작도 결과", ({ difficulty = 2 }) => {
  if (difficulty >= 3 && Math.random() < 0.4) return orderProblem("∠ㄱㅇㄴ과 같은 크기의 각 ∠ㄷㅅㅂ을 반직선 ㅅㄷ 옆에 작도하려고 합니다. 작도 순서를 바르게 나열한 것을 고르세요.", ["점 ㅇ을 중심으로 호를 그려 ∠ㄱㅇㄴ의 두 변과 만나는 점을 각각 ㅈ, ㅊ이라 한다", "같은 반지름으로 점 ㅅ을 중심으로 호를 그려 반직선 ㅅㄷ과 만나는 점을 ㅋ이라 한다", "컴퍼스를 선분 ㅈㅊ의 길이만큼 벌려 점 ㅋ에서 호를 그어 앞의 호와 만나는 점을 ㅌ이라 한다", "반직선 ㅅㅌ을 긋는다"], [[0, 1], [1, 2], [2, 3]]);
  const names = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ"], t0 = rnd(0, 24);
  if (difficulty <= 1 || difficulty === 3) {
    const k = difficulty <= 1 ? rnd(2, 3) : pick([3, 4, 5, 6]), mode = difficulty <= 1 ? "total" : pick(["flat", "right"]);
    let a;
    if (difficulty <= 1) a = pick([20, 25, 30, 35, 40, 45, 50, 55].filter((v) => v * k <= 150));
    else { const total = mode === "flat" ? 180 : 90; a = total / k; if (!Number.isInteger(a)) return null; }
    const thetas = Array.from({ length: k + 1 }, (_, i) => t0 + a * i), marks = Array.from({ length: k }, (_, i) => ({ a: i, b: i + 1, r: 36 + (i % 2) * 0, tick: 1, label: difficulty <= 1 && i === 0 ? `${a}°` : null }));
    const fanOpt = { names: names.slice(0, k + 1), len: 1, extra: mode === "flat" ? [polar(P(0, 0), 1, t0 + 180)] : [] };
    const fn = rayFan(thetas, fanOpt.names, marks, { extra: fanOpt.extra, W: 290, H: difficulty <= 1 ? 170 : 150 });
    if (difficulty <= 1) return { prompt: `∠ㄱㅇㄴ = ${a}°를 컴퍼스로 같은 크기가 되도록 옮겨 ${k}개를 이어 붙였더니 큰 각 ∠ㄱㅇ${names[k]}이 되었습니다. (같은 크기의 각에는 같은 표시를 했습니다.) ∠ㄱㅇ${names[k]}은 몇 도인가요?`, answer: `${a * k}°`, visual: fig(fn.svg), model: { thetas, k, mode: "total" } };
    return { prompt: `같은 크기의 각 ${k}개를 컴퍼스로 옮겨 이어 붙였더니 ${mode === "flat" ? "반직선 ㅇㄱ과 반대 방향으로 곧게 뻗은(평각 180°) 반직선 ㅇ" + names[k] + "이 되었습니다" : "반직선 ㅇㄱ과 수직(직각 90°)인 반직선 ㅇ" + names[k] + "이 되었습니다"}. (같은 크기의 각에는 같은 표시를 했습니다.) 각 하나의 크기는 몇 도인가요?`, answer: `${a}°`, visual: fig(fn.svg), model: { thetas, k, mode } };
  }
  const a = rnd(2, 6) * 10, b0 = rnd(2, 7) * 10, b = b0 === a ? b0 + 10 : b0;
  const thetas = [t0, t0 + a, t0 + a + b], marks = [{ a: 0, b: 1, r: 34, tick: 1, label: `${a}°` }, { a: 1, b: 2, r: 34, tick: 2, label: `${b}°` }, { a: 0, b: 2, r: 62, label: null }];
  const fn = rayFan(thetas, names.slice(0, 3), marks, { W: 290, H: 160 });
  return { prompt: `∠ㄱㅇㄴ = ${a}°와 ∠ㄴㅇㄷ = ${b}°를 컴퍼스로 반직선 ㅇㄴ을 사이에 두고 이어 붙였습니다. 바깥쪽 호로 표시한 큰 각 ∠ㄱㅇㄷ은 몇 도인가요?`, answer: `${a + b}°`, visual: fig(fn.svg), model: { thetas, k: 2, mode: "total2" } };
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  const { thetas, k, mode } = p.model, v = nums(p.answer)[0];
  const A = (i, j) => raysAngle(thetas, i, j);
  if (mode === "total" || mode === "total2") return close(A(0, thetas.length - 1), v, 1e-6) && thetas.length >= 3;
  const per = A(0, 1);
  if (!thetas.slice(1).every((t, i) => close(t - thetas[i], per))) return false;
  return close(per, v, 1e-6) && close(A(0, k), mode === "flat" ? 180 : 90, 1e-4);
}));

add(T("gp-perp-bisector", "선분의 수직이등분선 위의 점은 두 끝점에서 같은 거리", "작도 결과", ({ difficulty = 2 }) => {
  if (difficulty >= 3 && Math.random() < 0.35) return orderProblem("선분 ㄱㄴ의 수직이등분선을 작도하려고 합니다. 작도 순서를 바르게 나열한 것을 고르세요.", ["컴퍼스를 선분 ㄱㄴ의 길이의 반보다 길게 벌린다", "점 ㄱ과 점 ㄴ을 각각 중심으로 같은 반지름의 호를 그려, 두 호가 두 점에서 만나게 한다", "두 호가 만나는 두 점을 ㅈ, ㅊ이라 한다", "직선 ㅈㅊ을 긋는다"], [[0, 1], [1, 2], [2, 3]]);
  if (difficulty <= 1) {
    const a = pick([8, 10, 12, 14, 16, 18, 20]), A = P(-1, 0), B = P(1, 0), M = P(0, 0), top = P(0, 1.1), bot = P(0, -1.1), m = fit([A, B, top, bot], 270, 190, { pad: 36 }), [qa, qb, qm, qt, qbm] = [A, B, M, top, bot].map(m);
    const body = seg(qa, qb, { w: 2.2 }) + seg(qt, qbm, { w: 1.6 }) + rightMark(qm, qb, qt) + tick(qa, qm) + tick(qm, qb) + dot(qa) + dot(qb) + dot(qm, 2.6) + dirName(qa, "ㄱ", -1, 0.8, 14) + dirName(qb, "ㄴ", 1, 0.8, 14) + dirName(qm, "ㅁ", 1, -1, 13) + dimArc(qa, qb, 17, `${a}cm`);
    return { prompt: `직선 ㅈㅊ은 선분 ㄱㄴ의 수직이등분선이고, 선분 ㄱㄴ과 만나는 점이 ㅁ입니다. 선분 ㄱㄴ의 길이가 ${a} cm일 때, 선분 ㄱㅁ의 길이는 몇 cm인가요?`, answer: `${a / 2}cm`, visual: fig(frame(270, 190, body)), model: { kind: "mid", A: P(0, 0), B: P(a, 0) } };
  }
  if (difficulty === 2) {
    const a = pick([6, 8, 10, 12, 14]), l = rnd(a / 2 + 2, 15), hgt = Math.sqrt(l * l - (a / 2) ** 2), ask = pick(["other", "perim"]);
    const A = P(-a / 2, 0), B = P(a / 2, 0), Z = P(0, hgt), m = fit([A, B, Z, P(0, -hgt * 0.25)], 270, 210, { pad: 38 }), [qa, qb, qz, qm] = [A, B, Z, P(0, 0)].map(m);
    const body = seg(qa, qb, { w: 2 }) + seg(qz, qa, { w: 1.8 }) + seg(qz, qb, { w: ask === "other" ? 1.8 : 1.8 }) + seg(qz, qm, { w: 1.4, dash: "5 3.5", c: SOFT }) + rightMark(qm, qb, qz) + dot(qa) + dot(qb) + dot(qz) + dot(qm, 2.4)
      + dirName(qa, "ㄱ", -1, 0.7, 14) + dirName(qb, "ㄴ", 1, 0.7, 14) + dirName(qz, "ㅈ", 0, -1, 13) + dirName(qm, "ㅁ", -0.8, -1, 13) + dimOut(qz, qa, qb, `${l}cm`, 14) + dimArc(qa, qb, 15, `${a}cm`) + (ask === "other" ? dimOut(qb, qz, qa, "?", 14) : "");
    return { prompt: ask === "other" ? `점 ㅈ은 선분 ㄱㄴ(길이 ${a} cm)의 수직이등분선 위의 점입니다. 선분 ㅈㄱ의 길이가 ${l} cm일 때, 선분 ㅈㄴ의 길이는 몇 cm인가요?` : `점 ㅈ은 선분 ㄱㄴ(길이 ${a} cm)의 수직이등분선 위의 점이고, 선분 ㅈㄱ의 길이는 ${l} cm입니다. 삼각형 ㅈㄱㄴ의 둘레는 몇 cm인가요?`, answer: ask === "other" ? `${fmt(l)}cm` : `${fmt(2 * l + a)}cm`, visual: fig(frame(270, 210, body)), model: { kind: "equid", A, B, Z, ask } };
  }
  for (let tries = 0; tries < 30; tries += 1) {
    const q = rnd(5, 9), r = q + rnd(1, 4), p = pick([6, 8, 10, 12]);
    if (!(p < q + r && p > r - q)) continue;
    const x = (r * r + p * p - q * q) / (2 * p), y2 = r * r - x * x; if (y2 <= 0.5 || x <= p / 2 + 0.3) continue;
    const A = P(0, 0), B = P(p, 0), C = P(x, Math.sqrt(y2)), t = (p / 2) / x, M = lerp(A, C, t), Mid = P(p / 2, 0), pts = [A, B, C, M, Mid], m = fit(pts, 280, 220, { pad: 40 }), [qa, qb, qc, qm, qd] = pts.map(m), cen = lerp(lerp(qa, qb, 0.5), qc, 0.5);
    const body = poly([qa, qb, qc], { w: 1.9 }) + seg(qd, qm, { w: 1.5, dash: "5 3.5" }) + seg(qm, qb, { w: 2.2 }) + rightMark(qd, qb, qm) + tick(qa, qd) + tick(qd, qb) + dot(qa) + dot(qb) + dot(qc) + dot(qm, 2.6) + dot(qd, 2.4)
      + nameAt(qa, "ㄱ", cen, 13) + nameAt(qb, "ㄴ", cen, 13) + nameAt(qc, "ㄷ", cen, 13) + nameAt(qm, "ㅁ", P(2 * qm.x - cen.x, 2 * qm.y - cen.y), 14) + dirName(qd, "ㅇ", 0, 1, 13) + dimOut(qa, qc, qb, `${r}cm`, 12) + dimOut(qb, qc, qa, `${q}cm`, 12);
    return { prompt: `삼각형 ㄱㄴㄷ에서 변 ㄱㄴ의 수직이등분선이 변 ㄱㄷ과 만나는 점을 ㅁ이라 합니다. 변 ㄱㄷ = ${r} cm, 변 ㄴㄷ = ${q} cm일 때, 삼각형 ㅁㄴㄷ의 둘레는 몇 cm인가요? (선분 ㅁㄱ = 선분 ㅁㄴ)`, answer: `${r + q}cm`, visual: fig(frame(280, 220, body)), model: { kind: "tri", A, B, C, M } };
  }
  return null;
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  const m = p.model, v = nums(p.answer)[0];
  if (m.kind === "mid") return close(dist(m.A, lerp(m.A, m.B, 0.5)), v);
  if (m.kind === "equid") { const sol = close(dist(m.Z, m.A), dist(m.Z, m.B)); return sol && close(m.ask === "other" ? dist(m.Z, m.B) : dist(m.Z, m.A) + dist(m.Z, m.B) + dist(m.A, m.B), v, 0.06); }
  const mid = lerp(m.A, m.B, 0.5); const MA = dist(m.M, m.A), MB = dist(m.M, m.B);
  const onSeg = close(dist(m.A, m.M) + dist(m.M, m.C), dist(m.A, m.C)) && close(MA, MB);
  return onSeg && close(dist(m.M, m.B) + dist(m.M, m.C) + dist(m.B, m.C), v, 0.06) && close(mid.x, m.M.x);
}));

add(T("gp-angle-bisector", "각의 이등분선이 만든 두 각은 크기가 같다", "작도 결과", ({ difficulty = 2 }) => {
  if (difficulty >= 3 && Math.random() < 0.35) return orderProblem("∠ㄱㅇㄴ의 이등분선을 작도하려고 합니다. 작도 순서를 바르게 나열한 것을 고르세요.", ["점 ㅇ을 중심으로 호를 그려 두 변과 만나는 점을 각각 ㅈ, ㅊ이라 한다", "점 ㅈ과 점 ㅊ을 각각 중심으로 같은 반지름의 호를 그려 각의 안쪽에서 만나는 점을 ㅁ이라 한다", "반직선 ㅇㅁ을 긋는다", "∠ㄱㅇㅁ과 ∠ㅁㅇㄴ이 같은 크기임을 확인한다"], [[0, 1], [1, 2], [2, 3]]);
  const t0 = rnd(10, 40), nm = ["ㄱ", "ㅁ", "ㄴ", "ㅂ", "ㄷ"];
  if (difficulty <= 1) {
    const half = rnd(12, 38), a = half * 2, thetas = [t0, t0 + half, t0 + a], ask = pick(["half", "whole"]);
    const fn = rayFan(thetas, [nm[0], nm[1], nm[2]], [{ a: 0, b: 1, r: 40, tick: 1, label: ask === "half" ? null : `${half}°` }, { a: 1, b: 2, r: 40, tick: 1 }, { a: 0, b: 2, r: 66, label: ask === "half" ? `${a}°` : null }], { W: 290, H: 175 });
    return { prompt: ask === "half" ? `반직선 ㅇㅁ은 ∠ㄱㅇㄴ의 이등분선입니다. ∠ㄱㅇㄴ = ${a}°일 때, ∠ㄱㅇㅁ은 몇 도인가요?` : `반직선 ㅇㅁ은 ∠ㄱㅇㄴ의 이등분선입니다. ∠ㄱㅇㅁ = ${half}°일 때, ∠ㄱㅇㄴ은 몇 도인가요?`, answer: ask === "half" ? `${half}°` : `${a}°`, visual: fig(fn.svg), model: { thetas, ask, kind: "one" } };
  }
  if (difficulty === 2) {
    const x = rnd(15, 40), y = rnd(15, 40), a = 2 * x, b = 2 * y, thetas = [t0, t0 + x, t0 + a, t0 + a + y, t0 + a + b];
    const fn = rayFan(thetas, ["ㄱ", "ㅁ", "ㄴ", "ㅂ", "ㄷ"], [{ a: 0, b: 1, r: 34, tick: 1 }, { a: 1, b: 2, r: 34, tick: 1 }, { a: 2, b: 3, r: 34, tick: 2 }, { a: 3, b: 4, r: 34, tick: 2 }, { a: 0, b: 4, r: 66, label: `${a + b}°` }], { W: 300, H: 185 });
    return { prompt: `∠ㄱㅇㄷ = ${a + b}°이고, 반직선 ㅇㄴ이 그 안에 있습니다. 반직선 ㅇㅁ은 ∠ㄱㅇㄴ의 이등분선, 반직선 ㅇㅂ은 ∠ㄴㅇㄷ의 이등분선입니다. ∠ㅁㅇㅂ은 몇 도인가요?`, answer: `${x + y}°`, visual: fig(fn.svg), model: { thetas, kind: "two", ask: "mid" } };
  }
  const x = rnd(10, 36), y = rnd(10, 36), a = 2 * x, b = 2 * y, thetas = [t0, t0 + x, t0 + a, t0 + a + y, t0 + a + b];
  const fn = rayFan(thetas, ["ㄱ", "ㅁ", "ㄴ", "ㅂ", "ㄷ"], [{ a: 0, b: 1, r: 34, tick: 1 }, { a: 1, b: 2, r: 34, tick: 1 }, { a: 2, b: 3, r: 34, tick: 2 }, { a: 3, b: 4, r: 34, tick: 2 }, { a: 1, b: 3, r: 66, label: `${x + y}°` }], { W: 300, H: 185 });
  return { prompt: `반직선 ㅇㅁ은 ∠ㄱㅇㄴ의 이등분선, 반직선 ㅇㅂ은 ∠ㄴㅇㄷ의 이등분선입니다. ∠ㅁㅇㅂ = ${x + y}°일 때, ∠ㄱㅇㄷ은 몇 도인가요?`, answer: `${2 * (x + y)}°`, visual: fig(fn.svg), model: { thetas, kind: "two", ask: "whole" } };
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  const { thetas, kind, ask } = p.model, A = (i, j) => raysAngle(thetas, i, j), v = nums(p.answer)[0];
  if (kind === "one") { if (!close(A(0, 1), A(1, 2), 1e-6)) return false; return close(ask === "half" ? A(0, 1) : A(0, 2), v, 1e-6); }
  if (!close(A(0, 1), A(1, 2), 1e-6) || !close(A(2, 3), A(3, 4), 1e-6)) return false;
  return close(ask === "mid" ? A(1, 3) : A(0, 4), v, 1e-6);
}));

// ── s2:11 · s2:12 수선 긋기 ──
function perpFigure({ h, H, R, xs = 0, from = false, show = {} }) {
  // from=false: 직선 위의 점 ㅇ에서 수선(ㅇ을 가운데로 양쪽 h) / from=true: 점 ㅈ에서 직선에 수선(ㅈ 가운데 x = xs)
  const cx = from ? xs : 0, A = P(cx - h, 0), B = P(cx + h, 0), Foot = P(cx, 0), Z = P(cx, H), line0 = P(-Math.max(h, 2.2) - 0.8, 0), line1 = P(Math.max(h, 2.2) + 0.8, 0);
  const m = fit([line0, line1, Z, P(0, from ? -R * 0.35 : 0), A, B, ...(from ? [P(cx, -R * 0.42)] : [])], 290, 220, { pad: 34 }), qA = m(A), qB = m(B), qF = m(Foot), qZ = m(Z), L0 = m(line0), L1 = m(line1), r = R * m.s;
  let body = seg(L0, L1, { w: 1.8 }) + seg(qZ, qF, { w: 1.9 }) + rightMark(qF, qB, qZ);
  body += seg(qZ, qA, { w: 1.1, c: "#8a8478" }) + seg(qZ, qB, { w: 1.1, c: "#8a8478" });
  if (!from) { body += arcAt(qA, r, Math.atan2(H, h) / RAD, 13, { w: 1.3 }) + arcAt(qB, r, Math.atan2(H, -h) / RAD, 13, { w: 1.3 }) + arcAt(qF, h * m.s, 0, 18, { w: 1.1, c: "#8a8478" }) + arcAt(qF, h * m.s, 180, 18, { w: 1.1, c: "#8a8478" }); }
  else { const half = Math.acos(H / R) / RAD + 14; body += arcAt(qZ, r, -90, half, { w: 1.3 }); }
  body += tick(qA, qF) + tick(qF, qB) + dot(qA) + dot(qB) + dot(qF, 2.6) + dot(qZ) + dirName(qA, "ㄱ", -1, 1, 14) + dirName(qB, "ㄴ", 1, 1, 14) + dirName(qZ, "ㅈ", 0, -1, 14) + dirName(qF, from ? "ㅎ" : "ㅇ", 0.4, 1, 14);
  if (show.ab) body += dimArc(qA, qB, 30, show.ab);
  if (show.zf) body += dimArc(qZ, qF, -13, show.zf);
  if (show.zb) body += dimOut(qB, qZ, qA, show.zb, 13);
  return frame(290, 220, body);
}
add(T("gp-perp-on-line", "직선 위의 점에서 수선을 세울 때(같은 거리 두 점 + 같은 반지름 두 호)", "작도 결과", ({ difficulty = 2 }) => {
  if (difficulty >= 3 && Math.random() < 0.4) return orderProblem("직선 ㅁ 위의 점 ㅇ을 지나고 직선 ㅁ에 수직인 직선을 작도하려고 합니다. 작도 순서를 바르게 나열한 것을 고르세요.", ["점 ㅇ을 중심으로 호를 그려 직선과 만나는 두 점을 ㄱ, ㄴ이라 한다", "점 ㄱ과 점 ㄴ을 각각 중심으로 ㄱㅇ보다 긴 같은 반지름의 호를 그려 한 점 ㅈ에서 만나게 한다", "직선 ㅇㅈ을 긋는다", "직선 ㅇㅈ이 직선 ㅁ과 수직임을 확인한다"], [[0, 1], [1, 2], [2, 3]]);
  const [h, H, R] = triple(difficulty <= 1 ? 13 : 30);
  if (difficulty <= 1) return { prompt: `직선 위의 점 ㅇ에서 같은 거리에 있는 두 점 ㄱ, ㄴ을 잡고, 두 점에서 같은 반지름의 호를 그려 만난 점을 ㅈ이라 했습니다. 선분 ㄱㄴ = ${2 * h} cm, 선분 ㅈㄱ = ${R} cm일 때, 점 ㅈ과 직선 사이의 거리인 선분 ㅇㅈ의 길이는 몇 cm인가요?`, answer: `${H}cm`, visual: fig(perpFigure({ h, H, R, show: { ab: `${2 * h}cm`, zb: `${R}cm`, zf: "?" } })), model: { h, H, R, kind: "len" } };
  if (difficulty === 2) return { prompt: `직선 위의 점 ㅇ에서 같은 거리에 있는 두 점 ㄱ, ㄴ을 잡고, 두 점에서 같은 반지름의 호를 그려 만난 점을 ㅈ이라 했습니다. 선분 ㄱㄴ = ${2 * h} cm, 선분 ㅇㅈ = ${H} cm일 때, 삼각형 ㅈㄱㄴ의 넓이는 몇 cm²인가요?`, answer: `${h * H}cm²`, visual: fig(perpFigure({ h, H, R, show: { ab: `${2 * h}cm`, zf: `${H}cm` } })), model: { h, H, R, kind: "area" } };
  return { prompt: `직선 위의 점 ㅇ에서 같은 거리에 있는 두 점 ㄱ, ㄴ을 잡고, 두 점에서 같은 반지름 ${R} cm의 호를 그려 만난 점을 ㅈ이라 했습니다. 선분 ㅇㅈ = ${H} cm일 때, 선분 ㄱㄴ의 길이는 몇 cm인가요?`, answer: `${2 * h}cm`, visual: fig(perpFigure({ h, H, R, show: { ab: "?", zf: `${H}cm`, zb: `${R}cm` } })), model: { h, H, R, kind: "base" } };
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  const { h, H, R, kind } = p.model, v = nums(p.answer)[0];
  // 두 원(ㄱ, ㄴ 중심, 반지름 R)의 교점을 좌표로 구한다
  const A = P(-h, 0), B = P(h, 0), d = dist(A, B), a = d / 2, hh = Math.sqrt(R * R - a * a), Z = P(0, hh);
  if (!close(dist(Z, A), R) || !close(dist(Z, B), R) || !close(hh, H, 1e-6)) return false;
  return kind === "len" ? close(hh, v) : kind === "area" ? close(shoelace([A, B, Z]), v) : close(d, v);
}));

add(T("gp-perp-from-point", "직선 밖의 점에서 수선을 내릴 때(점에서 그린 호가 직선과 만나는 두 점)", "작도 결과", ({ difficulty = 2 }) => {
  if (difficulty >= 3 && Math.random() < 0.4) return orderProblem("직선 ㅁ 밖의 점 ㅈ에서 직선 ㅁ에 수선을 내리려고 합니다. 작도 순서를 바르게 나열한 것을 고르세요.", ["점 ㅈ을 중심으로 호를 그려 직선 ㅁ과 두 점 ㄱ, ㄴ에서 만나게 한다", "점 ㄱ과 점 ㄴ을 각각 중심으로 같은 반지름의 호를 그려 점 ㅈ의 반대쪽에서 만나는 점을 ㅊ이라 한다", "점 ㅈ과 점 ㅊ을 직선으로 잇는다", "직선 ㅈㅊ과 직선 ㅁ이 만나는 점이 수선의 발 ㅎ임을 확인한다"], [[0, 1], [1, 2], [2, 3]]);
  const [h, H, R] = triple(difficulty <= 1 ? 13 : 30), xs = rnd(-1, 1) * 0.6;
  if (difficulty <= 1) return { prompt: `점 ㅈ을 중심으로 반지름 ${R} cm인 호를 그려 직선과 만난 두 점을 ㄱ, ㄴ이라 했습니다. 선분 ㄱㄴ = ${2 * h} cm이고 점 ㅈ에서 직선에 내린 수선의 발이 ㅎ일 때, 선분 ㄱㅎ의 길이는 몇 cm인가요?`, answer: `${h}cm`, visual: fig(perpFigure({ h, H, R, xs, from: true, show: { ab: `${2 * h}cm`, zb: `${R}cm` } })), model: { h, H, R, xs, kind: "half" } };
  if (difficulty === 2) return { prompt: `점 ㅈ을 중심으로 반지름 ${R} cm인 호를 그려 직선과 만난 두 점을 ㄱ, ㄴ이라 했습니다. 선분 ㄱㄴ = ${2 * h} cm일 때, 점 ㅈ과 직선 사이의 거리는 몇 cm인가요? (수선의 발 ㅎ은 선분 ㄱㄴ의 가운데입니다.)`, answer: `${H}cm`, visual: fig(perpFigure({ h, H, R, xs, from: true, show: { ab: `${2 * h}cm`, zb: `${R}cm`, zf: "?" } })), model: { h, H, R, xs, kind: "dist" } };
  return { prompt: `점 ㅈ을 중심으로 반지름 ${R} cm인 호를 그려 직선과 만난 두 점을 ㄱ, ㄴ이라 했습니다. 점 ㅈ과 직선 사이의 거리가 ${H} cm일 때, 삼각형 ㅈㄱㄴ의 넓이는 몇 cm²인가요?`, answer: `${h * H}cm²`, visual: fig(perpFigure({ h, H, R, xs, from: true, show: { zf: `${H}cm`, zb: `${R}cm` } })), model: { h, H, R, xs, kind: "area" } };
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  const { h, H, R, xs, kind } = p.model, v = nums(p.answer)[0], Z = P(xs, H);
  // 점 ㅈ에서 반지름 R인 원이 x축과 만나는 점을 구한다
  const dx = Math.sqrt(R * R - H * H), A = P(xs - dx, 0), B = P(xs + dx, 0), F = footOf(Z, A, B);
  if (!close(dx, h, 1e-6) || !close(dist(F, A), dist(F, B))) return false;
  return kind === "half" ? close(dist(F, A), v) : kind === "dist" ? close(dist(Z, F), v) : close(shoelace([Z, A, B]), v);
}));

// ── s2:13 평행선 긋기 ──
const tickPar = (a, b, n = 1) => { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, l = Math.hypot(b.x - a.x, b.y - a.y) || 1, ux = (b.x - a.x) / l, uy = (b.y - a.y) / l; let o = ""; for (let i = 0; i < n; i += 1) { const cx = mx + ux * i * 7, cy = my + uy * i * 7; o += `<path d="M${f1(cx - ux * 4 - uy * 4)} ${f1(cy - uy * 4 + ux * 4)} L${f1(cx + ux * 2)} ${f1(cy + uy * 2)} L${f1(cx - ux * 4 + uy * 4)} ${f1(cy - uy * 4 - ux * 4)}" ${stroke(1.4, INK)}/>`; } return o; };
add(T("gp-parallel-construct", "엇각·동위각을 옮겨 평행선을 그은 뒤 구하는 각과 넓이", "작도 결과", ({ difficulty = 2 }) => {
  if (difficulty >= 3 && Math.random() < 0.4) return orderProblem("직선 ㄹㄷ 밖의 점 ㅈ을 지나고 직선 ㄹㄷ과 평행한 직선을 작도하려고 합니다. (엇각의 크기가 같음을 이용) 작도 순서를 바르게 나열한 것을 고르세요.", ["직선 ㄹㄷ 위에 점 ㄴ을 잡고 점 ㅈ과 이어 직선 ㅈㄴ을 긋는다", "점 ㄴ을 중심으로 호를 그려 ∠ㅈㄴㄷ의 두 변과 만나는 두 점을 찾고, 같은 반지름으로 점 ㅈ을 중심으로 호를 그린다", "컴퍼스로 ∠ㅈㄴㄷ의 호의 길이(두 점 사이)를 재어, 점 ㅈ에서 그린 호 위에 옮겨 엇각의 한 변이 지나는 점을 찾는다", "그 점과 점 ㅈ을 이어 직선을 긋는다"], [[0, 1], [1, 2], [2, 3]]);
  if (difficulty >= 3) {
    const a = rnd(4, 9), hgt = rnd(3, 7), sh = rnd(1, 4), A = P(0, 0), B = P(a, 0), S = P(sh + a, hgt), Z = P(sh, hgt), m = fit([A, B, S, Z, P(-1, 0), P(a + sh + 1.2, hgt)], 290, 180, { pad: 34 }), [qa, qb, qs, qz] = [A, B, S, Z].map(m), cen = lerp(lerp(qa, qs, 0.5), lerp(qb, qz, 0.5), 0.5);
    const body = seg(m(P(-1, 0)), m(P(a + sh + 1.2, 0)), { w: 1.6 }) + seg(m(P(-1, hgt)), m(P(a + sh + 1.2, hgt)), { w: 1.6, dash: "6 4" }) + poly([qa, qb, qs, qz], { w: 2 }) + tickPar(m(P(-0.5, 0)), m(P(0.2, 0))) + tickPar(m(P(-0.5, hgt)), m(P(0.2, hgt)))
      + [qa, qb, qs, qz].map((p) => dot(p)).join("") + nameAt(qa, "ㄱ", cen, 13) + nameAt(qb, "ㄴ", cen, 13) + nameAt(qs, "ㅅ", cen, 13) + nameAt(qz, "ㅈ", cen, 13) + dimArc(qa, qb, 17, `${a}cm`);
    return { prompt: `평행선을 이용해 사각형을 만들었습니다. 직선 ㄱㄴ 위에 선분 ㄱㄴ(길이 ${a} cm)을 잡고, 직선 ㄱㄴ과 평행한 직선(점 ㅈ을 지나는 직선) 위에 ㅈㅅ = ㄱㄴ이 되는 점 ㅅ을 잡아 ㄱㅈ, ㄴㅅ을 이었습니다. 두 평행선 사이의 거리가 ${hgt} cm일 때, 사각형 ㄱㄴㅅㅈ의 넓이는 몇 cm²인가요?`, answer: `${a * hgt}cm²`, visual: fig(frame(290, 180, body)), model: { A, B, S, Z, kind: "area" } };
  }
  const x = difficulty <= 1 ? pick([50, 55, 60, 65, 70, 75, 110, 115, 120, 125, 130]) : pick([40, 50, 55, 65, 70, 115, 125, 130]), ask = difficulty <= 1 ? pick(["ㄴㅈㅍ", "ㅊㅈㅍ"]) : pick(["ㄴㅈㅍ", "ㅊㅈㅍ", "ㅊㅈㅌ", "ㅌㅈㄴ"]);
  const t = 3.1, Nn = P(0, 0), Zz = polar(Nn, t, x), Dd = P(3, 0), Ll = P(-3, 0), Tt = P(Zz.x - 2.8, Zz.y), Ff = P(Zz.x + 2.8, Zz.y), Cc = polar(Nn, t + 1.2, x), pts = [Nn, Zz, Dd, Ll, Tt, Ff, Cc], m = fit(pts, 310, 215, { pad: 30 }), [qn, qz, qd, ql, qt, qf, qc] = pts.map(m);
  const target = { ㄴㅈㅍ: [qn, qf], ㅊㅈㅍ: [qc, qf], ㅊㅈㅌ: [qc, qt], ㅌㅈㄴ: [qt, qn] }[ask];
  const gVal = { ㄴㅈㅍ: 180 - x, ㅊㅈㅍ: x, ㅊㅈㅌ: 180 - x, ㅌㅈㄴ: x }[ask];
  let body = seg(ql, qd, { w: 1.7 }) + seg(qt, qf, { w: 1.7 }) + seg(qn, qc, { w: 1.7 }) + tickPar(lerp(ql, qn, 0.2), lerp(ql, qn, 0.35)) + tickPar(lerp(qt, qz, 0.2), lerp(qt, qz, 0.35)) + dot(qn) + dot(qz) + dot(qd, 2.4) + dot(ql, 2.4) + dot(qt, 2.4) + dot(qf, 2.4) + dot(qc, 2.4)
    + dirName(qn, "ㄴ", 0.3, 1, 14) + dirName(qz, "ㅈ", x > 90 ? 0.8 : -0.8, -1, 14) + dirName(qd, "ㄷ", 0, 1, 14) + dirName(ql, "ㄹ", 0, 1, 14) + dirName(qt, "ㅌ", -1, 0, 14) + dirName(qf, "ㅍ", 1, 0, 14) + dirName(qc, "ㅊ", x > 90 ? -0.8 : 0.8, -1, 13);
  body += arcMark(qn, qd, qz, 28) + angText(qn, qd, qz, 28, `${x}°`, [qd, qz, ql]) + arcMark(qz, target[0], target[1], 30) + angText(qz, target[0], target[1], 30, "?", [qt, qf, qn, qc]);
  return { prompt: `직선 ㄹㄷ 위의 점 ㄴ과 직선 밖의 점 ㅈ을 이었더니 ∠ㅈㄴㄷ = ${x}°였습니다. 점 ㅈ에서 엇각이 ${x}°가 되도록 옮겨 그려 직선 ㅌㅍ을 그었더니 직선 ㅌㅍ은 직선 ㄹㄷ과 평행했습니다. (점 ㅊ은 선분 ㄴㅈ을 점 ㅈ 쪽으로 늘인 곳의 점) 그림에서 ?로 표시한 ∠${ask}은 몇 도인가요?`, answer: `${gVal}°`, visual: fig(frame(310, 215, body)), model: { x, ask, pts: { ㄴ: Nn, ㅈ: Zz, ㄷ: Dd, ㄹ: Ll, ㅌ: Tt, ㅍ: Ff, ㅊ: Cc }, kind: "angle" } };
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  const m = p.model, v = nums(p.answer)[0];
  if (m.kind === "area") return close(shoelace([m.A, m.B, m.S, m.Z]), v) && close(dist(m.A, m.B), dist(m.Z, m.S));
  const q = m.pts, [a, b, c] = m.ask.split("").map((ch) => q[ch]);
  const par = close(q.ㅌ.y, q.ㅍ.y) && close(q.ㄹ.y, q.ㄷ.y) && close(q.ㅈ.y, q.ㅌ.y);
  return par && close(angDeg(q.ㄴ, q.ㄷ, q.ㅈ), m.x, 1e-6) && close(angDeg(q.ㅈ, q.ㅌ, q.ㄴ), m.x, 1e-6) && close(angDeg(b, a, c), v, 1e-6);
}));

// ── s3:9 대각선 위의 점으로 나눈 두 직사각형의 넓이 ──
add(T("gp-diag-rect-areas", "직사각형의 대각선 위의 점으로 나눈 두 직사각형의 넓이", "넓이", ({ difficulty = 2 }) => {
  let W, H, px, py;
  for (let t = 0; t < 60; t += 1) { W = rnd(5, 12); H = rnd(4, 10); const g = (a, b) => (b ? g(b, a % b) : a), step = W / g(W, H); if (step >= W) continue; px = step * rnd(1, Math.floor((W - 1) / step)); py = px * H / W; if (Number.isInteger(py) && py > 0 && py < H && px < W) break; py = null; }
  if (!py) return null;
  const A = P(0, 0), Bq = P(W, 0), C = P(W, H), D = P(0, H), Pp = P(px, py);
  const m = fit([A, Bq, C, D], 270, 200, { pad: 34 }), q = { A: m(A), B: m(Bq), C: m(C), D: m(D), P: m(Pp), L: m(P(0, py)), Bt: m(P(px, 0)), R: m(P(W, py)), T: m(P(px, H)) };
  const topLeft = px * (H - py), botRight = (W - px) * py;
  const shade = (pts) => poly(pts, { w: 0, fill: "#e8e2d2" }).replace('stroke-width="0"', 'stroke="none"');
  const base = (extra, labels) => frame(270, 200, `${extra}${poly([q.A, q.B, q.C, q.D], { w: 2 })}${seg(q.A, q.C, { w: 1.4, dash: "6 3.5" })}${seg(q.L, q.R, { w: 1.5 })}${seg(q.Bt, q.T, { w: 1.5 })}${dot(q.P, 3)}${nameAt(q.A, "ㄱ", lerp(q.A, q.C, 0.5), 13)}${nameAt(q.B, "ㄴ", lerp(q.A, q.C, 0.5), 13)}${nameAt(q.C, "ㄷ", lerp(q.A, q.C, 0.5), 13)}${nameAt(q.D, "ㄹ", lerp(q.A, q.C, 0.5), 13)}${dirName(q.P, "ㅁ", -0.5, 1, 13)}${labels}`);
  if (difficulty <= 1) { const fig1 = base(shade([q.L, q.P, q.T, q.D]) + shade([q.Bt, q.B, q.R, q.P]), dimArc(q.D, q.T, -16, `${px}cm`) + dimArc(q.L, q.D, 16, `${H - py}cm`)); return { prompt: `직사각형 ㄱㄴㄷㄹ의 대각선 ㄱㄷ 위에 점 ㅁ을 잡고, ㅁ을 지나 변에 평행한 두 선분을 그었습니다. 색칠한 두 직사각형 중 위쪽 직사각형의 가로는 ${px} cm, 세로는 ${H - py} cm입니다. 아래쪽 직사각형의 넓이는 몇 cm²인가요?`, answer: `${topLeft}cm²`, visual: fig(fig1), model: { W, H, px, py, kind: "same", given: [px, H - py] } }; }
  if (difficulty === 2) { const fig2 = base(shade([q.L, q.P, q.T, q.D]) + shade([q.Bt, q.B, q.R, q.P]), dimArc(q.A, q.B, 16, `${W}cm`) + dimArc(q.B, q.C, 16, `${H}cm`) + dimArc(q.D, q.T, -14, `${px}cm`)); return { prompt: `직사각형 ㄱㄴㄷㄹ은 가로 ${W} cm, 세로 ${H} cm이고, 점 ㅁ은 대각선 ㄱㄷ 위에 있습니다. 위쪽 색칠한 직사각형의 가로가 ${px} cm일 때 두 색칠한 직사각형의 넓이는 각각 몇 cm²인가요? (두 넓이는 같습니다.)`, answer: `${topLeft}cm²`, visual: fig(fig2), model: { W, H, px, py, kind: "one" } }; }
  const fig3 = base(shade([q.L, q.P, q.T, q.D]) + shade([q.Bt, q.B, q.R, q.P]), dimArc(q.L, q.D, 16, "?") + dimArc(q.Bt, q.P, 16, `${py}cm`) );
  return { prompt: `직사각형 ㄱㄴㄷㄹ의 대각선 ㄱㄷ 위에 점 ㅁ을 잡고 변에 평행한 두 선분을 그어 두 개의 색칠한 직사각형을 만들었습니다. 두 색칠한 직사각형의 넓이는 같고, 위쪽 직사각형의 넓이는 ${topLeft} cm², 아래쪽 직사각형의 세로는 ${py} cm입니다. 아래쪽 직사각형의 가로는 몇 cm인가요?`, answer: `${W - px}cm`, visual: fig(fig3), model: { W, H, px, py, kind: "width" } };
}, (p) => {
  const { W, H, px, py, kind } = p.model, v = nums(p.answer)[0];
  const Pp = P(px, py), onDiag = close(Pp.y / Pp.x, H / W, 1e-9);
  const a1 = px * (H - py), a2 = (W - px) * py;   // 좌표에서 두 직사각형의 넓이를 따로 구한다
  if (!onDiag || !close(a1, a2)) return false;
  return kind === "width" ? close(a2 / py, v) : close(a2, v);
}));

// ── s3:16 √2·√3·√5 선분 ──
const squarefree = (n) => { for (let d = 2; d * d <= n; d += 1) if (n % (d * d) === 0) return false; return true; };
add(T("gp-sqrt-segment", "직각삼각형으로 만드는 √2·√3·√5 길이의 선분", "작도 결과", ({ difficulty = 2 }) => {
  if (difficulty <= 1) {
    const k = pick([2, 4, 5, 6]), O = P(0, 0); const pts = [O], hyps = []; let cur = P(1, 0); pts.push(cur); const tri = [[O, cur, null]];
    // k번째 직각삼각형: 빗변은 O에서 나선 위의 점까지(길이 √(k+1))
    let prev = cur; const tips = [P(1, 0)];
    for (let i = 1; i <= k; i += 1) { const ang = Math.atan2(prev.y, prev.x), r = Math.hypot(prev.x, prev.y), nx = P(prev.x - Math.sin(ang), prev.y + Math.cos(ang)); tips.push(nx); prev = nx; }
    const all = [O, ...tips], m = fit(all, 270, 230, { pad: 34, maxScale: 80 }), q = all.map(m), o = q[0], cen = o;
    let body = ""; for (let i = 1; i <= k; i += 1) { body += seg(o, q[i + 1], { w: 1.6 }) + seg(q[i], q[i + 1], { w: 1.6 }); }
    body += seg(o, q[1], { w: 1.6 }); for (let i = 1; i <= k; i += 1) body += rightMark(q[i], o, q[i + 1], 7);
    const mid = (a, b) => lerp(a, b, 0.5);
    for (let i = 1; i <= k; i += 1) body += text(...((p) => [p.x, p.y])(shiftOut(mid(q[i], q[i + 1]), o, 10)), "1", { size: 12, weight: 500 });
    body += text(...((p) => [p.x, p.y])(shiftOut(mid(o, q[1]), q[2], -10)), "1", { size: 12, weight: 500 });
    for (let i = 2; i <= k; i += 1) body += text(...((p) => [p.x, p.y])(shiftOut(mid(o, q[i]), q[i + 1], -12)), `√${i}`, { size: 12, weight: 500, c: "#24302b" });
    body += text(...((p) => [p.x, p.y])(shiftOut(mid(o, q[k + 1]), q[k], -12)), "?", { size: 14 }) + dot(o, 3) + dirName(o, "ㅇ", -1, 0.4, 13);
    return { prompt: `길이가 1인 선분 위에 길이가 1인 선분을 직각으로 이어 붙여 직각삼각형을 ${k}개 그렸습니다. 그림의 ?로 표시한 가장 바깥 빗변의 길이는 얼마인가요?`, answer: k + 1 === 4 ? "2" : `√${k + 1}`, visual: fig(frame(270, 230, body)), model: { kind: "spiral", k, tips: tips.map((t) => ({ x: t.x, y: t.y })) } };
  }
  if (difficulty === 2) {
    let a, b; do { a = rnd(1, 4); b = rnd(1, 4); } while (!squarefree(a * a + b * b) || a > b);
    const A = P(0, 0), B = P(b, 0), C = P(0, a), m = fit([A, B, C], 250, 180, { pad: 40 }), [qa, qb, qc] = [A, B, C].map(m);
    const body = poly([qa, qb, qc], { w: 1.9 }) + rightMark(qa, qb, qc) + dot(qa) + dot(qb) + dot(qc) + dirName(qa, "ㄴ", -1, 1, 13) + dirName(qb, "ㄷ", 1, 1, 13) + dirName(qc, "ㄱ", 0, -1, 13) + dimArc(qa, qb, 15, `${b}cm`) + dimArc(qc, qa, 15, `${a}cm`) + dimOut(qc, qb, qa, "?", 14);
    return { prompt: `직각삼각형 ㄱㄴㄷ에서 각 ㄴ이 직각이고, 변 ㄴㄷ = ${b} cm, 변 ㄱㄴ = ${a} cm입니다. 빗변 ㄱㄷ의 길이는 몇 cm인가요? (근호를 써서 나타내세요.)`, answer: `√${a * a + b * b}cm`, visual: fig(frame(250, 180, body)), model: { kind: "hyp", a, b } };
  }
  const opts = [[1, 1], [2, 1], [1, 3], [3, 2], [1, 2]], [p0, q0] = pick(opts), a0 = rnd(0, 2), mm = p0 * p0 + q0 * q0, right = true;
  const unit = 36, ox = 30, X = (v) => ox + (v + 1) * unit, Yl = 150, rect = [P(X(a0), Yl), P(X(a0 + p0), Yl), P(X(a0 + p0), Yl - q0 * unit), P(X(a0), Yl - q0 * unit)];
  const rr = Math.sqrt(mm) * unit, sign = right ? 1 : -1, th = Math.atan2(q0, p0);
  let body = seg(P(12, Yl), P(296, Yl), { w: 1.6 }) + arrow(P(284, Yl), P(302, Yl), { w: 1.6 }) + poly(rect, { w: 1.5, c: "#6b6354" }) + seg(rect[0], rect[2], { w: 2.4 });
  for (let v = 0; v <= 6; v += 1) body += seg(P(X(v), Yl - 4), P(X(v), Yl + 4), { w: 1.3 }) + text(X(v), Yl + 17, String(v), { size: 13, weight: 500 });
  const sx = X(a0), tgt = sx + sign * rr, tip = P(sx + rr * Math.cos(th), Yl - rr * Math.sin(th));
  body += `<path d="M${f1(tip.x)} ${f1(tip.y)} A${f1(rr)} ${f1(rr)} 0 0 ${sign > 0 ? 1 : 0} ${f1(tgt)} ${Yl}" ${stroke(1.5, "#6b6354")}/>` + dot(P(tgt, Yl), 3.4) + text(tgt, Yl - 15, "ㅇ", { size: 15 });
  return { prompt: `수직선에서 점 ${a0}을 중심으로, 가로 ${p0} · 세로 ${q0}인 직사각형의 대각선(굵은 선)의 길이를 반지름으로 하는 호를 그려 수직선과 ${right ? "오른쪽" : "왼쪽"}에서 만난 점이 ㅇ입니다. 점 ㅇ이 나타내는 수는 얼마인가요?`.replace("오른쪽", "오른쪽"), answer: right ? (a0 === 0 ? `√${mm}` : `${a0} + √${mm}`) : `${a0} − √${mm}`, visual: fig(frame(310, 185, body)), model: { kind: "number", a0, p0, q0, right } };
}, (p) => {
  const m = p.model, ans = p.answer;
  if (m.kind === "spiral") { const t = m.tips; const O = P(0, 0); let ok = true; for (let i = 1; i < t.length; i += 1) ok = ok && close(dist(t[i - 1], t[i]), i === 1 ? 1 : 1, 1e-9) && close(dist(O, t[i]), Math.sqrt(i + 1), 1e-9); const want = dist(O, t[m.k]); const num = /√/.test(ans) ? Math.sqrt(nums(ans)[0]) : nums(ans)[0]; return ok && close(want, num, 1e-9); }
  if (m.kind === "hyp") { const num = Math.sqrt(nums(ans)[0]); return close(num, Math.hypot(m.a, m.b)); }
  const mm = m.p0 * m.p0 + m.q0 * m.q0, hy = Math.hypot(m.p0, m.q0), want = m.a0 + (m.right ? 1 : -1) * hy, parts = ans.match(/\d+|√\d+/g), val = parts.map((s) => (s.startsWith("√") ? Math.sqrt(Number(s.slice(1))) : Number(s)));
  const got = val.length === 1 ? (/√/.test(parts[0]) ? val[0] : val[0]) : (/−/.test(ans) ? val[0] - val[1] : val[0] + val[1]);
  return close(got, want, 1e-9) && close(mm, hy * hy, 1e-9);
}));
function shiftOut(p, from, d) { const dx = p.x - from.x, dy = p.y - from.y, l = Math.hypot(dx, dy) || 1; return P(p.x + dx / l * d, p.y + dy / l * d); }

// ── s4:5 선분을 n등분 ──
add(T("gp-segment-divide", "평행선으로 선분을 똑같이 나누기 — 등분점 사이의 거리", "작도 결과", ({ difficulty = 2 }) => {
  if (difficulty >= 3 && Math.random() < 0.4) return orderProblem("선분 ㄱㄴ을 5등분하려고 합니다. 작도 순서를 바르게 나열한 것을 고르세요.", ["점 ㄱ에서 선분 ㄱㄴ과 다른 방향으로 반직선 ㄱㅈ을 긋는다", "컴퍼스를 적당히 벌려 반직선 ㄱㅈ 위에 같은 간격으로 점 5개를 차례로 찍고, 마지막 점을 ㅊ이라 한다", "점 ㅊ과 점 ㄴ을 잇는다", "나머지 점에서 선분 ㅊㄴ과 평행한 선분을 그어 선분 ㄱㄴ과 만나는 점을 찾는다"], [[0, 1], [1, 2], [2, 3]]);
  const n = difficulty <= 1 ? rnd(3, 5) : rnd(4, 7), unitLen = rnd(2, 5), a = n * unitLen, ang = 38 + rnd(0, 12);
  const A = P(0, 0), B = P(n * 1.0, 0), ray = (k) => polar(A, k * 0.72, ang), tipN = ray(n), m = fit([A, B, tipN, P(-0.4, -0.4)], 300, 200, { pad: 34 });
  const qa = m(A), qb = m(B), qs = Array.from({ length: n + 1 }, (_, k) => m(ray(k))), qdiv = Array.from({ length: n + 1 }, (_, k) => m(P(k, 0)));
  const names = "ㄷㄹㅁㅂㅅㅇ".split(""), cen = lerp(qa, qs[n], 0.5);
  let body = seg(qa, qb, { w: 2.2 }) + seg(qa, qs[n], { w: 1.8 }) + seg(qs[n], qb, { w: 1.8 });
  for (let k = 1; k < n; k += 1) body += seg(qs[k], qdiv[k], { w: 1.2, c: "#6b6354", dash: "5 3" }) + dot(qdiv[k], 2.6) + text(qdiv[k].x, qdiv[k].y + 15, names[k - 1], { size: 14 });
  for (let k = 1; k <= n; k += 1) body += dot(qs[k], 2.4) + arcAt(qs[k - 1], dist(qs[0], qs[1]), (ang), 14, { w: 1.1 });
  body += dot(qa, 3) + dot(qb, 3) + dirName(qa, "ㄱ", -1, 1, 14) + dirName(qb, "ㄴ", 1, 1, 14) + dirName(qs[n], "ㅊ", -0.4, -1, 13);
  const ask = difficulty <= 1 ? "unit" : pick(["from", "between"]);
  if (ask === "unit") return { prompt: `그림처럼 선분 ㄱㄴ(길이 ${a} cm)을 평행선을 이용해 ${n}등분했습니다. 이웃한 두 등분점 사이의 거리는 몇 cm인가요?`, answer: `${unitLen}cm`, visual: fig(frame(300, 200, body + dimArc(qa, qb, 26, `${a}cm`))), model: { n, a, ang, ask } };
  const i = rnd(1, n - 2), j = rnd(i + 1, n - 1), pt = (k) => (k === 0 ? "ㄱ" : k === n ? "ㄴ" : names[k - 1]);
  if (ask === "from") { const k = rnd(2, n - 1); return { prompt: `그림처럼 선분 ㄱㄴ(길이 ${a} cm)을 평행선을 이용해 ${n}등분했습니다. 점 ㄱ에서 점 ${pt(k)}까지의 거리는 몇 cm인가요?`, answer: `${k * unitLen}cm`, visual: fig(frame(300, 200, body + dimArc(qa, qb, 26, `${a}cm`))), model: { n, a, ang, ask, k } }; }
  return { prompt: `그림처럼 선분 ㄱㄴ(길이 ${a} cm)을 평행선을 이용해 ${n}등분했습니다. 점 ${pt(i)}에서 점 ${pt(j)}까지의 거리는 몇 cm인가요?`, answer: `${(j - i) * unitLen}cm`, visual: fig(frame(300, 200, body + dimArc(qa, qb, 26, `${a}cm`))), model: { n, a, ang, ask, i, j } };
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  const { n, a, ang, ask, k, i, j } = p.model, v = nums(p.answer)[0];
  // 점 ㄱ에서 반직선 위 같은 간격 점 P_k, 선분 P_nㄴ에 평행한 직선이 선분 ㄱㄴ과 만나는 점을 좌표로 구한다
  const A = P(0, 0), B = P(a, 0), Pk = (t) => polar(A, t * 1.7, ang), dir = P(B.x - Pk(n).x, B.y - Pk(n).y);
  const meet = (t) => { const p0 = Pk(t), s = -p0.y / dir.y; return P(p0.x + dir.x * s, 0); };
  const xs = Array.from({ length: n + 1 }, (_, t) => meet(t).x);
  if (!xs.every((x, t) => close(x, t * a / n, 1e-9))) return false;
  if (ask === "unit") return close(xs[1] - xs[0], v);
  if (ask === "from") return close(xs[k], v);
  return close(xs[j] - xs[i], v);
}));

// ── s4:6 2배로 닮은 도형 ──
add(T("gp-similar-double", "한 점에서 2배(3배)로 늘린 닮은 도형의 변·둘레·넓이", "닮음", ({ difficulty = 2 }) => {
  const k = difficulty <= 2 ? 2 : pick([2, 3]);
  if (difficulty >= 3 && Math.random() < 0.3) return orderProblem("삼각형 ㄱㄴㄷ을 점 ㅇ을 중심으로 2배로 늘린 닮은 삼각형 ㄹㅁㅂ을 작도하려고 합니다. 작도 순서를 바르게 나열한 것을 고르세요.", ["점 ㅇ에서 세 꼭짓점 ㄱ, ㄴ, ㄷ을 지나는 반직선을 각각 긋는다", "컴퍼스로 선분 ㅇㄱ의 길이를 재어, 반직선 위에서 점 ㄱ부터 같은 길이를 더 옮겨 점 ㄹ을 찍는다", "같은 방법으로 점 ㅁ, 점 ㅂ을 찍는다", "점 ㄹ, ㅁ, ㅂ을 이어 삼각형을 완성한다"], [[0, 1], [1, 2], [2, 3]]);
  const useRight = difficulty >= 3, sides = useRight ? pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]) : pick([[4, 5, 6], [5, 5, 6], [4, 6, 7], [3, 4, 5], [5, 6, 7], [6, 7, 8]]);
  const [s1, s2, s3] = sides;   // ㄱㄴ = s1, ㄴㄷ = s2, ㄱㄷ = s3 (직각삼각형이면 s3이 빗변이 되게 ㄴ을 직각으로)
  let Bn, Cn; const An = P(0, 0);
  if (useRight) { Bn = P(sides[0], 0); Cn = P(sides[0], sides[1]); } else { Bn = P(s1, 0); const x = (s1 * s1 + s3 * s3 - s2 * s2) / (2 * s1), y = Math.sqrt(s3 * s3 - x * x); Cn = P(x, y); }
  const O = P(-Math.max(Bn.x, Cn.x) * 0.9, -Cn.y * 0.2), up = (p) => P(O.x + (p.x - O.x) * k, O.y + (p.y - O.y) * k);
  const A2 = up(An), B2 = up(Bn), C2 = up(Cn), all = [O, An, Bn, Cn, A2, B2, C2], m = fit(all, 310, 220, { pad: 30 }), q = all.map(m), cen = lerp(q[0], q[5], 0.5);
  const small = [q[1], q[2], q[3]], big = [q[4], q[5], q[6]];
  let body = [1, 2, 3].map((i) => seg(q[0], q[i + 3], { w: 1.1, c: "#9a9384", dash: "5 3.5" })).join("") + poly(small, { w: 2 }) + poly(big, { w: 2 }) + dot(q[0], 3) + dirName(q[0], "ㅇ", -1, 0.6, 13);
  const sc = lerp(q[1], q[3], 0.5), bc = lerp(q[4], q[6], 0.5);
  body += nameAt(q[1], "ㄱ", sc, 12) + nameAt(q[2], "ㄴ", sc, 12) + nameAt(q[3], "ㄷ", sc, 12) + nameAt(q[4], "ㄹ", bc, 12) + nameAt(q[5], "ㅁ", bc, 12) + nameAt(q[6], "ㅂ", bc, 12);
  const model = { k, O, tri: [An, Bn, Cn], useRight };
  if (difficulty <= 1) return { prompt: `삼각형 ㄱㄴㄷ을 점 ㅇ에서 ${k}배로 늘렸더니 닮은 삼각형 ㄹㅁㅂ이 되었습니다. (선분 ㅇㄱ과 선분 ㄱㄹ의 길이가 같습니다.) 변 ㄱㄴ의 길이가 ${s1} cm일 때, 변 ㄹㅁ의 길이는 몇 cm인가요?`, answer: `${s1 * k}cm`, visual: fig(frame(310, 220, body + dimOut(q[1], q[2], q[3], `${s1}cm`, 13))), model: { ...model, ask: "side", s1 } };
  if (difficulty === 2) return { prompt: `삼각형 ㄱㄴㄷ을 점 ㅇ에서 ${k}배로 늘렸더니 닮은 삼각형 ㄹㅁㅂ이 되었습니다. 삼각형 ㄱㄴㄷ의 세 변의 길이가 ${s1} cm, ${s2} cm, ${s3} cm일 때, 삼각형 ㄹㅁㅂ의 둘레는 몇 cm인가요?`, answer: `${(s1 + s2 + s3) * k}cm`, visual: fig(frame(310, 220, body)), model: { ...model, ask: "perim", sides } };
  const area = s1 * s2 / 2;
  return { prompt: `직각삼각형 ㄱㄴㄷ(각 ㄴ이 직각, 변 ㄱㄴ = ${s1} cm, 변 ㄴㄷ = ${s2} cm)을 점 ㅇ에서 ${k}배로 늘려 닮은 삼각형 ㄹㅁㅂ을 만들었습니다. 삼각형 ㄹㅁㅂ의 넓이는 몇 cm²인가요?`, answer: `${area * k * k}cm²`, visual: fig(frame(310, 220, body)), model: { ...model, ask: "area", area0: area } };
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  const { k, O, tri, ask } = p.model, v = nums(p.answer)[0], up = (q) => P(O.x + (q.x - O.x) * k, O.y + (q.y - O.y) * k), big = tri.map(up);
  if (ask === "side") return close(dist(big[0], big[1]), v) && close(dist(tri[0], tri[1]), p.model.s1);
  if (ask === "perim") return close(dist(big[0], big[1]) + dist(big[1], big[2]) + dist(big[0], big[2]), v, 1e-6) && close(dist(tri[0], tri[1]) + dist(tri[1], tri[2]) + dist(tri[0], tri[2]), p.model.sides.reduce((a, b) => a + b), 1e-6);
  return close(shoelace(big), v, 1e-6) && close(shoelace(tri), p.model.area0, 1e-6);
}));

// ── s4:7 작은 직사각형의 가로·세로 비 ──
add(T("gp-small-rect-ratio", "같은 직사각형을 이어 붙여 큰 직사각형을 만들 때 가로·세로의 비", "닮음·비", ({ difficulty = 2 }) => {
  const n = rnd(2, 4), mm = rnd(2, 4), b = rnd(2, 5);   // 짧은 변 b, 긴 변 a = n·b : 세운 것 mm개 + 눕힌 것 n개를 쌓은 것
  const a = n * b, W = (mm + n) * b, H = a;
  const rects = []; for (let i = 0; i < mm; i += 1) rects.push({ x: i * b, y: 0, w: b, h: a }); for (let j = 0; j < n; j += 1) rects.push({ x: mm * b, y: j * b, w: a, h: b });
  const all = [P(0, 0), P(W, H)], m = fit(all, 300, 190, { pad: 42 }), q0 = m(P(0, 0)), q1 = m(P(W, H));
  const body = rects.map((r) => { const p1 = m(P(r.x, r.y)), p2 = m(P(r.x + r.w, r.y + r.h)); return `<rect x="${f1(Math.min(p1.x, p2.x))}" y="${f1(Math.min(p1.y, p2.y))}" width="${f1(Math.abs(p2.x - p1.x))}" height="${f1(Math.abs(p2.y - p1.y))}" ${stroke(1.8, INK).replace('fill="none"', 'fill="#f3efe6"')}/>`; }).join("");
  const dims = (wl, hl) => dimArc(P(q0.x, q0.y), P(q1.x, q0.y), 16, wl) + dimArc(P(q1.x, q0.y), P(q1.x, q1.y), 16, hl);
  const model = { rects, a, b, n, mm };
  if (difficulty <= 1) return { prompt: `똑같은 직사각형 ${mm + n}개를 겹치지 않게 이어 붙여 큰 직사각형을 만들었습니다. 작은 직사각형의 긴 변과 짧은 변의 길이의 비를 가장 간단한 자연수의 비로 나타내세요.`, answer: `${n} : 1`, visual: fig(frame(300, 190, body)), model: { ...model, ask: "ratio" } };
  if (difficulty === 2) return { prompt: `똑같은 직사각형 ${mm + n}개를 겹치지 않게 이어 붙여 큰 직사각형을 만들었습니다. 큰 직사각형의 세로가 ${H} cm일 때, 작은 직사각형의 긴 변과 짧은 변의 길이는 각각 몇 cm인가요?`, answer: `긴 변 ${a}cm, 짧은 변 ${b}cm`, visual: fig(frame(300, 190, body + dimArc(P(q1.x, q0.y), P(q1.x, q1.y), 16, `${H}cm`))), model: { ...model, ask: "sides" } };
  return { prompt: `똑같은 직사각형 ${mm + n}개를 겹치지 않게 이어 붙여 큰 직사각형을 만들었습니다. 큰 직사각형의 가로가 ${W} cm일 때, 큰 직사각형의 넓이는 몇 cm²인가요?`, answer: `${W * H}cm²`, visual: fig(frame(300, 190, body + dimArc(P(q0.x, q0.y), P(q1.x, q0.y), 16, `${W}cm`))), model: { ...model, ask: "area", W, H } };
}, (p) => {
  const { rects, ask } = p.model, v = nums(p.answer);
  // 칸 하나하나(단위 정사각형)로 겹침·빈틈 없이 큰 직사각형이 채워지는지 센다
  const maxX = Math.max(...rects.map((r) => r.x + r.w)), maxY = Math.max(...rects.map((r) => r.y + r.h)), cover = Array.from({ length: maxX }, () => Array(maxY).fill(0));
  rects.forEach((r) => { for (let i = r.x; i < r.x + r.w; i += 1) for (let j = r.y; j < r.y + r.h; j += 1) cover[i][j] += 1; });
  if (!cover.every((col) => col.every((c) => c === 1))) return false;
  const sizes = rects.map((r) => [Math.max(r.w, r.h), Math.min(r.w, r.h)]); if (!sizes.every((s) => s[0] === sizes[0][0] && s[1] === sizes[0][1])) return false;
  const [L, S] = sizes[0];
  if (ask === "ratio") { const g = (a, b) => (b ? g(b, a % b) : a), d = g(L, S); return L / d === v[0] && S / d === v[1]; }
  if (ask === "sides") return L === v[0] && S === v[1];
  return maxX * maxY === v[0];
}));

// ── s5:5 수심 ──
const orthoC = (A, B, C) => { const d = (a, b, c) => ((b.x - a.x) * (c.x - a.x) + (b.y - a.y) * (c.y - a.y)), t = footOf; const fa = footOf(A, B, C), fb = footOf(B, A, C); const l1 = [A, fa], l2 = [B, fb]; const x1 = l1[0], dx1 = l1[1].x - l1[0].x, dy1 = l1[1].y - l1[0].y, dx2 = l2[1].x - l2[0].x, dy2 = l2[1].y - l2[0].y, den = dx1 * dy2 - dy1 * dx2, s = ((l2[0].x - x1.x) * dy2 - (l2[0].y - x1.y) * dx2) / den; return P(x1.x + dx1 * s, x1.y + dy1 * s); };
function triFromAngles(Adeg, Bdeg) { const Cd = 180 - Adeg - Bdeg, B = P(0, 0), C = P(10, 0), c = 10 * Math.sin(Cd * RAD) / Math.sin(Adeg * RAD), A = polar(B, c, Bdeg); return { A, B, C, Cd }; }
add(T("gp-orthocenter", "세 높이가 만나는 점 수심에서 생기는 각", "삼각형의 오심", ({ difficulty = 2 }) => {
  let Ad, Bd; for (let t = 0; t < 40; t += 1) { Ad = rnd(45, 80); Bd = rnd(45, 80); if (Ad + Bd < 160 && 180 - Ad - Bd >= 38 && 180 - Ad - Bd <= 85 && Math.abs(Ad - Bd) > 3) break; Ad = null; }
  if (!Ad) return null;
  const { A, B, C, Cd } = triFromAngles(Ad, Bd), H = orthoC(A, B, C), Fa = footOf(A, B, C), Fb = footOf(B, A, C), Fc = footOf(C, A, B), pts = [A, B, C, H], m = fit(pts, 290, 240, { pad: 34 }), [qa, qb, qc, qh] = pts.map(m), [qfa, qfb, qfc] = [Fa, Fb, Fc].map(m), cen = lerp(lerp(qb, qc, 0.5), qa, 0.34);
  // 이름: 꼭짓점 ㄱ(A) ㄴ(B) ㄷ(C), 높이의 발 ㄹ(ㄱ에서 ㄴㄷ 위) ㅁ(ㄴ에서 ㄷㄱ 위) ㅂ(ㄷ에서 ㄱㄴ 위), 수심 ㅎ
  const base = poly([qa, qb, qc], { w: 2 }) + seg(qa, qfa, { w: 1.3, dash: "5 3.5", c: "#6b6354" }) + seg(qb, qfb, { w: 1.3, dash: "5 3.5", c: "#6b6354" }) + seg(qc, qfc, { w: 1.3, dash: "5 3.5", c: "#6b6354" })
    + rightMark(qfa, qb, qa, 7) + rightMark(qfb, qc, qb, 7) + rightMark(qfc, qa, qc, 7) + [qa, qb, qc].map((p) => dot(p)).join("") + dot(qh, 3) + [qfa, qfb, qfc].map((p) => dot(p, 2)).join("")
    + nameAt(qa, "ㄱ", cen, 13) + nameAt(qb, "ㄴ", cen, 13) + nameAt(qc, "ㄷ", cen, 13) + nameAt(qfa, "ㄹ", cen, 12) + nameAt(qfb, "ㅁ", cen, 12) + nameAt(qfc, "ㅂ", cen, 12) + dirName(qh, "ㅎ", -0.6, 1, 13);
  const model = { A, B, C, Ad, Bd, Cd, H };
  if (difficulty <= 1) return { prompt: `예각삼각형 ㄱㄴㄷ의 꼭짓점에서 마주 보는 변에 수선(높이)을 세 개 그었더니 한 점 ㅎ에서 만났습니다. ∠ㄴㄱㄷ = ${Ad}°일 때, ∠ㄴㅎㄷ은 몇 도인가요? (점 ㅎ을 수심이라 합니다.)`, answer: `${180 - Ad}°`, visual: fig(frame(290, 240, base + arcMark(qa, qb, qc, 28) + angText(qa, qb, qc, 28, `${Ad}°`, [qb, qc, qh]))), model: { ...model, ask: "BHC" } };
  if (difficulty === 2) return { prompt: `예각삼각형 ㄱㄴㄷ의 세 높이가 한 점 ㅎ(수심)에서 만납니다. ∠ㄱㄴㄷ = ${Bd}°, ∠ㄱㄷㄴ = ${Cd}°일 때, ∠ㄴㅎㄷ은 몇 도인가요?`, answer: `${Bd + Cd}°`, visual: fig(frame(290, 240, base + arcMark(qb, qc, qa, 30) + angText(qb, qc, qa, 30, `${Bd}°`, [qc, qa, qh]) + arcMark(qc, qa, qb, 30) + angText(qc, qa, qb, 30, `${Cd}°`, [qa, qb, qh]))), model: { ...model, ask: "BHC" } };
  return { prompt: `예각삼각형 ㄱㄴㄷ의 세 높이가 한 점 ㅎ(수심)에서 만나고, 점 ㄱ에서 변 ㄴㄷ에 내린 수선의 발이 ㄹ입니다. ∠ㄱㄷㄴ = ${Cd}°일 때, ∠ㄷㄱㄹ은 몇 도인가요?`, answer: `${90 - Cd}°`, visual: fig(frame(290, 240, base + arcMark(qc, qa, qb, 30) + angText(qc, qa, qb, 30, `${Cd}°`, [qa, qb, qh]))), model: { ...model, ask: "CAF" } };
}, (p) => {
  const { A, B, C, H, ask } = p.model, v = nums(p.answer)[0];
  // 수심은 세 높이의 교점: 세 번째 높이 위에도 있는지 확인
  const Fc = footOf(C, A, B), onThird = close((H.x - C.x) * (Fc.y - C.y) - (H.y - C.y) * (Fc.x - C.x), 0, 1e-6);
  if (!onThird || !(angDeg(A, B, C) < 90 && angDeg(B, A, C) < 90 && angDeg(C, A, B) < 90)) return false;
  if (ask === "BHC") return close(angDeg(H, B, C), v, 1e-6);
  const Fa = footOf(A, B, C); return close(angDeg(A, C, Fa), v, 1e-6);
}));

// ── s5:6 오일러 직선 · 방심 ──
const circumC = (A, B, C) => { const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y)), a2 = A.x * A.x + A.y * A.y, b2 = B.x * B.x + B.y * B.y, c2 = C.x * C.x + C.y * C.y; return P((a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d, (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d); };
const centroidC = (A, B, C) => P((A.x + B.x + C.x) / 3, (A.y + B.y + C.y) / 3);
add(T("gp-euler-line", "외심·무게중심·수심은 한 직선 위에 있고 간격은 1 : 2 (오일러 직선)", "삼각형의 오심", ({ difficulty = 2 }) => {
  const [Ad, Bd] = pick([[35, 70], [38, 82], [42, 78], [34, 66], [36, 76], [32, 80]]), { A, B, C } = triFromAngles(Ad, Bd);
  const O = circumC(A, B, C), G = centroidC(A, B, C), Hh = orthoC(A, B, C), pts = [A, B, C, O, G, Hh], m = fit(pts, 300, 240, { pad: 36 }), [qa, qb, qc, qo, qg, qh] = pts.map(m);
  if (dist(qo, qg) < 18 || dist(qg, qh) < 34) return null;
  const g = rnd(2, 9), cen = lerp(lerp(qb, qc, 0.5), qa, 0.34), ex = (a, b, t) => lerp(a, b, t);
  const ln = seg(ex(qo, qh, -0.25), ex(qo, qh, 1.25), { w: 1.3, c: "#6b6354", dash: "6 4" });
  const base = poly([qa, qb, qc], { w: 1.9 }) + ln + dot(qa) + dot(qb) + dot(qc) + dot(qo, 3.2) + dot(qg, 3.2) + dot(qh, 3.2) + nameAt(qa, "ㄱ", cen, 13) + nameAt(qb, "ㄴ", cen, 13) + nameAt(qc, "ㄷ", cen, 13);
  const side = (p, nm, dx, dy) => dirName(p, nm, dx, dy, 16), perp = (a, b) => { const l = Math.hypot(b.x - a.x, b.y - a.y); return [-(b.y - a.y) / l, (b.x - a.x) / l]; }, [px, py] = perp(qo, qh);
  const labels = side(qo, "ㅇ", px, py) + side(qg, "ㅈ", -px, -py) + side(qh, "ㅎ", px, py);
  const model = { A, B, C, O, G, H: Hh, g };
  if (difficulty <= 1) return { prompt: `삼각형 ㄱㄴㄷ의 외심 ㅇ, 무게중심 ㅈ, 수심 ㅎ은 한 직선(오일러 직선) 위에 있고, 선분 ㅇㅈ : 선분 ㅈㅎ = 1 : 2입니다. 선분 ㅇㅈ의 길이가 ${g} cm일 때, 선분 ㅈㅎ의 길이는 몇 cm인가요? (그림은 길이를 맞춰 그리지 않았습니다.)`, answer: `${2 * g}cm`, visual: fig(frame(300, 240, base + labels + dimArc(qo, qg, 14, `${g}cm`))), model: { ...model, ask: "GH" } };
  if (difficulty === 2) return { prompt: `삼각형 ㄱㄴㄷ의 외심 ㅇ, 무게중심 ㅈ, 수심 ㅎ은 한 직선 위에 있고, 선분 ㅇㅈ : 선분 ㅈㅎ = 1 : 2입니다. 선분 ㅇㅎ의 길이가 ${3 * g} cm일 때, 선분 ㅇㅈ의 길이는 몇 cm인가요?`, answer: `${g}cm`, visual: fig(frame(300, 240, base + labels + dimArc(qo, qh, 24, `${3 * g}cm`))), model: { ...model, ask: "OG" } };
  return { prompt: `삼각형 ㄱㄴㄷ의 외심 ㅇ, 무게중심 ㅈ, 수심 ㅎ은 한 직선 위에 있고, 점 ㅈ은 선분 ㅇㅎ을 1 : 2로 나눕니다. 선분 ㅈㅎ가 선분 ㅇㅈ보다 ${g} cm 더 길 때, 선분 ㅇㅎ의 길이는 몇 cm인가요?`, answer: `${3 * g}cm`, visual: fig(frame(300, 240, base + labels)), model: { ...model, ask: "OH" } };
}, (p) => {
  const { A, B, C, O, G, H, g, ask } = p.model, v = nums(p.answer)[0];
  const collinear = close((G.x - O.x) * (H.y - O.y) - (G.y - O.y) * (H.x - O.x), 0, 1e-7), ratio = close(dist(G, H), 2 * dist(O, G), 1e-7);
  if (!collinear || !ratio || !close(dist(O, A), dist(O, B), 1e-7) || !close(dist(O, B), dist(O, C), 1e-7)) return false;
  const u = dist(O, G);   // 1단위 = g cm
  if (ask === "GH") return close(dist(G, H) / u * g, v, 1e-6);
  if (ask === "OG") return close(dist(O, G) / dist(O, H), 1 / 3, 1e-7) && close(v, g, 1e-9);
  return close((dist(G, H) - dist(O, G)) / u * g, g, 1e-6) && close(dist(O, H) / u * g, v, 1e-6);
}));

const EXTRI = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [9, 12, 15], [8, 15, 17]];
add(T("gp-excircle-tangent", "방접원(방심)이 닿는 곳까지의 길이 — 둘레의 반", "삼각형의 오심", ({ difficulty = 2 }) => {
  const [p1, p2, p3] = pick(EXTRI), a = Math.min(p1, p2), b = Math.max(p1, p2), c = p3;   // BC = a(짧은 변), CA = b, AB = c(빗변), 직각은 C
  const Bp = P(0, 0), Cp = P(a, 0), Ap = P(a, b);
  const s = (a + b + c) / 2, area = a * b / 2, ra = area / (s - a), I = P((-a * Ap.x + b * Bp.x + c * Cp.x) / (-a + b + c), (-a * Ap.y + b * Bp.y + c * Cp.y) / (-a + b + c));   // 꼭짓점 ㄱ의 맞은편 방심
  const T1 = footOf(I, Ap, Bp), T2 = footOf(I, Ap, Cp), T3 = footOf(I, Bp, Cp), pts = [Ap, Bp, Cp, P(I.x - ra, I.y - ra), P(I.x + ra, I.y + ra), T1, T2], m = fit(pts, 320, 260, { pad: 26 }), q = { A: m(Ap), B: m(Bp), C: m(Cp), I: m(I), T1: m(T1), T2: m(T2), T3: m(T3) }, rpx = ra * m.s, cen = lerp(lerp(q.B, q.C, 0.5), q.A, 0.34);
  const L = (u, v, e) => { const d = P(v.x - u.x, v.y - u.y), l = Math.hypot(d.x, d.y); return P(v.x + d.x / l * e, v.y + d.y / l * e); };
  let body = circ(q.I, rpx, { w: 1.3, c: "#6b6354" }) + seg(q.A, q.T1, { w: 1.2, c: "#8a8478" }) + seg(q.A, q.T2, { w: 1.2, c: "#8a8478" }) + seg(q.B, q.C, { w: 1.2, c: "#8a8478" }) + poly([q.A, q.B, q.C], { w: 2.1 }) + seg(q.I, q.T3, { w: 1, dash: "3 3", c: "#8a8478" }) + dot(q.I, 2.6) + [q.A, q.B, q.C, q.T1, q.T2, q.T3].map((p) => dot(p, 2.4)).join("");
  body += nameAt(q.A, "ㄱ", cen, 13) + nameAt(q.B, "ㄴ", cen, 13) + nameAt(q.C, "ㄷ", cen, 13) + nameAt(q.T1, "ㅁ", q.I, 12) + nameAt(q.T2, "ㅂ", q.I, 12) + nameAt(q.T3, "ㅅ", q.I, 12);
  const model = { A: Ap, B: Bp, C: Cp, I, ra, a, b, c, T1, T2, T3 };
  const intro = `삼각형 ㄱㄴㄷ의 변 ㄴㄷ과 변 ㄱㄴ, 변 ㄱㄷ의 연장선에 모두 접하는 원(방접원)이 있습니다. 이 원이 변 ㄴㄷ과 만나는 점은 ㅅ, 직선 ㄱㄴ과 만나는 점은 ㅁ, 직선 ㄱㄷ과 만나는 점은 ㅂ입니다.`;
  if (difficulty <= 1) return { prompt: `${intro} 삼각형 ㄱㄴㄷ의 둘레가 ${a + b + c} cm일 때, 선분 ㄱㅁ의 길이는 몇 cm인가요? (접선의 길이: 선분 ㄱㅁ = 선분 ㄱㅂ)`, answer: `${s}cm`, visual: fig(frame(320, 260, body)), model: { ...model, ask: "AT1" } };
  if (difficulty === 2) { const pickV = pick(["ㄴㅁ", "ㄷㅂ"]); return { prompt: `${intro} 변 ㄱㄴ = ${c} cm, 변 ㄱㄷ = ${b} cm, 변 ㄴㄷ = ${a} cm일 때, 선분 ${pickV}의 길이는 몇 cm인가요?`, answer: `${pickV === "ㄴㅁ" ? s - c : s - b}cm`, visual: fig(frame(320, 260, body)), model: { ...model, ask: pickV === "ㄴㅁ" ? "BT1" : "CT2" } }; }
  return { prompt: `${intro} 각 ㄷ이 직각이고 변 ㄴㄷ = ${a} cm, 변 ㄷㄱ = ${b} cm, 변 ㄱㄴ = ${c} cm일 때, 이 방접원의 반지름은 몇 cm인가요? (삼각형의 넓이 = 방접원의 반지름 × (둘레의 반 − 변 ㄴㄷ)입니다.)`, answer: `${ra}cm`, visual: fig(frame(320, 260, body)), model: { ...model, ask: "ra" } };
}, (p) => {
  const m = p.model, v = nums(p.answer)[0], { A, B, C, I, ra, T1, T2, T3 } = m;
  // 방심의 좌표에서 세 접점·거리를 다시 구한다
  const dl = (P1, l1, l2) => Math.abs(((l2.x - l1.x) * (l1.y - P1.y) - (l1.x - P1.x) * (l2.y - l1.y)) / dist(l1, l2));
  if (!close(dl(I, B, C), ra, 1e-6) || !close(dl(I, A, B), ra, 1e-6) || !close(dl(I, A, C), ra, 1e-6)) return false;
  const tan = (V, T) => dist(V, T);
  if (m.ask === "AT1") return close(tan(A, T1), v, 1e-6) && close(tan(A, T2), v, 1e-6);
  if (m.ask === "BT1") return close(tan(B, T1), v, 1e-6) && close(tan(B, T3), v, 1e-6);
  if (m.ask === "CT2") return close(tan(C, T2), v, 1e-6);
  return close(ra, v, 1e-6);
}));

// ── s6:5 원의 중심 찾기 ──
add(T("gp-circle-center", "현의 수직이등분선으로 찾은 원의 중심 — 반지름·거리·현의 길이", "원", ({ difficulty = 2 }) => {
  if (difficulty >= 3 && Math.random() < 0.35) return orderProblem("원 위에 서로 다른 두 현 ㄱㄴ, ㄷㄹ을 긋고 원의 중심을 찾으려고 합니다. 작도 순서를 바르게 나열한 것을 고르세요.", ["원 위에 점 ㄱ, ㄴ, ㄷ, ㄹ을 잡아 현 ㄱㄴ과 현 ㄷㄹ을 긋는다", "현 ㄱㄴ의 수직이등분선을 작도한다", "현 ㄷㄹ의 수직이등분선을 작도한다", "두 수직이등분선이 만나는 점을 원의 중심 ㅇ으로 한다"], [[0, 1], [0, 2], [1, 3], [2, 3]]);
  if (difficulty <= 1 || difficulty === 3) {
    const [x, y, r] = triple(26), mode = difficulty <= 1 ? "d" : pick(["r", "chord"]);   // x: 현의 반, y: 중심에서 현까지 거리, r: 반지름
    const O = P(0, 0), A = P(-x, -y), B = P(x, -y), Mm = P(0, -y), m = fit([P(-r, -r * 1.45), P(r, r)], 260, 250, { pad: 24 }), [qo, qa, qb, qm] = [O, A, B, Mm].map(m), rp = r * m.s;
    const lab = { d: ["", `${2 * x}cm`, `${r}cm`, "?"], r: ["", `${2 * x}cm`, "?", `${y}cm`], chord: ["", "?", `${r}cm`, `${y}cm`] }[mode];
    const body = circ(qo, rp, { w: 1.9 }) + seg(qa, qb, { w: 2 }) + seg(qo, qm, { w: 1.5 }) + seg(qo, qa, { w: 1.4, dash: "5 3.5" }) + rightMark(qm, qb, qo, 7) + tick(qa, qm) + tick(qm, qb) + dot(qo, 3) + dot(qa) + dot(qb) + dot(qm, 2.4)
      + dirName(qo, "ㅇ", 0.8, -0.8, 13) + dirName(qa, "ㄱ", -1, 0.7, 13) + dirName(qb, "ㄴ", 1, 0.7, 13) + dirName(qm, "ㅁ", 0, 1, 13)
      + dimArc(qa, qb, 22, lab[1]) + (mode === "d" ? dimArc(qm, qo, 14, lab[3]) : mode === "r" ? dimArc(qm, qo, 14, lab[3]) : dimArc(qm, qo, 14, lab[3])) + dimOut(qo, qa, qb, lab[2], 14);
    const intro = "ㅇ은 원의 중심이고, 현 ㄱㄴ의 수직이등분선이 현과 만나는 점이 ㅁ입니다.";
    const q = mode === "d" ? `원 ㅇ의 반지름이 ${r} cm, 현 ㄱㄴ의 길이가 ${2 * x} cm입니다. ${intro} 선분 ㅇㅁ의 길이는 몇 cm인가요?` : mode === "r" ? `현 ㄱㄴ의 길이가 ${2 * x} cm이고, 중심 ㅇ에서 현까지의 거리 ㅇㅁ이 ${y} cm입니다. ${intro} 이 원의 반지름은 몇 cm인가요?` : `원 ㅇ의 반지름이 ${r} cm이고, 중심 ㅇ에서 현 ㄱㄴ까지의 거리 ㅇㅁ이 ${y} cm입니다. ${intro} 현 ㄱㄴ의 길이는 몇 cm인가요?`;
    return { prompt: q, answer: `${{ d: y, r, chord: 2 * x }[mode]}cm`, visual: fig(frame(260, 250, body)), model: { O, A, B, r, mode } };
  }
  const [a, b, c] = triple(26), O = P(0, 0), th = 25 + rnd(0, 30);   // 원 위의 세 점 ㄱ, ㄴ, ㄷ: ∠ㄴ = 90° (지름 ㄱㄷ)
  const A = polar(O, c / 2, 180 + th), C = polar(O, c / 2, th);
  const dirAC = Math.atan2(C.y - A.y, C.x - A.x), Bq = P(A.x + a * Math.cos(dirAC + Math.acos(a / c)), A.y + a * Math.sin(dirAC + Math.acos(a / c))), r = c / 2;
  const m = fit([P(-r, -r), P(r, r)], 270, 240, { pad: 26 }), qa = m(A), qc = m(C), qb = m(Bq), qo = m(O);
  const body = circ(qo, r * m.s, { w: 1.9 }) + poly([qa, qb, qc], { w: 1.9 }) + rightMark(qb, qa, qc, 7) + dot(qa) + dot(qb) + dot(qc) + dot(qo, 3) + nameAt(qa, "ㄱ", qo, 13) + nameAt(qb, "ㄴ", qo, 13) + nameAt(qc, "ㄷ", qo, 13) + dimOut(qa, qb, qc, `${a}cm`, 12) + dimOut(qb, qc, qa, `${b}cm`, 12);
  return { prompt: `원 위의 세 점 ㄱ, ㄴ, ㄷ을 이은 삼각형 ㄱㄴㄷ에서 각 ㄴ이 직각이고 변 ㄱㄴ = ${a} cm, 변 ㄴㄷ = ${b} cm입니다. 두 변의 수직이등분선이 만나는 점이 원의 중심입니다. 이 원의 반지름은 몇 cm인가요? (직각삼각형의 빗변이 지름입니다.)`, answer: `${c / 2}cm`, visual: fig(frame(270, 240, body)), model: { A, B: Bq, C, a, b, c, mode: "circum" } };
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  const m = p.model, v = nums(p.answer)[0];
  if (m.mode === "circum") { const O = circumC(m.A, m.B, m.C); return close(dist(m.A, m.B), m.a, 1e-6) && close(dist(m.B, m.C), m.b, 1e-6) && close(dist(O, m.A), v, 1e-6) && close(dist(O, m.B), v, 1e-6) && close(angDeg(m.B, m.A, m.C), 90, 1e-6) && close(dist(O, m.C), v, 1e-6); }
  const { O, A, B, r, mode } = m, M = footOf(O, A, B);
  if (!close(dist(O, A), r, 1e-9) || !close(dist(O, B), r, 1e-9) || !close(dist(M, A), dist(M, B), 1e-9)) return false;
  return close({ d: dist(O, M), r: dist(O, A), chord: dist(A, B) }[mode], v, 1e-6);
}));

// ── s6:6 접선 긋기 ──
add(T("gp-tangent-construct", "원 밖의 점에서 그은 접선 — 접선의 길이·사각형 넓이·각", "원", ({ difficulty = 2 }) => {
  if (difficulty >= 3 && Math.random() < 0.35) return orderProblem("원 ㅇ 밖의 점 ㅈ에서 원에 접선을 그으려고 합니다. 작도 순서를 바르게 나열한 것을 고르세요.", ["선분 ㅇㅈ을 긋고 그 수직이등분선으로 가운데 점 ㅁ을 찾는다", "점 ㅁ을 중심으로 반지름 ㅁㅇ인 원(ㅇ과 ㅈ을 지나는 원)을 그린다", "이 원이 원 ㅇ과 만나는 두 점을 ㅅ, ㅌ이라 한다", "직선 ㅈㅅ과 직선 ㅈㅌ을 긋는다"], [[0, 1], [1, 2], [2, 3]]);
  const [r, t, d] = difficulty <= 2 ? triple(26) : [0, 0, 0];
  let rr = r, tt = t, dd = d, xAng = 0;
  if (difficulty >= 3) { xAng = pick([40, 50, 60, 70, 80, 100, 110, 120]); rr = rnd(3, 9); dd = rr / Math.sin(xAng / 2 * RAD); tt = Math.sqrt(dd * dd - rr * rr); }
  const O = P(0, 0), Z = P(dd, 0), cosA = rr / dd, ph = Math.acos(cosA) / RAD, T1 = polar(O, rr, ph), T2 = polar(O, rr, -ph), m = fit([P(-rr, -rr), P(dd + 0.3, rr)], 310, 230, { pad: 26 }), [qo, qz, q1, q2] = [O, Z, T1, T2].map(m);
  let body = circ(qo, rr * m.s, { w: 1.9 }) + seg(qz, q1, { w: 1.9 }) + seg(qz, q2, { w: 1.9 }) + seg(qo, q1, { w: 1.3, dash: "5 3.5" }) + seg(qo, q2, { w: 1.3, dash: "5 3.5" }) + seg(qo, qz, { w: 1, dash: "3 3", c: "#8a8478" }) + rightMark(q1, qo, qz, 7) + rightMark(q2, qo, qz, 7) + dot(qo, 3) + dot(qz) + dot(q1) + dot(q2)
    + dirName(qo, "ㅇ", -1, 0.4, 13) + dirName(qz, "ㅈ", 1, 0, 13) + dirName(q1, "ㅅ", 0.3, -1, 13) + dirName(q2, "ㅌ", 0.3, 1, 13);
  const intro = "원 ㅇ 밖의 점 ㅈ에서 원에 접선을 그었습니다. 접하는 점은 ㅅ과 ㅌ입니다. (접선은 접하는 점에서 반지름과 수직입니다.)";
  const model = { O, Z, rr, tt, dd, xAng, T1, T2 };
  if (difficulty <= 1) return { prompt: `${intro} 반지름 ㅇㅅ = ${r} cm, 선분 ㅇㅈ = ${d} cm일 때, 접선의 길이 ㅈㅅ은 몇 cm인가요?`, answer: `${t}cm`, visual: fig(frame(310, 230, body + midLabel(qo, q1, `${r}cm`) + midLabel(qo, qz, `${d}cm`, 10))), model: { ...model, ask: "len" } };
  if (difficulty === 2) return { prompt: `${intro} 반지름 ㅇㅅ = ${r} cm, 접선의 길이 ㅈㅅ = ${t} cm일 때, 사각형 ㅇㅅㅈㅌ의 넓이는 몇 cm²인가요? (직각삼각형 둘로 나누어 보세요.)`, answer: `${r * t}cm²`, visual: fig(frame(310, 230, body + midLabel(qo, q1, `${r}cm`) + midLabel(qz, q1, `${t}cm`))), model: { ...model, ask: "area" } };
  return { prompt: `${intro} 두 접선이 만드는 각 ∠ㅅㅈㅌ = ${xAng}°일 때, 사각형 ㅇㅅㅈㅌ에서 ∠ㅅㅇㅌ은 몇 도인가요? (사각형의 네 각의 합은 360°)`, answer: `${180 - xAng}°`, visual: fig(frame(310, 230, body + arcMark(qz, q1, q2, 30) + angText(qz, q1, q2, 30, `${xAng}°`, [q1, q2, qo], 14))), model: { ...model, ask: "angle" } };
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  const { O, Z, rr, T1, T2, ask } = p.model, v = nums(p.answer)[0];
  const rad = (T, V) => (T.x - O.x) * (T.x - V.x) + (T.y - O.y) * (T.y - V.y);   // 접점에서 반지름 ⟂ 접선
  if (!close(rad(T1, Z), 0, 1e-7) || !close(rad(T2, Z), 0, 1e-7) || !close(dist(O, T1), rr, 1e-9) || !close(dist(Z, T1), dist(Z, T2), 1e-9)) return false;
  if (ask === "len") return close(dist(Z, T1), v, 1e-6);
  if (ask === "area") return close(shoelace([O, T1, Z, T2]), v, 1e-6);
  return close(angDeg(O, T1, T2), v, 1e-6) && close(angDeg(Z, T1, T2), p.model.xAng, 1e-6);
}));

// ── s6:7 원에 내접하는 정육각형·정사각형 ──
add(T("gp-inscribed-polygon", "원에 내접하는 정육각형(한 변 = 반지름)·정사각형(대각선 = 지름)", "원", ({ difficulty = 2 }) => {
  const draw = (n, r, labels) => {
    const O = P(0, 0), vs = regularPts(n, r, n === 6 ? 0 : 45), m = fit([P(-r, -r), P(r, r)], 250, 230, { pad: 26 }), q = vs.map(m), qo = m(O);
    let body = circ(qo, r * m.s, { w: 1.7 }) + poly(q, { w: 2.1 });
    if (n === 6) body += q.map((p) => seg(qo, p, { w: 1.1, c: "#8a8478" })).join(""); else body += seg(q[0], q[2], { w: 1.2, c: "#8a8478", dash: "5 3.5" }) + seg(q[1], q[3], { w: 1.2, c: "#8a8478", dash: "5 3.5" }) + rightMark(qo, q[0], q[1], 7);
    body += q.map((p) => dot(p, 2.6)).join("") + dot(qo, 3) + q.map((p, i) => nameAt(p, POINTS[i], qo, 13)).join("") + dirName(qo, "ㅇ", 0.2, 1, 13) + labels(qo, q);
    return frame(250, 230, body);
  };
  const r = difficulty <= 1 ? rnd(2, 8) : rnd(3, 12);
  if (difficulty <= 1) { const hexa = Math.random() < 0.5; if (hexa) return { prompt: `반지름이 ${r} cm인 원 안에 정육각형을 꼭 맞게 그렸습니다. (정육각형의 한 변은 반지름과 길이가 같습니다.) 정육각형의 둘레는 몇 cm인가요?`, answer: `${6 * r}cm`, visual: fig(draw(6, r, (qo, q) => dimArc(qo, q[0], -10, `${r}cm`))), model: { kind: "hexper", r } };
    return { prompt: `반지름이 ${r} cm인 원 안에 정사각형을 꼭 맞게 그렸습니다. 두 대각선이 원의 지름입니다. 정사각형의 대각선은 몇 cm인가요?`, answer: `${2 * r}cm`, visual: fig(draw(4, r, (qo, q) => dimArc(qo, q[0], 10, `${r}cm`))), model: { kind: "sqdiag", r } }; }
  if (difficulty === 2) return { prompt: `반지름이 ${r} cm인 원 안에 정사각형을 꼭 맞게 그렸습니다. 이 정사각형의 넓이는 몇 cm²인가요? (대각선이 서로 수직인 사각형의 넓이 = 두 대각선의 곱 ÷ 2)`, answer: `${2 * r * r}cm²`, visual: fig(draw(4, r, (qo, q) => dimArc(qo, q[0], 10, `${r}cm`))), model: { kind: "sqarea", r } };
  if (Math.random() < 0.5) { const per = 6 * r; return { prompt: `원 안에 정육각형을 꼭 맞게 그렸더니 정육각형의 둘레가 ${per} cm였습니다. 이 원의 지름은 몇 cm인가요?`, answer: `${2 * r}cm`, visual: fig(draw(6, r, (qo, q) => dimArc(qo, q[0], -10, "?"))), model: { kind: "hexdia", r, per } }; }
  return { prompt: `원 안에 정사각형을 꼭 맞게 그렸더니 정사각형의 넓이가 ${2 * r * r} cm²였습니다. 이 원의 반지름은 몇 cm인가요? (정사각형의 대각선 = 원의 지름)`, answer: `${r}cm`, visual: fig(draw(4, r, (qo, q) => dimArc(qo, q[0], 10, "?"))), model: { kind: "sqrad", r, area: 2 * r * r } };
}, (p) => {
  const { kind, r } = p.model, v = nums(p.answer)[0], pts = (n, start) => Array.from({ length: n }, (_, i) => polar(P(0, 0), r, start + 360 * i / n));
  const hex = pts(6, 0), sq = pts(4, 45), side = dist(hex[0], hex[1]);
  if (kind === "hexper") return close(side, r, 1e-9) && close(side * 6, v, 1e-9);
  if (kind === "sqdiag") return close(dist(sq[0], sq[2]), v, 1e-9);
  if (kind === "sqarea") return close(shoelace(sq), v, 1e-9);
  if (kind === "hexdia") return close(side * 6, p.model.per, 1e-9) && close(2 * side, v, 1e-9);
  return close(shoelace(sq), p.model.area, 1e-9) && close(dist(O0(sq), sq[0]), v, 1e-9);
}));
function O0(sq) { return P((sq[0].x + sq[2].x) / 2, (sq[0].y + sq[2].y) / 2); }

// ═══════════════════════════════════════════════════════════════════════════════
// 새 편 4개(원장 2026-12-09): s2:1 작도란 · s2:7 삼각형이 하나로 정해지는 조건 · s2:15 작도할 수 없는 각 · s2:16 삼각형의 합동 조건과 대응 순서.
// 작도 그림을 그리게 하지 않는다 — 개념을 보기로 고르거나, 값·개수를 구한다. 답은 모형(좌표·집합)에서 따로 다시 계산해 verify 한다.
const NO5 = "①②③④⑤";
const dec = (v) => String(Math.round(v * 1000) / 1000);
const optLines = (texts, inline) => texts.map((t, i) => `${NO5[i]} ${t}`).join(inline ? "　" : "\n");
// 정답 하나 + 오답을 섞어 n개 보기 → { opts: [{ t, ok }], no }
function mc(correct, wrongs, n) { const opts = shuffle([{ t: correct, ok: true }, ...shuffle(wrongs).slice(0, n - 1).map((t) => ({ t, ok: false }))]); return { opts, no: opts.findIndex((o) => o.ok) }; }
const ansOf = (no, t) => (String(t).length <= 26 ? `${NO5[no]} ${t}` : NO5[no]);
const mcProblem = (head, m, inline, model, visual = null) => ({ prompt: `${head}\n${optLines(m.opts.map((o) => o.t), inline)}`, answer: ansOf(m.no, m.opts[m.no].t), visual, model });
// 「옳은 것을 모두 고르기」: 문장마다 (가)(나)… 를 붙이고, 보기는 그 번호들의 묶음. 정답 묶음은 하나
function subsetChoice(n, truth) {
  const key = (s) => [...s].sort((a, b) => a - b).join(","), name = (s) => [...s].sort((a, b) => a - b).map((i) => `(${KO[i]})`).join(", ");
  const seen = new Set([key(truth)]), wrong = [];
  const consider = (s) => { if (s.size && !seen.has(key(s))) { seen.add(key(s)); wrong.push(s); } };
  for (const i of shuffle([...Array(n).keys()])) { const s = new Set(truth); if (s.has(i)) s.delete(i); else s.add(i); consider(s); }
  for (let t = 0; t < 40 && wrong.length < 6; t += 1) consider(new Set([...Array(n).keys()].filter(() => Math.random() < 0.5)));
  const opts = shuffle([truth, ...wrong.slice(0, 3)]);
  return { opts, no: opts.findIndex((s) => s === truth), names: opts.map(name), name };
}
const labelsOfAnswer = (ans) => new Set([...String(ans).matchAll(/\((.)\)/g)].map((m) => KO.indexOf(m[1])));
const sameSet = (a, b) => a.size === b.size && [...a].every((v) => b.has(v));

// ── s2:1 작도란 — 눈금 없는 자와 컴퍼스가 하는 일 ──
const TOOL_DO = {
  ruler: ["두 점을 곧게 이어 선분을 긋는다", "두 점을 지나는 직선을 긋는다", "선분을 양쪽으로 길게 늘여 직선을 긋는다"],
  compass: ["한 점을 중심으로 원이나 호를 그린다", "선분의 양 끝에 맞춰 벌려 같은 길이를 다른 곳에 옮긴다", "한 점에서 같은 거리에 있는 점을 표시한다"]
};
const TOOL_NOT = ["자의 눈금을 읽어 선분의 길이를 잰다", "각도기로 각의 크기를 잰다", "각도기로 원하는 크기의 각을 그린다", "삼각자의 직각을 이용해 수선을 긋는다"];
const CONSTRUCT_YES = ["눈금 없는 자와 컴퍼스만 써서 선분 ㄱㄴ과 길이가 같은 선분을 그린다", "눈금 없는 자로 두 점 ㅇ, ㅈ을 지나는 직선을 긋는다", "컴퍼스로 점 ㅇ을 중심으로 하는 원을 그린다", "컴퍼스로 선분 ㄱㄴ의 길이를 옮겨 직선 위에 점 ㄷ을 잡는다", "눈금 없는 자와 컴퍼스만 써서 각의 이등분선을 긋는다"];
const CONSTRUCT_NO = [() => `자의 눈금을 읽어 ${rnd(3, 9)} cm인 선분을 긋는다`, () => `각도기로 ${pick([30, 40, 50, 70, 80])}°인 각을 그린다`, () => "삼각자의 직각을 이용해 수선을 긋는다", () => "자의 눈금으로 선분 ㄱㄴ의 길이를 재어 같은 길이의 선분을 그린다", () => "각도기로 ∠ㄱㅇㄴ의 크기를 재어 같은 크기의 각을 그린다"];
const usesOtherTool = (t) => /각도기|삼각자|눈금을|눈금으로/.test(t);   // 자·컴퍼스 밖의 도구나 눈금을 쓰면 작도가 아니다
const TOOL_TASKS = [["두 점을 지나는 직선을 긋는다", "눈금 없는 자"], ["두 점을 곧게 이어 선분을 긋는다", "눈금 없는 자"], ["점 ㅇ을 중심으로 하는 원을 그린다", "컴퍼스"], ["선분의 길이를 다른 곳에 똑같이 옮긴다", "컴퍼스"]];
const toolOfTask = (t) => (/원|옮/.test(t) ? "컴퍼스" : "눈금 없는 자");
// 원 위의 점들: 중심 ㅇ, 점마다 반지름 표시. chord=[i, j, 글자]면 현도 긋고 길이를 단다
function circleSpokes(r, degs, names, { label, chord, W = 250, H = 215 } = {}) {
  const O = P(0, 0), pts = degs.map((d) => polar(O, r, d)), m = fit([P(-r, -r), P(r, r)], W, H, { pad: 32 }), q = pts.map(m), o = m(O);
  let body = circ(o, r * m.s, { w: 1.7 }) + q.map((p) => seg(o, p, { w: 1.6 }) + tick(o, p)).join("") + dot(o, 3) + dirName(o, "ㅇ", 0.3, 1, 13) + q.map((p, i) => dot(p, 2.6) + nameAt(p, names[i], o, 13)).join("");
  if (label) { const others = q.slice(1), c = others.length ? P(others.reduce((s, p) => s + p.x, 0) / others.length, others.reduce((s, p) => s + p.y, 0) / others.length) : o; body += dimOut(o, q[0], c, label, 12); }
  if (chord) body += seg(q[chord[0]], q[chord[1]], { w: 1.8 }) + dimOut(q[chord[0]], q[chord[1]], o, chord[2], 13);
  return frame(W, H, body);
}
// 직선 위의 점 ㄱ을 중심으로 컴퍼스를 선분 ㅁㅂ(a cm)만큼 벌려 양쪽에 호를 그어 점 ㄷ, ㄹ을 잡은 그림
function armsFigure(a, refLabel, spanLabel) {
  const W = 310, H = 165, u = Math.min(17, 190 / (2 * a)), cx = 155, Y = 118, L = P(cx - a * u, Y), R = P(cx + a * u, Y), C = P(cx, Y);
  let body = seg(P(12, Y), P(298, Y), { w: 1.6 }) + arcAt(C, a * u, 0, 26, { w: 1.4, c: "#6b6354" }) + arcAt(C, a * u, 180, 26, { w: 1.4, c: "#6b6354" });
  body += seg(P(14, 30), P(14 + a * u, 30), { w: 2.4 }) + dot(P(14, 30), 2.8) + dot(P(14 + a * u, 30), 2.8) + text(6, 18, "ㅁ", { size: 13 }) + text(14 + a * u + 8, 18, "ㅂ", { size: 13 }) + text(14 + a * u / 2, 45, refLabel, { size: 12.5, weight: 500 });
  body += dot(L, 3) + dot(R, 3) + dot(C, 3.2) + text(L.x, Y + 17, "ㄷ", { size: 14 }) + text(C.x, Y + 17, "ㄱ", { size: 14 }) + text(R.x, Y + 17, "ㄹ", { size: 14 }) + dimArc(L, R, -17, spanLabel);
  return frame(W, H, body);
}
add(T("gp-construct-tools", "작도 — 눈금 없는 자와 컴퍼스가 하는 일, 같은 거리의 점", "작도 결과", ({ difficulty = 2 }) => {
  if (difficulty <= 1) {
    if (Math.random() < 0.5) {
      const tool = pick(["ruler", "compass"]), other = tool === "ruler" ? "compass" : "ruler", name = tool === "ruler" ? "눈금 없는 자" : "컴퍼스";
      const good = pick(TOOL_DO[tool]), m = mc(good, [pick(TOOL_DO[other]), pick(TOOL_NOT)], 3);
      return mcProblem(`작도에서 ${name}로 할 수 있는 일은 어느 것인가요?`, m, false, { kind: "tool", tool, opts: m.opts.map((o) => o.t), no: m.no });
    }
    const [task, tool] = pick(TOOL_TASKS), m = mc(tool, ["눈금 없는 자", "컴퍼스", "각도기"].filter((t) => t !== tool), 3);
    return mcProblem(`작도에서 「${task}」 일은 어느 도구로 하나요?`, m, true, { kind: "task", task, tool, opts: m.opts.map((o) => o.t), no: m.no });
  }
  if (difficulty === 2) {
    if (Math.random() < 0.55) {
      const ask = pick(["yes", "no"]), yes = shuffle(CONSTRUCT_YES).slice(0, ask === "yes" ? 1 : 3), no = shuffle(CONSTRUCT_NO).slice(0, ask === "yes" ? 3 : 1).map((f) => f());
      const texts = [...yes, ...no], want = ask === "yes" ? yes[0] : no[0], m = { opts: shuffle(texts).map((t) => ({ t, ok: t === want })), no: 0 }; m.no = m.opts.findIndex((o) => o.ok);
      return mcProblem(ask === "yes" ? "다음 중 작도에 해당하는 것은 어느 것인가요?" : "다음 중 작도가 아닌 것은 어느 것인가요?", m, false, { kind: "yesno", ask, opts: m.opts.map((o) => o.t), no: m.no });
    }
    const n = rnd(3, 5), a = rnd(3, 9), degs = (() => { for (;;) { const d = Array.from({ length: n }, () => rnd(0, 359)).sort((x, y) => x - y); if (d.every((v, i) => (i < n - 1 ? d[i + 1] - v : d[0] + 360 - v) >= 50)) return d; } })();
    const names = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ"].slice(0, n), list = names.map((s) => `ㅇ${s}`).join(", ");
    return { prompt: `점 ㅇ을 중심으로 컴퍼스를 ${a} cm만큼 벌려 원을 그리고, 이 원 위에 점 ${names.join(", ")}을 잡았습니다. 선분 ${list}의 길이를 모두 더하면 몇 cm인가요?`, answer: `${n * a}cm`, visual: fig(circleSpokes(a, degs, names, { label: `${a}cm` })), model: { kind: "spokes", n, a, degs } };
  }
  if (Math.random() < 0.5) {
    const r = rnd(5, 13), c = rnd(Math.ceil(r * 0.8), Math.min(2 * r - 1, Math.floor(r * 1.9))), th = 2 * Math.asin(c / (2 * r)) / RAD, top = rnd(40, 140);
    const degs = [top, 270 - th / 2, 270 + th / 2];
    return { prompt: `점 ㅇ을 중심으로 컴퍼스를 선분 ㅇㄱ(${r} cm)의 길이만큼 벌려 원을 그리고, 원 위에 두 점 ㄴ, ㄷ을 잡았더니 선분 ㄴㄷ의 길이가 ${c} cm였습니다. 삼각형 ㅇㄴㄷ의 둘레는 몇 cm인가요?`, answer: `${2 * r + c}cm`, visual: fig(circleSpokes(r, degs, ["ㄱ", "ㄴ", "ㄷ"], { label: `${r}cm`, chord: [1, 2, `${c}cm`], H: 225 })), model: { kind: "tri", r, c, degs } };
  }
  const a = rnd(3, 9), ask = pick(["len", "open"]);
  if (ask === "len") return { prompt: `컴퍼스를 선분 ㅁㅂ(${a} cm)의 길이만큼 벌려 직선 위의 점 ㄱ에 침을 꽂고 양쪽으로 호를 그려, 직선과 만나는 점을 ㄷ, ㄹ이라 했습니다. 선분 ㄷㄹ의 길이는 몇 cm인가요?`, answer: `${2 * a}cm`, visual: fig(armsFigure(a, `${a}cm`, "?")), model: { kind: "arms", a, ask } };
  return { prompt: `컴퍼스의 침을 직선 위의 점 ㄱ에 꽂고 양쪽으로 호를 그려, 직선과 만나는 점을 ㄷ, ㄹ이라 했더니 선분 ㄷㄹ의 길이가 ${2 * a} cm였습니다. 이때 컴퍼스를 벌린 길이(선분 ㅁㅂ)는 몇 cm인가요?`, answer: `${a}cm`, visual: fig(armsFigure(a, "?", `${2 * a}cm`)), model: { kind: "arms", a, ask } };
}, (p) => {
  const m = p.model;
  if (m.kind === "tool") { const good = m.opts.filter((t) => TOOL_DO[m.tool].includes(t)); return good.length === 1 && m.opts[m.no] === good[0] && p.answer.startsWith(NO5[m.no]); }
  if (m.kind === "task") return m.opts.filter((t) => t === toolOfTask(m.task)).length === 1 && m.opts[m.no] === toolOfTask(m.task) && m.opts[m.no] === m.tool && m.opts.includes("각도기");
  if (m.kind === "yesno") { const isCon = (t) => !usesOtherTool(t), good = m.ask === "yes" ? m.opts.filter(isCon) : m.opts.filter((t) => !isCon(t)); return good.length === 1 && m.opts[m.no] === good[0] && p.answer.startsWith(NO5[m.no]); }
  if (m.kind === "spokes") { const O = P(0, 0), pts = m.degs.map((d) => polar(O, m.a, d)); return pts.every((q) => close(dist(O, q), m.a, 1e-9)) && close(pts.reduce((s, q) => s + dist(O, q), 0), nums(p.answer)[0], 1e-9); }
  if (m.kind === "tri") { const O = P(0, 0), A = polar(O, m.r, m.degs[0]), B = polar(O, m.r, m.degs[1]), C = polar(O, m.r, m.degs[2]); return close(dist(B, C), m.c, 1e-6) && close(dist(A, O), m.r, 1e-9) && close(dist(O, B) + dist(O, C) + dist(B, C), nums(p.answer)[0], 1e-6); }
  // arms: 점 ㄱ에서 같은 거리 a 인 직선 위의 두 점
  const G = P(0, 0), D = P(-m.a, 0), Rr = P(m.a, 0); return close(dist(G, D), dist(G, Rr), 1e-9) && close(dist(D, Rr), 2 * m.a, 1e-9) && close(m.ask === "len" ? dist(D, Rr) : dist(G, Rr), nums(p.answer)[0], 1e-9);
}));

// ── 삼각형이 하나로 정해지는지: 조건으로 만들 수 있는 서로 다른(합동이 아닌) 삼각형을 좌표로 직접 만들어 센다 ──
// 꼭짓점 0·1·2(ㄱㄴㄷ), 변 i = 꼭짓점 i와 i+1 사이, 각 i = 꼭짓점 i 의 각. items: ["s", 변 번호, 길이] · ["a", 꼭짓점 번호, 도]
const VN = ["ㄱ", "ㄴ", "ㄷ"];
const sideNm = (i) => VN[i] + VN[(i + 1) % 3];
const angNm = (i) => `∠${VN[(i + 2) % 3]}${VN[i]}${VN[(i + 1) % 3]}`;
const itemText = ([t, i, v]) => (t === "s" ? `변 ${sideNm(i)} = ${v} cm` : `${angNm(i)} = ${v}°`);
function solveTri(items) {
  const S = {}, A = {}; items.forEach(([t, i, v]) => { (t === "s" ? S : A)[i] = v; });
  const sk = Object.keys(S).map(Number), ak = Object.keys(A).map(Number), none = { tris: [], many: false }, many = { tris: [], many: true };
  const asa = (i, l, a0, a1) => { if (a0 + a1 >= 180 - 1e-9 || a0 <= 0 || a1 <= 0) return null; const sn = Math.sin((a0 + a1) * RAD), T = []; T[i] = P(0, 0); T[(i + 1) % 3] = P(l, 0); T[(i + 2) % 3] = P(l * Math.sin(a1 * RAD) * Math.cos(a0 * RAD) / sn, l * Math.sin(a0 * RAD) * Math.sin(a1 * RAD) / sn); return T; };
  if (sk.length + ak.length < 3) return many;
  if (sk.length === 3) {
    const [l0, l1, l2] = [S[0], S[1], S[2]];
    if (!(l0 + l1 > l2 + 1e-9 && l1 + l2 > l0 + 1e-9 && l2 + l0 > l1 + 1e-9)) return none;
    const x = (l0 * l0 + l2 * l2 - l1 * l1) / (2 * l0);
    return { tris: [[P(0, 0), P(l0, 0), P(x, Math.sqrt(l2 * l2 - x * x))]], many: false };
  }
  if (ak.length === 3) { if (!close(A[0] + A[1] + A[2], 180, 1e-9)) return none; const T = asa(0, 5, A[0], A[1]); return { tris: [T, T.map((p) => P(p.x * 1.7, p.y * 1.7))], many: true }; }
  if (sk.length === 2 && ak.length === 1) {
    const k = ak[0], [i, j] = sk, com = [i, (i + 1) % 3].find((v) => v === j || v === (j + 1) % 3);
    if (k === com) { const T = []; T[k] = P(0, 0); T[(k + 1) % 3] = P(S[k], 0); T[(k + 2) % 3] = polar(P(0, 0), S[(k + 2) % 3], A[k]); return { tris: [T], many: false }; }
    // 두 변과 끼인각이 아닌 각: 각 k 에 붙은 변 b 와 마주 보는 변 a 로 만든다
    const adjIsK = S[k] != null, b = adjIsK ? S[k] : S[(k + 2) % 3], m = adjIsK ? (k + 1) % 3 : (k + 2) % 3, n = adjIsK ? (k + 2) % 3 : (k + 1) % 3, a = S[(k + 1) % 3], Bp = polar(P(0, 0), b, A[k]), disc = a * a - Bp.y * Bp.y;
    if (disc < -1e-9 || Math.sin(A[k] * RAD) < 1e-9) return none;
    const roots = disc < 1e-9 ? [Bp.x] : [Bp.x - Math.sqrt(disc), Bp.x + Math.sqrt(disc)], tris = [];
    for (const x of roots) if (x > 1e-9) { const T = []; T[k] = P(0, 0); T[m] = Bp; T[n] = P(x, 0); tris.push(T); }
    return { tris, many: false };
  }
  if (sk.length === 1 && ak.length === 2) {
    const i = sk[0], third = 180 - A[ak[0]] - A[ak[1]], ang = { ...A }; ang[[0, 1, 2].find((v) => !ak.includes(v))] = third;
    if (third <= 1e-9) return none;
    const T = asa(i, S[i], ang[i], ang[(i + 1) % 3]); return T ? { tris: [T], many: false } : none;
  }
  return many;
}
// 같다(주어졌다)고 한 요소들의 묶음이 어떤 합동·결정 조건인지 — 변 i = 꼭짓점 i·i+1 사이, 각 i = 꼭짓점 i
function classifyEq(eq) {
  const s = eq.filter((e) => e[0] === "s").map((e) => e[1]), a = eq.filter((e) => e[0] === "a").map((e) => e[1]);
  if (s.length === 3 && !a.length) return "SSS";
  if (s.length === 2 && a.length === 1) { const [i, j] = s, com = [i, (i + 1) % 3].find((v) => v === j || v === (j + 1) % 3); return a[0] === com ? "SAS" : "SSA"; }
  if (s.length === 1 && a.length === 2) { const ends = [s[0], (s[0] + 1) % 3]; return a.every((v) => ends.includes(v)) ? "ASA" : "AAS"; }
  if (a.length === 3 && !s.length) return "AAA";
  return "?";
}
const tcount = (items) => { const r = solveTri(items); return r.many ? Infinity : r.tris.length; };
const SINS = [30, 40, 50, 60, 70, 80, 100, 110, 120], AAA3 = [[40, 60, 80], [30, 50, 100], [35, 55, 90], [45, 55, 80], [50, 60, 70], [25, 65, 90], [35, 65, 80]];
const STMT = {
  sss: () => { for (;;) { const a = rnd(3, 9), b = rnd(3, 9), c = rnd(Math.abs(a - b) + 1, a + b - 1); if (c >= 2) return shuffle([a, b, c]).map((v, i) => ["s", i, v]); } },
  sss0: () => { const a = rnd(3, 8), b = rnd(3, 8), c = a + b + pick([0, 0, 1, 2]); return shuffle([a, b, c]).map((v, i) => ["s", i, v]); },
  sas: () => { const r = rnd(0, 2); return shuffle([["s", r, rnd(3, 10)], ["s", (r + 1) % 3, rnd(3, 10)], ["a", (r + 1) % 3, pick(SINS)]]); },
  asa: () => { const r = rnd(0, 2); return shuffle([["a", r, pick([40, 50, 60, 70, 80])], ["s", r, rnd(4, 10)], ["a", (r + 1) % 3, pick([30, 40, 50, 60, 70])]]); },
  aaa: () => shuffle(pick(AAA3)).map((v, i) => ["a", i, v]),
  ssa: () => { for (let t = 0; t < 40; t += 1) { const r = rnd(0, 2), b = rnd(5, 12), A = rnd(25, 55), lo = b * Math.sin(A * RAD), a = rnd(Math.ceil(lo + 0.06), b - 1); if (a > lo + 0.06 && a < b) return [["s", r, b], ["s", (r + 1) % 3, a], ["a", r, A]]; } return null; },
  under: () => { const t = rnd(0, 3), r = rnd(0, 2); return t === 0 ? [["s", r, rnd(3, 10)], ["a", rnd(0, 2), pick(SINS)]] : t === 1 ? [["s", r, rnd(3, 10)], ["s", (r + 1) % 3, rnd(3, 10)]] : t === 2 ? [["a", 0, pick([40, 50, 60])], ["a", 1, pick([50, 60, 70])]] : [["s", r, rnd(3, 10)]]; }
};
const stmtOf = (kind) => { for (let t = 0; t < 20; t += 1) { const v = STMT[kind](); if (v) return v; } return null; };
add(T("gp-determine-triangle", "삼각형이 하나로 정해지는 조건 — SSS·SAS·ASA와 정해지지 않는 경우", "작도 결과", ({ difficulty = 2 }) => {
  const head = "삼각형 ㄱㄴㄷ에서";
  if (difficulty <= 1) {
    const good = pick(["sss", "sas", "asa"]), wr = shuffle(["aaa", "ssa", "sss0", "under"]).slice(0, 2), stmts = [good, ...wr].map(stmtOf);
    if (stmts.some((s) => !s)) return null;
    const m = { opts: shuffle(stmts.map((s, i) => ({ s, ok: i === 0, t: s.map(itemText).join(", ") }))), no: 0 }; m.no = m.opts.findIndex((o) => o.ok);
    return { prompt: `${head} 다음과 같은 조건이 주어졌습니다. 삼각형이 하나로 정해지는 것은 어느 것인가요?\n${optLines(m.opts.map((o) => o.t))}`, answer: NO5[m.no], visual: null, model: { kind: "one", opts: m.opts.map((o) => o.s), no: m.no } };
  }
  if (difficulty === 2) {
    const k = rnd(1, 3), kinds = [...shuffle(["sss", "sas", "asa"]).slice(0, k), ...shuffle(["aaa", "ssa", "sss0", "under"]).slice(0, 4 - k)], stmts = shuffle(kinds).map(stmtOf);
    if (stmts.some((s) => !s)) return null;
    const truth = new Set(stmts.map((s, i) => { const c = classifyEq(s); return (c === "SSS" && tcount(s) === 1) || c === "SAS" || c === "ASA" ? i : -1; }).filter((i) => i >= 0));
    if (!truth.size) return null;
    const ch = subsetChoice(4, truth), lines = stmts.map((s, i) => `(${KO[i]}) ${s.map(itemText).join(", ")}`).join("\n");
    return { prompt: `${head} 다음 (가)~(라)의 조건이 각각 주어졌을 때, 삼각형이 하나로 정해지는 것을 모두 고르세요.\n${lines}\n${optLines(ch.names, true)}`, answer: `${NO5[ch.no]} ${ch.names[ch.no]}`, visual: null, model: { kind: "multi", stmts, no: ch.no, names: ch.names } };
  }
  if (Math.random() < 0.5) {
    const a = rnd(3, 9), b = rnd(3, 9), r = rnd(0, 2), cnt = 2 * Math.min(a, b) - 1;
    return { prompt: `${head} 변 ${sideNm(r)} = ${a} cm, 변 ${sideNm((r + 1) % 3)} = ${b} cm이고, 나머지 한 변 ${sideNm((r + 2) % 3)}의 길이는 자연수(cm)입니다. 세 변의 길이로 삼각형이 하나로 정해지는 경우는 모두 몇 가지인가요?`, answer: `${cnt}가지`, visual: null, model: { kind: "third", a, b, r } };
  }
  const items = (() => { for (let t = 0; t < 30; t += 1) { const r = rnd(0, 2), b = rnd(5, 12), obtuse = Math.random() < 0.25, A = obtuse ? pick([110, 120, 130]) : rnd(25, 70), a = rnd(3, 14), lo = b * Math.sin(A * RAD); if (Math.abs(a - lo) < 0.05) continue; return { r, b, A, a, items: [["s", r, b], ["s", (r + 1) % 3, a], ["a", r, A]] }; } return null; })();
  if (!items) return null;
  const { b, A, a } = items, lo = b * Math.sin(A * RAD), cnt = A < 90 ? (a >= b ? 1 : a > lo ? 2 : 0) : (a > b ? 1 : 0);
  return { prompt: `${head} ${items.items.map(itemText).join(", ")}입니다. (${angNm(items.r)}은 두 변 ${sideNm(items.r)}, ${sideNm((items.r + 1) % 3)}의 끼인각이 아닙니다.) 이 조건에 맞게 그릴 수 있는 삼각형은 모양이 서로 다른 것이 모두 몇 가지인가요?`, answer: cnt === 0 ? "0가지(그릴 수 없다)" : `${cnt}가지`, visual: null, model: { kind: "ssa", items: items.items } };
}, (p) => {
  const m = p.model;
  if (m.kind === "one") return m.opts.filter((s) => tcount(s) === 1).length === 1 && tcount(m.opts[m.no]) === 1 && p.answer.startsWith(NO5[m.no]);
  if (m.kind === "multi") { const want = new Set(m.stmts.map((s, i) => (tcount(s) === 1 ? i : -1)).filter((i) => i >= 0)); return want.size > 0 && sameSet(labelsOfAnswer(p.answer), want) && p.answer.startsWith(NO5[m.no]) && m.names.filter((n) => sameSet(labelsOfAnswer(n), want)).length === 1; }
  if (m.kind === "third") { let n = 0; for (let c = 1; c <= 60; c += 1) { const it = [["s", m.r, m.a], ["s", (m.r + 1) % 3, m.b], ["s", (m.r + 2) % 3, c]]; if (tcount(it) === 1) n += 1; } return n === nums(p.answer)[0]; }
  return tcount(m.items) === nums(p.answer)[0];
}));

// ── s2:15 작도할 수 없는 각 ──
// 60°와 90°에서 시작해 「이등분 · 더하기 · 빼기」를 되풀이해 만들 수 있는 각(0° 초과 180° 이하)과, 그 각을 만드는 데 든 걸음 수
function reachableAngles(rounds = 4) {
  const best = new Map([[60, 0], [90, 0]]);
  for (let r = 1; r <= rounds; r += 1) {
    const all = [...best.keys()], put = (v) => { v = Math.round(v * 1000) / 1000; if (v > 0 && v <= 180 && !best.has(v)) best.set(v, r); };
    for (const x of all) { put(x / 2); for (const y of all) { put(x + y); put(Math.abs(x - y)); } }
  }
  return best;
}
const REACH = reachableAngles(4);
// 정수 도 중 작도할 수 있는 각은 3°의 배수뿐(알려진 사실) — 3의 배수가 아닌 정수 도는 작도할 수 없다
const CAN_ANG = [...REACH.keys()].filter((v) => Number.isInteger(v) && v % 15 === 0 && v !== 180);
const CANNOT_ANG = [10, 20, 40, 50, 70, 80, 100, 110, 130, 140, 160, 170];
const halfText = (b, k) => (k === 0 ? `${b}°인 각` : `${b}°를 ${k === 1 ? "한" : "두"} 번 이등분한 각`);
add(T("gp-constructible-angle", "작도할 수 있는 각(60°·90°의 이등분·합·차)과 작도할 수 없는 각", "작도 결과", ({ difficulty = 2 }) => {
  if (difficulty <= 1) {
    if (Math.random() < 0.5) {
      const good = pick(CAN_ANG.filter((v) => v !== 60 && v !== 90)), m = mc(`${good}°`, shuffle(CANNOT_ANG).slice(0, 3).map((v) => `${v}°`), 4);
      return mcProblem("눈금 없는 자와 컴퍼스로 60°와 90°를 작도할 수 있습니다. 이 각들을 이등분하거나 더하거나 빼서 만들 수 있는 각은 어느 것인가요?", m, true, { kind: "pick", ask: "yes", opts: m.opts.map((o) => parseInt(o.t, 10)), no: m.no });
    }
    const b = pick([60, 90, 120]), t = b / 2;
    return { prompt: `눈금 없는 자와 컴퍼스로 ${b}°인 각을 이등분했습니다. 이등분선이 만든 각 하나는 몇 도인가요?`, answer: `${dec(t)}°`, visual: null, model: { kind: "half", b, n: 1 } };
  }
  if (difficulty === 2) {
    if (Math.random() < 0.5) {
      const bad = pick(CANNOT_ANG), m = mc(`${bad}°`, shuffle(CAN_ANG.filter((v) => v !== 180)).slice(0, 3).map((v) => `${v}°`), 4);
      return mcProblem("60°와 90°에서 시작해 이등분하거나 더하거나 빼서 만들 수 없는 각은 어느 것인가요? (20°처럼 60°의 삼등분이 필요한 각은 작도할 수 없습니다.)", m, true, { kind: "pick", ask: "no", opts: m.opts.map((o) => parseInt(o.t, 10)), no: m.no });
    }
    const b = pick([60, 90, 120]), n = b === 90 ? rnd(1, 3) : rnd(1, 3), t = b / 2 ** n;
    return { prompt: `${b}°인 각을 이등분하고, 얻은 각 하나를 다시 이등분하는 일을 되풀이합니다. 이등분을 모두 ${n}번 했을 때 마지막으로 얻은 각은 몇 도인가요?`, answer: `${dec(t)}°`, visual: null, model: { kind: "half", b, n } };
  }
  const roll = Math.random();
  if (roll < 0.4) {
    for (let t = 0; t < 40; t += 1) {
      const b1 = pick([60, 90]), b2 = pick([60, 90]), k1 = rnd(0, 2), k2 = rnd(0, 2), plus = Math.random() < 0.55, p = b1 / 2 ** k1, q = b2 / 2 ** k2;
      if (p === q && !plus) continue;
      const r = plus ? p + q : Math.abs(p - q); if (r <= 0 || r > 180) continue;
      const bigFirst = p >= q, big = bigFirst ? halfText(b1, k1) : halfText(b2, k2), small = bigFirst ? halfText(b2, k2) : halfText(b1, k1);
      const ask = plus ? `${halfText(b1, k1)}과 ${halfText(b2, k2)}을 이어 붙여 하나의 각으로 만들었습니다. 만든 각은 몇 도인가요?` : `${big}에서 ${small}을 겹쳐 뺐을 때 남는 각은 몇 도인가요?`;
      return { prompt: `눈금 없는 자와 컴퍼스로 작도한 각입니다. ${ask}`, answer: `${dec(r)}°`, visual: null, model: { kind: "combo", b1, k1, b2, k2, plus } };
    }
    return null;
  }
  if (roll < 0.7) {
    const [b, n] = pick([[60, 3], [60, 6], [120, 3], [120, 6], [150, 3], [150, 6]]), t = b / n;
    return { prompt: `${b}°인 각을 똑같이 몇 개로 나누면 ${dec(t)}°인 각이 되나요? 이 각을 작도하려면 이등분만으로는 안 되고, 이렇게 나누는 일이 필요합니다.`, answer: `${n}등분`, visual: null, model: { kind: "div", b, n } };
  }
  const b = pick([60, 90, 120]), n = rnd(b === 120 ? 2 : 1, 3 + (b === 120 ? 1 : 0)), t = b / 2 ** n;
  return { prompt: `${b}°인 각을 이등분하고, 얻은 각 하나를 다시 이등분하는 일을 되풀이했더니 ${dec(t)}°인 각이 되었습니다. 이등분을 모두 몇 번 했나요?`, answer: `${n}번`, visual: null, model: { kind: "times", b, t } };
}, (p) => {
  const m = p.model, v = nums(p.answer)[0];
  if (m.kind === "pick") { const can = (d) => REACH.has(d), notCan = (d) => d % 3 !== 0 && !can(d), want = m.ask === "yes" ? m.opts.filter(can) : m.opts.filter(notCan); return want.length === 1 && m.opts[m.no] === want[0] && (m.ask === "yes" ? m.opts.filter((d) => !can(d)).every(notCan) : m.opts.filter(can).length === 3) && p.answer.startsWith(NO5[m.no]); }
  if (m.kind === "half") { let x = m.b; for (let i = 0; i < m.n; i += 1) x /= 2; return close(x, v, 1e-9) && (m.n > 0) && REACH.has(Math.round(x * 1000) / 1000); }
  if (m.kind === "combo") { const p1 = m.b1 / 2 ** m.k1, q1 = m.b2 / 2 ** m.k2, r = m.plus ? p1 + q1 : Math.abs(p1 - q1); return close(r, v, 1e-9) && REACH.has(Math.round(r * 1000) / 1000); }
  if (m.kind === "div") { const t = m.b / m.n; return Number.isInteger(m.n) && close(t * m.n, m.b, 1e-9) && close(m.n, v) && t % 3 !== 0 && !REACH.has(t); }
  let x = m.b, n = 0; while (x > m.t + 1e-9) { x /= 2; n += 1; } return close(x, m.t, 1e-9) && n === v;
}));

// ── s2:16 삼각형의 합동 조건과 대응 순서 ──
const CN = "ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ".split("");
const sideOf = (n, k) => n[k] + n[(k + 1) % 3];
const angOf = (n, k) => `∠${n[(k + 2) % 3]}${n[k]}${n[(k + 1) % 3]}`;
const triSidesOf = (T) => [dist(T[0], T[1]), dist(T[1], T[2]), dist(T[2], T[0])];
const triAnglesOf = (T) => [angDeg(T[0], T[1], T[2]), angDeg(T[1], T[2], T[0]), angDeg(T[2], T[0], T[1])];
const rotPts = (T, deg, flip) => T.map((p) => { const x = flip ? -p.x : p.x, c = Math.cos(deg * RAD), s = Math.sin(deg * RAD); return P(x * c - p.y * s, x * s + p.y * c); });
const SC_SIDES = [[4, 5, 6], [5, 6, 7], [5, 7, 8], [6, 7, 9], [4, 6, 7], [6, 8, 9], [5, 6, 9], [7, 8, 10], [4, 7, 9], [3, 5, 7], [5, 8, 9], [6, 9, 10], [7, 9, 11], [4, 5, 8]];
const SC_ANGS = [[35, 60, 85], [40, 55, 85], [45, 60, 75], [35, 65, 80], [40, 65, 75], [45, 55, 80], [40, 60, 80], [50, 60, 70], [35, 55, 90]];
// 변·각이 모두 서로 다른 삼각형(대응을 모양으로 가려내려면 필요): 변 길이로 or 각으로 만든다
function scaleneTri(by) {
  for (let t = 0; t < 30; t += 1) {
    let T;
    if (by === "side") { const l = shuffle(pick(SC_SIDES)); T = solveTri(l.map((v, i) => ["s", i, v])).tris[0]; }
    else { const a = shuffle(pick(SC_ANGS)); T = solveTri([["a", 0, a[0]], ["a", 1, a[1]], ["s", 0, 6]]).tris[0]; }
    const S = triSidesOf(T).slice().sort((x, y) => x - y), A = triAnglesOf(T).slice().sort((x, y) => x - y);
    if (S[1] - S[0] > 0.4 && S[2] - S[1] > 0.4 && A[1] - A[0] > 4 && A[2] - A[1] > 4) return T;
  }
  return null;
}
// 두 삼각형(왼쪽 T1, 오른쪽 T2)을 같은 배율로 나란히. 점 이름 n1·n2, 길이 글자 lab[ti].s[k], 각 글자 lab[ti].a[k], 같은 표시 mark.s[k]·mark.a[k](개수)
function triPair(T1, T2, n1, n2, { lab = [{}, {}], mark = {} } = {}) {
  const W = 370, H = 195, pad = 32, ext = (T) => { const xs = T.map((p) => p.x), ys = T.map((p) => p.y); return { w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys), cx: (Math.max(...xs) + Math.min(...xs)) / 2, cy: (Math.max(...ys) + Math.min(...ys)) / 2 }; };
  const e1 = ext(T1), e2 = ext(T2), s = Math.min(42, (W / 2 - pad * 1.5) / Math.max(e1.w, e2.w), (H - pad * 2) / Math.max(e1.h, e2.h));
  const put = (T, e, cx) => T.map((p) => P(cx + (p.x - e.cx) * s, H / 2 - (p.y - e.cy) * s));
  let body = `<line x1="${W / 2}" y1="14" x2="${W / 2}" y2="${H - 14}" stroke="#d8cfba" stroke-width="1" stroke-dasharray="3 4"/>`;
  [[put(T1, e1, W / 4), n1], [put(T2, e2, W * 3 / 4), n2]].forEach(([q, nm], ti) => {
    const cen = P((q[0].x + q[1].x + q[2].x) / 3, (q[0].y + q[1].y + q[2].y) / 3), L = lab[ti] || {}, ls = L.s || {}, la = L.a || {};
    body += poly(q, { w: 1.9 }) + q.map((p) => dot(p, 2.6)).join("");
    for (let k = 0; k < 3; k += 1) {
      const a = q[k], b = q[(k + 1) % 3], c = q[(k + 2) % 3];
      if (ls[k] != null) body += dimOut(a, b, cen, ls[k], 12);
      if (mark.s && mark.s[k]) body += tick(a, b, mark.s[k]);
      const cnt = mark.a && mark.a[k] ? mark.a[k] : 0;
      for (let u = 0; u < cnt; u += 1) body += arcMark(a, b, c, 16 + u * 3.6);
      if (la[k] != null) body += arcMark(a, b, c, 24) + angText(a, b, c, 24, la[k], [b, c], String(la[k]).length <= 1 ? 38 : 46);
    }
    body += q.map((p, i) => nameAt(p, nm[i], cen, 14)).join("");
  });
  return frame(W, H, body);
}
const newNames = () => { const nm = shuffle(CN).slice(0, 6); return [nm.slice(0, 3), nm.slice(3)]; };
const eqText = (n1, n2, [t, i]) => (t === "s" ? `변 ${sideOf(n1, i)} = 변 ${sideOf(n2, i)}` : `${angOf(n1, i)} = ${angOf(n2, i)}`);
const markFor = (eq) => { const mark = { s: {}, a: {} }; eq.forEach(([t, i], u) => { mark[t][i] = u + 1; }); return mark; };
add(T("gp-congruence-order", "합동 기호 △ㄱㄴㄷ ≡ △ㄹㅁㅂ — 대응 순서와 합동 조건(SSS·SAS·ASA)", "작도 결과", ({ difficulty = 2 }) => {
  const [n1, n2] = newNames();
  if (difficulty <= 1) {
    const T = scaleneTri(Math.random() < 0.5 ? "side" : "ang"); if (!T) return null;
    const T1 = rotPts(T, rnd(0, 359), false), T2 = rotPts(T, rnd(0, 359), Math.random() < 0.5), what = pick(["pt", "side", "ang"]), k = rnd(0, 2), j3 = [0, 1, 2];
    const [ask, good, wrongs] = what === "pt" ? [`점 ${n1[k]}`, `점 ${n2[k]}`, j3.filter((j) => j !== k).map((j) => `점 ${n2[j]}`)] : what === "side" ? [`변 ${sideOf(n1, k)}`, `변 ${sideOf(n2, k)}`, j3.filter((j) => j !== k).map((j) => `변 ${sideOf(n2, j)}`)] : [angOf(n1, k), angOf(n2, k), j3.filter((j) => j !== k).map((j) => angOf(n2, j))];
    const m = mc(good, wrongs, 3);
    return mcProblem(`△${n1.join("")} ≡ △${n2.join("")}입니다. ${ask}에 대응하는 ${what === "pt" ? "점" : what === "side" ? "변" : "각"}은 어느 것인가요?`, m, true, { kind: "map", T1, T2, n1, n2, what, k, opts: m.opts.map((o) => o.t), no: m.no }, fig(triPair(T1, T2, n1, n2)));
  }
  if (difficulty === 2) {
    const kind = pick(["side", "ang", "perim", "third"]);
    if (kind === "side" || kind === "ang") {
      const T = scaleneTri(kind); if (!T) return null;
      const T1 = rotPts(T, rnd(0, 359), false), T2 = rotPts(T, rnd(0, 359), Math.random() < 0.5), k = rnd(0, 2), V = kind === "side" ? triSidesOf(T).map((v) => Math.round(v)) : triAnglesOf(T).map((v) => Math.round(v));
      const lab1 = { s: {}, a: {} }, lab2 = { s: {}, a: {} };
      if (kind === "side") { [0, 1, 2].forEach((i) => { lab1.s[i] = `${V[i]}cm`; }); lab2.s[k] = "?"; } else { [0, 1, 2].forEach((i) => { lab1.a[i] = `${V[i]}°`; }); lab2.a[k] = "?"; }
      return { prompt: `△${n1.join("")} ≡ △${n2.join("")}이고, 그림에 △${n1.join("")}의 ${kind === "side" ? "세 변의 길이" : "세 각의 크기"}가 적혀 있습니다. ${kind === "side" ? `변 ${sideOf(n2, k)}의 길이는 몇 cm인가요?` : `${angOf(n2, k)}의 크기는 몇 도인가요?`}`, answer: kind === "side" ? `${V[k]}cm` : `${V[k]}°`, visual: fig(triPair(T1, T2, n1, n2, { lab: [lab1, lab2] })), model: { kind, T, T1, T2, n1, n2, k, V } };
    }
    if (kind === "perim") {
      const T = scaleneTri("side"); if (!T) return null;
      const V = triSidesOf(T).map((v) => Math.round(v)), T1 = rotPts(T, rnd(0, 359), false), T2 = rotPts(T, rnd(0, 359), Math.random() < 0.5), j3 = rnd(0, 2), [ja, jb] = [0, 1, 2].filter((v) => v !== j3), lab1 = { s: { [ja]: `${V[ja]}cm`, [jb]: `${V[jb]}cm` } }, lab2 = { s: { [j3]: `${V[j3]}cm` } };
      return { prompt: `△${n1.join("")} ≡ △${n2.join("")}입니다. 변 ${sideOf(n1, ja)} = ${V[ja]} cm, 변 ${sideOf(n1, jb)} = ${V[jb]} cm, 변 ${sideOf(n2, j3)} = ${V[j3]} cm일 때, △${n1.join("")}의 둘레는 몇 cm인가요?`, answer: `${V[0] + V[1] + V[2]}cm`, visual: fig(triPair(T1, T2, n1, n2, { lab: [lab1, lab2] })), model: { kind: "perim", T, T1, T2, n1, n2, V, j3, ja, jb } };
    }
    const T = scaleneTri("ang"); if (!T) return null;
    const V = triAnglesOf(T).map((v) => Math.round(v)), T1 = rotPts(T, rnd(0, 359), false), T2 = rotPts(T, rnd(0, 359), Math.random() < 0.5), [ja, jb, jc] = shuffle([0, 1, 2]), lab1 = { a: { [ja]: `${V[ja]}°`, [jc]: "?" } }, lab2 = { a: { [jb]: `${V[jb]}°` } };
    return { prompt: `△${n1.join("")} ≡ △${n2.join("")}입니다. ${angOf(n1, ja)} = ${V[ja]}°, ${angOf(n2, jb)} = ${V[jb]}°일 때, ${angOf(n1, jc)}의 크기는 몇 도인가요?`, answer: `${V[jc]}°`, visual: fig(triPair(T1, T2, n1, n2, { lab: [lab1, lab2] })), model: { kind: "third", T, T1, T2, n1, n2, V, ja, jb, jc } };
  }
  // 어려움: 합동 조건 가리기 / 합동이 되기 위해 더 있어야 하는 조건
  if (Math.random() < 0.6) {
    const kind = pick(["SSS", "SAS", "ASA", "AAA", "SSA"]), r = rnd(0, 2);
    let eq, T1, T2;
    if (kind === "SSS") { const T = scaleneTri("side"); if (!T) return null; eq = shuffle([["s", 0], ["s", 1], ["s", 2]]); T1 = rotPts(T, rnd(0, 359), false); T2 = rotPts(T, rnd(0, 359), Math.random() < 0.5); }
    else if (kind === "SAS") { const T = solveTri([["s", r, rnd(4, 9)], ["s", (r + 1) % 3, rnd(4, 9)], ["a", (r + 1) % 3, pick([40, 50, 60, 70, 100, 110])]]).tris[0]; eq = shuffle([["s", r], ["a", (r + 1) % 3], ["s", (r + 1) % 3]]); T1 = rotPts(T, rnd(0, 359), false); T2 = rotPts(T, rnd(0, 359), Math.random() < 0.5); }
    else if (kind === "ASA") { const T = solveTri([["a", r, pick([40, 50, 60, 70])], ["s", r, rnd(4, 9)], ["a", (r + 1) % 3, pick([40, 50, 60, 70])]]).tris[0]; eq = shuffle([["a", r], ["s", r], ["a", (r + 1) % 3]]); T1 = rotPts(T, rnd(0, 359), false); T2 = rotPts(T, rnd(0, 359), Math.random() < 0.5); }
    else if (kind === "AAA") { const a = shuffle(pick(SC_ANGS)), T = solveTri([["a", 0, a[0]], ["a", 1, a[1]], ["a", 2, a[2]]]).tris[0], U = T.map((p) => P(p.x * 1.35, p.y * 1.35)); eq = shuffle([["a", 0], ["a", 1], ["a", 2]]); T1 = rotPts(T, rnd(0, 359), false); T2 = rotPts(U, rnd(0, 359), Math.random() < 0.5); }
    else { const it = stmtOf("ssa"); if (!it) return null; const sol = solveTri(it); if (sol.tris.length !== 2) return null; eq = shuffle(it.map(([t, i]) => [t, i])); T1 = rotPts(sol.tris[0], rnd(0, 359), false); T2 = rotPts(sol.tris[1], rnd(0, 359), false); }
    const mark = markFor(eq), cls = classifyEq(eq), can = ["SSS", "SAS", "ASA"].includes(cls), texts = ["SSS 합동(세 변의 길이가 각각 같다)", "SAS 합동(두 변의 길이와 그 끼인각의 크기가 각각 같다)", "ASA 합동(한 변의 길이와 그 양 끝각의 크기가 각각 같다)", "합동이라고 할 수 없다"], no = can ? ["SSS", "SAS", "ASA"].indexOf(cls) : 3;
    return { prompt: `그림의 △${n1.join("")}과 △${n2.join("")}에서 같은 표시를 한 부분은 크기가 같습니다. (${eq.map((e) => eqText(n1, n2, e)).join(", ")}) 두 삼각형이 합동인지 알 수 있는 조건은 어느 것인가요?\n${optLines(texts)}`, answer: NO5[no], visual: fig(triPair(T1, T2, n1, n2, { mark })), model: { kind: "classify", eq, T1, T2, no, vals: eq.map(([t, i]) => [t, i, t === "s" ? triSidesOf(T1)[i] : triAnglesOf(T1)[i]]) } };
  }
  const base = pick(["twoSides", "sideAngle"]), r = rnd(0, 2);
  let eq0, extras;
  if (base === "twoSides") { eq0 = [["s", r], ["s", (r + 1) % 3]]; extras = [["s", (r + 2) % 3], ["a", (r + 1) % 3], ["a", r], ["a", (r + 2) % 3]]; }
  else { eq0 = [["s", r], ["a", r]]; extras = [["a", (r + 1) % 3], ["s", (r + 2) % 3], ["s", (r + 1) % 3]]; }
  const ex = shuffle(extras), truth = new Set(ex.map((e, i) => (["SSS", "SAS", "ASA"].includes(classifyEq([...eq0, e])) ? i : -1)).filter((i) => i >= 0));
  if (!truth.size || truth.size === ex.length) return null;
  const ch = subsetChoice(ex.length, truth), lines = ex.map((e, i) => `(${KO[i]}) ${eqText(n1, n2, e)}`).join("\n");
  return { prompt: `△${n1.join("")}과 △${n2.join("")}에서 ${eq0.map((e) => eqText(n1, n2, e)).join(", ")}입니다. 다음 중 하나를 더하면 두 삼각형이 반드시 합동이 되는 것(SSS·SAS·ASA 합동)을 모두 고르세요.\n${lines}\n${optLines(ch.names, true)}`, answer: `${NO5[ch.no]} ${ch.names[ch.no]}`, visual: null, model: { kind: "extra", eq0, ex, no: ch.no, names: ch.names } };
}, (p) => {
  const m = p.model, ang = (T, i) => triAnglesOf(T)[i], sid = (T, i) => triSidesOf(T)[i], v = nums(p.answer)[0];
  const sameFig = (A, B) => close(sid(A, 0), sid(B, 0), 1e-6) && close(sid(A, 1), sid(B, 1), 1e-6) && close(sid(A, 2), sid(B, 2), 1e-6);
  if (m.kind === "map") {
    const { T1, T2, n1, n2, what, k } = m;
    // 모양으로: T1 의 k번째 각(변)과 크기가 같은 T2 의 각(변)을 찾아 그 이름이 답과 같은지 본다
    const jj = what === "side" ? [0, 1, 2].filter((j) => close(sid(T2, j), sid(T1, k), 1e-6)) : [0, 1, 2].filter((j) => close(ang(T2, j), ang(T1, k), 1e-6));
    if (jj.length !== 1) return false;
    const want = what === "pt" ? `점 ${n2[jj[0]]}` : what === "side" ? `변 ${sideOf(n2, jj[0])}` : angOf(n2, jj[0]);
    return m.opts[m.no] === want && p.answer.startsWith(NO5[m.no]);
  }
  if (m.kind === "side" || m.kind === "ang") {
    const { T1, T2, k } = m, tr = (T, f) => [0, 1, 2].filter((j) => close(f(T, j), f(T1, k), 1e-6)); const f = m.kind === "side" ? sid : ang;
    return sameFig(T1, T2) && tr(T2, f).length === 1 && close(Math.round(f(T2, tr(T2, f)[0])), v);
  }
  if (m.kind === "perim") return sameFig(m.T1, m.T2) && close(sid(m.T2, m.j3), sid(m.T1, m.j3), 1e-6) && v === Math.round(sid(m.T1, 0)) + Math.round(sid(m.T1, 1)) + Math.round(sid(m.T1, 2)) && v === m.V[0] + m.V[1] + m.V[2];
  if (m.kind === "third") return close(ang(m.T1, m.jc), 180 - ang(m.T1, m.ja) - ang(m.T2, m.jb), 1e-6) && Math.round(ang(m.T1, m.jc)) === v;
  if (m.kind === "classify") {
    const sol = solveTri(m.vals), n = sol.many ? Infinity : sol.tris.length, ns = m.eq.filter((e) => e[0] === "s").length, na = m.eq.length - ns;
    if (n === 1) return p.answer === NO5[m.no] && ((ns === 3 && m.no === 0) || (ns === 2 && na === 1 && m.no === 1) || (ns === 1 && na === 2 && m.no === 2));
    return p.answer === NO5[3] && n > 1;
  }
  // extra: 같은 요소를 더하면 합동이 되는지 — 확실히 정해지는 세 가지 꼴(SSS·SAS·ASA)만 합동 조건
  const want = new Set(m.ex.map((e, i) => { const c = classifyEq([...m.eq0, e]), n = (c === "SSS" || c === "SAS" || c === "ASA"); return n ? i : -1; }).filter((i) => i >= 0));
  return want.size > 0 && sameSet(labelsOfAnswer(p.answer), want) && m.names.filter((nm) => sameSet(labelsOfAnswer(nm), want)).length === 1 && p.answer.startsWith(NO5[m.no]);
}));

// ── 작도 순서 학습지(원장 2026-12-09 「작도 순서 쓰는 것도 넣는다며」「수직이등분선 작도하는데 왜 수직선이 그려져 있어 · 길이도 쓰면 안 되지」) ──
// 그림에는 처음에 주어진 것(선분·각·직선과 점)만 있다. 완성된 선·길이 숫자는 그리지 않는다. 단계 글은 섞어서 (가)(나)…에 놓는다.
const turnPts = (pts, deg) => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return pts.map((p) => P(p.x * c - p.y * s, p.x * s + p.y * c)); };
function orderFig(kind) {
  const W = 280, H = 170, tilt = rnd(-18, 18);
  const label = (q, name, cen, size = 14) => { const dx = q.x - cen.x, dy = q.y - cen.y, l = Math.hypot(dx, dy) || 1; return text(q.x + dx / l * 15, q.y + dy / l * 15, name, { size }); };
  const centre = (qs) => P(qs.reduce((a, q) => a + q.x, 0) / qs.length, qs.reduce((a, q) => a + q.y, 0) / qs.length);
  const angle = (deg) => [P(0, 0), P(1.6, 0), P(1.6 * Math.cos(-deg * Math.PI / 180), 1.6 * Math.sin(-deg * Math.PI / 180))];
  let raw, draw;
  if (kind === "segment" || kind === "perp-bisector") {
    raw = turnPts([P(-1.4, 0), P(1.4, 0)], tilt);
    draw = (q) => { const c = centre(q); return seg(q[0], q[1], { w: 2 }) + dot(q[0]) + dot(q[1]) + label(q[0], "ㄱ", c) + label(q[1], "ㄴ", c); };
  } else if (kind === "angle" || kind === "angle-bisector") {
    raw = turnPts(angle(rnd(45, 110)), tilt);
    draw = (q) => { const c = centre(q); return seg(q[0], q[1], { w: 2 }) + seg(q[0], q[2], { w: 2 }) + dot(q[0]) + label(q[0], "ㅇ", c) + label(q[1], "ㄴ", c) + label(q[2], "ㄱ", c); };
  } else if (kind === "triangle") {
    raw = turnPts([P(rnd(-6, 6) / 10, 1.35), P(-1.5, 0), P(1.5, 0)], tilt);
    draw = (q) => poly(q, { w: 2 }) + q.map((p, i) => dot(p) + label(p, "ㄱㄴㄷ"[i], centre(q))).join("");
  } else if (kind === "sss") {
    const ls = shuffle([2.4, 2.0, 1.6]);
    raw = [P(0, 0), P(ls[0], 0), P(0, 0.7), P(ls[1], 0.7), P(0, 1.4), P(ls[2], 1.4)];
    draw = (q) => [[0, 1, "ㄱ", "ㄴ"], [2, 3, "ㄷ", "ㄹ"], [4, 5, "ㅁ", "ㅂ"]].map(([a, b, n1, n2]) => seg(q[a], q[b], { w: 2 }) + dot(q[a]) + dot(q[b]) + text(q[a].x - 12, q[a].y + 4, n1, { size: 13 }) + text(q[b].x + 12, q[b].y + 4, n2, { size: 13 })).join("");
  } else if (kind === "sas") {
    const ang = angle(rnd(40, 100)).map((p) => P(p.x + 3.0, p.y + 1.0));
    raw = [P(0, 0), P(2.2, 0), P(0, 0.7), P(1.7, 0.7), ...ang];
    draw = (q) => seg(q[0], q[1], { w: 2 }) + dot(q[0]) + dot(q[1]) + text(q[0].x - 12, q[0].y + 4, "ㄱ", { size: 13 }) + text(q[1].x + 12, q[1].y + 4, "ㄴ", { size: 13 })
      + seg(q[2], q[3], { w: 2 }) + dot(q[2]) + dot(q[3]) + text(q[2].x - 12, q[2].y + 4, "ㄷ", { size: 13 }) + text(q[3].x + 12, q[3].y + 4, "ㄹ", { size: 13 })
      + seg(q[4], q[5], { w: 2 }) + seg(q[4], q[6], { w: 2 }) + dot(q[4]) + text(q[4].x - 4, q[4].y + 17, "ㅂ", { size: 13 }) + text(q[5].x + 10, q[5].y + 4, "ㅁ", { size: 13 }) + text(q[6].x + 8, q[6].y - 8, "ㅅ", { size: 13 });
  } else if (kind === "asa") {
    const a1 = angle(rnd(40, 75)).map((p) => P(p.x * 0.7 + 0.2, p.y * 0.7 + 1.5)), a2 = angle(rnd(40, 75)).map((p) => P(p.x * 0.7 + 2.4, p.y * 0.7 + 1.5));
    raw = [P(0, 0), P(2.6, 0), ...a1, ...a2];
    draw = (q) => seg(q[0], q[1], { w: 2 }) + dot(q[0]) + dot(q[1]) + text(q[0].x - 12, q[0].y + 4, "ㄱ", { size: 13 }) + text(q[1].x + 12, q[1].y + 4, "ㄴ", { size: 13 })
      + seg(q[2], q[3], { w: 2 }) + seg(q[2], q[4], { w: 2 }) + dot(q[2]) + text(q[2].x - 4, q[2].y + 17, "ㄷ", { size: 13 })
      + seg(q[5], q[6], { w: 2 }) + seg(q[5], q[7], { w: 2 }) + dot(q[5]) + text(q[5].x - 4, q[5].y + 17, "ㄹ", { size: 13 });
  } else if (kind === "perp-on") {
    raw = turnPts([P(-1.8, 0), P(1.8, 0), P(0, 0)], tilt);
    draw = (q) => seg(q[0], q[1], { w: 2 }) + dot(q[2]) + text(q[2].x, q[2].y + 18, "ㅇ", { size: 14 }) + text(q[1].x - 6, q[1].y - 12, "ℓ", { size: 16 });
  } else if (kind === "perp-from" || kind === "parallel") {
    raw = turnPts([P(-1.8, 0), P(1.8, 0), P(rnd(-5, 5) / 10, -1.1)], tilt);
    draw = (q) => seg(q[0], q[1], { w: 2 }) + dot(q[2]) + text(q[2].x + 4, q[2].y - 14, "ㅈ", { size: 14 }) + text(q[1].x - 6, q[1].y - 12, "ℓ", { size: 16 });
  } else {   // special: 반직선 ㅇㄱ
    raw = turnPts([P(-1.2, 0), P(1.8, 0)], tilt);
    draw = (q) => arrow(q[0], q[1], { w: 2 }) + dot(q[0]) + text(q[0].x - 4, q[0].y + 18, "ㅇ", { size: 14 }) + text(q[1].x - 8, q[1].y + 18, "ㄱ", { size: 14 });
  }
  const m = fit(raw, W, H, { pad: 30 });
  return fig(frame(W, H, draw(raw.map(m))));
}
// 단계 글을 섞어서 (가)(나)…에 놓는다 — 정답이 늘 (가)→(나)→…가 되지 않게
function shuffledSteps(steps, deps) {
  const perm = shuffle([...steps.keys()]), pos = perm.map((_, i) => perm.indexOf(i));   // pos[원래 번호] = 새 자리
  return { steps: perm.map((i) => steps[i]), deps: deps.map(([a, b]) => [pos[a], pos[b]]) };
}
// 어떤 차례가 규칙을 모두 지키는지
const okOrder = (perm, deps) => deps.every(([a, b]) => perm.indexOf(a) < perm.indexOf(b));
const allPerms = (n) => { const out = []; const rec = (cur, rest) => { if (!rest.length) { out.push(cur); return; } rest.forEach((v, i) => rec([...cur, v], rest.filter((_, j) => j !== i))); }; rec([], [...Array(n).keys()]); return out; };
const ORDER = [
  { id: "gp-order-circumcenter", fig: "triangle", label: "외심과 외접원 — 작도 순서", head: "삼각형 ㄱㄴㄷ의 외접원을 작도하려고 합니다.", steps: ["세 변 중 두 변의 수직이등분선을 작도합니다.", "두 수직이등분선의 교점을 ㅇ으로 정합니다.", "점 ㅇ을 중심으로 하고 선분 ㅇㄱ을 반지름으로 하는 원을 그립니다."], deps: [[0, 1], [1, 2]] },
  { id: "gp-order-incenter", fig: "triangle", label: "내심과 내접원 — 작도 순서", head: "삼각형 ㄱㄴㄷ의 내접원을 작도하려고 합니다.", steps: ["세 내각 중 두 각의 이등분선을 작도합니다.", "두 이등분선의 교점을 ㅇ으로 정합니다.", "점 ㅇ에서 한 변에 수선을 내립니다.", "점 ㅇ을 중심으로 하고 그 수선의 길이를 반지름으로 하는 원을 그립니다."], deps: [[0, 1], [1, 2], [2, 3]] },
  { id: "gp-order-segment", fig: "segment", label: "같은 길이의 선분 옮기기 — 작도 순서", head: "선분 ㄱㄴ과 같은 길이의 선분을 옮겨 그리려고 합니다.", steps: ["자로 직선을 긋고 그 위에 점 ㅇ을 잡는다", "컴퍼스를 점 ㄱ과 점 ㄴ에 맞춰 벌린다", "벌린 간격 그대로 점 ㅇ에 바늘을 꽂고 호를 그려 직선과 만나는 점을 ㅅ이라 한다"], deps: [[0, 2], [1, 2]] },
  { id: "gp-order-angle", fig: "angle", label: "같은 크기의 각 만들기 — 작도 순서", head: "반직선 ㅅㄷ 위에 ∠ㄱㅇㄴ과 같은 크기의 각을 만들려고 합니다.", steps: ["점 ㅇ에 바늘을 꽂고 호를 그려 두 변과 만나는 점을 ㅈ, ㅊ이라 한다", "같은 간격으로 점 ㅅ에 바늘을 꽂고 호를 그려 반직선과 만나는 점을 ㅋ이라 한다", "컴퍼스를 점 ㅈ과 점 ㅊ에 맞춰 벌린다", "그 간격으로 점 ㅋ에 바늘을 꽂고 호를 그려 앞의 호와 만나는 점을 ㅌ이라 한다", "반직선 ㅅㅌ을 긋는다"], deps: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]] },
  { id: "gp-order-sss", fig: "sss", label: "세 변으로 삼각형 작도 — 작도 순서", head: "세 선분 ㄱㄴ, ㄷㄹ, ㅁㅂ을 세 변으로 하는 삼각형을 작도하려고 합니다.", steps: ["직선을 긋고 그 위에 점 ㅇ을 잡는다", "선분 ㄱㄴ의 길이를 재어 점 ㅇ에서 직선 위에 옮기고, 만나는 점을 ㅈ이라 한다", "점 ㅇ에서 선분 ㄷㄹ의 길이로, 점 ㅈ에서 선분 ㅁㅂ의 길이로 호를 그려 만나는 점을 ㅊ이라 한다", "점 ㅊ을 점 ㅇ, 점 ㅈ과 이어 삼각형을 완성한다"], deps: [[0, 1], [1, 2], [2, 3]] },
  { id: "gp-order-sas", fig: "sas", label: "두 변과 끼인각으로 삼각형 작도 — 작도 순서", head: "두 선분 ㄱㄴ, ㄷㄹ과 그 끼인각 ∠ㅁㅂㅅ으로 삼각형을 작도하려고 합니다.", steps: ["직선을 긋고 그 위에 점 ㅇ을 잡는다", "∠ㅁㅂㅅ과 같은 크기의 각을 점 ㅇ에 옮겨 그린다", "각의 한 변 위에 선분 ㄱㄴ의 길이를, 다른 변 위에 선분 ㄷㄹ의 길이를 옮겨 점 ㅈ, ㅊ을 찾는다", "점 ㅈ과 점 ㅊ을 이어 삼각형을 완성한다"], deps: [[0, 1], [1, 2], [2, 3]] },
  { id: "gp-order-asa", fig: "asa", label: "한 변과 양 끝 각으로 삼각형 작도 — 작도 순서", head: "선분 ㄱㄴ과 그 양 끝 각 ∠ㄷ, ∠ㄹ로 삼각형을 작도하려고 합니다.", steps: ["선분 ㄱㄴ과 같은 길이의 선분 ㅇㅈ을 옮겨 그린다", "점 ㅇ에 ∠ㄷ과 같은 크기의 각을 옮겨 그린다", "점 ㅈ에 ∠ㄹ과 같은 크기의 각을 옮겨 그린다", "두 각의 변이 만나는 점을 ㅊ이라 하여 삼각형 ㅇㅈㅊ을 완성한다"], deps: [[0, 1], [0, 2], [1, 3], [2, 3]] },
  { id: "gp-order-perp-bisector", fig: "perp-bisector", label: "선분의 수직이등분선 — 작도 순서", head: "선분 ㄱㄴ의 수직이등분선을 작도하려고 합니다.", steps: ["컴퍼스를 선분 ㄱㄴ의 길이의 반보다 길게 벌린다", "점 ㄱ에 바늘을 꽂고 선분을 가로지르는 호를 그린다", "같은 간격으로 점 ㄴ에 바늘을 꽂고 호를 그려, 두 호가 만나는 두 점을 ㅈ, ㅊ이라 한다", "직선 ㅈㅊ을 긋는다"], deps: [[0, 1], [1, 2], [2, 3]] },
  { id: "gp-order-angle-bisector", fig: "angle-bisector", label: "각의 이등분선 — 작도 순서", head: "∠ㄱㅇㄴ의 이등분선을 작도하려고 합니다.", steps: ["점 ㅇ에 바늘을 꽂고 호를 그려 두 변과 만나는 점을 ㅈ, ㅊ이라 한다", "점 ㅈ에 바늘을 꽂고 각의 안쪽에 호를 그린다", "같은 간격으로 점 ㅊ에 바늘을 꽂고 호를 그려 앞의 호와 만나는 점을 ㅁ이라 한다", "반직선 ㅇㅁ을 긋는다"], deps: [[0, 1], [1, 2], [2, 3]] },
  { id: "gp-order-perp-on", fig: "perp-on", label: "직선 위의 점에서 수선 — 작도 순서", head: "직선 ℓ 위의 점 ㅇ을 지나고 직선 ℓ에 수직인 직선을 작도하려고 합니다.", steps: ["점 ㅇ에 바늘을 꽂고 호를 그려 직선 ℓ과 만나는 두 점을 ㄱ, ㄴ이라 한다", "컴퍼스를 선분 ㄱㅇ보다 길게 벌려 점 ㄱ에서 호를 그린다", "같은 간격으로 점 ㄴ에서 호를 그려 앞의 호와 만나는 점을 ㅈ이라 한다", "직선 ㅇㅈ을 긋는다"], deps: [[0, 1], [1, 2], [2, 3]] },
  { id: "gp-order-perp-from", fig: "perp-from", label: "직선 밖의 점에서 수선 — 작도 순서", head: "직선 ℓ 밖의 점 ㅈ에서 직선 ℓ에 수선을 내리려고 합니다.", steps: ["점 ㅈ에 바늘을 꽂고 호를 그려 직선 ℓ과 만나는 두 점을 ㄱ, ㄴ이라 한다", "점 ㄱ에 바늘을 꽂고 직선 ℓ 아래쪽에 호를 그린다", "같은 간격으로 점 ㄴ에 바늘을 꽂고 호를 그려 앞의 호와 만나는 점을 ㅊ이라 한다", "직선 ㅈㅊ을 긋는다"], deps: [[0, 1], [1, 2], [2, 3]] },
  { id: "gp-order-parallel", fig: "parallel", label: "평행선 긋기 — 작도 순서", head: "직선 ℓ 밖의 점 ㅈ을 지나고 직선 ℓ과 평행한 직선을 작도하려고 합니다.", steps: ["점 ㅈ을 지나며 직선 ℓ과 만나는 직선을 긋고, 만나는 점을 ㄴ이라 한다", "점 ㄴ에 바늘을 꽂고 호를 그려 두 직선과 만나는 점을 ㄷ, ㄹ이라 한다", "같은 간격으로 점 ㅈ에 바늘을 꽂고 호를 그린다", "컴퍼스를 점 ㄷ과 점 ㄹ에 맞춰 벌리고, 그 간격으로 앞의 호 위에 점 ㅊ을 찾는다", "직선 ㅈㅊ을 긋는다"], deps: [[0, 1], [1, 2], [1, 3], [2, 3], [3, 4]] },
  { id: "gp-order-special", fig: "special", label: "60° 각 만들기 — 작도 순서", head: "반직선 ㅇㄱ과 60°를 이루는 반직선을 작도하려고 합니다.", steps: ["점 ㅇ에 바늘을 꽂고 호를 그려 반직선과 만나는 점을 ㄴ이라 한다", "같은 간격으로 점 ㄴ에 바늘을 꽂고 호를 그려 앞의 호와 만나는 점을 ㄷ이라 한다", "반직선 ㅇㄷ을 긋는다"], deps: [[0, 1], [1, 2]] }
];
ORDER.forEach((o) => add(T(o.id, o.label, "작도 순서", ({ difficulty = 2 }) => {
  const s = shuffledSteps(o.steps, o.deps), visual = orderFig(o.fig), n = s.steps.length, list = s.steps.map((t, i) => `(${KO[i]}) ${t}`).join("\n");
  const valid = allPerms(n).filter((p) => okOrder(p, s.deps));
  if (difficulty <= 1) {
    // 가장 먼저 할 일 / 맨 마지막에 할 일 — 하나로 정해질 때만
    const firsts = new Set(valid.map((p) => p[0])), lasts = new Set(valid.map((p) => p[n - 1]));
    const ask = firsts.size === 1 && (lasts.size !== 1 || Math.random() < 0.5) ? "first" : lasts.size === 1 ? "last" : null;
    if (!ask) return null;
    const v = ask === "first" ? [...firsts][0] : [...lasts][0];
    return { prompt: `${o.head} ${ask === "first" ? "가장 먼저" : "맨 마지막에"} 할 일을 고르세요.\n${list}`, answer: `(${KO[v]})`, visual, model: { ord: { kind: ask, deps: s.deps, n, v } } };
  }
  if (difficulty === 2) {
    // 한 단계 바로 다음에 할 일 — 모든 바른 차례에서 같을 때만
    // 바로 다음 단계가 하나로 정해지는 단계만 골라 묻는다(가지가 갈리는 단계는 묻지 않는다)
    const uniq = shuffle([...Array(n).keys()]).map((c) => ({ c, nx: new Set(valid.map((q) => q.indexOf(c) < n - 1 ? q[q.indexOf(c) + 1] : -1)) })).filter((x) => x.nx.size === 1 && !x.nx.has(-1));
    if (!uniq.length) return { ...orderProblem(`${o.head} 작도 순서를 바르게 나열한 것을 고르세요.`, s.steps, s.deps), visual };
    const cur = uniq[0].c, v = [...uniq[0].nx][0];
    return { prompt: `${o.head} (${KO[cur]}) 다음에 바로 할 일을 고르세요.\n${list}`, answer: `(${KO[v]})`, visual, model: { ord: { kind: "next", deps: s.deps, n, cur, v } } };
  }
  const pr = orderProblem(`${o.head} 작도 순서를 바르게 나열한 것을 고르세요.`, s.steps, s.deps);
  return { ...pr, visual };
}, (p) => {
  if (p.model.order) return verifyOrder(p);
  const o = p.model.ord, valid = allPerms(o.n).filter((q) => okOrder(q, o.deps)), got = KO.indexOf(String(p.answer).replace(/[()]/g, "").trim());
  if (o.kind === "first") return valid.every((q) => q[0] === got);
  if (o.kind === "last") return valid.every((q) => q[o.n - 1] === got);
  return valid.every((q) => q.indexOf(o.cur) < o.n - 1 && q[q.indexOf(o.cur) + 1] === got);
})));

// STEP 5 첫 유형: 계산 전에 각 중심의 뜻과 성질을 확인한다.
const CENTER_FACTS = {
  circumcenter: [
    ["삼각형 ㄱㄴㄷ의 외심 ㅇ에서 거리가 모두 같은 곳을 고르세요.", "세 꼭짓점", "세 변", "세 변의 가운데"],
    ["외접원에서 점 ㄱ을 지나지 않는 호 ㄴㄷ에 대응하는 중심각은 ∠ㄴㄱㄷ의 몇 배인가요?", "2배", "1배", "절반"],
    ["직각삼각형의 외심이 있는 곳을 고르세요.", "빗변의 가운데", "직각인 꼭짓점", "삼각형 안"]
  ],
  incenter: [
    ["삼각형 ㄱㄴㄷ의 내심 ㅇ에서 거리가 모두 같은 곳을 고르세요.", "세 변", "세 꼭짓점", "세 변의 가운데"],
    ["삼각형 ㄱㄴㄷ의 내심 ㅇ을 중심으로 내접원을 그립니다. 반지름으로 써야 할 길이를 고르세요.", "점 ㅇ에서 한 변에 내린 수선의 길이", "선분 ㅇㄱ의 길이", "한 변의 길이"],
    ["삼각형의 내심은 어떤 선들이 만나는 점인가요?", "세 내각의 이등분선", "세 변의 수직이등분선", "세 중선"]
  ],
  "incenter-angle": [
    ["삼각형 ㄱㄴㄷ의 내심을 ㅇ이라 합니다. ∠ㅇㄴㄷ은 ∠ㄱㄴㄷ의 얼마인가요?", "절반", "같은 크기", "2배"],
    ["삼각형 ㄱㄴㄷ의 내심을 ㅇ이라 합니다. ∠ㄴㅇㄷ을 구하는 식을 고르세요.", "90° + (∠ㄴㄱㄷ의 절반)", "90° − (∠ㄴㄱㄷ의 절반)", "2 × ∠ㄴㄱㄷ"]
  ],
  centroid: [
    ["삼각형의 무게중심은 어떤 선들이 만나는 점인가요?", "세 중선", "세 내각의 이등분선", "세 변의 수직이등분선"],
    ["삼각형 ㄱㄴㄷ에서 ㄹ은 변 ㄴㄷ의 가운데, ㅈ은 무게중심입니다. 선분 ㄱㅈ : 선분 ㅈㄹ을 고르세요.", "2 : 1", "1 : 2", "1 : 1"]
  ],
  orthocenter: [
    ["삼각형의 수심은 어떤 선들이 만나는 점인가요?", "세 높이의 직선", "세 중선", "세 내각의 이등분선"],
    ["직각삼각형의 수심이 있는 곳을 고르세요.", "직각인 꼭짓점", "빗변의 가운데", "삼각형 안"]
  ],
  "excenter-euler": [
    ["삼각형의 방접원이 닿는 곳을 고르세요.", "한 변과 나머지 두 변의 연장선", "세 변 모두", "세 꼭짓점 모두"],
    ["정삼각형이 아닌 삼각형에서 오일러 직선 위의 세 점을 고르세요.", "외심, 무게중심, 수심", "외심, 내심, 방심", "내심, 무게중심, 수심"]
  ]
};
for (const [key, cases] of Object.entries(CENTER_FACTS)) add(T(`gp-fact-${key}`, "성질 확인", "삼각형의 오심", () => {
  const q = rnd(0, cases.length - 1), [ask, correct, ...wrong] = cases[q];
  const opts = shuffle([correct, ...wrong]), no = opts.indexOf(correct);
  return { prompt: `${ask}\n${optLines(opts)}`, answer: `${NO5[no]} ${correct}`, visual: null, model: { q, opts } };
}, ({ answer, model: { q, opts } }) => {
  const correct = cases[q][1];
  return new Set(opts).size === 3 && answer === `${NO5[opts.indexOf(correct)]} ${correct}`;
}));

// 같은 호의 중심각: ㄱ이 없는 쪽을 방향으로 결정하여 반원·긴 호도 검산한다.
add(T("gp-circumcenter-angle", "같은 호를 보는 원주각과 중심각", "삼각형의 오심", ({ difficulty = 2 }) => {
  const a = difficulty <= 1 ? rnd(34, 68) : difficulty === 2 ? pick([90, rnd(40, 74)]) : rnd(105, 131);
  const O = P(0, 0), A = polar(O, 1, rnd(70, 110)), B = polar(O, 1, 270 - a), C = polar(O, 1, 270 + a);
  const m = fit([P(-1, -1), P(1, 1)], 260, 190, { pad: 23 }), [qa, qb, qc, qo] = [A, B, C, O].map(m);
  const body = circ(qo, m.s, { w: 1.2 }) + poly([qa, qb, qc]) + [qb, qc].map((p) => seg(qo, p, { dash: "4 3", w: 1.3 })).join("")
    + [qa, qb, qc].map((p, i) => dot(p, 2.4) + nameAt(p, "ㄱㄴㄷ"[i], qo, 13)).join("") + dot(qo) + dirName(qo, "ㅇ", 0.65, -1, 14);
  const smaller = a > 90 && Math.random() < 0.5;
  const ask = smaller ? "두 반지름이 이루는 작은 각 ∠ㄴㅇㄷ" : "점 ㄱ을 지나지 않는 호 ㄴㄷ에 대응하는 중심각";
  return { prompt: `삼각형 ㄱㄴㄷ의 외심은 ㅇ이고 ∠ㄴㄱㄷ = ${a}°입니다. ${ask}은 몇 도인가요?`,
    answer: `${smaller ? 360 - 2 * a : 2 * a}°`, visual: fig(frame(260, 190, body)), model: { A, B, C, O, a, smaller } };
}, ({ answer, model: { A, B, C, O, a, smaller } }) => {
  const phase = (p) => Math.atan2(p.y - O.y, p.x - O.x) / RAD;
  const wrap = (d) => (d + 360) % 360;
  const bc = wrap(phase(C) - phase(B)), ba = wrap(phase(A) - phase(B));
  const arc = ba < bc ? 360 - bc : bc;
  return close(angDeg(A, B, C), a) && close(arc, 2 * a) && close(nums(answer)[0], smaller ? angDeg(O, B, C) : arc);
}));
