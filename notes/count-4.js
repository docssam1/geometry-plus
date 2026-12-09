// count:4 각의 개수 — 반직선이 늘 때마다 (개념 노트: 표지·개념 정리·써 보기)
// 한 점에서 나온 반직선 n개(한쪽으로 펼쳐져 180°보다 작은 경우)로 만드는 각 = n(n−1)÷2. 개수는 코드로 세어 확인한다.
const INK = "#1b1815", BLUE = "#2a5ab0", ORANGE = "#f08a24", TEAL = "#14a08c", VIOLET = "#7b52c9", GRAY = "#9aa3b2";
const ok = (c, m) => { if (!c) throw new Error("count-4: " + m); };
const f = (n) => Math.round(n * 10) / 10;
const tri = (n) => n * (n - 1) / 2;
const t = (x, y, s, c = INK, size = 15, w = 600, a = "middle") => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="${a}" font-family="GP Sans, Pretendard, sans-serif">${s}</text>`;
const dot = (x, y, c = INK, r = 4) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}"/>`;
const SPAN = [BLUE, ORANGE, TEAL, VIOLET, "#d94f70"];
const P = (o, r, a) => [o[0] + r * Math.cos(a * Math.PI / 180), o[1] - r * Math.sin(a * Math.PI / 180)];   // a는 위쪽이 +인 각도
const ray = (o, a, L, c = INK, w = 2.2) => { const e = P(o, L, a), p = [-Math.sin(a * Math.PI / 180), -Math.cos(a * Math.PI / 180)], d = [Math.cos(a * Math.PI / 180), -Math.sin(a * Math.PI / 180)];
  return `<line x1="${o[0]}" y1="${o[1]}" x2="${f(e[0])}" y2="${f(e[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${f(e[0] - d[0] * 9 + p[0] * 5)} ${f(e[1] - d[1] * 9 + p[1] * 5)}L${f(e[0])} ${f(e[1])}L${f(e[0] - d[0] * 9 - p[0] * 5)} ${f(e[1] - d[1] * 9 - p[1] * 5)}" fill="none" stroke="${c}" stroke-width="${w * 0.8}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const arc = (o, r, a0, a1, c, w = 2) => { const s = P(o, r, a0), e = P(o, r, a1); return `<path d="M${f(s[0])} ${f(s[1])}A${r} ${r} 0 0 0 ${f(e[0])} ${f(e[1])}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
// 반직선 사이 각을 모두 센다 (처음~끝이 180° 안일 때)
const angleCount = (angs) => { ok(Math.max(...angs) - Math.min(...angs) < 180, "180° 안에 펼쳐져야 해요"); let n = 0; for (let i = 0; i < angs.length; i++) for (let j = i + 1; j < angs.length; j++) n++; return n; };

// 표지: 반직선 2·3·4개 — 호의 반지름은 칸 수가 클수록 크게
const hero = `<svg viewBox="0 0 420 300" role="img" aria-label="반직선이 2개, 3개, 4개이면 각은 1개, 3개, 6개">${[2, 3, 4].map((n, i) => {
  const o = [26 + i * 140, 180], angs = Array.from({ length: n }, (_, k) => 15 + k * 32), cnt = angleCount(angs);
  ok(cnt === tri(n), "표지 각 수");
  let s = `<rect x="${10 + i * 140}" y="38" width="120" height="158" rx="10" fill="#fbfaf6" stroke="#e3dccb"/>`;
  angs.forEach((a) => (s += ray(o, a, 92)));
  const used = {};
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const sp = b - a, idx = used[sp] = (used[sp] || 0) + 1; s += arc(o, 13 + sp * 11 + (idx - 1) * 5, angs[a], angs[b], SPAN[sp - 1], 2); }
  s += dot(o[0], o[1], INK, 4);
  return s + t(70 + i * 140, 232, `반직선 ${n}개`, INK, 16) + t(70 + i * 140, 258, `각 ${cnt}개`, ORANGE, 17, 800);
}).join("")}</svg>`;

// 개념 그림: 작은 각 3칸 → 1칸짜리 3개, 2칸짜리 2개, 3칸짜리 1개
const X0 = 26, W = 50;
let cd = [0, 1, 2, 3].map((k) => `<line x1="${X0 + k * W}" y1="28" x2="${X0 + k * W}" y2="170" stroke="#e3dccb" stroke-width="1" stroke-dasharray="3 3"/>${t(X0 + k * W, 20, ["ㄴ", "ㄷ", "ㄹ", "ㅁ"][k], INK, 13, 700)}`).join("");
const bar = (a, b, y, c) => `<rect x="${X0 + a * W + 2}" y="${y}" width="${(b - a) * W - 4}" height="13" rx="3" fill="${c}"/>`;
let y = 40, total = 0;
for (let sp = 1; sp <= 3; sp++) {
  for (let a = 0; a + sp <= 3; a++) { cd += bar(a, a + sp, y + (sp === 2 ? a * 17 : 0), SPAN[sp - 1]); total++; }
  cd += t(X0 + 3 * W + 14, y + (sp === 2 ? 22 : 11), `${sp}칸 ${4 - sp}개`, SPAN[sp - 1], 12, 800, "start");
  y += sp === 2 ? 56 : 40;
}
ok(total === tri(4), "개념 그림 각 수");
const chart = `<svg viewBox="0 0 240 210" role="img" aria-label="반직선 4개에서 1칸짜리 각 3개, 2칸짜리 각 2개, 3칸짜리 각 1개">${cd}${t(120, 204, "칸 하나 = 이웃한 반직선 사이의 작은 각", INK, 11.5, 500)}</svg>`;

// 표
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
// 써 보기 1: 한 점 ㄱ에서 나온 반직선 4개
const O = [40, 145], A1 = [10, 38, 66, 94];
ok(angleCount(A1) === 6, "써 보기 1");
const lab = (a, nm) => { const p = P(O, 122, a); return t(f(p[0]), f(p[1]) + 5, nm, INK, 16, 600); };
const p1 = A1.map((a) => ray(O, a, 108)).join("") + dot(O[0], O[1]) + t(O[0] - 12, O[1] + 18, "ㄱ", INK, 16, 600) + A1.map((a, k) => lab(a, ["ㄴ", "ㄷ", "ㄹ", "ㅁ"][k])).join("");
// 써 보기 2
const p2 = table([["반직선의 개수", "2개", "3개", "4개", "5개", "6개"], ["각의 개수", "1개", "3개", "6개", "□", "□"]], 82, 42, 50, 40).replace("□", "□");
// 써 보기 3: 반직선 3개에 하나 더
const A3 = [14, 50, 86];
ok(angleCount(A3) === 3 && angleCount([...A3, 122]) === 6, "써 보기 3");
const p3 = A3.map((a) => ray(O, a, 108)).join("") + dot(O[0], O[1]) + t(O[0] - 12, O[1] + 18, "ㄱ", INK, 16, 600);
// 써 보기 4: 8개 → 7+6+…+1
let p4 = t(150, 36, "반직선 8개", INK, 15, 700);
for (let k = 0; k < 7; k++) p4 += t(30 + k * 40, 78, `${7 - k}`, SPAN[k % 5], 18, 800) + (k < 6 ? t(50 + k * 40, 78, "+", GRAY, 14, 500) : "");
p4 += t(150, 114, "처음 반직선에서 나가는 각 7개, 그다음 6개 …", INK, 11.5, 500) + t(150, 146, "7 + 6 + 5 + 4 + 3 + 2 + 1 = □", INK, 14, 600);

export default {
  note: null,
  extra: {
    conceptOnly: true,
    title: "각의 개수",
    goal: "한 점에서 나온 반직선이 늘 때마다 각이 몇 개씩 늘어나는지 찾아, 각의 개수를 식으로 구해요.",
    cover: {
      figTitle: "반직선이 늘 때마다 각도 늘어요",
      figSub: "반직선 2개는 각 1개, 3개는 3개, 4개는 6개예요. 반직선 하나가 늘 때 각은 몇 개 늘까요?",
      heroSvg: hero,
      drop: "반",
      lead: "직선을 하나 더 그으면 새 반직선은 먼저 있던 반직선마다 각을 하나씩 만들어요. 그래서 각이 1개, 2개, 3개 … 차례로 늘어나요.",
      body: "한 점에서 나온 반직선이 한쪽으로 펼쳐져 있으면 각은 모두 180°보다 작아요. 이때 만들 수 있는 각을 빠뜨리지 않고 세는 방법을 알아봐요.",
      pre: ["한 점에서 반직선 3개를 그으면 각이 몇 개 보일까요? 작은 각 두 개를 합친 큰 각도 세어 봐요.", "반직선을 하나 더 그으면 새로 생기는 각은 몇 개일까요?"],
      chips: ["반직선", "각", "작은 각", "큰 각", "1칸·2칸·3칸", "새 반직선", "묶어 세기", "180°보다 작은 각"],
      noteQ: "반직선이 늘 때 각의 개수는 왜 선분의 개수와 같은 규칙으로 늘어날까요?",
      terms: [["각", "한 점에서 시작하는 두 반직선이 만든 도형"], ["꼭짓점", "각을 이루는 두 반직선이 시작하는 점"]]
    },
    concept: {
      sections: [
        { h: "A", t: "반직선이 하나 늘 때", items: ["반직선 2개가 만든 각은 {a}개예요. 반직선이 3개이면 이웃한 각 2개와 둘을 합친 각 1개로 {b}개예요.", "반직선을 하나 더 그으면 새 반직선은 먼저 있던 반직선 {c}개와 각을 하나씩 만들어서 각이 3개 늘어요."] },
        { flow: [["반직선 2개", "각 1개", "처음 1개"], ["반직선 3개", "각 3개", "+2"], ["반직선 4개", "각 6개", "+3"]] },
        { h: "B", t: "칸으로 세기", items: ["반직선 4개는 작은 각이 3칸이에요. 1칸짜리 3개, 2칸짜리 {d}개, 3칸짜리 {e}개이니까 모두 6개예요.", "반직선이 5개이면 작은 각이 4칸이고 4 + 3 + 2 + 1 = {f}(개)예요.", "반직선이 7개이면 7 × {g} ÷ 2 = 21(개)예요."] },
        { h: "C", t: "이 식을 쓸 수 있을 때", items: ["반직선이 펼쳐진 처음과 끝 사이가 {h}°보다 작아야 해요.", "각의 꼭짓점이 모두 {i}이어야 해요."] }
      ],
      ans: { a: "1", b: "3", c: "3", d: "2", e: "1", f: "10", g: "6", h: "180", i: "같은 점" },
      chartTitle: "작은 각의 칸 수로 세어요",
      chartSvg: chart,
      chartNotes: ["가로로 이어진 칸 수가 같은 것끼리 세요.", "1칸 3개, 2칸 2개, 3칸 1개예요.", "모두 더하면 3 + 2 + 1 = 6(개)예요."],
      table: { head: ["반직선의 개수", "각의 개수", "식"], rows: [["3개", "3개", "3 × 2 ÷ 2"], ["4개", "6개", "4 × 3 ÷ 2"], ["5개", "10개", "5 × 4 ÷ 2"]] },
      plusH: "더 알아보기 · 각이 45개이면",
      plusT: "각이 45개라면 반직선은 몇 개일까요? 10 × 9 ÷ 2 = 45이니까 반직선은 10개예요. 거꾸로 따라가며 알아낼 수 있어요.",
      sideNote: ["선분과 같은 규칙", "점 5개를 둘씩 이은 선분의 수와 반직선 5개가 만드는 각의 수는 모두 5 × 4 ÷ 2예요. 둘 다 서로 다른 둘을 짝짓는 것이기 때문이에요."]
    },
    keys: [["6개", "3 + 2 + 1 = 6"], ["10개, 15개", "4 + 3 + 2 + 1 = 10, 5 + 4 + 3 + 2 + 1 = 15"], ["3개", "새 반직선이 앞의 반직선 3개와 각을 하나씩 만들어 3개 늘어요."], ["28개", "7 + 6 + 5 + 4 + 3 + 2 + 1 = 28"]],
    practice: [
      { ask: "한 점 ㄱ에서 나온 반직선 4개가 있어요. 각이 모두 몇 개인지 세고, 이름을 쓰며 찾아봐요.", svg: p1, ans: "각의 개수" },
      { ask: "반직선의 개수에 따라 각이 몇 개인지 표의 빈칸을 채워요.", svg: p2, ans: "6개일 때 각" },
      { ask: "반직선 3개가 있어요. 반직선을 한 개 더 그으면 각이 몇 개 늘어날까요?", svg: p3, ans: "늘어난 각의 개수" },
      { ask: "반직선이 8개이면 각이 모두 몇 개일까요? 더하는 식으로 구해요.", svg: p4, ans: "각의 개수" }
    ]
  }
};
