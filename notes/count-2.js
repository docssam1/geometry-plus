// count:2 나눈 면(영역)의 개수 — 피자를 자르면 (개념 노트: 표지·개념 정리·써 보기)
// 직선 n개로 나눈 평면의 최대 영역 = 1 + (1 + 2 + … + n). 영역 수는 코드로 세어 그림과 맞는지 확인한다.
const INK = "#1b1815", BLUE = "#2a5ab0", ORANGE = "#f08a24", TEAL = "#14a08c", VIOLET = "#7b52c9", GRAY = "#9aa3b2", PINK = "#d94f70";
const ok = (c, m) => { if (!c) throw new Error("count-2: " + m); };
const f = (n) => Math.round(n * 10) / 10;
const sum = (n) => n * (n + 1) / 2;
const max = (n) => 1 + sum(n);
const t = (x, y, s, c = INK, size = 15, w = 600, a = "middle") => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="${a}" font-family="GP Sans, Pretendard, sans-serif">${s}</text>`;
const pt = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
const cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);

// 원 안의 영역: 칼금(원둘레의 두 각도)으로 나뉜 조각의 수와 조각마다의 가운데 자리
function pieces(cuts, cx, cy, r) {
  const ch = cuts.map(([a, b]) => [pt(cx, cy, r, a), pt(cx, cy, r, b)]), m = new Map();
  for (let x = cx - r; x <= cx + r; x += 1.5) for (let y = cy - r; y <= cy + r; y += 1.5) {
    if (Math.hypot(x - cx, y - cy) > r - 0.5) continue;
    const k = ch.map((c) => (cr(c[0], c[1], [x, y]) > 0 ? 1 : 0)).join(""), e = m.get(k) || [0, 0, 0];
    e[0] += x; e[1] += y; e[2]++; m.set(k, e);
  }
  return { ch, mids: [...m.values()].map((e) => [e[0] / e[2], e[1] / e[2]]) };
}
// 피자 그림. numbered면 조각마다 번호를 적는다.
function pizza(cuts, cx, cy, r, numbered, want) {
  const { ch, mids } = pieces(cuts, cx, cy, r);
  ok(mids.length === want, `조각 ${mids.length} ≠ ${want}`);
  let o = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fdebd0" stroke="${ORANGE}" stroke-width="3"/>`;
  o += ch.map(([a, b]) => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`).join("");
  if (numbered) o += mids.map((m, i) => `<circle cx="${f(m[0])}" cy="${f(m[1])}" r="9" fill="#fff" stroke="${ORANGE}" stroke-width="1.4"/>${t(f(m[0]), f(m[1]) + 4.5, i + 1, INK, 12, 700)}`).join("");
  return o;
}
const CUTS = [[20, 160], [140, 280], [260, 40]];

// 표지: 칼금 1·2·3번 → 조각 2·4·7
const hero = `<svg viewBox="0 0 420 300" role="img" aria-label="피자를 1번, 2번, 3번 자르면 2조각, 4조각, 7조각">${[1, 2, 3].map((n, i) => `<rect x="${10 + i * 140}" y="38" width="120" height="158" rx="10" fill="#fbfaf6" stroke="#e3dccb"/>${pizza(CUTS.slice(0, n), 70 + i * 140, 117, 52, true, max(n))}${t(70 + i * 140, 232, `선 ${n}개`, INK, 16)}${t(70 + i * 140, 258, `영역 ${max(n)}개`, ORANGE, 17, 800)}`).join("")}</svg>`;

// 개념 그림: 늘어난 영역을 층으로 쌓은 네모 기둥 (선 1~5개 → 2, 4, 7, 11, 16)
const LAYER = [BLUE, ORANGE, TEAL, VIOLET, PINK];
let cd = "";
for (let n = 1; n <= 5; n++) {
  const x = 28 + (n - 1) * 42;
  let k = 0;
  cd += `<rect x="${x - 13}" y="${185 - 9}" width="26" height="9" fill="#d8d3c6" stroke="#fff" stroke-width="1"/>`; k = 1;
  for (let layer = 1; layer <= n; layer++) for (let j = 0; j < layer; j++, k++) cd += `<rect x="${x - 13}" y="${185 - 9 * (k + 1)}" width="26" height="9" fill="${LAYER[layer - 1]}" stroke="#fff" stroke-width="1"/>`;
  ok(k === max(n), "기둥 칸 수");
  cd += t(x, 185 - 9 * k - 6, k, INK, 14, 800) + t(x, 203, `선 ${n}개`, INK, 11, 600);
}
const chart = `<svg viewBox="0 0 240 210" role="img" aria-label="선이 1개에서 5개로 늘 때 영역이 2개, 4개, 7개, 11개, 16개로 늘어나요">${cd}</svg>`;

// 표 그리기: rows는 [이름, 칸…], "□"는 빈칸
function table(rows, w0, cw, y0, rh) {
  let o = "";
  rows.forEach((r, i) => {
    o += `<rect x="${w0 - 78}" y="${y0 + i * rh}" width="76" height="${rh}" fill="#f3efe4" stroke="${INK}" stroke-width="1"/>${t(w0 - 40, y0 + i * rh + rh / 2 + 4.5, r[0], INK, 11.5)}`;
    r.slice(1).forEach((v, j) => {
      const x = w0 + j * cw, blank = v === "□";
      o += `<rect x="${x}" y="${y0 + i * rh}" width="${cw}" height="${rh}" fill="${blank ? "#fff" : "none"}" stroke="${INK}" stroke-width="1"/>`;
      if (!blank) o += t(x + cw / 2, y0 + i * rh + rh / 2 + 5, v, INK, 14, 600);
    });
  });
  return o;
}
// 써 보기 1: 칼금 2개가 있는 피자
const p1 = pizza(CUTS.slice(0, 2), 150, 85, 72, false, 4);
// 써 보기 2: 선 1~5개
const p2 = table([["선의 개수", "1개", "2개", "3개", "4개", "5개"], ["영역의 개수", "2개", "4개", "7개", "□", "□"], ["늘어난 영역", "+1", "+2", "+3", "□", "□"]], 82, 42, 36, 38);
// 써 보기 3: 1~10을 짝지어 더하기
let p3 = "";
for (let i = 1; i <= 10; i++) p3 += t(12 + i * 26, 46, i, INK, 15, 700) + (i < 10 ? t(25 + i * 26, 46, "+", GRAY, 13, 500) : "");
for (let k = 0; k < 5; k++) { const xa = 12 + (k + 1) * 26, xb = 12 + (10 - k) * 26, y = 60 + k * 11; p3 += `<path d="M${xa} 54V${y}H${xb}V54" fill="none" stroke="${LAYER[k]}" stroke-width="1.8" stroke-linejoin="round"/>`; }
p3 += t(150, 135, "짝의 합 = □", INK, 14, 600) + t(150, 156, "□ × 5 = □", INK, 14, 600);
// 써 보기 4: 빈 피자 둘
const p4 = `<circle cx="78" cy="98" r="56" fill="#fdebd0" stroke="${ORANGE}" stroke-width="3"/><circle cx="222" cy="98" r="56" fill="#fdebd0" stroke="${ORANGE}" stroke-width="3"/>${t(78, 20, "가장 많이", BLUE, 14, 700)}${t(222, 20, "가장 적게", TEAL, 14, 700)}`;

