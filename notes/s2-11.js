// s2:9 「직선 위의 점에서 수선 긋기」 — 컴퍼스와 자로 직선 위의 점을 지나는 수선을 긋는다(영상 gp/perpendicular-on-line).
// 점은 모두 원과 원의 교점으로 계산하고, 같다고 말한 길이는 아래에서 1e-6 안으로, 직각은 계산한 각으로 확인한다.
const P = (x, y) => ({ x, y });
const arcPts = (c, r, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)); });
const linePts = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => P(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n));
const RAD = Math.PI / 180, dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const polar = (c, r, deg) => P(c.x + r * Math.cos(deg * RAD), c.y + r * Math.sin(deg * RAD));
const dirDeg = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) / RAD;
const angleAt = (v, a, b) => { const d = Math.abs(dirDeg(v, a) - dirDeg(v, b)) % 360; return d > 180 ? 360 - d : d; };
const must = (ok, msg) => { if (!ok) throw new Error("s2:9 " + msg); };
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
const add = (p, d, k) => P(p.x + d.x * k, p.y + d.y * k);
function circInt(c1, r1, c2, r2) {
  const d = dist(c1, c2), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(r1 * r1 - a * a), ux = (c2.x - c1.x) / d, uy = (c2.y - c1.y) / d;
  const m = P(c1.x + a * ux, c1.y + a * uy);
  return [P(m.x - h * uy, m.y + h * ux), P(m.x + h * uy, m.y - h * ux)].sort((p, q) => p.y - q.y);
}

// ── 직선 ℓ(조금 기울어짐)과 그 위의 점 ㅇ ──
const th = -8, r1 = 90, r2 = 150;
const dv = P(Math.cos(th * RAD), Math.sin(th * RAD)), nv = P(Math.sin(th * RAD), -Math.cos(th * RAD));   // 직선 방향 · 위쪽 수직 방향
const O = P(320, 265);                                    // 점 ㅇ
const Lp = add(O, dv, -r1), Rp = add(O, dv, r1);          // 점 ㄱ, 점 ㄴ
const Dp = circInt(Lp, r2, Rp, r2)[0];                     // 두 호가 만난 위쪽 점 ㄷ
const end0 = add(O, dv, -185), end1 = add(O, dv, 185);
const rayEnd = add(O, nv, dist(O, Dp) + 45);
must(r2 > r1, "두 번째 간격은 처음보다 길어야 해요");
must(near(dist(O, Lp), r1) && near(dist(O, Rp), r1), "ㅇㄱ = ㅇㄴ");
must(near(dist(Dp, Lp), r2) && near(dist(Dp, Rp), r2) && near(dist(Dp, Lp), dist(Dp, Rp)), "ㄷㄱ = ㄷㄴ");
must(near(angleAt(O, Rp, Dp), 90) && near(angleAt(O, Lp, Dp), 90), "ㅇㄷ ⊥ ℓ");
must(near(dist(Dp, add(O, nv, dist(O, Dp))), 0, 1e-6), "ㄷ이 ㅇ에서 수직 방향 위에 있어요");
must(Dp.y > 40 && rayEnd.y > 14, "ㄷ의 자리");
const aL = dirDeg(Lp, Dp), aR = dirDeg(Rp, Dp);
const sq = (p, s = 16) => [p, add(p, dv, s), add(add(p, dv, s), nv, s), add(p, nv, s), p];            // 직각 표시(작은 네모)
const dbl = (a, b) => { const m = P((a.x + b.x) / 2, (a.y + b.y) / 2); return [linePts(add(add(m, dv, -3), nv, 6), add(add(m, dv, -3), nv, -6), 2), linePts(add(add(m, dv, 3), nv, 6), add(add(m, dv, 3), nv, -6), 2)]; };   // 같은 길이 두 줄

// 한 번 더 해 보는 칸: 수평 직선 / 더 기울어진 직선(점이 한쪽으로 치우침)
const mkGiven = (a, b, t, name) => {
  const p = P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t), d = Math.atan2(b.y - a.y, b.x - a.x), up = P(Math.sin(d), -Math.cos(d));
  return { segs: [[a, b]], dots: [p], names: [[name, P(p.x - up.x * 24, p.y - up.y * 24)], ["ℓ", P(b.x - 6 + up.x * 24, b.y + up.y * 24)]] };
};
const g2 = mkGiven(P(135, 255), P(505, 255), 0.5, "ㅅ");
const g3 = mkGiven(P(130, 165), P(500, 230), 0.4, "ㅍ");

