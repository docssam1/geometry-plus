// count:5 삼각형의 개수 ① — 밑변의 선분 하나가 삼각형 하나(부채꼴 모양)
// 그림과 글의 수는 모두 아래 세는 코드에서 나온다(하나씩 세어 단언).
const INK = "#1b1815", BLUE = "#2a5ab0", ORANGE = "#f08a24", TEAL = "#14a08c", VIOLET = "#7b52c9";
const FONT = "GP Sans, Pretendard, sans-serif";
const t = (x, y, s, c = INK, size = 15, w = 600, a = "middle") => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="${a}" font-family="${FONT}">${s}</text>`;
const dot = (x, y, c = INK, r = 3.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const ln = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

// ── 세기: 꼭짓점에서 밑변으로 선분 k+1개(칸 k개), 밑변과 나란한 가로 선 h개(밑변 포함) ──
// 선을 모두 직선으로 보고, 세 선을 골라 ① 둘씩 나란하지 않고 ② 한 점에서 만나지 않으면 삼각형 하나
function countFan(k, h) {
  const H = 100, lines = [];
  for (let i = 0; i <= k; i++) lines.push({ a: H, b: -(i * 10 - 5 * k), c: 0, kind: "ray" });   // 꼭짓점(0,0)에서 (x_i, H)로
  for (let j = 1; j <= h; j++) lines.push({ a: 0, b: 1, c: (H * j) / h, kind: "row" });
  let n = 0;
  for (let p = 0; p < lines.length; p++) for (let q = p + 1; q < lines.length; q++) for (let r = q + 1; r < lines.length; r++) {
    const [A, B, C] = [lines[p], lines[q], lines[r]];
    const par = (u, v) => Math.abs(u.a * v.b - u.b * v.a) < 1e-9;
    if (par(A, B) || par(A, C) || par(B, C)) continue;
    const det = A.a * (B.b * C.c - B.c * C.b) - A.b * (B.a * C.c - B.c * C.a) + A.c * (B.a * C.b - B.b * C.a);
    if (Math.abs(det) < 1e-9) continue;
    n++;
  }
  return n;
}
// 크기별(밑변 위 선분이 몇 칸짜리인지) 센 값
function bySize(k) { const r = []; for (let s = 1; s <= k; s++) { let c = 0; for (let i = 0; i + s <= k; i++) c++; r.push(c); } return r; }
const must = (ok, msg) => { if (!ok) throw new Error("count:5 " + msg); };
must(countFan(3, 1) === 6 && countFan(4, 1) === 10, "부채꼴 3칸·4칸");
must(countFan(3, 2) === 12 && countFan(8, 3) === 108, "가로 선이 더 있는 부채꼴");
must(bySize(4).join() === "4,3,2,1" && bySize(3).join() === "3,2,1", "크기별");
must(bySize(8).reduce((a, b) => a + b, 0) === 36 && 8 * 9 / 2 === 36, "8칸");
const N44 = countFan(4, 1), N33 = countFan(3, 1), N32 = countFan(3, 2), N83 = countFan(8, 3);

// 부채꼴 그림: 꼭짓점 (ax, ay), 밑변 y=by, 밑변 점 k+1개(x0부터 간격 dx), 가로 선 ys 목록(밑변 제외 중간 선)
function fan({ ax, ay, by, x0, dx, k, mids = [], color = INK, w = 2, names = null, nameSize = 14 }) {
  const o = [];
  for (let i = 0; i <= k; i++) o.push(ln(ax, ay, x0 + i * dx, by, color, w));
  o.push(ln(x0, by, x0 + k * dx, by, color, w));
  mids.forEach((y) => { const f = (y - ay) / (by - ay); o.push(ln(ax + (x0 - ax) * f, y, ax + (x0 + k * dx - ax) * f, y, color, w)); });
  if (names) {
    names.forEach((s, i) => { o.push(t(x0 + i * dx, by + 20, s, INK, nameSize, 600)); });
    o.push(t(ax, ay - 8, "ㄱ", INK, nameSize, 600));
  }
  return o.join("");
}

// 표지 그림: 밑변 4칸 부채꼴, 크기가 다른 선분 몇 개를 색으로 표시
const hero = (() => {
  const ax = 220, ay = 26, by = 150, x0 = 60, dx = 80, k = 4;
  const seg = (i, j, c, y) => `<path d="M${ax} ${ay}L${x0 + i * dx} ${by}L${x0 + j * dx} ${by}Z" fill="${c}" fill-opacity=".14"/>${ln(x0 + i * dx, y, x0 + j * dx, y, c, 7)}`;
  return `<svg viewBox="0 0 420 300" role="img" aria-label="꼭짓점에서 밑변으로 선분을 그은 부채꼴">
  ${seg(0, 1, BLUE, 198)}${seg(1, 3, ORANGE, 218)}${seg(0, 4, TEAL, 238)}
  ${fan({ ax, ay, by, x0, dx, k, w: 3 })}
  ${[0, 1, 2, 3, 4].map((i) => dot(x0 + i * dx, by, INK, 5) + t(x0 + i * dx, by + 26, "ㄴㄷㄹㅁㅂ"[i], INK, 22, 700)).join("")}${dot(ax, ay, INK, 5)}${t(ax + 20, ay + 6, "ㄱ", INK, 22, 700)}
  ${t(50, 205, "1칸", BLUE, 19, 700, "end")}${t(50, 225, "2칸", ORANGE, 19, 700, "end")}${t(50, 245, "4칸", TEAL, 19, 700, "end")}
  ${t(220, 284, `선분 ${N44}개 = 삼각형 ${N44}개`, INK, 22, 700)}
