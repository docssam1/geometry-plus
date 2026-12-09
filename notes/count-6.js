// count:6 삼각형의 개수 ② — 삼각형 격자에서 △와 ▽를 크기별로
// 격자의 모든 점에서 정삼각형을 하나씩 찾아 세고, 글에 쓴 수와 맞는지 단언한다.
const INK = "#1b1815", BLUE = "#2a5ab0", ORANGE = "#f08a24", TEAL = "#14a08c", VIOLET = "#7b52c9", STAR = "#f5c342";
const FONT = "GP Sans, Pretendard, sans-serif";
const t = (x, y, s, c = INK, size = 15, w = 600, a = "middle") => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="${a}" font-family="${FONT}">${s}</text>`;
const f1 = (n) => Math.round(n * 10) / 10;
const H3 = Math.sqrt(3) / 2;

// 점 (i,j): i + j ≤ n, 오른쪽으로 i칸, 비스듬히 위로 j칸. 실제 좌표 (i + j/2, j·√3/2)
// 세 점이 정삼각형이고 세 변이 모두 격자선 위에 있으면 하나로 센다. 위로 뾰족하면 △, 아래로 뾰족하면 ▽.
function tris(n) {
  const P = [];
  for (let i = 0; i <= n; i++) for (let j = 0; i + j <= n; j++) P.push([i, j]);
  const xy = ([i, j]) => [i + j / 2, j * H3];
  const dirs = [[1, 0], [0, 1], [-1, 1]];                       // 격자선의 방향(긴 쪽 부호는 따로 보지 않는다)
  const onGrid = (a, b) => { const d = [b[0] - a[0], b[1] - a[1]]; return dirs.some(([u, v]) => (d[0] * v - d[1] * u === 0) && (d[0] * u + d[1] * v !== 0)); };
  const out = [];
  for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) for (let c = b + 1; c < P.length; c++) {
    const [A, B, C] = [P[a], P[b], P[c]], [p, q, r] = [xy(A), xy(B), xy(C)];
    const d = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]);
    const s = d(p, q);
    if (s < 0.99 || Math.abs(d(q, r) - s) > 1e-9 || Math.abs(d(p, r) - s) > 1e-9) continue;
    if (!(onGrid(A, B) && onGrid(B, C) && onGrid(A, C))) continue;
    const ys = [p[1], q[1], r[1]], lo = Math.min(...ys);
    const up = ys.filter((y) => Math.abs(y - lo) < 1e-9).length === 2;        // 아래쪽에 가로 변이 있으면 △
    out.push({ pts: [A, B, C], size: Math.round(s), up });
  }
  return out;
}
const tally = (n) => { const r = {}; tris(n).forEach((x) => { r[x.size] = r[x.size] || { up: 0, down: 0 }; r[x.size][x.up ? "up" : "down"]++; }); return r; };
const must = (ok, msg) => { if (!ok) throw new Error("count:6 " + msg); };
const total = (n) => tris(n).length;
must(total(2) === 5 && total(3) === 13 && total(4) === 27, "격자 2·3·4칸은 5·13·27개");
const T2 = tally(2), T3 = tally(3), T4 = tally(4), T5 = tally(5);
must(T3[1].up === 6 && T3[1].down === 3 && T3[2].up === 3 && !(T3[2].down) && T3[3].up === 1, "3칸 크기별");
must(T4[1].up === 10 && T4[1].down === 6 && T4[2].up === 6 && T4[2].down === 1 && T4[3].up === 3 && !T4[3].down && T4[4].up === 1, "4칸 크기별");
must(T2[1].up === 3 && T2[1].down === 1 && T2[2].up === 1, "2칸 크기별");
must(16 === 4 * 4 && T4[1].up + T4[1].down === 16, "작은 삼각형은 n×n개");
const sumUp = (T) => Object.values(T).reduce((a, x) => a + x.up, 0), sumDown = (T) => Object.values(T).reduce((a, x) => a + (x.down || 0), 0);
must(sumUp(T3) === 10 && sumDown(T3) === 3 && sumUp(T4) === 20 && sumDown(T4) === 7 && sumUp(T2) === 4 && sumDown(T2) === 1, "△ ▽ 합");
const N5 = total(5);
must(N5 === 48 && T5[2].down === 3, "5칸");

// ── 그림 ──
// 격자: 왼쪽 아래 (ox, oy), 한 칸 길이 u
const xyOf = (ox, oy, u) => ([i, j]) => [f1(ox + (i + j / 2) * u), f1(oy - j * H3 * u)];
const poly = (pts, fill, op, stroke = "none", sw = 0) => `<polygon points="${pts.map((p) => p.join(",")).join(" ")}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
function lattice(n, ox, oy, u, { shade = false, w = 1.8, color = INK } = {}) {
  const X = xyOf(ox, oy, u), o = [];
  if (shade) tris(n).filter((x) => x.size === 1).forEach((x) => o.push(poly(x.pts.map(X), x.up ? BLUE : ORANGE, x.up ? 0.22 : 0.3)));
  const L = (a, b) => { const [p, q] = [X(a), X(b)]; o.push(`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`); };
  for (let k = 0; k <= n; k++) { L([0, k], [n - k, k]); L([k, 0], [k, n - k]); L([k, 0], [0, k]); }
  return o.join("");
}
const tcenter = (X, x) => { const q = x.pts.map(X); return [(q[0][0] + q[1][0] + q[2][0]) / 3, (q[0][1] + q[1][1] + q[2][1]) / 3]; };