const note = {
  title: "직선 위의 점에서 수선 긋기",
  film: "gp/perpendicular-on-line",
  given: {
    segs: [[end0, end1]], dots: [O],
    names: [["ㅇ", add(O, nv, -24)], ["ℓ", add(P(end1.x - 8, end1.y), nv, 24)]]
  },
  tb: {
    goal: "컴퍼스와 자로 직선 위의 한 점을 지나면서, 그 직선과 직각으로 만나는 선을 그어요.",
    heads: ["컴퍼스 벌리기", "점 ㅇ에서 호", "점 ㄱ에서 호", "점 ㄴ에서 호", "수선 긋기", "표시하기", "이유 쓰기"],
    steps: [
      "컴퍼스를 알맞게 벌려요. 점 ㅇ에서 직선 ℓ의 양쪽에 닿을 만큼이면 돼요.",
      "바늘을 점 ㅇ에 꽂고, 직선 ℓ과 양쪽에서 만나도록 호를 그어요. 만난 점을 왼쪽부터 점 ㄱ, 점 ㄴ이라 써요.",
      "컴퍼스를 [[seg:ㅇㄱ]]보다 더 길게 벌려요. 바늘을 점 ㄱ에 꽂고 직선 ℓ의 위쪽에 호를 그어요.",
      "간격은 그대로! 바늘을 점 ㄴ에 꽂고 같은 호를 그어요. 두 호가 만난 점은 점 ㄷ이에요.",
      "점 ㅇ과 점 ㄷ을 자로 이어 [[line:ㅇㄷ]]을 그어요.",
      "점 ㄷ을 점 ㄱ, 점 ㄴ과 이어요. [[seg:ㄷㄱ]] = [[seg:ㄷㄴ]]은 짧은 줄 하나로, [[seg:ㄱㅇ]] = [[seg:ㅇㄴ]]은 짧은 줄 둘로, 직각은 작은 네모로 나타내요.",
      "왜 [[line:ㅇㄷ]]이 직선 ℓ과 직각으로 만날까요? 한 줄로 써 봐요."
    ],
    know: [
      "눈금 없는 자와 컴퍼스만 써요. 그린 호는 지우지 않고 남겨 둬요.",
      "파란 ○는 컴퍼스 바늘을 꽂는 곳이에요.",
      "[[line:ㅇㄷ]]은 직선 ㅇㄷ이에요. 양쪽으로 끝없이 곧은 선이에요. 직선 ℓ과 직각으로 만나는 선을 ℓ의 수선이라고 해요."
    ],
    symbols: "[[line:ㅇㄷ]]은 직선 ㅇㄷ(양쪽으로 끝없이 곧은 선)이에요. [[seg:ㅇㄱ]]은 선분 ㅇㄱ(두 점 사이의 곧은 선)이에요. 어떤 직선과 직각으로 만나는 직선을 그 직선의 수선이라고 해요.",
    check: ["점 ㅇ에서 그은 호가 직선 ℓ과 양쪽에서 만났나요?", "점 ㄱ, ㄴ에서 그은 두 호의 간격이 같고, [[seg:ㅇㄱ]]보다 길었나요?", "두 호가 만난 점 ㄷ과 점 ㅇ을 이어 [[line:ㅇㄷ]]을 그었나요?", "같은 길이 표시와 직각 표시를 했나요?"],
    think: ["점 ㄱ, ㄴ에서 그은 호의 간격을 [[seg:ㅇㄱ]]보다 짧게 하면 두 호가 만날까요? 이유와 함께 써 봐요.", "점 ㅇ이 직선의 끝에 가까워도 같은 방법으로 수선을 그을 수 있을까요?"],
    key: [
      "점 ㅇ에서 그은 호가 직선 ℓ과 만난 점 ㄱ, ㄴ은 점 ㅇ에서 같은 거리에 있어요. 그래서 점 ㅇ은 [[seg:ㄱㄴ]]의 한가운데예요.",
      "점 ㄱ, ㄴ에서 같은 간격으로 그은 두 호가 만난 점 ㄷ은 [[seg:ㄷㄱ]] = [[seg:ㄷㄴ]]이에요.",
      "점 ㅇ과 점 ㄷ은 모두 점 ㄱ, ㄴ에서 같은 거리에 있어서 [[line:ㅇㄷ]]은 [[seg:ㄱㄴ]]의 수직이등분선이에요.",
      "그래서 [[line:ㅇㄷ]]은 직선 ℓ과 직각으로 만나요. 직선 ℓ의 수선이에요."
    ],
    sample: "[[line:ㅇㄷ]]은 [[seg:ㄱㄴ]]의 수직이등분선이에요. 그래서 [[seg:ㄱㄴ]]이 놓인 직선 ℓ과 직각으로 만나요."
  },
  given2: g2,
  given3: g3,
  think: ["점 ㄱ, ㄴ에서 그은 호의 간격을 선분 ㅇㄱ보다 짧게 하면 두 호가 만날까요? 이유와 함께 써 봐요.", "점 ㅇ이 직선의 끝에 가까워도 같은 방법으로 수선을 그을 수 있을까요?"],
  check: ["점 ㅇ에서 그은 호가 직선 ℓ과 양쪽에서 만났어요.", "점 ㄱ, ㄴ에서 그은 두 호의 간격이 같고, 선분 ㅇㄱ보다 길었어요.", "두 호가 만난 점 ㄷ과 점 ㅇ을 이어 직선 ㅇㄷ을 그었어요.", "같은 길이 표시와 직각 표시를 했어요."],
  steps: [
    { short: "컴퍼스를 알맞게 벌려요. 점 ㅇ에서 직선 ℓ의 양쪽에 닿을 만큼이면 돼요.", say: "먼저 컴퍼스를 벌려요. 바늘을 점 ㅇ에 꽂고, 연필 끝이 직선 ℓ 위에 오도록 적당히 벌려요. 너무 짧거나 너무 길지 않게요.", hint: "바늘: 점 ㅇ · 연필 끝: 직선 ℓ 위. 이 간격으로 점 ㅇ의 양쪽에 호를 그어요.",
      demo: { open: { c: O, r: r1, a: th } }, mark: [{ at: Rp, text: "이만큼", dy: 32 }], need: 0 },
    { short: "바늘을 ㅇ에 꽂고, 직선 ℓ과 양쪽에서 만나도록 호를 그려요. 만난 점을 ㄱ, ㄴ이라 써요.", say: "바늘을 점 ㅇ에 꽂고, 직선 ℓ의 왼쪽에서 오른쪽까지 호를 그어요. 호가 직선과 만나는 두 점을 왼쪽부터 점 ㄱ, 점 ㄴ이라고 해요. 점 ㅇ에서 같은 거리에 있는 점이에요.", hint: "바늘: 점 ㅇ. 연필은 왼쪽에서 오른쪽까지 호를 쭉 그어요.",
      pin: { at: O, name: "ㅇ" }, arcs: [{ c: O, r: r1, a0: 180 + th - 14, a1: 360 + th + 14 }], need: 0.6,
      dots: [Lp, Rp], names: [["ㄱ", add(Lp, nv, -22)], ["ㄴ", add(Rp, nv, -22)]] },
    { short: "컴퍼스를 더 길게 벌려요. 바늘을 ㄱ에 꽂고 직선 위쪽에 호를 그려요.", say: "컴퍼스를 아까보다 더 길게 벌려요. 선분 ㅇㄱ보다 길어야 두 호가 만날 수 있어요. 바늘을 점 ㄱ에 꽂고, 직선 ℓ의 위쪽에 호를 그어요.", hint: "바늘: 점 ㄱ. 벌린 간격은 선분 ㅇㄱ보다 길어야 해요.",
      pin: { at: Lp, name: "ㄱ" }, arcs: [{ c: Lp, r: r2, a0: aL - 26, a1: aL + 26 }], need: 0.5 },
    { short: "간격은 그대로, 바늘을 ㄴ에 꽂고 같은 호를 그려요. 두 호가 만난 점을 ㄷ이라 써요.", say: "간격은 그대로 두고 바늘을 점 ㄴ에 꽂아, 같은 호를 그어요. 두 호가 만나는 점이 점 ㄷ이에요.", hint: "바늘: 점 ㄴ. 점 ㄱ에서 그은 호와 위에서 만나요.",
      pin: { at: Rp, name: "ㄴ" }, arcs: [{ c: Rp, r: r2, a0: aR - 26, a1: aR + 26 }], need: 0.5,
      dots: [Dp], names: [["ㄷ", add(Dp, dv, 27)]] },
    { short: "ㅇ과 ㄷ을 자로 이어 직선 ㅇㄷ을 그어요.", say: "점 ㅇ과 점 ㄷ에 자를 대고, 점 ㄷ을 지나 조금 더 길게 선을 그어요. 이 선이 직선 ℓ과 직각으로 만나는 수선이에요.", hint: "자: 점 ㅇ과 점 ㄷ에 맞춰요. 연필은 ㅇ에서 ㄷ을 지나 한 번에 곧게.",
      rings: [{ at: O, name: "ㅇ" }, { at: Dp, name: "ㄷ" }], demo: { ruler: { a: O, b: rayEnd } }, guide: [linePts(O, rayEnd)], need: 0.7 },
    { short: "ㄷ을 ㄱ, ㄴ과 이어요. ㄷㄱ = ㄷㄴ은 짧은 줄 하나로, ㄱㅇ = ㅇㄴ은 짧은 줄 둘로, 직각은 작은 네모로 나타내요.", say: "점 ㄷ을 점 ㄱ, 점 ㄴ과 이어 봐요. 선분 ㄷㄱ과 선분 ㄷㄴ은 컴퍼스를 벌린 간격과 같아서 길이가 같아요. 선분 ㄱㅇ과 선분 ㅇㄴ도 길이가 같아요. 그리고 직선 ㅇㄷ과 직선 ℓ이 만난 곳에는 직각 표시를 해요.", hint: "ㄷ에서 ㄱ과 ㄴ으로 두 줄을 그어요. 길이가 같은 것끼리 같은 짧은 줄을 그어요.",
      rings: [{ at: Dp, name: "ㄷ" }], guide: [linePts(Dp, Lp), linePts(Dp, Rp), sq(O), ...dbl(Lp, O), ...dbl(O, Rp)], need: 0.6,
      ticks: [{ a: Dp, b: Lp }, { a: Dp, b: Rp }] },
    { short: "왜 직선 ㅇㄷ이 직선 ℓ과 직각으로 만나는지 아래 줄에 한 줄로 써요.", say: "점 ㅇ과 점 ㄷ은 모두 점 ㄱ, 점 ㄴ에서 같은 거리에 있어요. 그래서 직선 ㅇㄷ은 선분 ㄱㄴ의 수직이등분선이에요. 직선 ℓ과 직각으로 만나는 수선이에요. 왜 그런지 한 줄로 써 볼까요?", hint: "예: ㅇㄷ은 ㄱㄴ의 수직이등분선이라서, ℓ과 직각으로 만나요.", write: true, sample: "직선 ㅇㄷ은 선분 ㄱㄴ의 수직이등분선이에요. 그래서 직선 ℓ과 직각으로 만나요." }
  ],
  done: "직선 ℓ 위의 점 ㅇ을 지나고, ℓ과 직각으로 만나는 선이에요(ℓ의 수선)."
};

