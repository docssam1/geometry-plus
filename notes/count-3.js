// count:3 선의 개수 — 점을 둘씩 이으면 (개념 노트: 표지·개념 정리·써 보기)
// 점 n개를 둘씩 이은 선분 = n(n−1)÷2. 한 직선 위에 있는 점은 직선이 하나로 합쳐진다. 개수는 코드로 세어 확인한다.
const INK = "#1b1815", BLUE = "#2a5ab0", ORANGE = "#f08a24", TEAL = "#14a08c", VIOLET = "#7b52c9", GRAY = "#9aa3b2";
const ok = (c, m) => { if (!c) throw new Error("count-3: " + m); };
const f = (n) => Math.round(n * 10) / 10;
const tri = (n) => n * (n - 1) / 2;
const t = (x, y, s, c = INK, size = 15, w = 600, a = "middle") => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="${a}" font-family="GP Sans, Pretendard, sans-serif">${s}</text>`;
const dot = (x, y, c = INK, r = 4) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}"/>`;
const NAMES = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ"];
const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const pairs = (pts) => { const o = []; for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) o.push([pts[i], pts[j]]); return o; };
// 한 직선 위에 있는 점들을 하나로 묶어 센 직선의 수
function linesOf(pts) {
  const seen = new Set(); let n = 0;
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
    const on = pts.map((p, k) => (Math.abs(cross(pts[i], pts[j], p)) < 1e-6 ? k : -1)).filter((k) => k >= 0), key = on.join(",");
    if (!seen.has(key)) { seen.add(key); n++; }
  }
  return n;
}
const poly = (n, cx, cy, r) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((-90 + i * 360 / n) * Math.PI / 180), cy + r * Math.sin((-90 + i * 360 / n) * Math.PI / 180)]);
const seg = (a, b, c = INK, w = 2) => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

// 표지: 점 3·4·5개를 모두 이은 그림
const hero = `<svg viewBox="0 0 420 300" role="img" aria-label="점이 3개, 4개, 5개이면 선분은 3개, 6개, 10개">${[3, 4, 5].map((n, i) => {
  const cx = 70 + i * 140, cy = 117, P = poly(n, cx, cy, 44), S = pairs(P);
  ok(S.length === tri(n) && linesOf(P) === tri(n), `표지 ${n}`);
  return `<rect x="${10 + i * 140}" y="38" width="120" height="158" rx="10" fill="#fbfaf6" stroke="#e3dccb"/>${S.map(([a, b]) => seg(a, b, ORANGE, 2)).join("")}${P.map((p, k) => dot(p[0], p[1], INK, 4.5) + t(f(cx + (p[0] - cx) * 1.38), f(cy + (p[1] - cy) * 1.38) + 5, NAMES[k], INK, 18, 600)).join("")}${t(cx, 232, `점 ${n}개`, INK, 16)}${t(cx, 258, `선분 ${tri(n)}개`, ORANGE, 17, 800)}`;
}).join("")}</svg>`;

// 개념 그림: 점 하나에서 나가는 선분 4개
const P5 = poly(5, 120, 108, 66);
const chart = `<svg viewBox="0 0 240 210" role="img" aria-label="점 5개에서 점 ㄱ에서 나가는 선분은 4개">${pairs(P5).map(([a, b]) => ((a === P5[0] || b === P5[0]) ? "" : seg(a, b, "#cdd2dc", 1.4))).join("")}${P5.slice(1).map((p) => seg(P5[0], p, ORANGE, 3)).join("")}${P5.map((p, k) => dot(p[0], p[1], k ? INK : ORANGE, k ? 4.5 : 6)).join("")}${P5.map((p, k) => t(f(120 + (p[0] - 120) * 1.22), f(108 + (p[1] - 108) * 1.22) + 5, NAMES[k], k ? INK : ORANGE, 14, 700)).join("")}${t(120, 205, "ㄱ에서 나가는 선분 4개", ORANGE, 12.5, 700)}</svg>`;

