// count:1 교점의 개수 — 선이 늘 때마다 1, 2, 3 …개씩 (개념 노트: 표지·개념 정리·써 보기)
// 평행선이 없고 세 선이 한 점에서 만나지 않을 때 교점이 가장 많다. 그림의 교점·수는 코드로 세어 맞는지 확인한다.
const INK = "#1b1815", BLUE = "#2a5ab0", ORANGE = "#f08a24", TEAL = "#14a08c", VIOLET = "#7b52c9", GRAY = "#9aa3b2";
const ok = (c, m) => { if (!c) throw new Error("count-1: " + m); };
const f = (n) => Math.round(n * 10) / 10;
const tri = (n) => n * (n - 1) / 2;
const t = (x, y, s, c = INK, size = 15, w = 600, a = "middle") => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="${a}" font-family="GP Sans, Pretendard, sans-serif">${s}</text>`;
const dot = (x, y, c = INK, r = 4) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}"/>`;
const mark = (x, y, c = ORANGE, r = 5) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" stroke="#fff" stroke-width="1.5"/>`;

// 두 선분이 안쪽에서 만나는 점(아니면 null)
function hit([p, q], [r, u]) {
  const d1 = [q[0] - p[0], q[1] - p[1]], d2 = [u[0] - r[0], u[1] - r[1]], den = d1[0] * d2[1] - d1[1] * d2[0];
  if (Math.abs(den) < 1e-9) return null;
  const a = ((r[0] - p[0]) * d2[1] - (r[1] - p[1]) * d2[0]) / den, b = ((r[0] - p[0]) * d1[1] - (r[1] - p[1]) * d1[0]) / den;
  return a > 0.02 && a < 0.98 && b > 0.02 && b < 0.98 ? [p[0] + a * d1[0], p[1] + a * d1[1]] : null;
}
function crossings(segs) {
  const pts = [];
  for (let i = 0; i < segs.length; i++) for (let j = i + 1; j < segs.length; j++) { const h = hit(segs[i], segs[j]); if (h) pts.push(h); }
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) ok(Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]) > 7, "교점이 너무 가까워요");
  return pts;
}
// 양쪽 화살표가 있는 선
function line([a, b], c = INK, w = 2.2) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
  const head = (p, s) => `<path d="M${f(p[0] - s * ux * 9 + px * 5)} ${f(p[1] - s * uy * 9 + py * 5)}L${f(p[0])} ${f(p[1])}L${f(p[0] - s * ux * 9 - px * 5)} ${f(p[1] - s * uy * 9 - py * 5)}" fill="none" stroke="${c}" stroke-width="${w * 0.8}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>${head(b, 1)}${head(a, -1)}`;
}

// 표지: 선 2·3·4개와 교점
const PANEL = [
  [[[8, 20], [112, 130]], [[8, 130], [112, 25]]],
  [[[8, 20], [112, 130]], [[8, 130], [112, 25]], [[10, 100], [110, 115]]],
  [[[8, 20], [112, 130]], [[8, 130], [112, 25]], [[10, 100], [110, 115]], [[98, 6], [78, 148]]]
];
const heroBody = PANEL.map((segs, i) => {
  const n = i + 2, pts = crossings(segs);
  ok(pts.length === tri(n), `표지 ${n}개 교점 ${pts.length}`);
  return `<g transform="translate(${10 + i * 140} 38)"><rect x="-2" y="-4" width="124" height="158" rx="10" fill="#fbfaf6" stroke="#e3dccb"/>${segs.map((s) => line(s)).join("")}${pts.map((p) => mark(p[0], p[1])).join("")}</g>
  ${t(70 + i * 140, 232, `선 ${n}개`, INK, 16)}${t(70 + i * 140, 258, `교점 ${tri(n)}개`, ORANGE, 17, 800)}`;
}).join("");
const hero = `<svg viewBox="0 0 420 300" role="img" aria-label="선이 2개, 3개, 4개일 때 교점은 1개, 3개, 6개">${heroBody}</svg>`;