// 개념 정리 그림: 두 번째 간격이 처음보다 길 때 두 호가 만나는 점 ㄷ
function chart() {
  const INK = "#1b1815", SOFT = "#8c877d", BLUE = "#2a5ab0", c = P(120, 150), a = 60, b = 100;
  const A = P(c.x - a, c.y), B = P(c.x + a, c.y), K = circInt(A, b, B, b)[0];
  const ln = (p, q, col, w = 1.3, d = "") => `<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}" stroke="${col}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  const path = (pts, col, w = 1.1, d = "") => `<path d="${pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("")}" fill="none" stroke="${col}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  const tx = (p, s, col = INK, sz = 12, w = 600) => `<text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="${sz}" font-weight="${w}" fill="${col}" font-family="GP Sans, sans-serif">${s}</text>`;
  const dot = (p, col = INK) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3" fill="${col}"/>`;
  return `<svg viewBox="0 0 240 210" role="img" aria-label="두 번째 간격이 처음 간격보다 길 때 두 호가 만나는 모습">
    ${ln(P(14, c.y), P(226, c.y), INK, 1.5)}${path(arcPts(c, a, 168, 372, 50), SOFT)}${path(arcPts(A, b, dirDeg(A, K) - 22, dirDeg(A, K) + 22, 30), SOFT)}${path(arcPts(B, b, dirDeg(B, K) - 22, dirDeg(B, K) + 22, 30), SOFT)}
    ${ln(c, P(K.x, K.y - 16), BLUE, 1.4, "5 3")}${path([c, P(c.x + 10, c.y), P(c.x + 10, c.y - 10), P(c.x, c.y - 10), c], INK, 1)}
    ${dot(A)}${dot(B)}${dot(c)}${dot(K, BLUE)}
    ${tx(P(A.x, A.y + 17), "ㄱ")}${tx(P(B.x, B.y + 17), "ㄴ")}${tx(P(c.x - 4, c.y + 17), "ㅇ")}${tx(P(K.x + 13, K.y - 3), "ㄷ", BLUE)}${tx(P(222, c.y - 12), "ℓ", INK, 14, 500)}
    ${tx(P(120, 196), "두 번째 간격 &gt; 처음 간격일 때", INK, 10.5, 500)}</svg>`;
}