</svg>`;
})();

// 개념 정리 그림: 밑변 3칸 부채꼴과 크기별 선분
const chart = (() => {
  const ax = 100, ay = 14, by = 78, x0 = 25, dx = 50, k = 3;
  const rows = [[BLUE, 1, 108], [ORANGE, 2, 134], [TEAL, 3, 160]];
  const segs = rows.map(([c, s, y]) => { const n = bySize(k)[s - 1]; let o = ""; for (let i = 0; i < n; i++) o += ln(x0 + i * dx + 3, y, x0 + (i + s) * dx - 3, y, c, 5) + dot(x0 + i * dx + 3, y, c, 3) + dot(x0 + (i + s) * dx - 3, y, c, 3); return o + t(228, y + 5, `${s}칸 ${n}개`, c, 13, 700, "end"); }).join("");
  return `<svg viewBox="0 0 240 210" role="img" aria-label="밑변 3칸 부채꼴과 크기별 선분">
  ${fan({ ax, ay, by, x0, dx, k, names: null })}${[0, 1, 2, 3].map((i) => dot(x0 + i * dx, by)).join("")}${dot(ax, ay)}
  ${t(ax, ay - 2, "", INK)}${segs}${t(120, 198, `${bySize(k).join(" + ")} = ${N33}개`, INK, 14, 700)}
