// s2:16 삼각형의 합동 조건과 대응 순서 — 완전히 겹쳐지는 두 삼각형에서 대응하는 변·각에 같은 표시를 하고, 합동 기호를 대응 순서대로 쓴다(영상 gp/congruence-conditions).
// 두 삼각형은 한 삼각형을 돌리거나(뒤집어서) 옮겨 만들고, 대응하는 변의 길이·각의 크기가 같은지 아래에서 1e-6 안으로 확인한다.
const P = (x, y) => ({ x, y });
const arcPts = (c, r, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)); });
const linePts = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => P(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const deg = (c, p) => Math.atan2(p.y - c.y, p.x - c.x) * 180 / Math.PI;
const angleAt = (v, a, b) => { const x = deg(v, a) - deg(v, b); return Math.abs(((x + 540) % 360) - 180); };
const must = (ok, why) => { if (!ok) throw new Error("s2:16 " + why); };
const same = (a, b) => Math.abs(a - b) < 1e-6;
// 같은 길이 표시 n줄(선분 ab의 한가운데)
const tk = (a, b, n = 1) => { const L = dist(a, b), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; return Array.from({ length: n }, (_, i) => { const o = (i - (n - 1) / 2) * 8, c = P(mx + ux * o, my + uy * o); return { a: P(c.x - ux * 0.5, c.y - uy * 0.5), b: P(c.x + ux * 0.5, c.y + uy * 0.5) }; }); };

// 변 c = ㄱㄴ(A-B), a = ㄴㄷ(B-C), b = ㄷㄱ(C-A)인 삼각형. A는 원점, B는 오른쪽, C는 아래쪽.
const base = (c, a, b) => { must(a + b > c && b + c > a && c + a > b, "삼각형이 되는 길이"); const x = (b * b + c * c - a * a) / (2 * c), y = Math.sqrt(b * b - x * x); return [P(0, 0), P(c, 0), P(x, y)]; };
// 무게중심이 cen에 오게 옮기고(flip이면 거울에 비춰 뒤집고) rot도만큼 돌린다
const place = (tri, cen, rot, flip = false) => {
  const g = P((tri[0].x + tri[1].x + tri[2].x) / 3, (tri[0].y + tri[1].y + tri[2].y) / 3), co = Math.cos(rot * Math.PI / 180), si = Math.sin(rot * Math.PI / 180);
  return tri.map((v) => { let ux = v.x - g.x; const uy = v.y - g.y; if (flip) ux = -ux; return P(cen.x + ux * co - uy * si, cen.y + ux * si + uy * co); });
};
const centroid = (t) => P((t[0].x + t[1].x + t[2].x) / 3, (t[0].y + t[1].y + t[2].y) / 3);
const outward = (t, i, d = 24) => { const g = centroid(t), v = t[i], L = dist(v, g); return P(v.x + (v.x - g.x) / L * d, v.y + (v.y - g.y) / L * d); };
// 꼭짓점 i에서 두 변 사이의 안쪽 호(반지름 r)
const angArc = (t, i, r) => { const v = t[i], p = t[(i + 1) % 3], q = t[(i + 2) % 3], t1 = deg(v, p); const d = ((deg(v, q) - t1 + 540) % 360) - 180; return arcPts(v, r, t1, t1 + d, 10); };
const angMarks = (t, counts, r0 = 24, gap = 7) => counts.flatMap((n, i) => Array.from({ length: n }, (_, j) => angArc(t, i, r0 + j * gap)));
// 합동인 두 삼각형이 맞는지 확인: 대응하는 변·각이 같다
function congruent(t1, t2, label) {
  for (let i = 0; i < 3; i += 1) {
    const j = (i + 1) % 3;
    must(same(dist(t1[i], t1[j]), dist(t2[i], t2[j])), `${label}: 대응하는 변이 같아요`);
    must(same(angleAt(t1[i], t1[j], t1[(i + 2) % 3]), angleAt(t2[i], t2[j], t2[(i + 2) % 3])), `${label}: 대응하는 각이 같아요`);
  }
}
const inBox = (pts, label) => must(pts.every((p) => p.x > 120 && p.x < 520 && p.y > 36 && p.y < 322), `${label}: 그리는 칸 안에 있어요`);

// ── 따라 그리는 칸: △ㄱㄴㄷ ≡ △ㅂㄹㅁ (ㄱ↔ㅂ, ㄴ↔ㄹ, ㄷ↔ㅁ) ──
const k = 1.06, SIDES = [150 * k, 130 * k, 100 * k];
const T1 = place(base(...SIDES), P(232, 122), 0), T2 = place(base(...SIDES), P(402, 226), 150);
congruent(T1, T2, "첫째 칸");
must(dist(T1[0], T1[1]) > dist(T1[1], T1[2]) && dist(T1[1], T1[2]) > dist(T1[2], T1[0]), "ㄱㄴ > ㄴㄷ > ㄷㄱ(줄 3·2·1개)");
must(angleAt(T1[2], T1[0], T1[1]) > angleAt(T1[0], T1[1], T1[2]) && angleAt(T1[0], T1[1], T1[2]) > angleAt(T1[1], T1[2], T1[0]), "∠ㄷ > ∠ㄱ > ∠ㄴ(호 3·2·1개)");
inBox([...T1, ...T2, outward(T1, 0), outward(T1, 1), outward(T1, 2), outward(T2, 0), outward(T2, 1), outward(T2, 2)], "첫째 칸");
must(dist(centroid(T1), centroid(T2)) > 150, "두 삼각형이 겹치지 않아요");
const tri = (a, b, c) => [[a, b], [b, c], [c, a]];
const [nA, nB, nC, mA, mB, mC] = ["ㄱ", "ㄴ", "ㄷ", "ㅂ", "ㄹ", "ㅁ"];
const given = { segs: [...tri(...T1), ...tri(...T2)], dots: [...T1, ...T2], names: [[nA, outward(T1, 0)], [nB, outward(T1, 1)], [nC, outward(T1, 2)], [mA, outward(T2, 0)], [mB, outward(T2, 1)], [mC, outward(T2, 2)]] };
const sideTicks = [...tk(T1[0], T1[1], 3), ...tk(T2[0], T2[1], 3)], midTicks = [...tk(T1[1], T1[2], 2), ...tk(T2[1], T2[2], 2)], shortTicks = [...tk(T1[2], T1[0], 1), ...tk(T2[2], T2[0], 1)];
const angCounts = [2, 1, 3];                                                        // ∠ㄱ 호 2개, ∠ㄴ 호 1개, ∠ㄷ 호 3개
const marks = [...angMarks(T1, angCounts), ...angMarks(T2, angCounts)];

// ── 한 번 더 · 둘째 칸(돌려 놓은 삼각형), 셋째 칸(뒤집어 놓은 삼각형) ──
const make = (sides, rot1, cen2, rot2, flip, names) => {
  const a = place(base(...sides), P(232, 124), rot1), b = place(base(...sides), cen2, rot2, flip);
  congruent(a, b, "연습 칸"); inBox([...a, ...b, ...[0, 1, 2].flatMap((i) => [outward(a, i), outward(b, i)])], "연습 칸"); must(dist(centroid(a), centroid(b)) > 150, "연습 칸 삼각형이 겹치지 않아요");
  return { segs: [...tri(...a), ...tri(...b)], dots: [...a, ...b], names: [...[0, 1, 2].map((i) => [names[i], outward(a, i)]), ...[0, 1, 2].map((i) => [names[3 + i], outward(b, i)])] };
};
const given2 = make([140 * k, 112 * k, 92 * k], 15, P(405, 226), 205, false, ["ㅅ", "ㅇ", "ㅈ", "ㅋ", "ㅌ", "ㅊ"]);
const given3 = make([150 * k, 122 * k, 98 * k], 340, P(402, 226), 30, true, ["ㅅ", "ㅇ", "ㅈ", "ㅋ", "ㅌ", "ㅊ"]);

// 「∠」와 점 이름 사이에서 줄이 바뀌지 않게 붙인다
const nb = (v) => typeof v === "string" ? v.replace(/ ≡ /g, "\u00a0≡\u00a0").replace(/([∠△])(?=[ㄱ-ㅎ])/g, "$1\u2060") : Array.isArray(v) ? v.map(nb) : v && typeof v === "object" && v.constructor === Object ? Object.fromEntries(Object.entries(v).map(([kk, x]) => [kk, nb(x)])) : v;

export default nb({
  note: {
    title: "삼각형의 합동 조건과 대응 순서",
    film: "gp/congruence-conditions",
    given,
    tb: {
      goal: "합동인 두 삼각형에서 겹쳐지는 꼭짓점·변·각을 찾아 같은 표시를 하고, 합동을 기호로 대응 순서대로 써요.",
      heads: ["가장 긴 변", "중간 길이 변", "가장 짧은 변", "같은 각 표시", "합동 기호로 쓰기", "합동 조건", "이유 쓰기"],
      steps: [
        "삼각형 ㄱㄴㄷ과 삼각형 ㅂㄹㅁ은 합동이에요. 가장 긴 변 [[seg:ㄱㄴ]]과 겹쳐지는 변은 [[seg:ㅂㄹ]]이에요. 두 변에 짧은 줄을 세 개씩 그어요.",
        "다음으로 긴 변 [[seg:ㄴㄷ]]과 [[seg:ㄹㅁ]]에 짧은 줄을 두 개씩 그어요.",
        "가장 짧은 변 [[seg:ㄷㄱ]]과 [[seg:ㅁㅂ]]에 짧은 줄을 한 개씩 그어요.",
        "크기가 같은 각끼리 호를 그어요. ∠ㄴ과 ∠ㄹ은 호 한 개, ∠ㄱ과 ∠ㅂ은 호 두 개, ∠ㄷ과 ∠ㅁ은 호 세 개예요.",
        "합동을 기호 ≡로 써요. 점 ㄱ과 ㅂ, 점 ㄴ과 ㄹ, 점 ㄷ과 ㅁ이 짝이니 겹쳐지는 꼭짓점을 같은 순서로 써서 △ㄱㄴㄷ ≡ △ㅂㄹㅁ이에요.",
        "표시한 세 변의 길이가 각각 같으니 SSS 합동이에요. [[seg:ㄱㄴ]]과 양 끝의 ∠ㄱ, ∠ㄴ이 각각 같다고 보면 ASA 합동이라고도 할 수 있어요.",
        "왜 합동을 쓸 때 꼭짓점을 겹쳐지는 순서대로 맞춰 쓸까요? 한 줄로 써 봐요."
      ],
      know: ["두 삼각형은 서로 완전히 겹쳐져요. 돌려서 놓여 있을 뿐, 모양과 크기는 같아요.", "같은 길이의 변에는 짧은 줄을 같은 수만큼, 같은 크기의 각에는 호를 같은 수만큼 그려요.", "△는 삼각형, ≡는 합동을 나타내는 기호예요. 합동을 쓸 때는 겹쳐지는 꼭짓점을 같은 순서로 써요."],
      symbols: "△ㄱㄴㄷ은 점 ㄱ, ㄴ, ㄷ을 꼭짓점으로 하는 삼각형이에요. ≡는 합동을 나타내는 기호예요. [[seg:ㄱㄴ]]은 선분 ㄱㄴ이에요.",
      check: ["같은 길이의 변에 같은 수의 짧은 줄을 그렸나요?", "같은 크기의 각에 같은 수의 호를 그렸나요?", "합동 기호를 꼭짓점이 겹쳐지는 순서대로 썼나요?", "어떤 합동 조건인지 말할 수 있나요?"],
      think: ["△ㄱㄴㄷ ≡ △ㅁㅂㄹ처럼 꼭짓점 순서를 바꿔 쓰면 안 되는 이유는 무엇일까요?", "세 각이 각각 같은 두 삼각형은 항상 합동일까요? 이유와 함께 써 봐요."],
      key: ["합동인 두 삼각형에서 겹쳐지는 꼭짓점, 변, 각을 서로 대응한다고 해요.", "대응하는 변의 길이와 대응하는 각의 크기는 각각 같아요.", "합동을 쓸 때는 대응하는 꼭짓점을 같은 순서로 써요. 점 ㄱ, ㄴ, ㄷ과 점 ㅂ, ㄹ, ㅁ이 짝이라서 △ㄱㄴㄷ ≡ △ㅂㄹㅁ이에요.", "SSS, SAS, ASA 중 하나가 맞으면 두 삼각형은 합동이에요."],
      sample: "점 ㄱ과 ㅂ, 점 ㄴ과 ㄹ, 점 ㄷ과 ㅁ이 겹쳐지니까 △ㄱㄴㄷ ≡ △ㅂㄹㅁ이라고 써요. 꼭짓점을 대응하는 순서로 써야 어느 변과 어느 각이 같은지 바로 알 수 있어요.",
      third: "3 뒤집어 놓은 삼각형도 해 봐요"
    },
    given2,
    given3,
    think: ["꼭짓점 순서를 바꿔 쓰면 안 되는 이유는 무엇일까요?", "세 각이 각각 같은 두 삼각형은 항상 합동일까요?"],
    check: ["같은 길이의 변에 같은 수의 짧은 줄을 그렸어요.", "같은 크기의 각에 같은 수의 호를 그렸어요.", "합동 기호를 꼭짓점이 겹쳐지는 순서대로 썼어요.", "어떤 합동 조건인지 말했어요."],
    steps: [
      { short: "가장 긴 변 ㄱㄴ과 ㅂㄹ에 짧은 줄을 세 개씩 그어요.", say: "삼각형 ㄱㄴㄷ과 삼각형 ㅂㄹㅁ은 완전히 겹쳐지는 합동이에요. 가장 긴 변 ㄱㄴ과 겹쳐지는 변은 ㅂㄹ이에요. 두 변에 짧은 줄을 세 개씩 그어서 길이가 같다고 나타내요.", hint: "선분 ㄱㄴ의 한가운데와 선분 ㅂㄹ의 한가운데에 짧은 줄을 세 개씩 그어요.",
        ticks: sideTicks },
      { short: "다음으로 긴 변 ㄴㄷ과 ㄹㅁ에 짧은 줄을 두 개씩 그어요.", say: "다음으로 긴 변은 ㄴㄷ이에요. 겹쳐지는 변은 ㄹㅁ이에요. 두 변에 짧은 줄을 두 개씩 그어요.", hint: "한가운데에 짧은 줄을 두 개씩.",
        ticks: midTicks },
      { short: "가장 짧은 변 ㄷㄱ과 ㅁㅂ에 짧은 줄을 한 개씩 그어요.", say: "가장 짧은 변은 ㄷㄱ이에요. 겹쳐지는 변은 ㅁㅂ이에요. 두 변에 짧은 줄을 한 개씩 그어요.", hint: "한가운데에 짧은 줄을 한 개씩.",
        ticks: shortTicks },
      { short: "같은 크기의 각끼리 호를 그어요. ㄴ과 ㄹ은 한 개, ㄱ과 ㅂ은 두 개, ㄷ과 ㅁ은 세 개.", say: "이번에는 크기가 같은 각에 호를 그려요. 각 ㄴ과 각 ㄹ에는 호를 한 개, 각 ㄱ과 각 ㅂ에는 호를 두 개, 각 ㄷ과 각 ㅁ에는 호를 세 개 그려요.", hint: "꼭짓점에서 두 변 사이에 호를 그어요. 호가 여러 개면 안쪽부터 차례로.",
        guide: marks, need: 0.5 },
      { short: "합동 기호로 써요. 겹쳐지는 꼭짓점을 같은 순서로: △ㄱㄴㄷ ≡ △ㅂㄹㅁ.", say: "합동은 기호 ≡로 나타내요. 점 ㄱ과 ㅂ, 점 ㄴ과 ㄹ, 점 ㄷ과 ㅁ이 겹쳐지니까, 꼭짓점을 같은 순서로 써서 삼각형 ㄱㄴㄷ 합동 삼각형 ㅂㄹㅁ이라고 써요. 아래 줄에 직접 써 볼까요?", hint: "예: △ㄱㄴㄷ ≡ △ㅂㄹㅁ. 겹쳐지는 꼭짓점끼리 같은 자리에 써요.", write: true, sample: "△ㄱㄴㄷ ≡ △ㅂㄹㅁ" },
      { short: "세 변이 각각 같으니 SSS 합동이에요.", say: "표시한 세 변의 길이가 각각 같으니 SSS 합동이에요. 선분 ㄱㄴ과 그 양 끝의 각 ㄱ, 각 ㄴ이 각각 같다고 보면, ASA 합동이라고도 말할 수 있어요.", hint: "표시한 변과 각을 손가락으로 짚으며 말해 봐요." },
      { short: "왜 꼭짓점을 겹쳐지는 순서대로 쓰는지 아래 줄에 한 줄로 써요.", say: "합동을 쓸 때 꼭짓점을 겹쳐지는 순서대로 쓰면, 같은 자리에 있는 꼭짓점끼리 서로 대응해요. 그래서 어느 변과 어느 각이 같은지 바로 알 수 있어요. 왜 순서를 맞춰 쓰는지 한 줄로 써 볼까요?", hint: "예: 같은 자리에 쓴 꼭짓점끼리 겹쳐지는 짝이라서 같은 변과 같은 각을 바로 알 수 있어요.", write: true, sample: "같은 자리에 쓴 꼭짓점끼리 겹쳐지는 짝이에요. 그래서 어느 변과 어느 각이 같은지 바로 알 수 있어요." }
    ],
    done: "합동인 두 삼각형은 대응하는 변과 각이 각각 같아요. 합동은 대응하는 꼭짓점을 같은 순서로 써서 나타내요."
  },
  extra: {
    cover: {
      figTitle: "합동 조건과 대응 순서",
      figSub: "겹쳐지는 두 삼각형에서 짝이 되는 꼭짓점·변·각을 찾아 같은 표시를 해요.",
      drop: "모",
      lead: "양과 크기가 똑같아서 완전히 겹쳐지는 두 도형을 합동이라고 해요. 겹쳐질 때 서로 포개지는 꼭짓점, 변, 각을 대응한다고 해요.",
      body: "합동인 두 삼각형은 대응하는 변의 길이와 대응하는 각의 크기가 각각 같아요. 그래서 합동을 기호로 쓸 때는 대응하는 꼭짓점을 같은 순서로 맞춰 써요. 오늘은 같은 변과 같은 각에 표시를 하면서 대응 순서를 찾아 써 봐요.",
      pre: ["두 삼각형이 완전히 겹쳐지려면 무엇이 서로 같아야 할까요?", "합동을 기호로 쓸 때 꼭짓점 이름은 아무 순서로나 써도 될까요?"],
      chips: ["합동", "대응", "변 표시", "각 표시", "개념 정리", "혼자 해 보기", "이유 쓰기", "스스로 확인"],
      noteQ: "합동인 두 삼각형에서 어느 꼭짓점끼리 짝일까요?",
      terms: [["대응", "합동인 두 도형을 포갰을 때 서로 겹쳐지는 꼭짓점·변·각의 짝"], ["≡", "합동을 나타내는 기호"]]
    },
    concept: {
      sections: [
        { h: "A", t: "합동과 대응", items: ["모양과 크기가 똑같아서 완전히 겹쳐지는 두 도형을 {a}이라고 해요.", "겹쳐지는 꼭짓점, 변, 각을 서로 {b}한다고 해요.", "합동인 두 도형에서 대응하는 변의 길이와 대응하는 각의 크기는 각각 {c}요."] },
        { flow: [["꼭짓점 짝", "겹쳐지는 점끼리", "ㄱ ↔ ㅂ"], ["변·각 표시", "같은 줄, 같은 호", "줄 수, 호 수"], ["기호로 쓰기", "대응 순서대로", "△ㄱㄴㄷ ≡ △ㅂㄹㅁ"]] },
        { h: "B", t: "합동 조건", items: ["세 변의 길이가 각각 같으면 합동이에요. 이것은 {d} 합동이에요.", "두 변의 길이와 그 {e}이 각각 같으면 합동이에요. 이것은 SAS 합동이에요.", "한 변의 길이와 그 양 끝 각의 크기가 각각 같으면 합동이에요. 이것은 {f} 합동이에요."] },
        { h: "C", t: "대응 순서", items: ["합동을 기호로 쓸 때는 {g} 꼭짓점을 같은 순서로 써요.", "△ㄱㄴㄷ ≡ △ㅂㄹㅁ에서 점 ㄱ과 짝인 꼭짓점은 점 {h}이에요.", "그래서 [[seg:ㄴㄷ]]과 선분 {i}의 길이가 같아요."] }
      ],
      ans: { a: "합동", b: "대응", c: "같아", d: "SSS", e: "끼인각", f: "ASA", g: "대응하는", h: "ㅂ", i: "ㄹㅁ" },
      chartTitle: "겹쳐지는 두 삼각형의 짝",
      chartNotes: ["같은 길이의 변에는 같은 수의 짧은 줄을 그려요.", "같은 크기의 각에는 같은 수의 호를 그려요.", "겹쳐지는 꼭짓점끼리 같은 순서로 써서 △ㄱㄴㄷ ≡ △ㅂㄹㅁ이라고 해요."],
      table: { head: ["합동 조건", "같아야 하는 것", "기억하는 말"], rows: [["SSS", "세 변의 길이", "변 · 변 · 변"], ["SAS", "두 변과 그 사이의 각", "변 · 각 · 변"], ["ASA", "한 변과 그 양 끝 각", "각 · 변 · 각"]] },
      plusH: "더 알아보기 · 합동이면 알 수 있는 것",
      plusT: "합동인 삼각형은 대응하는 변의 길이와 각의 크기가 모두 같아요. 그래서 합동 조건 중 하나만 확인해도 나머지 변과 각이 모두 같다는 것을 알 수 있어요. 세 각만 같은 것은 합동 조건이 아니에요.",
      sideNote: ["그림 읽기", "짧은 줄의 수와 호의 수가 같은 변끼리, 각끼리가 서로 대응해요. 돌리거나 뒤집어 놓아도 마찬가지예요."],
      chartSvg: (() => {
        const INK = "#1b1815", SOFT = "#8c877d", BL = "#2a5ab0", f = (n) => Math.round(n * 10) / 10;
        const T = (x, y, s, w = 600, c = INK, sz = 12) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="${w}" fill="${c}" font-family="GP Sans, sans-serif">${s}</text>`;
        const sc = 0.52, sides = SIDES.map((v) => v * sc);
        const c1 = place(base(...sides), P(70, 70), 0), c2 = place(base(...sides), P(172, 126), 150);
        congruent(c1, c2, "그림");
        const path = (pts, st, w = 1.1) => `<path d="${pts.map((p, i) => `${i ? "L" : "M"}${f(p.x)} ${f(p.y)}`).join("")}" fill="none" stroke="${st}" stroke-width="${w}"/>`;
        const ln = (a, b, col = INK, w = 1.5) => `<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" stroke="${col}" stroke-width="${w}"/>`;
        const dot = (p) => `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="2.6" fill="${INK}"/>`;
        const tickLines = (a, b, n) => tk(a, b, n).map((t) => { const mx = (t.a.x + t.b.x) / 2, my = (t.a.y + t.b.y) / 2, L = dist(a, b), nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L; return `<line x1="${f(mx + nx * 5)}" y1="${f(my + ny * 5)}" x2="${f(mx - nx * 5)}" y2="${f(my - ny * 5)}" stroke="${BL}" stroke-width="1.3"/>`; }).join("");
        const one = (t) => [0, 1, 2].map((i) => ln(t[i], t[(i + 1) % 3])).join("") + tickLines(t[0], t[1], 3) + tickLines(t[1], t[2], 2) + tickLines(t[2], t[0], 1) + angMarks(t, angCounts, 12, 4).map((a) => path(a, BL, 1)).join("") + t.map(dot).join("");
        const nm = (t, ns) => ns.map((s, i) => { const o = outward(t, i, 15); return T(o.x, o.y + 4, s, 600, INK, 12); }).join("");
        return `<svg viewBox="0 0 240 210" role="img" aria-label="겹쳐지는 두 삼각형에서 같은 변과 같은 각에 같은 표시를 한 그림">
          ${one(c1)}${one(c2)}${nm(c1, [nA, nB, nC])}${nm(c2, [mA, mB, mC])}
          ${T(118, 104, "≡", 700, BL, 22)}${T(120, 204, "△ㄱㄴㄷ ≡ △ㅂㄹㅁ", 600, SOFT)}
          </svg>`;
      })()
    }
  }
});