const extra = {
  cover: {
    figTitle: "직선에 직각으로 세우기",
    figSub: "직선 위의 점에서, 컴퍼스와 눈금 없는 자로 직각으로 만나는 선을 그어요.",
    drop: "직",
    lead: "선 위의 한 점에서 그 직선과 똑바로 서는 선을 그으려면 어떻게 할까요? 삼각자가 없어도, 컴퍼스와 눈금 없는 자만 있으면 정확한 직각을 만들 수 있어요.",
    body: "비결은 앞에서 배운 수직이등분선이에요. 점 ㅇ에서 같은 거리에 있는 두 점을 직선 위에 찍으면, 점 ㅇ이 그 두 점 사이의 한가운데가 돼요. 그러면 수직이등분선을 그을 수 있고, 그 선은 점 ㅇ을 지나면서 직선과 직각으로 만나요. 오늘은 직접 그리면서 확인해 봐요.",
    pre: ["두 번째 호의 간격을 처음 간격보다 짧게 하면 두 호가 만날까요?", "점 ㅇ을 지나면서 직선 ℓ과 직각으로 만나는 선은 몇 개일까요?"],
    chips: ["수선이란", "컴퍼스 쓰기", "따라 그리기", "수직이등분선", "개념 정리", "혼자 해 보기", "이유 쓰기", "스스로 확인"],
    noteQ: "삼각자 없이 직각을 어떻게 만들까요?",
    terms: [["수선", "어떤 직선과 직각으로 만나는 직선"], ["수직", "두 선이 직각(90°)으로 만나는 것"]]
  },
  concept: {
    sections: [
      { h: "A", t: "수선", items: ["수선 : 어떤 직선과 {a}으로 만나는 직선이에요.", "점 ㅇ에 컴퍼스 바늘을 꽂고 {b}를 그으면, 직선 ℓ 위에 점 ㅇ에서 같은 거리에 있는 점 ㄱ, ㄴ이 생겨요."] },
      { flow: [["호 긋기", "점 ㅇ에서", "점 ㄱ, 점 ㄴ"], ["호 긋기", "더 길게, 같은 간격", "점 ㄱ, 점 ㄴ에서"], ["수선 긋기", "만난 점과 이으면", "직선 ㅇㄷ"]] },
      { h: "B", t: "두 번째 호", items: ["두 번째 호의 간격은 [[seg:ㅇㄱ]]보다 {c}.", "그래야 두 호가 직선 위쪽에서 한 점으로 {d}."] },
      { h: "C", t: "왜 그럴까요", items: ["점 ㄷ은 점 ㄱ, 점 ㄴ에서 {e} 거리에 있고, 점 ㅇ도 점 ㄱ, 점 ㄴ에서 같은 거리에 있어요.", "그래서 [[line:ㅇㄷ]]은 [[seg:ㄱㄴ]]의 {f}이에요.", "수직이등분선은 [[seg:ㄱㄴ]]과 {g}으로 만나서, 직선 ℓ의 수선이에요."] }
    ],
    ans: { a: "직각", b: "호", c: "길어야 해요", d: "만나요", e: "같은", f: "수직이등분선", g: "직각" },
    chartTitle: "두 번째 간격이 길 때 두 호가 만나는 모습",
    chartSvg: chart(),
    chartNotes: ["첫 호에서 얻은 두 점 ㄱ, ㄴ은 점 ㅇ에서 같은 거리에 있어요.", "두 번째 간격은 [[seg:ㅇㄱ]]보다 길어야 두 호가 위에서 만나요.", "두 호가 만난 점 ㄷ과 점 ㅇ을 이으면 직선 ℓ과 직각으로 만나요."],
    table: { head: ["두 번째 간격", "두 호", "수선"], rows: [["처음보다 짧을 때", "만나지 않아요", "그을 수 없어요"], ["처음과 같을 때", "점 ㅇ에서만 닿아요", "그을 수 없어요"], ["처음보다 길 때", "위·아래에서 만나요", "그을 수 있어요"]] },
    plusH: "더 알아보기 · 직선 밖의 점이라면",
    plusT: "이번에는 점 ㅇ이 직선 ℓ 위에 있었어요. 점이 직선 밖에 있어도 수선을 그을 수 있어요. 그때는 직선 밖의 점에서 호를 그어 직선 위에 점 두 개를 찍고, 같은 방법으로 이어 가요. 다음 시간에 알아봐요.",
    sideNote: ["그림 읽기", "파란 ○는 컴퍼스 바늘을 꽂는 곳이에요. 호는 지우지 않고 남겨 둬요."]
  }
};

export default { note, extra };