// 표
function table(rows, w0, cw, y0, rh) {
  let o = "";
  rows.forEach((r, i) => {
    o += `<rect x="${w0 - 78}" y="${y0 + i * rh}" width="76" height="${rh}" fill="#f3efe4" stroke="${INK}" stroke-width="1"/>${t(w0 - 40, y0 + i * rh + rh / 2 + 4.5, r[0], INK, 12)}`;
    r.slice(1).forEach((v, j) => {
      const x = w0 + j * cw, blank = v === "□";
      o += `<rect x="${x}" y="${y0 + i * rh}" width="${cw}" height="${rh}" fill="${blank ? "#fff" : "none"}" stroke="${INK}" stroke-width="1"/>`;
      if (!blank) o += t(x + cw / 2, y0 + i * rh + rh / 2 + 5, v, INK, 14, 600);
    });
  });
  return o;
}
const named = (pts, names, dy = 24) => pts.map((p, k) => dot(p[0], p[1], INK, 4) + t(p[0], p[1] + dy, names[k], INK, 17, 500)).join("");
// 써 보기 1: 한 직선 위에 있지 않은 점 4개
const Q1 = [[60, 50], [240, 40], [225, 125], [85, 120]];
ok(Q1.every((_, i) => Q1.every((_, j) => i >= j || Q1.every((_, k) => k <= j || Math.abs(cross(Q1[i], Q1[j], Q1[k])) > 100))), "써 보기 1: 세 점이 한 줄 위에 있으면 안 돼요");
const p1 = named(Q1, ["ㄱ", "ㄴ", "ㄷ", "ㄹ"], 24);
// 써 보기 2
const p2 = table([["점의 개수", "3개", "4개", "5개", "6개", "10개"], ["선분의 개수", "3개", "6개", "□", "□", "□"]], 82, 42, 50, 40);
// 써 보기 3: 한 직선 위의 점 4개
const Q3 = [[40, 85], [115, 85], [190, 85], [262, 85]];
ok(linesOf(Q3) === 1 && pairs(Q3).length === 6, "써 보기 3");
const p3 = seg([14, 85], [288, 85], GRAY, 1.2) + named(Q3, ["ㅁ", "ㅂ", "ㅅ", "ㅇ"], 26);
// 써 보기 4: 점 5개 중 3개가 한 직선 위
const Q4 = [[50, 125], [130, 125], [230, 125], [90, 40], [210, 45]];
let trip = 0;
for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let k = j + 1; k < 5; k++) if (Math.abs(cross(Q4[i], Q4[j], Q4[k])) < 1e-6) trip++;
ok(trip === 1 && linesOf(Q4) === 8, "써 보기 4: 한 직선 위의 세 점 하나, 직선 8개");
const p4 = named(Q4, ["ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ"], 25);