// 개념 그림: 늘어난 교점을 층으로 쌓은 점 기둥 (2~5개 → 1, 3, 6, 10)
const LAYER = [BLUE, ORANGE, TEAL, VIOLET];
let cd = "";
[2, 3, 4, 5].forEach((n, i) => {
  const x = 40 + i * 55;
  let k = 0;
  for (let layer = 1; layer < n; layer++) for (let j = 0; j < layer; j++, k++) cd += dot(x, 176 - k * 14, LAYER[layer - 1], 6);
  ok(k === tri(n), "기둥 점 수");
  cd += t(x, 176 - k * 14 - 14, `${k}`, INK, 15, 800) + t(x, 198, `선 ${n}개`, INK, 12, 600);
});
const chart = `<svg viewBox="0 0 240 210" role="img" aria-label="선이 2개에서 5개로 늘 때 교점이 1개, 3개, 6개, 10개로 늘어나요">${cd}</svg>`;

// 써 보기 그림
const L3 = [[[20, 40], [270, 120]], [[30, 140], [260, 35]], [[60, 10], [115, 160]]];
ok(crossings(L3).length === 3, "써 보기 1: 선 3개 교점 3개");
const p1 = L3.map((s) => line(s)).join("");

// 표: 선 1~5개, 교점 0,1,3,□,□ / 늘어난 수
function table(rows, cols, w0, cw, y0, rh, fill) {
  let o = "";
  rows.forEach((r, i) => {
    o += `<rect x="${w0 - 74}" y="${y0 + i * rh}" width="72" height="${rh}" fill="#f3efe4" stroke="${INK}" stroke-width="1"/>${t(w0 - 38, y0 + i * rh + rh / 2 + 5, r[0], INK, 12.5)}`;
    r.slice(1).forEach((v, j) => {
      const x = w0 + j * cw, blank = v === "□";
      o += `<rect x="${x}" y="${y0 + i * rh}" width="${cw}" height="${rh}" fill="${blank ? "#fff" : "none"}" stroke="${INK}" stroke-width="1"/>`;
      if (!blank) o += t(x + cw / 2, y0 + i * rh + rh / 2 + 5, v, INK, 14, 600);
    });
  });
  return o;
}
const p2 = table([["선의 개수", "1개", "2개", "3개", "4개", "5개"], ["교점의 개수", "0개", "1개", "3개", "□", "□"], ["늘어난 수", "–", "+1", "+2", "□", "□"]], 5, 78, 44, 36, 38);

// 10개: 1~9를 짝지어 더하기
let p3 = "";
for (let i = 1; i <= 9; i++) p3 += t(18 + i * 30, 48, `${i}`, INK, 17, 700) + (i < 9 ? t(33 + i * 30, 48, "+", GRAY, 14, 500) : "");
[[1, 9], [2, 8], [3, 7], [4, 6]].forEach(([a, b], k) => {
  const xa = 18 + a * 30, xb = 18 + b * 30, y = 62 + k * 14;
  p3 += `<path d="M${xa} 56V${y}H${xb}V56" fill="none" stroke="${LAYER[k]}" stroke-width="1.8" stroke-linejoin="round"/>`;
});
p3 += t(150, 138, "짝의 합 = □", INK, 14, 600) + t(150, 160, "□ × 4 + 5 = □", INK, 14, 600);

// 평행선이 있는 경우
const L4 = [[[15, 40], [285, 75]], [[15, 105], [285, 140]], [[40, 10], [260, 160]], [[270, 10], [50, 160]]];
ok(crossings(L4).length === 5, "써 보기 4: 평행 한 쌍이면 교점 5개");
const p4 = L4.map((s, i) => line(s, i < 2 ? BLUE : INK)).join("");