// 표지: 2칸 격자 — 작은 △ 파랑, 작은 ▽ 주황, 큰 △ 보라 테두리
const hero = (() => {
  const u = 110, ox = 30, oy = 235, X = xyOf(ox, oy, u);
  const big = tris(2).find((x) => x.size === 2);
  const rows = [["1개짜리", `△ ${T2[1].up}개 · ▽ ${T2[1].down}개`], ["4개짜리", `△ ${T2[2].up}개`]];
  return `<svg viewBox="0 0 420 300" role="img" aria-label="한 변이 2칸인 큰 삼각형">
  ${lattice(2, ox, oy, u, { shade: true, w: 2.6 })}${poly(big.pts.map(X), "none", 0, VIOLET, 5)}
  ${t(290, 120, "1개짜리", BLUE, 20, 700, "start")}${t(290, 148, `△ ${T2[1].up}개 ▽ ${T2[1].down}개`, INK, 19, 600, "start")}
  ${t(290, 190, "4개짜리", VIOLET, 20, 700, "start")}${t(290, 218, `△ ${T2[2].up}개`, INK, 20, 600, "start")}
  ${t(290, 262, `모두 ${total(2)}개`, INK, 24, 800, "start")}
</svg>`;
})();

// 개념 그림: 3칸 격자(작은 것만 색) + 크기별 개수
const chart = (() => {
  const u = 40, ox = 60, oy = 122, X = xyOf(ox, oy, u);
  const rows = [1, 2, 3].map((s, i) => t(120, 152 + i * 19, `${s * s}개짜리  △ ${T3[s].up}개${T3[s].down ? ` ▽ ${T3[s].down}개` : " ▽ 0개"}`, INK, 13, 600));
  return `<svg viewBox="0 0 240 210" role="img" aria-label="한 변이 3칸인 큰 삼각형">
  ${lattice(3, ox, oy, u, { shade: true, w: 1.6 })}${rows.join("")}
</svg>`;
})();

