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