</svg>`;
})();

// 써 보기 그림들 (viewBox 300×170 안쪽)
const pr1 = fan({ ax: 150, ay: 28, by: 118, x0: 60, dx: 60, k: 3, names: ["ㄴ", "ㄷ", "ㄹ", "ㅁ"], nameSize: 15 }) + [0, 1, 2, 3].map((i) => dot(60 + i * 60, 118)).join("") + dot(150, 28);
const pr2 = (() => {
  const g = fan({ ax: 95, ay: 22, by: 118, x0: 15, dx: 40, k: 4 }) + [0, 1, 2, 3, 4].map((i) => dot(15 + i * 40, 118)).join("") + dot(95, 22);
  let tb = "";
  const rows = ["1칸", "2칸", "3칸", "4칸", "모두"];
  rows.forEach((r, i) => { const y = 12 + i * 29; tb += `<rect x="205" y="${y}" width="88" height="25" fill="none" stroke="${INK}" stroke-width="1.4"/><line x1="245" y1="${y}" x2="245" y2="${y + 25}" stroke="${INK}" stroke-width="1.4"/>${t(225, y + 17, r, INK, 13, 600)}`; });
  return g + tb + t(95, 150, "밑변 위의 선분", INK, 12, 500);
})();
const pr3 = fan({ ax: 150, ay: 12, by: 140, x0: 55, dx: 63.3, k: 3, mids: [76] }) + [0, 1, 2, 3].map((i) => dot(55 + i * 63.3, 140)).join("") + dot(150, 12) + t(255, 80, "가로 선", INK, 12, 500) + t(150, 164, "밑변", INK, 12, 500);
const pr4 = fan({ ax: 150, ay: 10, by: 138, x0: 30, dx: 30, k: 8, mids: [53, 96], w: 1.6 }) + [...Array(9).keys()].map((i) => dot(30 + i * 30, 138, INK, 2.6)).join("") + dot(150, 10, INK, 3);

export default {
  note: null,
  extra: {
    conceptOnly: true,
    title: "삼각형의 개수 ① — 밑변의 선분",
    goal: "꼭짓점에서 밑변으로 선분을 그은 그림에서, 밑변 위의 선분을 세어 삼각형의 개수를 구해요.",
    cover: {
      figTitle: "밑변 위 선분 하나에 삼각형이 하나",
      figSub: "꼭짓점에서 밑변으로 선분을 여러 개 그으면 삼각형이 많이 생겨요. 삼각형을 하나씩 세지 않고 밑변 위의 선분을 세요.",
      heroSvg: hero,
      drop: "꼭",
      lead: "짓점 하나에서 밑변으로 선분을 여러 개 그으면 부채 모양이 돼요. 이 안에는 삼각형이 크고 작게 여러 개 숨어 있어요.",
      body: "삼각형은 꼭짓점 하나와 밑변 위의 선분 하나로 정해져요. 그러니 밑변 위에서 찾을 수 있는 선분의 수를 세면 삼각형의 수를 알 수 있어요. 오늘은 선분을 크기별로 빠짐없이 세는 방법을 익혀요.",
      pre: ["밑변이 두 칸으로 나뉜 부채꼴에는 삼각형이 몇 개 있을까요? 그림을 그려서 세어 봐요.", "밑변 위에 점이 5개 있으면 그 점들 사이의 선분은 모두 몇 개일까요?"],
      chips: ["꼭짓점", "밑변", "선분 하나", "크기별로 세기", "1+2+3+…", "점 두 개 짝", "가로 선", "층 수 곱하기"],
      noteQ: "삼각형 하나는 밑변 위의 무엇 하나로 정해질까요?",
      terms: [["꼭짓점", "부채꼴에서 선분들이 모두 만나는 점"], ["밑변", "꼭짓점의 맞은편에 있는 변"]]
    },
    concept: {
      sections: [
        { h: "A", t: "선분 하나가 삼각형 하나", items: ["밑변 위의 선분 하나마다 삼각형이 {a}개씩 생겨요.", "그래서 삼각형의 수는 밑변 위에서 찾은 선분의 수와 {b}요.", "밑변 위의 점 두 개를 이으면 선분 하나가 돼요. 선분은 점 {c}개로 정해져요."] },
        { flow: [["1칸짜리", "가장 많아요", "칸 수와 같은 개수"], ["2칸짜리", "하나 줄어요", "그다음 크기"], ["모두 더하면", "1+2+3+…", "삼각형의 수"]] },
        { h: "B", t: "밑변이 4칸일 때", items: ["1칸짜리 선분은 {d}개, 2칸짜리는 3개, 3칸짜리는 2개, 4칸짜리는 1개예요.", "모두 더하면 4 + 3 + 2 + 1 = {e}이에요.", "4 × 5 ÷ 2의 값도 {f}이라서 같아요."] },
        { h: "C", t: "가로 선이 더 있을 때", items: ["밑변과 나란한 가로 선이 있으면, 그 선 위에서 센 선분의 수도 밑변과 {g}요.", "층마다 삼각형의 수가 같으니 (한 층의 삼각형 수) × (가로 선의 수)로 구해요. 밑변이 3칸이고 가로 선이 모두 {h}개이면 6 × 2 = {i}개예요."] }
      ],
      ans: { a: "1", b: "같아", c: "2", d: "4", e: String(N44), f: String(N44), g: "같아", h: "2", i: String(N32) },
      chartTitle: "밑변 3칸 부채꼴의 삼각형",
      chartSvg: chart,
      chartNotes: ["1칸짜리 선분이 가장 많고, 칸 수가 커질수록 하나씩 줄어요.", "선분이 크기별로 3개, 2개, 1개이니 삼각형은 모두 6개예요.", "밑변이 4칸이면 4 + 3 + 2 + 1 = 10개가 돼요."],
      table: { head: ["밑변 위 선분", "개수", "삼각형"], rows: bySize(3).map((n, i) => [`${i + 1}칸짜리`, `${n}개`, `${n}개`]) },
      plusH: "더 알아보기 · 점 두 개를 고르는 방법",
      plusT: `밑변 위에 점이 ${4 + 1}개 있으면 두 점을 골라 선분을 만들어요. 한 점에서 다른 점 4개를 고를 수 있고, 같은 선분을 두 번 세게 되니 5 × 4 ÷ 2 = ${5 * 4 / 2}개예요. 칸이 k개이면 (k + 1) × k ÷ 2개예요.`,
      sideNote: ["빠뜨리지 않는 법", "1칸짜리부터 큰 것 순서로 세요. 크기별로 나눠 세면 빠뜨리거나 두 번 세지 않아요."]
    },
    keys: [["6개", "1칸짜리 3개 + 2칸짜리 2개 + 3칸짜리 1개 = 6"], ["10개", "1칸 4개, 2칸 3개, 3칸 2개, 4칸 1개 → 4 + 3 + 2 + 1 = 10"], ["12개", "한 층에 6개, 가로 선이 2개라서 6 × 2 = 12"], ["108개", "한 층에 8 + 7 + … + 1 = 36개, 가로 선이 3개라서 36 × 3 = 108"]],
    practice: [
      { ask: `밑변이 3칸이에요. 밑변 위의 선분을 크기별로 색연필로 따라 긋고, 삼각형이 모두 몇 개인지 써요.`, svg: pr1, ans: "삼각형의 개수" },
      { ask: `밑변이 4칸이에요. 크기별 선분의 수를 표에 쓰고 모두 더해요.`, svg: pr2, ans: "삼각형의 개수" },
      { ask: "가로 선이 하나 더 있어요. 한 층에 삼각형이 몇 개인지 먼저 쓰고, 전체 삼각형의 수를 구해요.", svg: pr3, ans: "삼각형의 개수" },
      { ask: "밑변이 8칸이고 가로 선이 밑변까지 모두 3개예요. 한 층의 삼각형 수를 쓰고 전체 삼각형의 수를 구해요.", svg: pr4, ans: "삼각형의 개수" }
    ]
  }
};