// 써 보기
const pr1 = lattice(2, 70, 150, 80, { w: 2 });
const pr2 = (() => {
  const g = lattice(3, 14, 150, 52, { w: 1.8 });
  const head = [["크기", 190, 20], ["△", 238, 20], ["▽", 275, 20]];
  let tb = "";
  for (let r = 0; r < 4; r++) {
    const y = 28 + r * 28;
    [[178, 50], [228, 38], [266, 28]].forEach(([x, w], k) => { if (r === 0) { tb += `<rect x="${x}" y="${y - 6}" width="${w}" height="26" fill="#f4f1ea" stroke="${INK}" stroke-width="1.2"/>${t(x + w / 2, y + 12, ["한 변", "△", "▽"][k], INK, 12, 700)}`; } else tb += `<rect x="${x}" y="${y - 6}" width="${w}" height="26" fill="none" stroke="${INK}" stroke-width="1.2"/>`; });
    if (r) tb += t(203, y + 12, `${r * r}개짜리`, INK, 12, 600);
  }
  return g + tb;
})();
const pr3 = lattice(4, 70, 156, 40, { w: 1.8 });
const pr4 = (() => {
  const g = lattice(5, 14, 156, 32, { w: 1.5 });
  const rows = [2, 3, 4].map((n, i) => t(205, 40 + i * 28, `${n}칸 → ${total(n)}개`, INK, 15, 600, "start")).join("");
  return g + rows + t(205, 124, "5칸 → ", INK, 15, 600, "start") + `<rect x="252" y="106" width="42" height="26" fill="none" stroke="${INK}" stroke-width="1.4"/>`;
})();
const table = [2, 3, 4].map((n) => [`${n}칸`, `${sumUp(tally(n))}개`, `${sumDown(tally(n))}개`, `${total(n)}개`]);