export default {
  note: null,
  extra: {
    conceptOnly: true,
    title: "교점의 개수",
    goal: "선이 하나씩 늘 때마다 교점이 몇 개씩 늘어나는지 찾아 1 + 2 + 3 + …과 (선의 개수) × (선의 개수 − 1) ÷ 2로 나타내요.",
    cover: {
      figTitle: "선이 늘 때마다 교점도 늘어요",
      figSub: "선 2개는 교점 1개, 3개는 3개, 4개는 6개예요. 어떤 규칙으로 늘어날까요?",
      heroSvg: hero,
      drop: "선",
      lead: "이 하나 늘 때마다 새 선은 먼저 있던 선과 한 번씩 만나요. 그래서 교점이 1개, 2개, 3개 … 하나씩 더 많이 늘어나요.",
      body: "평행선이 없고 세 선이 한 점에서 만나지 않을 때 교점이 가장 많아요. 이 경우의 교점을 차근차근 세어 보고, 선이 10개일 때도 그리지 않고 알아내 봐요.",
      pre: ["선 3개를 서로 만나게 그으면 교점이 몇 개 생길까요? 종이에 그려서 세어 봐요.", "선을 하나 더 그으면 교점이 몇 개 더 생길까요? 먼저 있던 선이 몇 개인지 생각해 봐요."],
      chips: ["교점", "선 2개", "선 3개", "선 4개", "1+2+3", "묶어 세기", "평행선", "한 점에서 만남"],
      noteQ: "새 선을 그을 때마다 교점은 왜 하나씩 더 많이 늘어날까요?",
      terms: [["교점", "선과 선이 만나서 생긴 점"], ["평행선", "만나지 않는 두 선"]]
    },
    concept: {
      sections: [
        { h: "A", t: "새 선이 만드는 교점", items: ["선이 3개일 때 교점은 3개예요. 선을 하나 더 그으면 새 선은 먼저 있던 선 {a}개와 한 번씩 만나서 교점이 {b}개 늘어요.", "선이 4개일 때 교점은 6개예요. 선을 하나 더 그으면 새 선은 먼저 있던 선 {c}개와 만나요."] },
        { flow: [["선 2개", "교점 1개", "처음 1개"], ["선 3개", "교점 3개", "+2"], ["선 4개", "교점 6개", "+3"]] },
        { h: "B", t: "식으로 나타내기", items: ["선이 5개이면 교점은 1 + 2 + 3 + 4 = {d}개예요.", "선 하나는 다른 선과 만나요. 선마다 세면 한 교점을 두 번 세니까 {e}로 나눠요.", "선이 6개이면 6 × {f} ÷ 2 = {g}(개)예요."] },
        { h: "C", t: "교점이 가장 많을 때", items: ["{h}이 없고, 세 선이 {i}에서 만나지 않을 때 교점이 가장 많아요."] }
      ],
      ans: { a: "3", b: "3", c: "4", d: "10", e: "2", f: "5", g: "15", h: "평행선", i: "한 점" },
      chartTitle: "선이 늘 때 새로 생기는 교점",
      chartSvg: chart,
      chartNotes: ["같은 색 점은 새 선이 만든 교점이에요.", "새 선이 만나는 선이 하나씩 많아져요.", "1개, 2개, 3개 … 차례로 늘어요."],
      table: { head: ["선의 개수", "교점의 개수", "식"], rows: [["3개", "3개", "1 + 2"], ["4개", "6개", "1 + 2 + 3"], ["5개", "10개", "1 + 2 + 3 + 4"]] },
      plusH: "더 알아보기 · 교점이 줄어드는 경우",
      plusT: "선 3개가 한 점에서 만나면 교점은 3개가 아니라 1개예요. 평행선이 한 쌍 있으면 그 두 선은 만나지 않아서 교점이 1개 줄어요.",
      sideNote: ["묶어서 세기", "선 하나가 다른 선과 만나는 곳은 (선의 개수 − 1)곳이에요. 선마다 세면 한 교점을 두 번 세니까 2로 나눠요."]
    },
    keys: [["6개", "새 선이 앞의 선 3개와 모두 만나면 교점이 3개 늘어 3 + 3 = 6개예요."], ["6개, 10개", "늘어난 수는 +3, +4예요. 선이 하나 늘 때마다 앞의 선 수만큼 늘어요."], ["45개", "1 + 2 + … + 9 = (1 + 9) × 9 ÷ 2 = 45"], ["5개", "평행한 두 선은 만나지 않아서 가장 많을 때보다 1개 적어요."]],
    practice: [
      { ask: "선 3개가 그려져 있어요. 선을 한 개 더 그어 교점이 가장 많아지게 하고, 교점이 모두 몇 개인지 써요.", svg: p1, ans: "교점의 개수" },
      { ask: "선이 늘 때 교점이 몇 개인지 표의 빈칸을 채워요.", svg: p2, ans: "5개일 때 교점" },
      { ask: "선이 10개일 때 교점이 가장 많으면 몇 개일까요? 1부터 9까지 짝지어 더해 구해요.", svg: p3, ans: "교점의 개수" },
      { ask: "선 4개 중 파란 두 선은 평행해요. 교점을 세고, 가장 많을 때(6개)보다 몇 개 적은지 써요.", svg: p4, ans: "교점의 개수" }
    ]
  }
};
