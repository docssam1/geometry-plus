// count:8 특정 칸이 들어간 도형의 개수 — 왼쪽·오른쪽·위·아래로 넓히는 가짓수의 곱
// 별 칸을 포함하는 직사각형을 하나씩 세어 곱셈으로 구한 값과 같은지 단언한다.
const INK = "#1b1815", BLUE = "#2a5ab0", ORANGE = "#f08a24", TEAL = "#14a08c", VIOLET = "#7b52c9", STAR = "#f5c342";
const FONT = "GP Sans, Pretendard, sans-serif";
const t = (x, y, s, c = INK, size = 15, w = 600, a = "middle", halo = false) => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="${a}" font-family="${FONT}"${halo ? ' stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round"' : ""}>${s}</text>`;
const ln = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

// 가로 m칸, 세로 n칸 격자에서 (c, r)번째 칸(1부터)을 포함하는 직사각형을 하나씩 센다
function withCell(m, n, c, r) {
  let k = 0;
  for (let x = 1; x <= m; x++) for (let y = 1; y <= n; y++) for (let w = 1; x + w - 1 <= m; w++) for (let h = 1; y + h - 1 <= n; h++)
    if (x <= c && c <= x + w - 1 && y <= r && r <= y + h - 1) k++;
  return k;
}
const all = (m, n) => { let k = 0; for (let x = 1; x <= m; x++) for (let y = 1; y <= n; y++) for (let w = 1; x + w - 1 <= m; w++) for (let h = 1; y + h - 1 <= n; h++) k++; return k; };
// 방향별 가짓수: 그대로 두는 것 하나 + 넓힐 수 있는 칸 수
const way = (m, n, c, r) => ({ left: c, right: m - c + 1, up: r, down: n - r + 1 });
const prod = (m, n, c, r) => { const w = way(m, n, c, r); return (w.left * w.right) * (w.up * w.down); };
const must = (ok, msg) => { if (!ok) throw new Error("count:8 " + msg); };
must(withCell(4, 3, 2, 2) === 24 && prod(4, 3, 2, 2) === 24, "4×3 격자 (2,2)");
const w422 = way(4, 3, 2, 2);
must(w422.left === 2 && w422.right === 3 && w422.up === 2 && w422.down === 2, "가짓수 2·3·2·2");
must(withCell(4, 3, 1, 1) === 12 && prod(4, 3, 1, 1) === 12, "모서리 칸");
must(withCell(3, 2, 2, 1) === 8 && prod(3, 2, 2, 1) === 8, "3×2 연습");
must(withCell(5, 3, 3, 2) === 36 && prod(5, 3, 3, 2) === 36, "5×3 연습");
must(withCell(4, 4, 1, 4) === 16 && prod(4, 4, 1, 4) === 16, "4×4 모서리");
must(withCell(3, 3, 2, 2) === 16 && all(3, 3) === 36 && all(3, 3) - withCell(3, 3, 2, 2) === 20, "3×3 한가운데");
must(all(4, 3) === 60 && all(4, 3) - 24 === 36, "4×3 전체 60");
for (let c = 1; c <= 4; c++) for (let r = 1; r <= 3; r++) must(withCell(4, 3, c, r) === prod(4, 3, c, r), "모든 칸에서 곱과 같다");
must(Math.max(...[1, 2, 3, 4].flatMap((c) => [1, 2, 3].map((r) => prod(4, 3, c, r)))) === 24, "한가운데에 가까울수록 많다");

// ── 그림 ──
const star = (cx, cy, R = 12) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.45 : R; p.push(`${Math.round((cx + r * Math.cos(a)) * 10) / 10},${Math.round((cy + r * Math.sin(a)) * 10) / 10}`); } return `<polygon points="${p.join(" ")}" fill="${STAR}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`; };
function grid(m, n, x0, y0, u, { w = 2, fill = null, at = null, R = null } = {}) {
  let o = "";
  (fill || []).forEach((f) => { o += `<rect x="${x0 + (f.c - 1) * u}" y="${y0 + (f.r - 1) * u}" width="${f.w * u}" height="${f.h * u}" fill="${f.color}" fill-opacity="${f.op || 0.22}"/>`; });
  for (let i = 0; i <= m; i++) o += ln(x0 + i * u, y0, x0 + i * u, y0 + n * u, INK, w);
  for (let j = 0; j <= n; j++) o += ln(x0, y0 + j * u, x0 + m * u, y0 + j * u, INK, w);
  if (at) o += star(x0 + (at[0] - 0.5) * u, y0 + (at[1] - 0.5) * u, R || u * 0.33);
  return o;
}
const arrow = (x1, y1, x2, y2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 9; return ln(x1, y1, x2, y2, c, 3.2) + `<path d="M${x2 - h * Math.cos(a - 0.5)} ${y2 - h * Math.sin(a - 0.5)}L${x2} ${y2}L${x2 - h * Math.cos(a + 0.5)} ${y2 - h * Math.sin(a + 0.5)}" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`; };