export default {
  note: null,
  extra: {
    conceptOnly: true,
    title: "선의 개수",
    goal: "점을 둘씩 이어 만든 선분의 개수를 점의 개수에서 찾고, 한 직선 위의 점이 있을 때 직선이 몇 개인지 구해요.",
    cover: {
      figTitle: "점을 둘씩 이으면 선분이 몇 개일까요",
      figSub: "점 3개는 선분 3개, 4개는 6개, 5개는 10개예요. 점이 하나 늘 때 선분은 몇 개 늘까요?",
      heroSvg: hero,
      drop: "점",
      lead: "을 하나 더 찍고 먼저 있던 점마다 이으면, 선분이 먼저 있던 점의 개수만큼 늘어나요. 점이 하나 늘 때마다 1개, 2개, 3개 … 더 많이 늘어요.",
      body: "점이 많으면 선분을 하나하나 그리기 어려워요. 점마다 나가는 선분을 한꺼번에 세고 겹쳐 센 것을 나누는 방법을 알면, 점이 100개여도 구할 수 있어요.",
      pre: ["점 3개를 찍고 둘씩 이어 보세요. 선분이 몇 개 생길까요? 점 4개는요?", "점 3개가 한 줄 위에 있으면 둘씩 이은 직선은 몇 개일까요?"],
      chips: ["선분", "직선", "점 3개", "점 4개", "점 5개", "묶어 세기", "2로 나누기", "한 줄 위의 점"],
      noteQ: "점마다 나가는 선분을 모두 더하면 왜 2로 나눠야 할까요?",
      terms: [["선분", "두 점을 곧게 이은 선"], ["직선", "양쪽으로 끝없이 늘인 곧은 선"]]
    },
    concept: {
      sections: [
        { h: "A", t: "점이 하나 늘 때", items: ["점이 3개일 때 선분은 3개예요. 새 점을 하나 더 찍고 먼저 있던 점 3개와 이으면 선분이 {a}개 늘어서 모두 {b}개가 돼요."] },
        { flow: [["점 2개", "선분 1개", "처음 1개"], ["점 3개", "선분 3개", "+2"], ["점 4개", "선분 6개", "+3"]] },
        { h: "B", t: "묶어서 세기", items: ["점이 5개이면 점마다 다른 점 4개로 이으니까 5 × {c} = 20이에요.", "선분 하나를 양쪽 끝점에서 두 번 센 것이니까 20 ÷ {d} = {e}(개)예요.", "점이 6개이면 6 × 5 ÷ 2 = {f}(개)예요."] },
        { h: "C", t: "한 직선 위에 있는 점", items: ["점 4개가 한 직선 위에 있으면 선분은 6개이지만 직선은 {g}개뿐이에요.", "세 점이 한 직선 위에 있지 않게 점 4개를 찍으면 직선도 선분처럼 {h}개예요.", "점 5개 중 3개가 한 직선 위에 있으면 직선은 10개보다 {i}개 적은 8개예요."] }
      ],
      ans: { a: "3", b: "6", c: "4", d: "2", e: "10", f: "15", g: "1", h: "6", i: "2" },
      chartTitle: "점 하나에서 나가는 선분",
      chartSvg: chart,
      chartNotes: ["점 5개이면 한 점에서 선분이 4개 나가요.", "5개 점마다 세면 5 × 4 = 20이에요.", "선분마다 두 번 센 것이니까 2로 나눠요."],
      table: { head: ["점의 개수", "선분의 개수", "식"], rows: [["3개", "3개", "3 × 2 ÷ 2"], ["4개", "6개", "4 × 3 ÷ 2"], ["5개", "10개", "5 × 4 ÷ 2"]] },
      plusH: "더 알아보기 · 변과 대각선",
      plusT: "사각형의 꼭짓점 4개를 둘씩 이으면 선분이 6개예요. 이 중 이웃한 점을 이은 4개는 변이고, 나머지 2개는 대각선이에요.",
      sideNote: ["2로 나누는 까닭", "ㄱ에서 ㄴ으로 가는 선분과 ㄴ에서 ㄱ으로 가는 선분은 같은 선분이에요. 점마다 센 수를 더하면 모든 선분을 두 번씩 세게 돼요."]
    },
    keys: [["6개", "4 × 3 ÷ 2 = 6"], ["10개, 15개, 45개", "5 × 4 ÷ 2 = 10, 6 × 5 ÷ 2 = 15, 10 × 9 ÷ 2 = 45"], ["선분 6개 / 직선 1개", "점이 모두 한 직선 위에 있어서 선분은 6개지만 직선은 하나뿐이에요."], ["8개", "점 5개면 10개인데, 한 직선 위의 세 점이 만드는 직선 3개가 하나로 합쳐져 10 − 3 + 1 = 8"]],
    practice: [
      { ask: "점 4개를 둘씩 이어 선분을 모두 그어요. 선분은 모두 몇 개인가요?", svg: p1, ans: "선분의 개수" },
      { ask: "점의 개수에 따라 선분이 몇 개인지 표의 빈칸을 채워요.", svg: p2, ans: "10개일 때 선분" },
      { ask: "점 4개가 한 직선 위에 있어요. 점을 둘씩 이은 선분은 몇 개이고, 직선은 몇 개일까요?", svg: p3, ans: "선분 / 직선" },
      { ask: "점 5개 중 ㅈ, ㅊ, ㅋ은 한 직선 위에 있어요. 점을 둘씩 이은 직선은 모두 몇 개일까요?", svg: p4, ans: "직선의 개수" }
    ]
  }
};