export default {
  note: null,
  extra: {
    conceptOnly: true,
    title: "나눈 면(영역)의 개수",
    goal: "선을 그을 때마다 영역이 몇 개씩 늘어나는지 찾아, 선으로 나눈 영역의 수를 식으로 구해요.",
    cover: {
      figTitle: "피자를 자를 때마다 조각이 늘어요",
      figSub: "한 번 자르면 2조각, 두 번이면 4조각, 세 번이면 7조각이에요. 새 선은 영역을 몇 개씩 늘릴까요?",
      heroSvg: hero,
      drop: "새",
      lead: " 선을 그으면 영역이 몇 개 늘어날까요? 새 선이 먼저 있던 선과 몇 번 만나는지에 따라 달라져요.",
      body: "교점이 가장 많이 생기게 선을 그으면 영역도 가장 많아져요. 이때 영역이 1개, 2개, 3개 … 차례로 더 늘어나는 규칙을 찾아서, 선이 10개일 때도 그리지 않고 구해 봐요.",
      pre: ["피자를 곧게 한 번 자르면 몇 조각일까요? 두 번 자르면 가장 많아야 몇 조각일까요? 종이에 원을 그려서 세어 봐요.", "두 번째 칼금이 첫 번째 칼금과 만나지 않으면 조각이 몇 개일까요?"],
      chips: ["영역", "선 1개", "선 2개", "선 3개", "2·4·7", "새 선과 교점", "피자 자르기", "가장 적을 때"],
      noteQ: "새 선이 먼저 있던 선과 많이 만날수록 영역은 왜 더 많이 늘어날까요?",
      terms: [["영역", "선으로 나뉜 면의 한 조각"], ["교점", "선과 선이 만나서 생긴 점"]]
    },
    concept: {
      sections: [
        { h: "A", t: "새 선이 만드는 영역", items: ["선이 없으면 영역은 1개예요. 선을 1개 그으면 영역이 {a}개가 돼요.", "새 선이 먼저 있던 선 2개와 만나면 새 선은 {b}개의 조각으로 나뉘고, 조각마다 영역이 하나씩 늘어요."] },
        { flow: [["선 1개", "영역 2개", "처음 +1"], ["선 2개", "영역 4개", "+2"], ["선 3개", "영역 7개", "+3"]] },
        { h: "B", t: "식으로 나타내기", items: ["선이 4개이면 영역은 1 + (1 + 2 + 3 + 4) = 1 + {c} = {d}(개)예요.", "선이 5개이면 영역은 1 + 15 = {e}(개)예요.", "교점이 가장 많게 그으려면 새 선이 먼저 있던 선과 모두 {f}씩 만나야 해요."] },
        { h: "C", t: "피자 자르기", items: ["피자를 곧게 한 번 자르면 {g}조각이에요. 칼금이 모두 피자 안에서 서로 만나게 3번 자르면 가장 많은 {h}조각이 나와요.", "칼금이 서로 만나지 않으면 4번 잘라도 {i}조각이에요."] }
      ],
      ans: { a: "2", b: "3", c: "10", d: "11", e: "16", f: "한 번", g: "2", h: "7", i: "5" },
      chartTitle: "선이 늘 때 새로 생기는 영역",
      chartSvg: chart,
      chartNotes: ["회색 칸은 처음 있던 영역 1개예요.", "같은 색 칸은 새 선이 늘린 영역이에요.", "새 선마다 1개, 2개, 3개 … 늘어요."],
      table: { head: ["선의 개수", "새로 느는 영역", "영역의 개수"], rows: [["2개", "2개", "4개"], ["3개", "3개", "7개"], ["4개", "4개", "11개"]] },
      plusH: "더 알아보기 · 영역이 가장 적을 때",
      plusT: "선이 서로 평행이면 새 선은 먼저 있던 선과 만나지 않아서 영역이 1개씩만 늘어요. 그래서 선이 5개이면 영역은 6개로, 가장 적어요.",
      sideNote: ["새 선의 조각", "새 선이 먼저 있던 선과 k번 만나면 새 선은 (k + 1)개의 조각으로 나뉘어요. 그래서 영역이 (k + 1)개 늘어요."]
    },
    keys: [["7조각", "새 칼금이 앞의 두 칼금과 모두 만나면 조각이 3개 늘어 4 + 3 = 7조각이에요."], ["11개, 16개", "늘어난 영역은 +4, +5예요."], ["56개", "1 + (1 + 2 + … + 10) = 1 + 55 = 56"], ["많이 16조각 / 적게 6조각", "모든 칼금이 서로 만나면 16조각, 다섯 번을 나란히 자르면 6조각이에요."]],
    practice: [
      { ask: "피자에 칼금이 2개 그어져 있어요. 칼금을 한 개 더 그어 조각이 가장 많게 하고, 조각이 모두 몇 개인지 써요.", svg: p1, ans: "조각의 개수" },
      { ask: "선이 늘 때 영역이 몇 개인지 표의 빈칸을 채워요.", svg: p2, ans: "5개일 때 영역" },
      { ask: "선이 10개일 때 영역은 가장 많아야 몇 개일까요? 1부터 10까지 짝지어 더해 구해요.", svg: p3, ans: "영역의 개수" },
      { ask: "피자를 5번 곧게 자를 때, 조각이 가장 많은 경우와 가장 적은 경우를 각각 구해요.", svg: p4, ans: "많이 / 적게" }
    ]
  }
};