// 표지: 4×3 격자, 별은 가로 2번째·세로 2번째, 네 방향 화살표와 가짓수
const hero = (() => {
  const u = 64, x0 = 82, y0 = 26;
  const cx = x0 + 1.5 * u, cy = y0 + 1.5 * u;
  return `<svg viewBox="0 0 420 300" role="img" aria-label="별 칸에서 네 방향으로 넓히는 그림">
  ${grid(4, 3, x0, y0, u, { w: 2.6, at: [2, 2], R: 22, fill: [{ c: 1, r: 1, w: 3, h: 2, color: TEAL, op: 0.2 }] })}
  ${arrow(cx - 26, cy, cx - u + 4, cy, ORANGE)}${t(x0 + u / 2, cy - 12, `왼 ${w422.left}`, ORANGE, 19, 800, "middle", true)}
  ${arrow(cx + 26, cy, cx + 2 * u - 6, cy, BLUE)}${t(cx + u * 1.15, cy - 12, `오른 ${w422.right}`, BLUE, 19, 800, "middle", true)}
  ${arrow(cx, cy - 26, cx, y0 + 8, VIOLET)}${t(cx + 28, y0 + 22, `위 ${w422.up}`, VIOLET, 19, 800, "start", true)}
  ${arrow(cx, cy + 26, cx, y0 + 3 * u - 8, "#c2452d")}${t(cx + 28, y0 + 3 * u - 16, `아래 ${w422.down}`, "#c2452d", 19, 800, "start", true)}
  ${t(210, 268, `(${w422.left} × ${w422.right}) × (${w422.up} × ${w422.down}) = ${prod(4, 3, 2, 2)}개`, INK, 24, 800)}
</svg>`;
})();

// 개념 그림: 4×3 격자와 별을 포함하는 직사각형 하나, 방향별 곱
const chart = (() => {
  const u = 38, x0 = 44, y0 = 14;
  return `<svg viewBox="0 0 240 210" role="img" aria-label="별을 포함하는 직사각형의 한 가지">
  ${grid(4, 3, x0, y0, u, { w: 1.7, at: [2, 2], R: 13, fill: [{ c: 1, r: 2, w: 3, h: 2, color: TEAL, op: 0.28 }] })}
  ${t(120, 146, `왼 ${w422.left} × 오른 ${w422.right} = ${w422.left * w422.right}`, ORANGE, 13, 700)}${t(120, 166, `위 ${w422.up} × 아래 ${w422.down} = ${w422.up * w422.down}`, BLUE, 13, 700)}${t(120, 190, `${w422.left * w422.right} × ${w422.up * w422.down} = ${prod(4, 3, 2, 2)}개`, INK, 15, 800)}
</svg>`;
})();

