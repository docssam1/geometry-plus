// s2:7 삼각형이 하나로 정해지는 조건 — SSS·SAS·ASA(영상 gp/determine-triangle).
// 따라 그리는 칸은 세 변(SSS)으로 삼각형을 그리고, 둘째 칸은 두 변과 끼인각(SAS), 셋째 칸은 세 각이 같은 삼각형(정삼각형) 둘을 그려 크기가 다름을 본다.
// 점은 모두 원과 원의 교점으로 계산하고, 같다고 말한 길이·각은 아래에서 1e-6 안으로 확인한다.
const P = (x, y) => ({ x, y });
const arcPts = (c, r, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)); });
const linePts = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => P(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n));
const polar = (c, r, deg) => P(c.x + r * Math.cos(deg * Math.PI / 180), c.y + r * Math.sin(deg * Math.PI / 180));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const dirDeg = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
const angleAt = (v, a, b) => { const x = dirDeg(v, a) - dirDeg(v, b); return Math.abs(((x + 540) % 360) - 180); };
const must = (ok, msg) => { if (!ok) throw new Error("s2:7 " + msg); };
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
// 두 원(중심 c1 반지름 r1, 중심 c2 반지름 r2)의 교점 둘
const circInt = (c1, r1, c2, r2) => { const d = dist(c1, c2); must(d < r1 + r2 && d > Math.abs(r1 - r2), "두 원이 만나지 않아요"); const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(r1 * r1 - a * a), ux = (c2.x - c1.x) / d, uy = (c2.y - c1.y) / d, mx = c1.x + a * ux, my = c1.y + a * uy; return [P(mx - h * uy, my + h * ux), P(mx + h * uy, my - h * ux)]; };
const upper = (c) => (c[0].y < c[1].y ? c[0] : c[1]);
// 같은 길이 표시 n줄(선분 ab의 한가운데)
const tk = (a, b, n = 1) => { const L = dist(a, b), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; return Array.from({ length: n }, (_, i) => { const o = (i - (n - 1) / 2) * 8, c = P(mx + ux * o, my + uy * o); return { a: P(c.x - ux * 0.5, c.y - uy * 0.5), b: P(c.x + ux * 0.5, c.y + uy * 0.5) }; }); };

// ── 따라 그리는 칸(세 변): 주어진 세 선분 ㄱㄴ = 밑변, ㄷㄹ = ㅈㅊ, ㅁㅂ = ㅇㅊ ──
const la = 200, lb = 165, lc = 135;
const y0 = 54, S1 = [P(200, y0), P(200 + la, y0)], S2 = [P(200, y0 + 28), P(200 + lb, y0 + 28)], S3 = [P(200, y0 + 56), P(200 + lc, y0 + 56)];
const Ob = P(200, 292), Zb = polar(Ob, la, 0), baseL = P(175, 292), baseR = P(430, 292);
const Ch = upper(circInt(Ob, lc, Zb, lb));                                    // 두 호의 위쪽 교점 ㅊ
must(near(dist(Ob, Zb), dist(...S1)) && near(dist(Zb, Ch), dist(...S2)) && near(dist(Ob, Ch), dist(...S3)), "세 변이 각각 주어진 선분과 같아요");
must(lb + lc > la && la + lb > lc && la + lc > lb, "삼각형이 되는 길이");
must(Ch.y > S3[0].y + 40 && Ch.x > Ob.x && Ch.x < Zb.x, "꼭짓점 ㅊ의 자리");
const angC = dirDeg(Ob, Ch), angZ = dirDeg(Zb, Ch);

