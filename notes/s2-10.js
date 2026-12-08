// s2:8 「각의 이등분선 작도하기」 — 컴퍼스와 자로 각을 똑같이 둘로 나눈다(판서 g4/construct-angle-bisector).
// 점은 모두 원과 원의 교점으로 계산하고, 같다고 말한 길이·각은 아래에서 1e-6 안으로 확인한다.
const P = (x, y) => ({ x, y });
const arcPts = (c, r, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)); });
const linePts = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => P(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n));
const RAD = Math.PI / 180, dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const polar = (c, r, deg) => P(c.x + r * Math.cos(deg * RAD), c.y + r * Math.sin(deg * RAD));
const dirDeg = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) / RAD;
const angleAt = (v, a, b) => { const d = Math.abs(dirDeg(v, a) - dirDeg(v, b)) % 360; return d > 180 ? 360 - d : d; };
const must = (ok, msg) => { if (!ok) throw new Error("s2:8 " + msg); };
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
function circInt(c1, r1, c2, r2) {
  const d = dist(c1, c2), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(r1 * r1 - a * a), ux = (c2.x - c1.x) / d, uy = (c2.y - c1.y) / d;
  const m = P(c1.x + a * ux, c1.y + a * uy);
  return [P(m.x - h * uy, m.y + h * ux), P(m.x + h * uy, m.y - h * ux)].sort((p, q) => p.y - q.y);
}

// ── 주어진 각 ㄴㄱㄷ(120°) ──
const t1 = -150, t2 = -30, ang = t2 - t1, r = 125, len = 190;
const O = P(300, 275);                                    // 꼭짓점 ㄱ
const X = polar(O, len, t1), Y = polar(O, len, t2);       // 변 위의 점 ㄴ, ㄷ
const Zj = polar(O, r, t1), Zc = polar(O, r, t2);         // ㄱ의 호가 두 변과 만난 점 ㅈ, ㅊ
const Kp = circInt(Zj, r, Zc, r)[0];                       // 두 호가 만난 점 ㅋ
const rayEnd = polar(O, dist(O, Kp) + 40, dirDeg(O, Kp));
must(near(angleAt(O, X, Y), ang) && near(ang, 120), "주어진 각");
must(near(dist(O, Zj), r) && near(dist(O, Zc), r), "ㄱㅈ = ㄱㅊ");
must(near(dist(Zj, Kp), r) && near(dist(Zc, Kp), r), "ㅈㅋ = ㅊㅋ");
must(near(angleAt(O, Zj, Kp), ang / 2) && near(angleAt(O, Kp, Zc), ang / 2), "이등분");
must(dist(Zj, Zc) / 2 < r, "두 호가 만날 수 있는 간격");
must(Kp.y > 40 && rayEnd.y > 14, "ㅋ의 자리");
const aK = dirDeg(Zj, Kp), aKc = dirDeg(Zc, Kp), aO = dirDeg(O, Kp);
const mk = (c, r0, a0, a1) => arcPts(c, r0, a0, a1, 10);

// 한 번 더 해 보는 칸: 더 뾰족한 각 / 더 넓은 각
const mkGiven = (v, ta, tb, ln, names) => {
  const a = polar(v, ln, ta), b = polar(v, ln, tb), out = (p) => polar(p, 22, dirDeg(v, p));
  return { segs: [[v, a], [v, b]], dots: [v, a, b], names: [[names[0], P(v.x, v.y + 24)], [names[1], out(a)], [names[2], out(b)]] };
};
const g2 = mkGiven(P(330, 296), -150, -80, 180, ["ㄹ", "ㅁ", "ㅂ"]);
const g3 = mkGiven(P(320, 300), -170, -20, 170, ["ㅅ", "ㅇ", "ㅎ"]);
must(near(angleAt(P(330, 296), polar(P(330, 296), 180, -150), polar(P(330, 296), 180, -80)), 70), "연습 각 1");
must(near(angleAt(P(320, 300), polar(P(320, 300), 170, -170), polar(P(320, 300), 170, -20)), 150), "연습 각 2");