// 써 보기
const pr1 = (() => { const u = 50, x0 = 75, y0 = 24; return grid(3, 2, x0, y0, u, { w: 2, at: [2, 1], R: 17 }) + t(150, 150, "별 칸을 포함하는 직사각형을 모두 찾아요", INK, 13, 500); })();
const pr2 = (() => { const u = 34, x0 = 65, y0 = 10; return grid(5, 3, x0, y0, u, { w: 2, at: [3, 2], R: 12 }) + t(150, 138, "왼 (     ) 오른 (     ) 위 (     ) 아래 (     )", INK, 13, 600) + t(150, 160, "(     ) × (     ) × (     ) × (     )", INK, 13, 600); })();
const pr3 = (() => { const u = 34, x0 = 82, y0 = 10; return grid(4, 4, x0, y0, u, { w: 2, at: [1, 4], R: 12 }) + t(150, 160, "별이 맨 왼쪽 아래 칸일 때예요", INK, 13, 500); })();
const pr4 = (() => { const u = 38, x0 = 93, y0 = 8; return grid(3, 3, x0, y0, u, { w: 2, at: [2, 2], R: 14 }) + t(150, 142, "별을 포함하는 것 (     )개", INK, 13, 600) + t(150, 162, "포함하지 않는 것 (     )개", INK, 13, 600); })();
const R = (m, n, c, r) => prod(m, n, c, r);

