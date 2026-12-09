// count:7 사각형의 개수 — 가로 선분 × 세로 선분
// 직사각형은 (왼쪽 위 칸, 가로 칸 수, 세로 칸 수)로 하나씩 세고, 글에 쓴 수와 맞는지 단언한다.
const INK = "#1b1815", BLUE = "#2a5ab0", ORANGE = "#f08a24", TEAL = "#14a08c", VIOLET = "#7b52c9";
const FONT = "GP Sans, Pretendard, sans-serif";
const t = (x, y, s, c = INK, size = 15, w = 600, a = "middle") => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="${a}" font-family="${FONT}">${s}</text>`;
const ln = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const dot = (x, y, c = INK, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;

// 가로 m칸, 세로 n칸 격자의 직사각형: 모든 (x, y, w, h)를 하나씩 센다
function rects(m, n, squaresOnly = false) {
  let c = 0;
  for (let x = 0; x < m; x++) for (let y = 0; y < n; y++) for (let w = 1; x + w <= m; w++) for (let h = 1; y + h <= n; h++) if (!squaresOnly || w === h) c++;
  return c;
}
// 한 줄(맨 위 줄)에서 센 선분: 점 m+1개 중 두 점을 이은 선분
const segs = (m) => { let c = 0; for (let a = 0; a <= m; a++) for (let b = a + 1; b <= m; b++) c++; return c; };
const must = (ok, msg) => { if (!ok) throw new Error("count:7 " + msg); };
must(segs(3) === 6 && segs(2) === 3 && segs(4) === 10 && segs(8) === 36 && segs(6) === 21 && segs(5) === 15, "선분 수");
must(rects(3, 2) === 18 && rects(2, 2) === 9 && rects(4, 3) === 60 && rects(8, 6) === 756, "직사각형 수");
must(rects(4, 3) === segs(4) * segs(3) && rects(8, 6) === segs(8) * segs(6) && rects(3, 2) === segs(3) * segs(2), "곱으로 센 값과 같다");
must(rects(4, 3, true) === 20 && rects(4, 3) - rects(4, 3, true) === 40 && rects(5, 3, true) === 26, "정사각형");
must(4 * 3 + 3 * 2 + 2 * 1 === 20 && 5 * 3 + 4 * 2 + 3 * 1 === 26, "정사각형 크기별");

// 격자 그림
function grid(m, n, x0, y0, u, { w = 2, c = INK, fill = null } = {}) {
  let o = "";
  if (fill) o += `<rect x="${x0 + fill.x * u}" y="${y0 + fill.y * u}" width="${fill.w * u}" height="${fill.h * u}" fill="${fill.c}" fill-opacity="${fill.op || 0.22}"/>`;
  for (let i = 0; i <= m; i++) o += ln(x0 + i * u, y0, x0 + i * u, y0 + n * u, c, w);
  for (let j = 0; j <= n; j++) o += ln(x0, y0 + j * u, x0 + m * u, y0 + j * u, c, w);
  return o;
}

// 표지: 4×3 격자 — 위 줄의 선분 하나(주황), 왼쪽 줄의 선분 하나(파랑), 그 둘이 정하는 직사각형(청록)
const hero = (() => {
  const u = 62, x0 = 86, y0 = 56;
  return `<svg viewBox="0 0 420 300" role="img" aria-label="가로 선분과 세로 선분이 정하는 직사각형">
  ${grid(4, 3, x0, y0, u, { w: 2.6, fill: { x: 1, y: 1, w: 2, h: 2, c: TEAL, op: 0.25 } })}
  ${ln(x0 + u, y0, x0 + 3 * u, y0, ORANGE, 8)}${dot(x0 + u, y0, ORANGE, 6)}${dot(x0 + 3 * u, y0, ORANGE, 6)}
  ${ln(x0, y0 + u, x0, y0 + 3 * u, BLUE, 8)}${dot(x0, y0 + u, BLUE, 6)}${dot(x0, y0 + 3 * u, BLUE, 6)}
  ${t(x0 + 2 * u, y0 - 14, "가로 선분", ORANGE, 20, 700)}${t(x0 - 14, y0 + 2 * u + 7, "세로 선분", BLUE, 20, 700, "end")}
  ${t(x0 + 2 * u, y0 + 3 * u + 36, `가로 선분 ${segs(4)}개 × 세로 선분 ${segs(3)}개 = ${rects(4, 3)}개`, INK, 21, 800)}