const note = {
  title: "각의 이등분선 작도하기",
  film: "g4/construct-angle-bisector",
  given: {
    segs: [[O, X], [O, Y]], dots: [O, X, Y],
    names: [["ㄱ", P(O.x, O.y + 24)], ["ㄴ", polar(X, 19, t1)], ["ㄷ", polar(Y, 19, t2)]]
  },
  tb: {
    goal: "컴퍼스와 자로 각을 크기가 같은 두 각으로 똑같이 나누는 선을 그어요.",
    heads: ["컴퍼스 벌리기", "점 ㄱ에서 호", "점 ㅈ에서 호", "점 ㅊ에서 호", "반직선 긋기", "삼각형 두 개", "같은 각 표시", "이유 쓰기"],
    steps: [
      "각의 두 변보다 짧게, 컴퍼스를 알맞게 벌려요. 이 간격을 끝까지 그대로 써요.",
      "바늘을 꼭짓점 ㄱ에 꽂고 두 변을 지나는 호를 그어요. 두 변과 만난 점은 점 ㅈ, 점 ㅊ이에요.",
      "간격은 그대로! 바늘을 점 ㅈ에 꽂고 각의 안쪽에 호를 그어요.",
      "간격은 그대로! 바늘을 점 ㅊ에 꽂고 같은 호를 그어요. 두 호가 만난 점은 점 ㅋ이에요.",
      "점 ㄱ과 점 ㅋ을 자로 이어 [[ray:ㄱㅋ]]을 길게 그어요.",
      "점 ㅈ, 점 ㅊ을 점 ㅋ과 이어요. 길이가 같은 [[seg:ㄱㅈ]], [[seg:ㄱㅊ]], [[seg:ㅈㅋ]], [[seg:ㅊㅋ]]에 짧은 줄을 하나씩 그어요.",
      "[[ray:ㄱㅋ]]이 나눈 두 각이 같다는 표시로 두 각에 같은 호를 그려요.",
      "왜 [[ray:ㄱㅋ]]이 각을 똑같이 나눌까요? 한 줄로 써 봐요."
    ],
    know: [
      "눈금 없는 자와 컴퍼스만 써요. 그린 호는 지우지 않고 남겨 둬요.",
      "파란 ○는 컴퍼스 바늘을 꽂는 곳이에요.",
      "[[ray:ㄱㅋ]]은 반직선 ㄱㅋ이에요. 점 ㄱ에서 시작해 점 ㅋ을 지나 한쪽으로 끝없이 곧은 선이에요. 각을 똑같이 둘로 나누는 이 선을 각의 이등분선이라고 해요."
    ],
    symbols: "[[ray:ㄱㅋ]]은 반직선 ㄱㅋ(점 ㄱ에서 시작해 점 ㅋ을 지나 한쪽으로 끝없이 곧은 선)이에요. [[seg:ㄱㅈ]]은 선분 ㄱㅈ(두 점 사이의 곧은 선)이에요.",
    check: ["점 ㄱ에서 그린 호가 각의 두 변과 모두 만났나요?", "점 ㅈ과 점 ㅊ에서 같은 간격으로 호를 그었나요?", "두 호가 만난 점 ㅋ과 꼭짓점 ㄱ을 이어 반직선을 그었나요?", "나뉜 두 각에 같은 각 표시를 했나요?"],
    think: ["점 ㅈ, ㅊ에서 그을 호의 간격을 [[seg:ㅈㅊ]]의 반보다 짧게 하면 두 호가 만날까요? 이유와 함께 써 봐요.", "더 큰 각이나 더 작은 각도 같은 방법으로 나눌 수 있을까요?"],
    key: [
      "점 ㄱ에서 그은 호가 두 변과 만난 점 ㅈ, ㅊ은 꼭짓점에서 같은 거리에 있어요.",
      "점 ㅈ, ㅊ에서 같은 간격으로 그은 두 호가 점 ㅋ에서 만나요.",
      "[[seg:ㄱㅈ]] = [[seg:ㄱㅊ]], [[seg:ㅈㅋ]] = [[seg:ㅊㅋ]]이고 [[seg:ㄱㅋ]]은 두 삼각형이 함께 가져요. 세 변이 같아서 삼각형 ㄱㅈㅋ과 ㄱㅊㅋ은 완전히 겹쳐요.",
      "그래서 점 ㄱ에서 생긴 두 각은 크기가 같고, [[ray:ㄱㅋ]]은 각의 이등분선이에요."
    ],
    sample: "삼각형 ㄱㅈㅋ과 ㄱㅊㅋ은 세 변이 같아서 [[ray:ㄱㅋ]]으로 접으면 완전히 겹쳐요. 그래서 점 ㄱ에서 생긴 두 각의 크기도 같아요."
  },
  given2: g2,
  given3: g3,
  think: ["점 ㅈ, ㅊ에서 그을 호의 간격을 선분 ㅈㅊ의 반보다 짧게 하면 두 호가 만날까요? 이유와 함께 써 봐요.", "더 큰 각이나 더 작은 각도 같은 방법으로 나눌 수 있을까요?"],
  check: ["점 ㄱ에서 그린 호가 각의 두 변과 모두 만났어요.", "점 ㅈ과 점 ㅊ에서 같은 간격으로 호를 그었어요.", "두 호가 만난 점 ㅋ과 꼭짓점 ㄱ을 이어 반직선을 그었어요.", "나뉜 두 각에 같은 각 표시를 했어요."],
  steps: [
    { short: "컴퍼스를 각의 두 변보다 짧게 알맞게 벌려요.", say: "먼저 컴퍼스를 벌려요. 바늘을 꼭짓점 ㄱ에 꽂고, 연필 끝이 각의 두 변 위에 닿도록 벌려요. 변의 끝까지 가지 않아도 돼요. 이 간격은 끝까지 그대로 써요.", hint: "바늘: 점 ㄱ · 연필 끝: 변 위. 벌린 간격은 끝까지 그대로예요.",
      demo: { open: { c: O, r, a: t2 } }, mark: [{ at: Zc, text: "이만큼", dy: 32 }], need: 0 },
    { short: "바늘을 ㄱ에 꽂고, 두 변을 지나는 호를 그려요. 두 변과 만난 점을 ㅈ, ㅊ이라 써요.", say: "바늘을 꼭짓점 ㄱ에 꽂고, 한쪽 변에서 다른 쪽 변까지 호를 그어요. 호가 두 변과 만나는 점이 점 ㅈ, 점 ㅊ이에요.", hint: "바늘: 점 ㄱ. 연필이 한쪽 변에서 다른 쪽 변까지 쭉 지나가요.",
      pin: { at: O, name: "ㄱ" }, arcs: [{ c: O, r, a0: t1 - 10, a1: t2 + 10 }], need: 0.6,
      dots: [Zj, Zc], names: [["ㅈ", polar(Zj, 20, t1 - 62)], ["ㅊ", polar(Zc, 20, t2 + 62)]] },
    { short: "간격은 그대로, 바늘을 ㅈ에 꽂고 각의 안쪽에 호를 그려요.", say: "컴퍼스 간격은 그대로 두고, 바늘을 점 ㅈ에 옮겨 꽂아요. 각의 안쪽에, 가운데 근처를 지나도록 호를 그어요.", hint: "바늘: 점 ㅈ. 호는 각의 안쪽, 두 변 가운데쯤을 지나가요.",
      pin: { at: Zj, name: "ㅈ" }, arcs: [{ c: Zj, r, a0: aK - 28, a1: aK + 28 }], need: 0.5 },
    { short: "같은 간격으로 바늘을 ㅊ에 꽂고 호를 그려요. 두 호가 만난 점을 ㅋ이라 써요.", say: "간격은 그대로 두고 바늘을 점 ㅊ에 꽂아, 같은 방법으로 호를 그려요. 앞에서 그은 호와 만나는 점이 점 ㅋ이에요.", hint: "바늘: 점 ㅊ. 점 ㅈ에서 그은 호와 한 점에서 만나요.",
      pin: { at: Zc, name: "ㅊ" }, arcs: [{ c: Zc, r, a0: aKc - 28, a1: aKc + 28 }], need: 0.5,
      dots: [Kp], names: [["ㅋ", P(Kp.x - 28, Kp.y + 4)]] },
    { short: "ㄱ과 ㅋ을 자로 이어 반직선 ㄱㅋ을 길게 그어요.", say: "꼭짓점 ㄱ과 점 ㅋ에 자를 대고, 점 ㅋ을 지나 조금 더 길게 선을 그어요. 점 ㄱ에서 시작하는 반직선 ㄱㅋ이에요.", hint: "자: 점 ㄱ과 점 ㅋ에 맞춰요. 연필은 ㄱ에서 ㅋ을 지나 한 번에 곧게.",
      rings: [{ at: O, name: "ㄱ" }, { at: Kp, name: "ㅋ" }], demo: { ruler: { a: O, b: rayEnd } }, guide: [linePts(O, rayEnd)], need: 0.7 },
    { short: "ㅈ, ㅊ을 ㅋ과 이어요. 길이가 같은 네 선분에 짧은 줄을 하나씩 그어요.", say: "점 ㅈ과 점 ㅊ을 점 ㅋ과 이어 봐요. 점 ㄱ에서 ㅈ, ㅊ까지는 처음 간격이고, 점 ㅈ, ㅊ에서 ㅋ까지도 같은 간격이에요. 네 선분의 길이가 모두 같아요. 삼각형 ㄱㅈㅋ과 ㄱㅊㅋ이 생겨요.", hint: "ㅈ에서 ㅋ으로, ㅊ에서 ㅋ으로 두 줄을 그어요. 길이가 같은 선분마다 짧은 줄을 하나씩 그어요.",
      rings: [{ at: Kp, name: "ㅋ" }], guide: [linePts(Zj, Kp), linePts(Zc, Kp)], need: 0.6,
      ticks: [{ a: O, b: Zj }, { a: O, b: Zc }, { a: Zj, b: Kp }, { a: Zc, b: Kp }] },
    { short: "나뉜 두 각에 같은 각 표시(호)를 그려요.", say: "삼각형 ㄱㅈㅋ과 ㄱㅊㅋ은 세 변이 같아요. ㄱㅈ과 ㄱㅊ이 같고, ㅈㅋ과 ㅊㅋ이 같고, ㄱㅋ은 둘이 함께 가져요. 그래서 반직선 ㄱㅋ으로 접으면 꼭 겹쳐요. 그러면 점 ㄱ에서 생긴 두 각의 크기도 같아요. 같은 각 표시를 해 줘요.", hint: "반직선 ㄱㅋ 양쪽의 두 각에, 점 ㄱ에서 같은 거리로 작은 호를 두 번씩 그어요.",
      guide: [mk(O, 40, t1, aO), mk(O, 40, aO, t2), mk(O, 48, t1, aO), mk(O, 48, aO, t2)], need: 0.5 },
    { short: "왜 반직선 ㄱㅋ이 각을 똑같이 나누는지 아래 줄에 한 줄로 써요.", say: "반직선 ㄱㅋ은 각 ㄴㄱㄷ을 크기가 같은 두 각으로 나눠요. 이런 선을 각의 이등분선이라고 해요. 왜 그런지 한 줄로 써 볼까요?", hint: "예: 삼각형 ㄱㅈㅋ과 ㄱㅊㅋ은 세 변이 같아서 겹쳐지니까, 두 각도 같아요.", write: true, sample: "삼각형 ㄱㅈㅋ과 ㄱㅊㅋ은 세 변이 같아서 반직선 ㄱㅋ으로 접으면 겹쳐요. 그래서 두 각의 크기도 같아요." }
  ],
  done: "각을 크기가 같은 두 각으로 똑같이 나누는 선이에요(각의 이등분선)."
};

