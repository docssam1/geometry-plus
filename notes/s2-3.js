// s2:2 같은 크기의 각 만들기 — 두 호의 교점은 두 원의 교점 공식으로 구하고, 삼각형 ㅇㄷㄹ과 ㅈㅁㅂ의 세 변이 각각 같은지 코드에서 확인한다.
const P = (x, y) => ({ x, y });
const arcPts = (c, r, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)); });
const linePts = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => P(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n));
const polar = (c, r, deg) => P(c.x + r * Math.cos(deg * Math.PI / 180), c.y + r * Math.sin(deg * Math.PI / 180));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const dirDeg = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
const angleAt = (v, a, b) => { const x = dirDeg(v, a) - dirDeg(v, b); return Math.abs(((x + 540) % 360) - 180); };
const must = (ok, msg) => { if (!ok) throw new Error("s2:2 " + msg); };
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
// 두 원(중심 c1 반지름 r1, 중심 c2 반지름 r2)의 교점 둘
const circInt = (c1, r1, c2, r2) => { const d = dist(c1, c2); must(d < r1 + r2 && d > Math.abs(r1 - r2), "두 원이 만나지 않아요"); const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(r1 * r1 - a * a), ux = (c2.x - c1.x) / d, uy = (c2.y - c1.y) / d, mx = c1.x + a * ux, my = c1.y + a * uy; return [P(mx - h * uy, my + h * ux), P(mx + h * uy, my - h * ux)]; };
// 같은 길이 표시 n줄(선분 ab의 한가운데)
const tk = (a, b, n = 1) => { const L = dist(a, b), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; return Array.from({ length: n }, (_, i) => { const o = (i - (n - 1) / 2) * 8, c = P(mx + ux * o, my + uy * o); return { a: P(c.x - ux * 0.5, c.y - uy * 0.5), b: P(c.x + ux * 0.5, c.y + uy * 0.5) }; }); };

const th = 52, r = 80;
const O = P(150, 150), X = polar(O, 150, 0), Y = polar(O, 150, -th);          // 각 ㄱㅇㄴ: 꼭짓점 ㅇ, 변 위의 점 ㄱ, ㄴ
const D = polar(O, r, 0), E = polar(O, r, -th), ch = dist(D, E);              // 호가 두 변과 만나는 점 ㄷ, ㄹ
const Q = P(300, 285), Rend = polar(Q, 200, 0), M = polar(Q, r, 0);             // 반직선 ㅈㅊ, 호와 만나는 점 ㅁ
const cand = circInt(Q, r, M, ch), Bp = cand[0].y < cand[1].y ? cand[0] : cand[1]; // 두 호의 위쪽 교점 ㅂ
const Send = polar(Q, 170, dirDeg(Q, Bp));                                    // 반직선 ㅈㅅ(점 ㅂ을 지남)
must(near(dist(Q, Bp), r) && near(dist(M, Bp), ch), "점 ㅂ은 두 호 위의 점");
must(near(dist(O, D), dist(Q, M)) && near(dist(O, E), dist(Q, Bp)) && near(dist(D, E), dist(M, Bp)), "세 변이 각각 같아요(합동)");
must(near(angleAt(O, X, Y), angleAt(Q, Rend, Send)) && near(angleAt(Q, Rend, Send), th), "∠ㄱㅇㄴ = ∠ㅊㅈㅅ");
const angB = dirDeg(M, Bp);

// 한 번 더 · 작은 각 / 비스듬한 각
const mk = (V, t0, th2, len) => ({ V, a: polar(V, len, t0), b: polar(V, len, t0 - th2) });
const g2 = mk(P(175, 170), 0, 34, 170), g2q = P(260, 295), g2e = polar(g2q, 230, 0);
const g3 = mk(P(160, 175), 14, 48, 150), g3q = P(310, 270), g3e = polar(g3q, 200, -10);
must(near(angleAt(g2.V, g2.a, g2.b), 34) && near(angleAt(g3.V, g3.a, g3.b), 48), "연습 각");