export default {
  note: null,
  extra: {
    conceptOnly: true,
    title: "삼각형의 개수 ② — 칸으로 나눈 삼각형",
    goal: "칸으로 나눈 삼각형에서 △와 ▽를 크기별로 나누어 빠짐없이 세요.",
    cover: {
      figTitle: "크기별로, △와 ▽를 따로 세요",
      figSub: "작은 삼각형이 가득한 큰 삼각형 안에는 작은 삼각형을 모아 만든 큰 삼각형도 숨어 있어요.",
      heroSvg: hero,
      drop: "삼",
      lead: "각형을 작은 삼각형으로 나눈 그림에는 위를 보는 삼각형 △과 아래를 보는 삼각형 ▽가 함께 있어요. 크기가 같아도 둘은 거꾸로 놓여 있어서 따로 세어야 해요.",
      body: "먼저 작은 삼각형 1개짜리를 세고, 4개짜리, 9개짜리로 크기를 키워 가며 △과 ▽의 수를 구해요. 크기별로 나눠 세면 빠뜨리거나 두 번 세는 일이 없어요.",
      pre: ["한 변이 2칸인 큰 삼각형에서 가장 작은 삼각형은 모두 몇 개일까요?", "한 변이 2칸인 큰 삼각형에는 작은 삼각형 4개로 된 삼각형이 몇 개 있을까요?"],
      chips: ["칸으로 나눈 삼각형", "위를 보는 △", "아래를 보는 ▽", "1개짜리", "4개짜리", "크기별로 세기", "따로 세기", "모두 더하기"],
      noteQ: "크기가 같은 △과 ▽를 왜 따로 셀까요?",
      terms: [["칸", "선으로 나눈 작은 조각 하나"], ["한 변의 칸 수", "삼각형의 한 변이 작은 삼각형 몇 개 길이인지"]]
    },
    concept: {
      sections: [
        { h: "A", t: "크기별로 따로 세기", items: ["△과 ▽는 모양이 거꾸로라서 {a} 세요.", "4개짜리 삼각형은 작은 삼각형 {b}개를 모아 만들어요.", "크기가 클수록 들어갈 자리가 줄어서 개수가 {c}요."] },
        { flow: [["1단계", "크기를 정해요", "작은 삼각형 몇 개짜리인지"], ["2단계", "△과 ▽를 따로", "각각 개수를 세요"], ["3단계", "모두 더해요", "크기별로 합쳐요"]] },
        { h: "B", t: "한 변이 3칸인 큰 삼각형", items: [`1개짜리는 △ {d}개, ▽ ${T3[1].down}개예요.`, "4개짜리는 △ 3개, ▽ {e}개예요. 큰 ▽는 들어갈 자리가 없어요.", `9개짜리는 △ 1개뿐이에요. 모두 더하면 9 + 3 + 1 = {f}개예요.`] },
        { h: "C", t: "한 변이 4칸인 큰 삼각형", items: [`1개짜리는 △ ${T4[1].up}개, ▽ ${T4[1].down}개로 모두 {g}개예요.`, `4개짜리는 △ ${T4[2].up}개, ▽ {h}개, 9개짜리는 △ ${T4[3].up}개, 16개짜리는 △ 1개예요.`, `모두 더하면 16 + 7 + 3 + 1 = {i}개예요.`] }
      ],
      ans: { a: "따로", b: "4", c: "적어", d: String(T3[1].up), e: "0", f: String(total(3)), g: String(T4[1].up + T4[1].down), h: String(T4[2].down), i: String(total(4)) },
      chartTitle: "한 변이 3칸인 큰 삼각형 (모두 13개)",
      chartSvg: chart,
      chartNotes: ["파랑은 위를 보는 작은 삼각형, 주황은 아래를 보는 작은 삼각형이에요.", "큰 삼각형은 작은 삼각형 여러 개를 모아서 만들어요.", "한 변이 3칸이면 크기별로 9개, 3개, 1개가 있어 모두 13개예요."],
      table: { head: ["한 변", "△", "▽", "모두"], rows: table },
      plusH: "더 알아보기 · 작은 삼각형만 세면",
      plusT: `한 변이 n칸인 큰 삼각형에는 작은 삼각형이 n × n개 있어요. 한 변이 4칸이면 4 × 4 = ${4 * 4}개이고, △ ${T4[1].up}개와 ▽ ${T4[1].down}개를 더한 수와 같아요. 작은 삼각형의 수를 먼저 정하고 큰 삼각형을 더하면 편해요.`,
      sideNote: ["거꾸로 센 것도 세요", "△만 세고 끝내면 ▽를 놓쳐요. 크기마다 △과 ▽를 따로 센 다음 합쳐요."]
    },
    keys: [["5개", "1개짜리 △ 3개와 ▽ 1개, 4개짜리 △ 1개 → 3 + 1 + 1 = 5"], ["13개", "1개짜리 △ 6 · ▽ 3, 4개짜리 △ 3 · ▽ 0, 9개짜리 △ 1 → 13"], ["1개", "4개짜리 ▽는 한가운데에 한 자리만 들어가요."], ["48개", "△ 15 + 10 + 6 + 3 + 1 = 35개, ▽ 10 + 3 = 13개 → 35 + 13 = 48"]],
    practice: [
      { ask: "한 변이 2칸인 큰 삼각형예요. 작은 △ 안에는 ○, 작은 ▽ 안에는 ×를 쓰고 큰 삼각형까지 모두 몇 개인지 써요.", svg: pr1, ans: "삼각형의 개수" },
      { ask: "한 변이 3칸인 큰 삼각형예요. 크기별로 △과 ▽의 개수를 표에 써요.", svg: pr2, ans: "삼각형의 개수" },
      { ask: "한 변이 4칸인 큰 삼각형에서 4개짜리 ▽를 모두 찾아 색칠하고 몇 개인지 써요.", svg: pr3, ans: "▽의 개수" },
      { ask: "한 변이 5칸인 큰 삼각형에서 크기별로 △과 ▽를 세어 삼각형이 모두 몇 개인지 구해요. 오른쪽 수는 앞에서 센 값이에요.", svg: pr4, ans: "삼각형의 개수" }
    ]
  }
};