// 개념 정리 그림: 이등분선과, 두 호가 만나는 점 ㅋ
function chart() {
  const INK = "#1b1815", SOFT = "#8c877d", BLUE = "#2a5ab0", rr = 74, tt1 = -128, tt2 = -52;
  const ln = (a, b, c, w = 1.3, d = "") => `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  const tx = (p, s, c = INK, sz = 12, w = 600) => `<text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="${sz}" font-weight="${w}" fill="${c}" font-family="GP Sans, sans-serif">${s}</text>`;
  const arc = (c, r0, a0, a1, col, w = 1.1) => `<path d="${arcPts(c, r0, a0, a1, 40).map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("")}" fill="none" stroke="${col}" stroke-width="${w}"/>`;
  const O2 = P(120, 174), a = polar(O2, rr, tt1), b = polar(O2, rr, tt2), k = circInt(a, rr, b, rr)[0];
  const x1 = polar(O2, 140, tt1), x2 = polar(O2, 140, tt2), end = polar(O2, dist(O2, k) + 18, dirDeg(O2, k)), ak = dirDeg(O2, k);
  return `<svg viewBox="0 0 240 210" role="img" aria-label="각의 이등분선을 긋는 모습">
    ${ln(O2, x1, INK, 1.5)}${ln(O2, x2, INK, 1.5)}${arc(O2, rr, tt1 - 8, tt2 + 8, SOFT)}${arc(a, rr, dirDeg(a, k) - 24, dirDeg(a, k) + 24, SOFT)}${arc(b, rr, dirDeg(b, k) - 24, dirDeg(b, k) + 24, SOFT)}
    ${ln(O2, end, BLUE, 1.4, "5 3")}${ln(a, k, SOFT, 1, "3 3")}${ln(b, k, SOFT, 1, "3 3")}
    ${arc(O2, 26, tt1, ak, INK, 1.2)}${arc(O2, 26, ak, tt2, INK, 1.2)}${arc(O2, 31, tt1, ak, INK, 1.2)}${arc(O2, 31, ak, tt2, INK, 1.2)}
    <circle cx="${O2.x}" cy="${O2.y}" r="3" fill="${INK}"/><circle cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="3" fill="${INK}"/><circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="3" fill="${INK}"/><circle cx="${k.x.toFixed(1)}" cy="${k.y.toFixed(1)}" r="3" fill="${BLUE}"/>
    ${tx(P(O2.x, O2.y + 14), "ㄱ")}${tx(polar(a, 14, tt1 - 60), "ㅈ")}${tx(polar(b, 14, tt2 + 60), "ㅊ")}${tx(P(k.x + 12, k.y - 8), "ㅋ", BLUE)}
    ${tx(P(120, 203), "크기가 같은 두 각", INK, 10.5, 500)}</svg>`;
}

const extra = {
  cover: {
    figTitle: "각을 똑같이 둘로 나누기",
    figSub: "눈금 없는 자와 컴퍼스만으로 각을 크기가 같은 두 각으로 나누는 선을 그어요.",
    drop: "각",
    lead: "을 똑같이 둘로 나누려면 어떻게 할까요? 각도기로 크기를 재서 반으로 나누면 쉽지만, 각도기가 없어도 컴퍼스와 눈금 없는 자만 있으면 정확하게 나눌 수 있어요.",
    body: "비밀은 같은 간격의 호예요. 점에서 점으로 같은 간격을 옮겨 가다 보면, 두 호가 만나는 점이 각의 한가운데로 가요. 왜 그런지는 삼각형 두 개를 겹쳐 보면 알 수 있어요. 오늘은 직접 그리면서 그 이유를 찾아봐요.",
    pre: ["두 호를 그을 때 컴퍼스 간격을 바꾸면 어떻게 될까요?", "나뉜 두 각의 크기가 같다는 것을 어떻게 확인할 수 있을까요?"],
    chips: ["각의 이등분선", "컴퍼스 쓰기", "따라 그리기", "삼각형 두 개", "개념 정리", "혼자 해 보기", "이유 쓰기", "스스로 확인"],
    noteQ: "각도기 없이 각의 한가운데를 어떻게 찾을까요?",
    terms: [["각의 이등분선", "각을 크기가 같은 두 각으로 똑같이 나누는 반직선"], ["꼭짓점", "각을 이루는 두 변이 만나는 점"]]
  },
  concept: {
    sections: [
      { h: "A", t: "각의 이등분선", items: ["각의 이등분선 : 각을 크기가 {a} 두 각으로 나누는 선이에요.", "꼭짓점에서 그은 호와 두 변이 만난 점은 꼭짓점에서 {b} 거리에 있어요."] },
      { flow: [["호 긋기", "꼭짓점 ㄱ에서", "점 ㅈ, 점 ㅊ"], ["호 긋기", "같은 간격으로", "점 ㅈ, 점 ㅊ에서"], ["반직선 긋기", "만난 점과 이으면", "반직선 ㄱㅋ"]] },
      { h: "B", t: "삼각형 두 개", items: ["[[seg:ㄱㅈ]] = [[seg:ㄱㅊ]], [[seg:ㅈㅋ]] = [[seg:ㅊㅋ]]이고, [[seg:ㄱㅋ]]은 두 삼각형이 함께 {c}요.", "세 변이 같은 두 삼각형은 {d}이에요."] },
      { h: "C", t: "왜 그럴까요", items: ["합동인 두 삼각형은 {e}으로 접으면 꼭 겹쳐요.", "겹치는 두 각은 크기가 {f}요.", "그래서 [[ray:ㄱㅋ]]은 각을 똑같이 둘로 나누는 {g}이에요."] }
    ],
    ans: { a: "같은", b: "같은", c: "가져", d: "합동", e: "반직선 ㄱㅋ", f: "같아", g: "이등분선" },
    chartTitle: "두 호가 만나는 점 ㅋ",
    chartSvg: chart(),
    chartNotes: ["점 ㄱ에서 그은 호는 두 변과 만나 점 ㅈ, 점 ㅊ을 만들어요.", "점 ㅈ, 점 ㅊ에서 같은 간격으로 그은 두 호는 점 ㅋ에서 만나요.", "점 ㅋ과 꼭짓점 ㄱ을 이으면 각이 크기가 같은 두 각으로 나뉘어요."],
    table: { head: ["각의 크기", "이등분선", "나뉜 두 각"], rows: [["90°보다 작을 때", "그을 수 있어요", "크기가 같아요"], ["직각(90°)일 때", "그을 수 있어요", "45°씩이에요"], ["90°보다 클 때", "그을 수 있어요", "크기가 같아요"]] },
    plusH: "더 알아보기 · 이등분선을 한 번 더 그으면",
    plusT: "각의 이등분선을 한 번 더 그으면 처음 각을 똑같이 네 개로 나눌 수 있어요. 직각을 한 번 이등분하면 45°가 되고, 또 이등분하면 22.5°가 돼요. 각도기 없이도 이런 각을 만들 수 있어요.",
    sideNote: ["그림 읽기", "파란 ○는 컴퍼스 바늘을 꽂는 곳이에요. 호는 지우지 않고 남겨 둬요."]
  }
};

export default { note, extra };