</svg>`;
})();

// 개념 그림: 3×2 격자와 세는 방법
const chart = (() => {
  const u = 50, x0 = 45, y0 = 32;
  return `<svg viewBox="0 0 240 210" role="img" aria-label="가로 3칸, 세로 2칸으로 나눈 직사각형">
  ${grid(3, 2, x0, y0, u, { w: 1.8, fill: { x: 0, y: 0, w: 2, h: 1, c: TEAL, op: 0.25 } })}
  ${ln(x0, y0, x0 + 3 * u, y0, ORANGE, 5)}${ln(x0, y0, x0, y0 + 2 * u, BLUE, 5)}
  ${t(120, 20, "가로 선분", ORANGE, 12, 700)}${t(24, 86, "세로", BLUE, 12, 700)}${t(24, 100, "선분", BLUE, 12, 700)}
  ${t(120, 152, `가로 선분 3 + 2 + 1 = ${segs(3)}개`, ORANGE, 13, 700)}${t(120, 172, `세로 선분 2 + 1 = ${segs(2)}개`, BLUE, 13, 700)}${t(120, 194, `${segs(3)} × ${segs(2)} = ${rects(3, 2)}개`, INK, 14, 800)}
</svg>`;
})();

// 써 보기
const pr1 = (() => { const u = 56, x0 = 66, y0 = 28; return grid(3, 2, x0, y0, u, { w: 2 }) + [0, 1, 2, 3].map((i) => dot(x0 + i * u, y0, INK, 4)).join("") + t(150, 160, "맨 위 줄의 점을 이어 선분을 찾아요", INK, 12, 500); })();
const pr2 = (() => { const u = 40, x0 = 70, y0 = 12; return grid(4, 3, x0, y0, u, { w: 2 }) + t(150, 154, `가로 선분 (     )개 × 세로 선분 (     )개 = (     )개`, INK, 14, 600); })();
const pr3 = (() => { const u = 34, x0 = 65, y0 = 14; return grid(5, 3, x0, y0, u, { w: 2, fill: { x: 1, y: 0, w: 2, h: 2, c: VIOLET, op: 0.25 } }) + t(150, 150, "한 변 1칸 (     )개 · 2칸 (     )개 · 3칸 (     )개", INK, 14, 600); })();
const pr4 = (() => { const u = 17, x0 = 82, y0 = 10; return grid(8, 6, x0, y0, u, { w: 1.4 }) + t(150, 136, "가로 8칸 × 세로 6칸", INK, 13, 600) + t(150, 158, "가로 선분 (     )개 × 세로 선분 (     )개", INK, 13, 600); })();
const table = [[2, 2], [3, 2], [4, 3]].map(([m, n]) => [`가로 ${m}칸 · 세로 ${n}칸`, `${segs(m)}개`, `${segs(n)}개`, `${rects(m, n)}개`]);

export default {
  note: null,
  extra: {
    conceptOnly: true,
    title: "사각형의 개수 — 가로 선분 × 세로 선분",
    goal: "칸으로 나눈 직사각형 안의 직사각형을 가로 선분의 수와 세로 선분의 수를 곱해서 구해요.",
    cover: {
      figTitle: "가로로 고르고, 세로로 고르고, 곱해요",
      figSub: "직사각형 하나는 가로 선분 하나와 세로 선분 하나가 정해요. 두 수를 곱하면 모든 직사각형의 수가 나와요.",
      heroSvg: hero,
      drop: "칸",
      lead: "으로 나눈 직사각형 안에는 작은 칸 하나부터 큰 직사각형까지 크기가 다른 직사각형이 많이 숨어 있어요. 하나씩 세면 빠뜨리기 쉬워요.",
      body: "그림의 맨 위 줄에서 선분 하나를 고르면 직사각형의 가로가 정해지고, 왼쪽 줄에서 선분 하나를 고르면 세로가 정해져요. 두 가지를 따로 센 뒤 곱하면 직사각형의 수를 쉽게 구할 수 있어요.",
      pre: ["가로 2칸, 세로 1칸으로 나눈 직사각형에는 직사각형이 몇 개 있을까요? 하나씩 찾아 세어 봐요.", "한 줄에 칸이 3개 있으면 그 줄에서 이어진 칸을 고르는 방법은 모두 몇 가지일까요?"],
      chips: ["칸 나누기", "가로 선분", "세로 선분", "크기별 세기", "곱하기", "정사각형만", "한 변의 칸 수", "칸이 많을 때"],
      noteQ: "직사각형 하나를 정하려면 무엇 두 가지를 정해야 할까요?",
      terms: [["가로 선분", "맨 위 줄에서 두 점을 이은 선분"], ["세로 선분", "왼쪽 줄에서 두 점을 이은 선분"]]
    },
    concept: {
      sections: [
        { h: "A", t: "직사각형 하나를 정하는 방법", items: ["직사각형 하나는 가로 선 {a}개와 세로 선 2개를 골라야 정해져요.", "세로 선 두 개를 고르면 가로 길이가 정해지고, 가로 선 두 개를 고르면 {b}가 정해져요.", "두 가지를 따로따로 고르므로 가짓수를 {c}해요."] },
        { flow: [["가로 선분", "맨 위 줄의 선분", "(m+1)×m÷2개"], ["세로 선분", "왼쪽 줄의 선분", "(n+1)×n÷2개"], ["직사각형", "두 수를 곱해요", "가로 × 세로"]] },
        { h: "B", t: "가로 3칸 · 세로 2칸", items: [`가로로는 1칸짜리 3개, 2칸짜리 2개, 3칸짜리 1개로 모두 {d}개예요.`, "세로로는 1칸짜리 2개, 2칸짜리 1개로 모두 {e}개예요.", `직사각형은 ${segs(3)} × ${segs(2)} = {f}개예요.`] },
        { h: "C", t: "정사각형만 센다면", items: [`정사각형은 크기별로 세요. 가로 4칸, 세로 3칸으로 나눈 직사각형에서 한 변 1칸짜리는 4 × 3 = {g}개예요.`, "한 변 2칸짜리는 3 × 2 = {h}개, 한 변 3칸짜리는 2 × 1 = 2개예요.", `모두 더하면 12 + 6 + 2 = {i}개예요.`] }
      ],
      ans: { a: "2", b: "세로 길이", c: "곱", d: String(segs(3)), e: String(segs(2)), f: String(rects(3, 2)), g: String(4 * 3), h: String(3 * 2), i: String(rects(4, 3, true)) },
      chartTitle: "가로 3칸, 세로 2칸으로 나눈 직사각형의 직사각형",
      chartSvg: chart,
      chartNotes: ["가로 선분은 맨 위 줄에서, 세로 선분은 왼쪽 줄에서 세어요.", "선분 하나를 고르면 직사각형의 한 방향 길이와 자리가 정해져요.", "두 수를 곱하면 모든 직사각형이 한 번씩만 세어져요."],
      table: { head: ["모양", "가로 선분", "세로 선분", "직사각형"], rows: table },
      plusH: "더 알아보기 · 정사각형도 직사각형이에요",
      plusT: `정사각형도 직사각형이에요. 그래서 가로 4칸, 세로 3칸 직사각형에서 정사각형 ${rects(4, 3, true)}개는 직사각형 ${rects(4, 3)}개 안에 모두 들어 있어요. 정사각형이 아닌 직사각형은 ${rects(4, 3)} − ${rects(4, 3, true)} = ${rects(4, 3) - rects(4, 3, true)}개예요.`,
      sideNote: ["곱셈으로 줄이기", "하나씩 그려 세면 빠뜨려요. 가로와 세로를 따로 센 뒤 곱하면 칸이 많아도 금방 세요."]
    },
    keys: [["가로 선분 6개 · 세로 선분 3개", "가로 3 + 2 + 1 = 6, 세로 2 + 1 = 3"], ["60개", "가로 선분 10개 × 세로 선분 6개 = 60"], ["26개", "한 변 1칸 15개, 2칸 8개, 3칸 3개 → 15 + 8 + 3 = 26"], ["756개", "가로 선분 36개 × 세로 선분 21개 = 756"]],
    practice: [
      { ask: "가로 3칸, 세로 2칸으로 나눈 직사각형예요. 맨 위 줄의 점을 이어 보며 가로 선분이 몇 개인지 세고, 왼쪽 줄에서 세로 선분도 세어요.", svg: pr1, ans: "가로 선분 · 세로 선분" },
      { ask: "가로 4칸, 세로 3칸으로 나눈 직사각형예요. 가로 선분의 수와 세로 선분의 수를 구한 뒤 곱해서 직사각형의 수를 써요.", svg: pr2, ans: "직사각형의 개수" },
      { ask: "가로 5칸, 세로 3칸으로 나눈 직사각형에서 정사각형만 세어요. 한 변이 1칸, 2칸, 3칸인 것의 수를 쓰고 모두 더해요. 색칠한 것은 한 변이 2칸인 정사각형이에요.", svg: pr3, ans: "정사각형의 개수" },
      { ask: "가로 8칸, 세로 6칸으로 나눈 직사각형예요. 하나씩 그려 세지 말고 곱셈으로 직사각형의 수를 구해요.", svg: pr4, ans: "직사각형의 개수" }
    ]
  }
};