export default {
  note: {
    title: "같은 크기의 각 만들기",
    film: "gp/copy-angle",
    given: { segs: [[O, X], [O, Y], [Q, Rend]], dots: [O, X, Y, Q, Rend], names: [["ㅇ", P(O.x - 14, O.y + 18)], ["ㄱ", P(X.x + 20, X.y + 2)], ["ㄴ", P(Y.x + 24, Y.y + 2)], ["ㅈ", P(Q.x - 14, Q.y + 19)], ["ㅊ", P(Rend.x + 2, Rend.y + 23)]] },
    tb: {
      goal: "각도기 없이 컴퍼스와 자로, 주어진 각과 똑같은 크기의 각을 다른 곳에 그려요.",
      heads: ["점 ㅇ에서 호", "점 ㄷ, 점 ㄹ", "점 ㅈ에서 같은 호", "ㄷㄹ 길이 재기", "점 ㅁ에서 호", "반직선 긋기", "이유 쓰기"],
      steps: [
        "컴퍼스를 적당히 벌려 바늘을 꼭짓점 ㅇ에 꽂고, 각의 두 변을 가로질러 호를 그어요.",
        "호가 두 변과 만나는 곳에 점을 찍어요. 변 [[seg:ㅇㄱ]] 위의 점은 ㄷ, 변 [[seg:ㅇㄴ]] 위의 점은 ㄹ이에요.",
        "간격은 그대로! 바늘을 점 ㅈ에 꽂고 호를 그어요. 반직선 [[ray:ㅈㅊ]]과 만난 점은 점 ㅁ이에요.",
        "이번에는 바늘을 점 ㄷ에, 연필 끝을 점 ㄹ에 맞춰 [[seg:ㄷㄹ]]의 길이만큼 벌려요.",
        "바늘을 점 ㅁ에 꽂고, 방금 그은 호를 가로지르는 작은 호를 그어요. 두 호가 만난 점이 점 ㅂ이에요.",
        "점 ㅈ에서 점 ㅂ을 지나는 반직선 [[ray:ㅈㅅ]]을 그어요. 점 ㅅ은 반직선 끝에 써요.",
        "왜 ∠ㄱㅇㄴ과 ∠ㅊㅈㅅ의 크기가 같을까요? 삼각형 ㅇㄷㄹ과 삼각형 ㅈㅁㅂ을 떠올려 한 줄로 써 봐요."
      ],
      know: ["눈금 없는 자와 컴퍼스만 써요. 각도기는 쓰지 않아요.", "그린 호는 지우지 않고 남겨 둬요. 파란 ○는 컴퍼스 바늘을 꽂는 곳이에요.", "[[ray:ㅈㅅ]]은 반직선 ㅈㅅ이에요. 점 ㅈ에서 시작해 점 ㅅ 쪽으로 끝없이 곧은 선이에요."],
      symbols: "[[seg:ㅇㄱ]]은 선분 ㅇㄱ, [[ray:ㅈㅅ]]은 반직선 ㅈㅅ이에요. ∠ㄱㅇㄴ은 점 ㅇ에서 두 변 ㅇㄱ, ㅇㄴ이 이룬 각이에요.",
      check: ["두 호를 같은 간격으로 그렸나요?", "[[seg:ㄷㄹ]]의 길이를 재어 점 ㅁ에서 옮겼나요?", "점 ㅈ에서 점 ㅂ을 지나는 반직선을 자로 그었나요?", "호를 지우지 않고 남겨 두었나요?"],
      think: ["처음 호를 크게 그리든 작게 그리든 새 각은 똑같이 나올까요? 이유와 함께 써 봐요.", "아주 큰 각(펼친 모양에 가까운 각)도 같은 방법으로 옮길 수 있을까요?"],
      key: ["같은 간격으로 호를 그었으니 [[seg:ㅇㄷ]], [[seg:ㅇㄹ]], [[seg:ㅈㅁ]], [[seg:ㅈㅂ]]은 모두 길이가 같아요.", "[[seg:ㄷㄹ]]의 길이를 그대로 옮겼으니 [[seg:ㅁㅂ]] = [[seg:ㄷㄹ]]이에요.", "세 변의 길이가 각각 같은 삼각형 ㅇㄷㄹ과 삼각형 ㅈㅁㅂ은 완전히 겹쳐져요(합동).", "합동인 삼각형은 대응하는 각도 같아서, ∠ㄱㅇㄴ과 ∠ㅊㅈㅅ은 크기가 같아요."],
      sample: "삼각형 ㅇㄷㄹ과 삼각형 ㅈㅁㅂ은 세 변의 길이가 각각 같아서 합동이에요. 합동인 삼각형은 대응하는 각도 같으니 ∠ㄱㅇㄴ과 ∠ㅊㅈㅅ은 크기가 같아요.",
      third: "3 비스듬한 각도 해 봐요"
    },
    given2: { segs: [[g2.V, g2.a], [g2.V, g2.b], [g2q, g2e]], dots: [g2.V, g2.a, g2.b, g2q, g2e], names: [["ㅅ", P(g2.V.x - 16, g2.V.y + 18)], ["ㅎ", P(g2.a.x + 4, g2.a.y + 22)], ["ㅍ", P(g2.b.x + 14, g2.b.y - 14)], ["ㅌ", P(g2q.x - 16, g2q.y + 18)], ["ㅋ", P(g2e.x + 4, g2e.y + 22)]] },
    given3: { segs: [[g3.V, g3.a], [g3.V, g3.b], [g3q, g3e]], dots: [g3.V, g3.a, g3.b, g3q, g3e], names: [["ㅅ", P(g3.V.x - 16, g3.V.y + 18)], ["ㅎ", P(g3.a.x + 4, g3.a.y + 22)], ["ㅍ", P(g3.b.x + 14, g3.b.y - 12)], ["ㅌ", P(g3q.x - 16, g3q.y + 18)], ["ㅋ", P(g3e.x + 4, g3e.y + 22)]] },
    think: ["처음 호의 크기를 바꿔 그려도 새 각은 같을까요?", "큰 각도 같은 방법으로 옮길 수 있을까요?"],
    check: ["두 호를 같은 간격으로 그렸어요.", "선분 ㄷㄹ의 길이를 점 ㅁ에서 옮겼어요.", "점 ㅈ에서 점 ㅂ을 지나는 반직선을 그었어요.", "호를 지우지 않고 남겨 두었어요."],
    steps: [
      { short: "컴퍼스를 적당히 벌려 바늘을 ㅇ에 꽂고, 각의 두 변을 가로질러 호를 그어요.", say: "컴퍼스를 적당히 벌리고, 바늘을 각의 꼭짓점 ㅇ에 꽂아요. 각의 두 변을 가로지르게 호를 한 번에 그려요.", hint: "바늘: 점 ㅇ. 호는 두 변 모두와 만나야 해요. 중간에 떼지 않아요.",
        pin: { at: O, name: "ㅇ" }, arcs: [{ c: O, r, a0: -th - 16, a1: 14 }], need: 0.6 },
      { short: "호가 두 변과 만난 점을 ㄷ, ㄹ이라고 써요.", say: "호가 각의 두 변과 만나는 곳에 점을 찍어요. ㅇㄱ 위의 점이 ㄷ, ㅇㄴ 위의 점이 ㄹ이에요.", hint: "만난 곳에 점 하나씩. 이름은 선과 호에 닿지 않게 써요.",
        rings: [{ at: D, name: "ㄷ" }, { at: E, name: "ㄹ" }], dots: [D, E], names: [["ㄷ", P(D.x + 18, D.y + 22)], ["ㄹ", P(E.x - 4, E.y - 25)]], need: 0 },
      { short: "간격은 그대로, 바늘을 ㅈ에 꽂고 호를 그어요. 반직선과 만난 점이 ㅁ.", say: "벌린 간격을 그대로 두고 바늘을 점 ㅈ으로 옮겨요. 반직선 ㅈㅊ을 가로지르게 호를 그리고, 만난 점을 ㅁ이라고 써요.", hint: "바늘: 점 ㅈ. 간격은 아까와 똑같아요.",
        pin: { at: Q, name: "ㅈ" }, arcs: [{ c: Q, r, a0: -th - 16, a1: 14 }], need: 0.6, dots: [M], names: [["ㅁ", P(M.x + 18, M.y + 22)]] },
      { short: "컴퍼스를 선분 ㄷㄹ의 길이만큼 벌려요. 바늘은 ㄷ, 연필 끝은 ㄹ.", say: "이번에는 컴퍼스로 선분 ㄷㄹ의 길이를 재요. 바늘을 점 ㄷ에, 연필 끝을 점 ㄹ에 맞춰요.", hint: "바늘: 점 ㄷ · 연필 끝: 점 ㄹ. 이 간격은 다음 단계에서 그대로 써요.",
        pin: { at: D, name: "ㄷ" }, rings: [{ at: E, name: "ㄹ" }], demo: { open: { c: D, r: ch, a: dirDeg(D, E) } }, need: 0 },
      { short: "바늘을 ㅁ에 꽂고, 아까 그은 호를 가로지르는 작은 호를 그어요. 만난 점이 ㅂ.", say: "그 간격 그대로 바늘을 점 ㅁ에 꽂아요. 아까 그은 호 위에 작은 호를 그리면, 두 호가 만나는 점이 생겨요. 그 점이 ㅂ이에요.", hint: "바늘: 점 ㅁ. 작은 호가 큰 호와 만나야 해요.",
        pin: { at: M, name: "ㅁ" }, arcs: [{ c: M, r: ch, a0: angB - 20, a1: angB + 20 }], need: 0.6, dots: [Bp], names: [["ㅂ", P(Bp.x - 4, Bp.y - 25)]] },
      { short: "ㅈ에서 ㅂ을 지나는 반직선을 그어요. 끝에 ㅅ이라고 써요.", say: "자를 점 ㅈ과 점 ㅂ에 대고 반직선을 그어요. 반직선 ㅈㅅ이에요.", hint: "자: 점 ㅈ과 점 ㅂ에 맞춰요. 연필은 ㅈ에서 ㅂ을 지나 끝까지 곧게.",
        rings: [{ at: Q, name: "ㅈ" }, { at: Bp, name: "ㅂ" }], demo: { ruler: { a: Q, b: Send } }, guide: [linePts(Q, Send)], need: 0.7, dots: [Send], names: [["ㅅ", P(Send.x + 23, Send.y + 1)]] },
      { short: "왜 두 각이 같은지 삼각형을 떠올려 아래 줄에 한 줄로 써요.", say: "삼각형 ㅇㄷㄹ과 삼각형 ㅈㅁㅂ은 세 변의 길이가 각각 같아요. 그래서 두 삼각형이 완전히 겹쳐져요. 왜 두 각이 같은지 한 줄로 써 볼까요?", hint: "예: 두 삼각형이 합동이라서 대응하는 각도 같아요.",
        guide: [linePts(D, E, 8), linePts(M, Bp, 8)], ticks: [...tk(O, D), ...tk(O, E), ...tk(Q, M), ...tk(Q, Bp), ...tk(D, E, 2), ...tk(M, Bp, 2)], write: true, sample: "삼각형 ㅇㄷㄹ과 삼각형 ㅈㅁㅂ은 세 변이 각각 같아서 합동이에요. 그래서 대응하는 각인 ∠ㄱㅇㄴ과 ∠ㅊㅈㅅ이 같아요." }
    ],
    done: "같은 간격의 호와 옮긴 간격으로 두 삼각형을 합동으로 만들면, 각도기 없이도 같은 크기의 각을 그릴 수 있어요."
  },
  extra: {
    cover: {
      figTitle: "각을 그대로 옮기기",
      figSub: "각도기 없이 컴퍼스로 각의 크기를 재어, 다른 곳에 똑같은 크기의 각을 그려요.",
      drop: "각",
      lead: "도기 없이도 각을 똑같이 옮겨 그릴 수 있을까요? 눈금 없는 자와 컴퍼스만 있으면 충분해요.",
      body: "방법은 각을 삼각형 속에 넣어 보는 거예요. 꼭짓점에서 같은 간격으로 호를 그으면 두 변과 만나는 점이 둘 생겨요. 이 두 점 사이의 거리를 새 자리에 그대로 옮기면 삼각형이 하나 더 생겨요. 두 삼각형은 세 변이 각각 같아서 완전히 겹쳐지고, 그래서 각도 같아요. 오늘은 컴퍼스로 직접 그리면서 확인해 봐요.",
      pre: ["각의 크기를 컴퍼스로 어떻게 옮길 수 있을까요?", "두 삼각형의 세 변이 각각 같으면 각도 같을까요?"],
      chips: ["작도란", "각의 두 변", "같은 호 긋기", "간격 옮기기", "개념 정리", "혼자 해 보기", "이유 쓰기", "스스로 확인"],
      noteQ: "각도기 없이 각의 크기를 어떻게 옮길까요?",
      terms: [["합동", "모양과 크기가 똑같아서 완전히 겹쳐지는 두 도형"], ["꼭짓점", "각을 이루는 두 변이 만나는 점"]]
    },
    concept: {
      sections: [
        { h: "A", t: "각 만들기", items: ["컴퍼스로 {a}에서 호를 그으면 각의 두 변과 만나는 두 점이 생겨요.", "그 두 점 사이의 {b}를 컴퍼스로 재어 새 자리에 옮겨요."] },
        { flow: [["같은 호 두 개", "같은 간격으로", "점 ㅇ, 점 ㅈ에서"], ["간격 옮기기", "두 점 사이를 재어", "점 ㅁ에서"], ["반직선 긋기", "만난 점을 지나게", "반직선 ㅈㅅ"]] },
        { h: "B", t: "합동", items: ["모양과 크기가 똑같아서 완전히 겹쳐지는 두 도형을 {c}이라고 해요.", "두 삼각형은 세 변의 길이가 각각 {d}면 합동이에요."] },
        { h: "C", t: "왜 각이 같을까요", items: ["같은 간격으로 그은 호라서 [[seg:ㅇㄷ]], [[seg:ㅇㄹ]], [[seg:ㅈㅁ]], [[seg:ㅈㅂ]]은 모두 {e}이고 길이가 같아요.", "[[seg:ㅁㅂ]] = [[seg:ㄷㄹ]]이니 삼각형 ㅇㄷㄹ과 삼각형 ㅈㅁㅂ은 세 변이 각각 {f}요.", "합동인 삼각형은 대응하는 {g}도 같아서 ∠ㄱㅇㄴ = ∠ㅊㅈㅅ이에요."] }
      ],
      ans: { a: "꼭짓점", b: "거리", c: "합동", d: "같으", e: "반지름", f: "같아", g: "각" },
      chartTitle: "두 삼각형이 겹쳐지는 모습",
      chartNotes: ["위쪽 삼각형 ㅇㄷㄹ의 [[seg:ㄷㄹ]]을 컴퍼스로 재요.", "그 간격을 점 ㅁ에서 호로 옮기면 삼각형 ㅈㅁㅂ이 생겨요.", "두 삼각형은 세 변이 각각 같아서 겹쳐지고, 점 ㅇ과 점 ㅈ의 각도 같아요."],
      table: { head: ["옮기는 간격", "새 삼각형", "새 각"], rows: [["ㄷㄹ보다 짧게 옮길 때", "더 좁은 삼각형", "처음 각보다 작아져요"], ["ㄷㄹ과 똑같이 옮길 때", "합동인 삼각형", "처음 각과 같아요"], ["ㄷㄹ보다 길게 옮길 때", "더 벌어진 삼각형", "처음 각보다 커져요"]] },
      plusH: "더 알아보기 · 합동인 삼각형",
      plusT: "모양과 크기가 똑같은 두 삼각형은 세 변의 길이가 각각 같으면 합동이에요. 합동인 삼각형은 대응하는 각의 크기도 각각 같아요. 그래서 같은 간격의 호와 옮긴 간격만으로 각도기 없이도 같은 크기의 각을 그릴 수 있어요.",
      sideNote: ["그림 읽기", "파란 ○는 컴퍼스 바늘을 꽂는 곳이에요. 호는 지우지 않고 남겨 둬요."],
      chartSvg: (() => {
        const INK = "#1b1815", SOFT = "#8c877d", BL = "#2a5ab0", f = (n) => Math.round(n * 10) / 10;
        const T = (x, y, s, w = 600, c = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="13" font-weight="${w}" fill="${c}" font-family="GP Sans, sans-serif">${s}</text>`;
        const path = (pts, st, dash = "") => `<path d="${pts.map((p, i) => `${i ? "L" : "M"}${f(p.x)} ${f(p.y)}`).join("")}" fill="none" stroke="${st}" stroke-width="1.1"${dash}/>`;
        const rr = 52, o = P(40, 92), q = P(40, 192), d = polar(o, rr, 0), e = polar(o, rr, -th);
        const m = polar(q, rr, 0), b = (() => { const c = circInt(q, rr, m, dist(d, e)); return c[0].y < c[1].y ? c[0] : c[1]; })();
        const ln = (a, c, col = INK, w = 1.5) => `<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(c.x)}" y2="${f(c.y)}" stroke="${col}" stroke-width="${w}"/>`;
        const dot = (p, col = INK) => `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="3" fill="${col}"/>`;
        const tick = (a, c) => { const t = tk(a, c)[0], mx = (t.a.x + t.b.x) / 2, my = (t.a.y + t.b.y) / 2, L = dist(a, c), nx = -(c.y - a.y) / L, ny = (c.x - a.x) / L; return `<line x1="${f(mx + nx * 6)}" y1="${f(my + ny * 6)}" x2="${f(mx - nx * 6)}" y2="${f(my - ny * 6)}" stroke="${INK}" stroke-width="1.3"/>`; };
        return `<svg viewBox="0 0 240 210" role="img" aria-label="두 삼각형이 합동인 그림">
          ${path(arcPts(o, rr, -th - 14, 12, 24), SOFT)}${path(arcPts(q, rr, -th - 14, 12, 24), SOFT)}
          ${ln(o, polar(o, 100, 0))}${ln(o, polar(o, 100, -th))}${ln(q, polar(q, 100, 0))}${ln(q, polar(q, 100, -th))}
          ${ln(d, e, BL, 2.4)}${ln(m, b, BL, 2.4)}${tick(o, d)}${tick(o, e)}${tick(q, m)}${tick(q, b)}
          ${[o, d, e, q, m].map((p) => dot(p)).join("")}${dot(b, BL)}
          ${T(o.x - 12, o.y + 18, "ㅇ")}${T(d.x + 2, d.y + 20, "ㄷ")}${T(e.x - 14, e.y - 4, "ㄹ")}${T(q.x - 12, q.y + 18, "ㅈ")}${T(m.x + 2, m.y + 20, "ㅁ")}${T(b.x - 16, b.y - 6, "ㅂ", 600, BL)}
          ${T(180, 98, "삼각형 ㅇㄷㄹ", 500, SOFT)}${T(180, 198, "삼각형 ㅈㅁㅂ", 500, SOFT)}${T(180, 150, "합동", 700, BL)}
          <path d="M150 112 v24 M150 136 l-4 -7 M150 136 l4 -7" fill="none" stroke="${BL}" stroke-width="1.3" stroke-linecap="round"/>
          </svg>`;
      })()
    }
  }
};