// ── 둘째 칸(두 변과 끼인각) ──
const sticks = (x, y, ls) => ls.map((l, i) => [P(x, y + i * 28), P(x + l, y + i * 28)]);
const q2 = sticks(170, 48, [170, 120]);
const V2 = P(405, 150), th2 = 58, M2 = polar(V2, 105, 0), N2 = polar(V2, 105, -th2), K2 = P(170, 290), K2end = P(450, 290);
must(near(angleAt(V2, M2, N2), th2) && M2.x < 525 && dist(...q2[0]) + 170 < V2.x - 40, "연습 칸의 끼인각");
const given2 = {
  segs: [...q2, [V2, M2], [V2, N2], [K2, K2end]], dots: [...q2.flat(), V2, M2, N2, K2],
  names: [["ㅅ", P(q2[0][0].x - 16, q2[0][0].y + 2)], ["ㅎ", P(q2[0][1].x + 16, q2[0][1].y + 2)], ["ㅌ", P(q2[1][0].x - 16, q2[1][0].y + 2)], ["ㅍ", P(q2[1][1].x + 16, q2[1][1].y + 2)], ["ㅂ", P(V2.x - 4, V2.y + 24)], ["ㅁ", P(M2.x + 4, M2.y + 22)], ["ㅋ", P(N2.x + 16, N2.y - 8)], ["ㅇ", P(K2.x - 4, K2.y + 24)]]
};
// ── 셋째 칸(세 각만): 길이가 다른 두 선분 위에 정삼각형을 하나씩 그린다 ──
const e1 = [P(150, 290), P(250, 290)], e2 = [P(290, 290), P(490, 290)];
const eq = (a, b) => upper(circInt(a, dist(a, b), b, dist(a, b)));
const t1 = eq(...e1), t2 = eq(...e2);
must(near(angleAt(t1, e1[0], e1[1]), 60) && near(angleAt(e1[0], e1[1], t1), 60) && near(angleAt(e2[0], e2[1], t2), 60) && near(angleAt(t2, e2[0], e2[1]), 60), "정삼각형의 세 각은 60°");
must(dist(...e2) > dist(...e1) * 1.5 && t2.y > 20, "두 삼각형의 크기가 달라요");
const given3 = { segs: [e1, e2], dots: [...e1, ...e2], names: [["ㅅ", P(e1[0].x - 4, e1[0].y + 24)], ["ㅇ", P(e1[1].x + 4, e1[1].y + 24)], ["ㅈ", P(e2[0].x - 4, e2[0].y + 24)], ["ㅊ", P(e2[1].x + 4, e2[1].y + 24)]] };