export default {
  note: null,
  extra: {
    conceptOnly: true,
    title: "특정 칸이 들어간 도형의 개수",
    goal: "별이 있는 칸을 꼭 포함하는 직사각형을, 네 방향으로 넓히는 가짓수의 곱으로 구해요.",
    cover: {
      figTitle: "별 칸에서 네 방향으로 넓혀 봐요",
      figSub: "별이 있는 칸을 꼭 포함하는 직사각형은 왼쪽·오른쪽·위·아래로 얼마나 넓히는지로 정해져요.",
      heroSvg: hero,
      drop: "칸",
      lead: "으로 나눈 직사각형 안의 직사각형 중에는 별이 있는 칸을 지나가는 것도 있고 지나가지 않는 것도 있어요. 이 중 별 칸을 꼭 포함하는 것만 세 보려고 해요.",
      body: "직사각형 전체를 하나씩 살펴보면 너무 많아요. 대신 별 칸에서 시작해 네 방향으로 얼마나 넓히는지를 생각해요. 방향마다 가짓수를 구해서 곱하면 별 칸을 포함하는 직사각형의 수가 나와요.",
      pre: ["가로로 한 줄, 3칸에서 가운데 칸에 별이 있어요. 별 칸을 포함하는 직사각형은 몇 개일까요?", "별 칸에서 왼쪽으로 넓힐 수 있는 방법은 몇 가지일까요? 넓히지 않는 것도 세어요."],
      chips: ["별 칸", "왼쪽으로", "오른쪽으로", "위로", "아래로", "그대로 두기", "가짓수의 곱", "전체에서 빼기"],
      noteQ: "별 칸을 포함하는 직사각형은 무엇으로 정해질까요?",
      terms: [["가짓수", "고를 수 있는 방법의 수"], ["넓히기", "별 칸에서 한 방향으로 칸을 더 포함하는 것"]]
    },
    concept: {
      sections: [
        { h: "A", t: "네 방향으로 넓히기", items: ["별 칸을 포함하는 직사각형은 왼쪽·오른쪽·위·아래로 얼마나 넓히는지로 정해져요. 방향은 모두 {a}가지예요.", "넓히지 않고 그대로 두는 것도 가짓수에 {b}요.", "방향마다 가짓수를 구한 다음 모두 {c}해요."] },
        { flow: [["왼쪽 · 오른쪽", "가로 길이가 정해져요", "왼 가짓수 × 오른 가짓수"], ["위 · 아래", "세로 길이가 정해져요", "위 가짓수 × 아래 가짓수"], ["두 가지를 곱해요", "모두 몇 개인지", "가로 × 세로"]] },
        { h: "B", t: "가로 4칸 중 2번째, 세로 3칸 중 2번째", items: [`왼쪽으로는 그대로이거나 1칸이라 {d}가지, 오른쪽으로는 그대로, 1칸, 2칸이라 ${w422.right}가지예요.`, `위로는 {e}가지, 아래로는 ${w422.down}가지예요.`, `(${w422.left} × ${w422.right}) × (${w422.up} × ${w422.down}) = ${w422.left * w422.right} × ${w422.up * w422.down} = {f}개예요.`] },
        { h: "C", t: "별이 모서리 칸일 때", items: [`별이 맨 왼쪽 위 칸이면 왼쪽으로는 넓힐 곳이 없어서 {g}가지, 위로도 1가지예요.`, `오른쪽으로는 4가지, 아래로는 3가지이므로 (1 × 4) × (1 × 3) = {h}개예요.`, `가운데에 가까운 칸일수록 직사각형이 {i}요.`] }
      ],
      ans: { a: "4", b: "넣어", c: "곱", d: String(w422.left), e: String(w422.up), f: String(prod(4, 3, 2, 2)), g: "1", h: String(prod(4, 3, 1, 1)), i: "많아" },
      chartTitle: "별 칸을 포함하는 직사각형",
      chartSvg: chart,
      chartNotes: ["별 칸은 늘 직사각형 안에 있어요. 그래서 넓힐 수 있는 칸 수만 세요.", "왼쪽 가짓수는 별 칸 앞의 칸 수에 1을 더한 수예요.", "오른쪽·위·아래도 같은 방법으로 구해요."],
      table: { head: ["방향", "넓힐 수 있는 칸", "가짓수"], rows: [["왼쪽", "0칸, 1칸", `${w422.left}가지`], ["오른쪽", "0칸, 1칸, 2칸", `${w422.right}가지`], ["위쪽 · 아래쪽", "0칸, 1칸", `각 ${w422.up}가지`]] },
      plusH: "더 알아보기 · 전체에서 빼서 구하기",
      plusT: `가로 4칸, 세로 3칸 직사각형의 직사각형은 모두 ${all(4, 3)}개예요. 별 칸을 포함하는 것이 ${prod(4, 3, 2, 2)}개이니, 포함하지 않는 것은 ${all(4, 3)} − ${prod(4, 3, 2, 2)} = ${all(4, 3) - prod(4, 3, 2, 2)}개예요.`,
      sideNote: ["빼서 구하기", "별 칸을 포함하지 않는 것은 직접 세기 어려워요. 전체에서 포함하는 것을 빼면 쉬워요."]
    },
    keys: [["8개", "왼 2 × 오른 2 × 위 1 × 아래 2 = 8"], ["36개", "왼 3 × 오른 3 × 위 2 × 아래 2 = 36"], ["16개", "왼 1 × 오른 4 × 위 4 × 아래 1 = 16"], ["포함 16개 · 포함하지 않음 20개", "포함하는 것 2 × 2 × 2 × 2 = 16, 전체 6 × 6 = 36에서 빼면 36 − 16 = 20"]],
    practice: [
      { ask: "가로 3칸, 세로 2칸으로 나눈 직사각형예요. 별 칸을 포함하는 직사각형을 모두 찾아 색연필로 그리며 세어요.", svg: pr1, ans: "직사각형의 개수" },
      { ask: "가로 5칸, 세로 3칸으로 나눈 직사각형예요. 방향마다 가짓수를 쓰고 곱해서 별 칸을 포함하는 직사각형의 수를 구해요.", svg: pr2, ans: "직사각형의 개수" },
      { ask: "가로 4칸, 세로 4칸으로 나눈 직사각형예요. 별이 맨 왼쪽 아래 칸일 때 별 칸을 포함하는 직사각형의 수를 구해요.", svg: pr3, ans: "직사각형의 개수" },
      { ask: "가로 3칸, 세로 3칸으로 나눈 직사각형의 한가운데에 별이 있어요. 별을 포함하는 직사각형과 포함하지 않는 직사각형은 각각 몇 개일까요?", svg: pr4, ans: "포함 · 포함하지 않음" }
    ]
  }
};