export default {
  note: {
    title: "삼각형이 하나로 정해지는 조건 — SSS·SAS·ASA",
    film: "gp/determine-triangle",
    given: { segs: [S1, S2, S3], dots: [...S1, ...S2, ...S3, Ob], names: [["ㄱ", P(S1[0].x - 16, S1[0].y + 2)], ["ㄴ", P(S1[1].x + 16, S1[1].y + 2)], ["ㄷ", P(S2[0].x - 16, S2[0].y + 2)], ["ㄹ", P(S2[1].x + 16, S2[1].y + 2)], ["ㅁ", P(S3[0].x - 16, S3[0].y + 2)], ["ㅂ", P(S3[1].x + 16, S3[1].y + 2)], ["ㅇ", P(Ob.x - 16, Ob.y + 22)]] },
    tb: {
      goal: "세 변의 길이로 삼각형을 그려 하나로 정해지는 것을 확인하고, 두 변과 끼인각, 세 각만 알 때는 어떻게 다른지 알아봐요.",
      heads: ["곧은 선 긋기", "밑변 옮기기", "점 ㅇ에서 호", "점 ㅈ에서 호", "삼각형 완성", "같은 길이 표시", "이유 쓰기"],
      steps: [
        "자로 점 ㅇ을 지나는 가로로 곧은 선을 길게 그어요. 이 선이 삼각형의 밑변이 될 자리예요.",
        "바늘을 점 ㄱ에, 연필 끝을 점 ㄴ에 맞춰 [[seg:ㄱㄴ]]의 길이만큼 벌려요. 바늘을 점 ㅇ에 꽂고 선과 만나는 곳에 점을 찍어 점 ㅈ이라고 써요.",
        "[[seg:ㅁㅂ]]의 길이만큼 벌려 바늘을 점 ㅇ에 꽂고, 선 위쪽에 호를 그어요.",
        "[[seg:ㄷㄹ]]의 길이만큼 벌려 바늘을 점 ㅈ에 꽂고 호를 그어요. 두 호가 만난 점이 점 ㅊ이에요.",
        "점 ㅇ과 점 ㅊ, 점 ㅈ과 점 ㅊ을 자로 이어 삼각형 ㅇㅈㅊ을 완성해요.",
        "길이가 같은 변끼리 짧은 줄로 표시해요. [[seg:ㄱㄴ]]과 [[seg:ㅇㅈ]]은 세 줄, [[seg:ㄷㄹ]]과 [[seg:ㅈㅊ]]은 두 줄, [[seg:ㅁㅂ]]과 [[seg:ㅇㅊ]]은 한 줄이에요.",
        "왜 세 변의 길이가 정해지면 삼각형이 하나로 정해질까요? 한 줄로 써 봐요."
      ],
      know: ["눈금 없는 자와 컴퍼스만 써요. 그린 호는 지우지 않고 남겨 둬요.", "파란 ○는 컴퍼스 바늘을 꽂는 곳이에요. 같은 점에 바늘을 다시 꽂을 때는 ○를 새로 그리지 않아요.", "삼각형이 하나로 정해진다는 말은, 같은 값으로 그린 삼각형이 모두 모양과 크기가 똑같다는 뜻이에요."],
      symbols: "[[seg:ㄱㄴ]], [[seg:ㄷㄹ]], [[seg:ㅁㅂ]]은 주어진 세 선분이에요. 삼각형 ㅇㅈㅊ의 세 변이 이 길이를 하나씩 가져요. SSS는 세 변(Side)의 길이가 정해진 경우를 뜻해요.",
      check: ["컴퍼스를 세 선분의 길이에 각각 맞춰 호를 그렸나요?", "두 호가 만난 점 ㅊ을 점 ㅇ, 점 ㅈ과 이었나요?", "두 변과 끼인각으로도 삼각형을 그렸나요?", "세 각이 같은 두 삼각형을 그려 크기를 비교했나요?"],
      think: ["세 변의 길이를 알 때와 세 각의 크기만 알 때, 삼각형이 하나로 정해지는 쪽은 어느 쪽일까요? 이유와 함께 써 봐요.", "세 각이 각각 같은 두 삼각형은 서로 겹쳐질까요? 그린 그림으로 확인해 봐요."],
      key: ["세 변의 길이(SSS)가 정해지면 삼각형이 하나로 정해져요.", "두 변의 길이와 그 사이의 각(SAS)이 정해져도 삼각형이 하나로 정해져요.", "한 변의 길이와 그 양 끝의 두 각(ASA)이 정해져도 삼각형이 하나로 정해져요.", "세 각만 정해지면 크기가 다른 삼각형이 여러 개 나와서 하나로 정해지지 않아요."],
      sample: "점 ㅊ은 점 ㅇ에서 [[seg:ㅁㅂ]]만큼, 점 ㅈ에서 [[seg:ㄷㄹ]]만큼 떨어진 곳이에요. 그런 점은 선 위쪽에 하나뿐이라서 세 변이 정해지면 삼각형도 하나로 정해져요.",
      third: "3 세 각이 모두 60°인 삼각형을 두 개 그려 봐요"
    },
    given2,
    given3,
    think: ["세 변의 길이를 알 때와 세 각의 크기만 알 때, 삼각형이 하나로 정해지는 쪽은 어느 쪽일까요?", "세 각이 각각 같은 두 삼각형은 서로 겹쳐질까요?"],
    check: ["컴퍼스를 세 선분의 길이에 각각 맞춰 호를 그렸어요.", "점 ㅊ을 점 ㅇ, 점 ㅈ과 이었어요.", "두 변과 끼인각으로도 삼각형을 그렸어요.", "세 각이 같은 두 삼각형을 그려 크기를 비교했어요."],
    steps: [
      { short: "자로 점 ㅇ을 지나는 곧은 선을 길게 그어요.", say: "먼저 점 ㅇ을 지나는 가로로 곧은 선을 자로 길게 그어요. 이 선이 삼각형의 밑변이 될 자리예요.", hint: "자: 점 ㅇ에 맞춰 가로로 대요. 선은 길게, 한 번에 곧게.",
        demo: { ruler: { a: baseL, b: baseR } }, guide: [linePts(baseL, baseR)], need: 0.7 },
      { short: "컴퍼스를 ㄱㄴ의 길이만큼 벌려 ㅇ에서 선 위에 표시해요. 그 점이 ㅈ.", say: "바늘을 점 ㄱ에, 연필 끝을 점 ㄴ에 맞춰 선분 ㄱㄴ의 길이만큼 벌려요. 그 간격 그대로 바늘을 점 ㅇ에 꽂고 선과 만나는 곳을 표시해요. 그 점이 ㅈ이에요.", hint: "바늘: 점 ㅇ. 호는 선을 가로질러 짧게만 그어도 돼요.",
        pin: { at: Ob, name: "ㅇ" }, rings: [{ at: S1[0], name: "ㄱ" }, { at: S1[1], name: "ㄴ" }], arcs: [{ c: Ob, r: la, a0: -9, a1: 9 }], need: 0.6, dots: [Zb], names: [["ㅈ", P(Zb.x + 22, Zb.y + 18)]] },
      { short: "컴퍼스를 ㅁㅂ의 길이만큼 벌려, 바늘을 ㅇ에 꽂고 위쪽에 호를 그어요.", say: "이번에는 컴퍼스를 선분 ㅁㅂ의 길이만큼 벌려요. 바늘을 다시 점 ㅇ에 꽂고, 선 위쪽에 호를 그려요.", hint: "바늘: 점 ㅇ(그대로). 연필 끝: 선분 ㅁㅂ의 길이. 호는 위쪽으로 크게 그어요.",
        rings: [{ at: S3[0], name: "ㅁ" }, { at: S3[1], name: "ㅂ" }], arcs: [{ c: Ob, r: lc, a0: angC - 18, a1: angC + 18 }], need: 0.6 },
      { short: "컴퍼스를 ㄷㄹ의 길이만큼 벌려, 바늘을 ㅈ에 꽂고 호를 그어요. 만난 점이 ㅊ.", say: "컴퍼스를 선분 ㄷㄹ의 길이만큼 벌려요. 바늘을 점 ㅈ에 꽂고 호를 그어요. 두 호가 위쪽에서 만나는 점이 ㅊ이에요.", hint: "바늘: 점 ㅈ. 아까 그은 호와 만나도록 그어요.",
        pin: { at: Zb, name: "ㅈ" }, rings: [{ at: S2[0], name: "ㄷ" }, { at: S2[1], name: "ㄹ" }], arcs: [{ c: Zb, r: lb, a0: angZ - 18, a1: angZ + 18 }], need: 0.6, dots: [Ch], names: [["ㅊ", P(Ch.x + 2, Ch.y - 26)]] },
      { short: "ㅇ과 ㅊ, ㅈ과 ㅊ을 자로 이어 삼각형 ㅇㅈㅊ을 완성해요.", say: "점 ㅇ과 점 ㅊ, 점 ㅈ과 점 ㅊ을 자로 이어요. 이렇게 삼각형 ㅇㅈㅊ이 완성돼요.", hint: "자: 점 ㅇ과 점 ㅊ에 맞춰요. 그다음 점 ㅈ과 점 ㅊ에 맞춰요.",
        rings: [{ at: Ob, name: "ㅇ" }, { at: Ch, name: "ㅊ" }], demo: { ruler: { a: Ob, b: Ch } }, guide: [linePts(Ob, Ch), linePts(Zb, Ch)], need: 0.6 },
      { short: "같은 길이 표시: ㄱㄴ·ㅇㅈ은 세 줄, ㄷㄹ·ㅈㅊ은 두 줄, ㅁㅂ·ㅇㅊ은 한 줄.", say: "길이가 같은 변끼리 짧은 줄로 표시해요. 선분 ㄱㄴ과 선분 ㅇㅈ에는 세 줄, 선분 ㄷㄹ과 선분 ㅈㅊ에는 두 줄, 선분 ㅁㅂ과 선분 ㅇㅊ에는 한 줄이에요.", hint: "한가운데에 짧은 줄을 같은 수만큼 그어요.",
        ticks: [...tk(S1[0], S1[1], 3), ...tk(Ob, Zb, 3), ...tk(S2[0], S2[1], 2), ...tk(Zb, Ch, 2), ...tk(S3[0], S3[1], 1), ...tk(Ob, Ch, 1)] },
      { short: "왜 세 변이 정해지면 삼각형이 하나로 정해지는지 아래 줄에 한 줄로 써요.", say: "점 ㅊ은 점 ㅇ에서 선분 ㅁㅂ만큼, 점 ㅈ에서 선분 ㄷㄹ만큼 떨어진 곳이에요. 그 두 조건을 모두 만족하는 점은 선 위쪽에 하나뿐이에요. 왜 삼각형이 하나로 정해지는지 한 줄로 써 볼까요?", hint: "예: 두 호가 만나는 점이 하나뿐이라서 세 변이 정해지면 삼각형도 하나예요.", write: true, sample: "점 ㅊ은 점 ㅇ에서 ㅁㅂ만큼, 점 ㅈ에서 ㄷㄹ만큼 떨어진 곳이에요. 그런 점은 선 위쪽에 하나뿐이라서 삼각형도 하나로 정해져요." }
    ],
    done: "세 변의 길이가 정해지면 삼각형이 하나로 정해져요. 두 변과 끼인각, 한 변과 양 끝 각도 마찬가지예요."
  },
  extra: {
    cover: {
      figTitle: "삼각형이 하나로 정해지려면",
      figSub: "어떤 값을 알려 주면 삼각형을 똑같이 그릴 수 있는지, 컴퍼스로 직접 그리며 비교해요.",
      drop: "삼",
      lead: "각형을 똑같이 그리려면 세 변과 세 각을 모두 알려 줘야 할까요? 그렇지 않아요. 몇 가지만 알아도 삼각형이 하나로 정해지는 경우가 있어요.",
      body: "세 변의 길이(SSS), 두 변과 그 사이의 각(SAS), 한 변과 그 양 끝 각(ASA)이에요. 앞에서 컴퍼스로 하나씩 그려 본 것들이에요. 그런데 세 각만 알려 주면 어떻게 될까요? 오늘은 이 조건들을 비교하고, 세 각만으로는 왜 안 되는지도 그려서 확인해 봐요.",
      pre: ["세 변의 길이를 알면 삼각형을 똑같이 그릴 수 있을까요?", "세 각의 크기만 알려 주면 삼각형이 하나로 정해질까요?"],
      chips: ["SSS", "SAS", "ASA", "따라 그리기", "개념 정리", "혼자 해 보기", "세 각만으로는", "스스로 확인"],
      noteQ: "삼각형을 똑같이 그리려면 무엇을 알려 줘야 할까요?",
      terms: [["끼인각", "삼각형에서 두 변 사이에 낀 각"], ["합동", "모양과 크기가 똑같아서 완전히 겹쳐지는 두 도형"]]
    },
    concept: {
      sections: [
        { h: "A", t: "하나로 정해지는 세 가지", items: ["세 변의 길이가 정해지면 삼각형이 하나로 정해져요. 이것을 {a}라고 해요.", "두 변의 길이와 그 {b}이 정해져도 하나로 정해져요. 이것은 SAS예요.", "한 변의 길이와 그 양 끝의 두 {c}이 정해져도 하나로 정해져요. 이것은 ASA예요."] },
        { flow: [["SSS", "세 변의 길이", "두 호가 만나는 점"], ["SAS", "두 변과 끼인각", "각 옮기고 길이 옮기기"], ["ASA", "한 변과 양 끝 각", "각을 두 번 옮기기"]] },
        { h: "B", t: "세 각만 알 때", items: ["세 각이 같아도 삼각형의 {d}는 얼마든지 달라질 수 있어요.", "세 각이 같고 크기만 다른 두 삼각형은 모양은 같지만 {e}이 아니에요."] },
        { h: "C", t: "왜 그럴까요", items: ["SSS, SAS, ASA는 호나 반직선이 만나는 점이 {f}뿐이라서 삼각형이 하나로 정해져요.", "각이 같은 삼각형의 세 변을 모두 {g}배로 늘여도 세 각은 그대로예요.", "그래서 세 각만으로는 삼각형을 하나로 정할 수 없어요. 앞의 세 조건에는 모두 {h}의 길이가 들어 있어요."] }
      ],
      ans: { a: "SSS", b: "끼인각", c: "각", d: "크기", e: "합동", f: "하나", g: "2", h: "변" },
      chartTitle: "세 각이 같아도 크기가 달라요",
      chartNotes: ["큰 삼각형과 작은 삼각형은 세 각이 각각 같아요.", "그래도 변의 길이는 달라서 하나로 정해지지 않아요.", "세 각만 알려 주면 크기가 다른 삼각형을 얼마든지 그릴 수 있어요."],
      table: { head: ["알려 준 것", "삼각형이 하나로 정해질까요?", "이름"], rows: [["세 변의 길이", "정해져요", "SSS"], ["두 변과 끼인각", "정해져요", "SAS"], ["한 변과 양 끝 각", "정해져요", "ASA"], ["세 각의 크기", "정해지지 않아요", "합동 조건 아님"]] },
      plusH: "더 알아보기 · 합동 조건",
      plusT: "두 삼각형이 SSS, SAS, ASA 중 하나를 만족하면 서로 완전히 겹쳐지는 합동이에요. 세 각만 같은 것은 합동 조건이 아니에요. 합동 조건은 다음 편에서 대응 순서와 함께 정리해요.",
      sideNote: ["그림 읽기", "파란 ○는 컴퍼스 바늘을 꽂는 곳이에요. 호는 지우지 않고 남겨 둬요."],
      chartSvg: (() => {
        const INK = "#1b1815", SOFT = "#8c877d", BL = "#2a5ab0", f = (n) => Math.round(n * 10) / 10;
        const T = (x, y, s, w = 600, c = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="${w}" fill="${c}" font-family="GP Sans, sans-serif">${s}</text>`;
        const ln = (a, b, col = INK, w = 1.5, d = "") => `<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" stroke="${col}" stroke-width="${w}"${d}/>`;
        const path = (pts, st, w = 1.2) => `<path d="${pts.map((p, i) => `${i ? "L" : "M"}${f(p.x)} ${f(p.y)}`).join("")}" fill="none" stroke="${st}" stroke-width="${w}"/>`;
        const dot = (p, col = INK) => `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="3" fill="${col}"/>`;
        // 세 각이 같은 큰·작은 삼각형(왼쪽 아래 꼭짓점을 공유): 밑각 50°, 60°
        const a = 50, b = 60, bl = P(30, 160), base = 172, ta = Math.tan(a * Math.PI / 180), tb = Math.tan(b * Math.PI / 180);
        const hh = base * ta * tb / (ta + tb), apex = P(bl.x + hh / ta, bl.y - hh), br = P(bl.x + base, bl.y);
        const s = 0.5, sApex = P(bl.x + (apex.x - bl.x) * s, bl.y + (apex.y - bl.y) * s), sBr = P(bl.x + base * s, bl.y);
        must(near(angleAt(bl, br, apex), a) && near(angleAt(br, bl, apex), b) && near(angleAt(bl, sBr, sApex), a) && near(angleAt(sBr, bl, sApex), b), "그림의 두 삼각형은 각이 같아요");
        const sweep = (v, p, q, r) => { const t1 = dirDeg(v, p); let d = dirDeg(v, q) - t1; d = ((d + 540) % 360) - 180; return path(arcPts(v, r, t1, t1 + d, 10), BL); };
        return `<svg viewBox="0 0 240 210" role="img" aria-label="세 각이 같고 크기가 다른 두 삼각형">
          ${ln(bl, br)}${ln(bl, apex)}${ln(br, apex)}
          ${ln(sBr, sApex, BL, 1.6, ' stroke-dasharray="5 4"')}${ln(sApex, bl, BL, 1.6, ' stroke-dasharray="5 4"')}${ln(bl, sBr, BL, 1.6, ' stroke-dasharray="5 4"')}
          ${sweep(bl, br, apex, 26)}${sweep(br, bl, apex, 22)}${sweep(sBr, bl, sApex, 16)}${sweep(apex, bl, br, 18)}${sweep(sApex, bl, sBr, 13)}
          ${dot(bl)}${dot(br)}${dot(apex)}${dot(sBr, BL)}${dot(sApex, BL)}
          ${T(apex.x + 44, apex.y + 6, "큰 삼각형", 500, SOFT)}${T(sApex.x + 56, sApex.y + 24, "작은 삼각형", 500, BL)}
          ${T(120, 196, "세 각은 같고 크기만 달라요", 500)}
          </svg>`;
      })()
    }
  }
};
