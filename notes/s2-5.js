// s2:4 두 변과 끼인각으로 삼각형 그리기 — 각 옮기기와 길이 옮기기를 모두 원의 교점으로 계산하고, 두 변과 끼인각이 처음 값과 같은지 코드에서 확인한다.
const P = (x, y) => ({ x, y });
const arcPts = (c, r, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)); });
const linePts = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => P(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n));
const polar = (c, r, deg) => P(c.x + r * Math.cos(deg * Math.PI / 180), c.y + r * Math.sin(deg * Math.PI / 180));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const dirDeg = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
const angleAt = (v, a, b) => { const x = dirDeg(v, a) - dirDeg(v, b); return Math.abs(((x + 540) % 360) - 180); };
const must = (ok, msg) => { if (!ok) throw new Error("s2:4 " + msg); };
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
const circInt = (c1, r1, c2, r2) => { const d = dist(c1, c2); must(d < r1 + r2 && d > Math.abs(r1 - r2), "두 원이 만나지 않아요"); const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(r1 * r1 - a * a), ux = (c2.x - c1.x) / d, uy = (c2.y - c1.y) / d, mx = c1.x + a * ux, my = c1.y + a * uy; return [P(mx - h * uy, my + h * ux), P(mx + h * uy, my - h * ux)]; };
// 같은 길이 표시 n줄(선분 ab의 한가운데)
const tk = (a, b, n = 1) => { const L = dist(a, b), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; return Array.from({ length: n }, (_, i) => { const o = (i - (n - 1) / 2) * 8, c = P(mx + ux * o, my + uy * o); return { a: P(c.x - ux * 0.5, c.y - uy * 0.5), b: P(c.x + ux * 0.5, c.y + uy * 0.5) }; }); };

const th = 50, ra = 60, la = 190, lb = 130;
// 주어진 것: 선분 ㄱㄴ(변 a) · 선분 ㄷㄹ(변 b) · 각 ㅁㅂㅅ(끼인각, 꼭짓점 ㅂ)
const S1 = [P(150, 44), P(150 + la, 44)], S2 = [P(150, 74), P(150 + lb, 74)];
const V = P(385, 135), Mx = polar(V, 120, 0), Sx = polar(V, 120, -th);
// 그리는 것: 점 ㅇ에서 시작하는 선 위에 끼인각을 옮긴다
const K = P(160, 285), baseL = P(130, 285), baseR = P(460, 285);
const Tp = polar(V, ra, 0), Pp = polar(V, ra, -th), chord = dist(Tp, Pp);       // 호가 두 변과 만나는 점 ㅌ, ㅍ
const Kx = polar(K, ra, 0);                                                      // 같은 호가 선과 만나는 점 ㅋ
const cand = circInt(K, ra, Kx, chord), Hh = cand[0].y < cand[1].y ? cand[0] : cand[1];   // 두 호의 위쪽 교점 ㅎ
const rayEnd = polar(K, 200, dirDeg(K, Hh));                                    // 반직선 ㅇㅎ
const Zz = polar(K, la, 0), Cc = polar(K, lb, dirDeg(K, Hh));                    // 변 ㅇㅈ = ㄱㄴ, 변 ㅇㅊ = ㄷㄹ
must(near(dist(K, Zz), dist(...S1)) && near(dist(K, Cc), dist(...S2)), "ㅇㅈ = ㄱㄴ, ㅇㅊ = ㄷㄹ");
must(near(angleAt(V, Mx, Sx), th) && near(angleAt(K, Zz, Cc), th) && near(angleAt(K, Zz, Cc), angleAt(V, Mx, Sx)), "끼인각이 같아요");
must(near(dist(K, Hh), ra) && near(dist(Kx, Hh), chord), "점 ㅎ은 두 호의 교점");
const angH = dirDeg(K, Hh), angKH = dirDeg(Kx, Hh);

// 한 번 더: 끼인각이 큰 경우 / 비스듬한 경우(그림 칸 가득)
const mk = (ls, V2, t0, th2, len, K2, base, names) => ({ ls, V2, a: polar(V2, len, t0), b: polar(V2, len, t0 - th2), K2, base: polar(K2, base, 0), names });
const sticksOf = (x, y, ls) => ls.map((l, i) => [P(x, y + i * 28), P(x + l, y + i * 28)]);
const q2 = sticksOf(150, 44, [170, 120]), q3 = sticksOf(150, 44, [150, 190]);
const a2 = { V: P(400, 140), m: polar(P(400, 140), 110, 0), s: polar(P(400, 140), 110, -72), k: P(160, 285), kend: P(440, 285) };
const a3 = { V: P(400, 150), m: polar(P(400, 150), 100, 20), s: polar(P(400, 150), 100, 20 - 36), k: P(180, 290), kend: polar(P(180, 290), 250, -8) };
must(near(angleAt(a2.V, a2.m, a2.s), 72) && near(angleAt(a3.V, a3.m, a3.s), 36), "연습 각");
const set = (st, a, ns) => ({ segs: [...st, [a.V, a.m], [a.V, a.s], [a.k, a.kend]], dots: [...st.flat(), a.V, a.m, a.s, a.k], names: [[ns[0], P(st[0][0].x - 16, st[0][0].y + 2)], [ns[1], P(st[0][1].x + 16, st[0][1].y + 2)], [ns[2], P(st[1][0].x - 16, st[1][0].y + 2)], [ns[3], P(st[1][1].x + 16, st[1][1].y + 2)], [ns[4], P(a.V.x - 4, a.V.y + 24)], [ns[5], P(a.m.x + 4, a.m.y + 22)], [ns[6], P(a.s.x + 16, a.s.y - 8)], [ns[7], P(a.k.x - 4, a.k.y + 24)]] });
const g2 = set(q2, a2, ["ㅅ", "ㅎ", "ㅌ", "ㅍ", "ㅋ", "ㅊ", "ㅈ", "ㅇ"]);
const g3 = set(q3, a3, ["ㅅ", "ㅎ", "ㅌ", "ㅍ", "ㅋ", "ㅊ", "ㅈ", "ㅇ"]);

export default {
  note: {
    title: "두 변과 끼인각으로 삼각형 그리기",
    film: "gp/triangle-sas",
    given: { segs: [S1, S2, [V, Mx], [V, Sx]], dots: [...S1, ...S2, V, Mx, Sx, K], names: [["ㄱ", P(S1[0].x - 16, S1[0].y + 2)], ["ㄴ", P(S1[1].x + 16, S1[1].y + 2)], ["ㄷ", P(S2[0].x - 16, S2[0].y + 2)], ["ㄹ", P(S2[1].x + 16, S2[1].y + 2)], ["ㅂ", P(V.x - 4, V.y + 24)], ["ㅁ", P(Mx.x + 4, Mx.y + 22)], ["ㅅ", P(Sx.x + 16, Sx.y - 8)], ["ㅇ", P(K.x - 4, K.y + 24)]] },
    tb: {
      goal: "두 변의 길이와 그 사이에 낀 각이 주어졌을 때, 컴퍼스와 자로 삼각형을 그려요.",
      heads: ["곧은 선 긋기", "점 ㅂ에서 호", "각 만들기", "반직선 긋기", "두 변 옮기기", "삼각형 완성", "이유 쓰기"],
      steps: [
        "자로 점 ㅇ을 지나는 가로로 곧은 선을 길게 그어요. 각을 옮겨 올 자리예요.",
        "컴퍼스를 적당히 벌려 바늘을 점 ㅂ에 꽂고, 각의 두 변을 가로질러 호를 그어요. 호가 두 변과 만난 점은 점 ㅌ, 점 ㅍ이에요.",
        "간격은 그대로! 바늘을 점 ㅇ에 꽂고 호를 그어, 선과 만난 점을 점 ㅋ이라고 써요. [[seg:ㅌㅍ]]의 길이를 재어 점 ㅋ에서 작은 호를 그으면 두 호가 점 ㅎ에서 만나요.",
        "점 ㅇ에서 점 ㅎ을 지나는 반직선을 그어요. 이 반직선과 처음 선 사이의 각이 ∠ㅁㅂㅅ과 같아요.",
        "[[seg:ㄱㄴ]]의 길이를 재어 점 ㅇ에서 선 위에 호를 그어 점 ㅈ을 찾아요. [[seg:ㄷㄹ]]의 길이로 반직선 위에 호를 그어 점 ㅊ을 찾아요.",
        "점 ㅈ과 점 ㅊ을 이어 삼각형 ㅇㅈㅊ을 완성해요. 같은 길이 표시와 같은 각 표시도 해요.",
        "왜 두 변과 그 사이의 각이 같으면 삼각형이 하나로 정해질까요? 한 줄로 써 봐요."
      ],
      know: ["눈금 없는 자와 컴퍼스만 써요. 각도기는 쓰지 않아요.", "그린 호는 지우지 않고 남겨 둬요. 파란 ○는 컴퍼스 바늘을 꽂는 곳이에요. 같은 점에 바늘을 다시 꽂을 때는 ○를 새로 그리지 않아요.", "끼인각은 두 변 사이에 낀 각이에요. 여기서는 ∠ㅁㅂㅅ이에요."],
      symbols: "[[seg:ㄱㄴ]], [[seg:ㄷㄹ]]은 변 a, 변 b에 해당하는 선분이에요. ∠ㅁㅂㅅ은 점 ㅂ에서 두 변 ㅂㅁ, ㅂㅅ이 이룬 각이에요.",
      check: ["각을 옮길 때 호 두 개의 간격을 같게 했나요?", "[[seg:ㄱㄴ]]과 [[seg:ㄷㄹ]]의 길이를 컴퍼스로 재어 옮겼나요?", "점 ㅈ과 점 ㅊ을 자로 이어 삼각형을 완성했나요?", "같은 길이 표시와 같은 각 표시를 했나요?"],
      think: ["두 변의 길이는 같게 두고 끼인각만 더 크게 하면 삼각형은 어떻게 달라질까요?", "두 변과 끼인각이 같은 삼각형을 두 사람이 그리면 서로 겹쳐질까요? 이유와 함께 써 봐요."],
      key: ["끼인각을 옮기면 점 ㅇ에서 나가는 반직선 두 개가 정해져요.", "각 반직선 위에는 컴퍼스로 옮긴 길이만큼 떨어진 점이 하나씩뿐이에요.", "두 점을 잇는 선분은 하나뿐이라서, 같은 값으로 그리면 삼각형이 똑같이 그려져요."],
      sample: "끼인각이 정해지면 점 ㅇ에서 나가는 두 반직선이 정해져요. 그 위에 두 변의 길이를 옮겨 찍은 점 ㅈ, ㅊ은 하나씩뿐이라서 삼각형도 하나로 정해져요.",
      third: "3 끼인각이 작은 경우도 해 봐요"
    },
    given2: g2,
    given3: g3,
    think: ["두 변은 그대로 두고 끼인각만 더 크게 하면 삼각형은 어떻게 달라질까요?", "두 변과 끼인각이 같은 삼각형을 두 사람이 그리면 서로 겹쳐질까요?"],
    check: ["각을 옮길 때 호 두 개의 간격을 같게 했어요.", "선분 ㄱㄴ과 선분 ㄷㄹ의 길이를 컴퍼스로 옮겼어요.", "점 ㅈ과 점 ㅊ을 이어 삼각형을 완성했어요.", "같은 길이 표시와 같은 각 표시를 했어요."],
    steps: [
      { short: "자로 점 ㅇ을 지나는 곧은 선을 길게 그어요.", say: "먼저 점 ㅇ을 지나는 가로로 곧은 선을 자로 길게 그어요. 이 선 위에 각 ㅁㅂㅅ을 옮겨 올 거예요.", hint: "자: 점 ㅇ에 맞춰 가로로 대요. 연필은 한 번에 곧게.",
        rings: [{ at: K, name: "ㅇ" }], demo: { ruler: { a: baseL, b: baseR } }, guide: [linePts(baseL, baseR)], need: 0.7 },
      { short: "바늘을 ㅂ에 꽂고, 각의 두 변을 가로지르는 호를 그어요. 만난 점이 ㅌ, ㅍ.", say: "컴퍼스를 적당히 벌려 바늘을 각의 꼭짓점 ㅂ에 꽂아요. 각의 두 변을 가로지르게 호를 그리고, 만난 점을 ㅌ, ㅍ이라고 써요.", hint: "바늘: 점 ㅂ. 호는 두 변 모두와 만나야 해요.",
        pin: { at: V, name: "ㅂ" }, arcs: [{ c: V, r: ra, a0: -th - 16, a1: 16 }], need: 0.6, dots: [Tp, Pp], names: [["ㅌ", P(Tp.x + 18, Tp.y + 20)], ["ㅍ", P(Pp.x - 4, Pp.y - 25)]] },
      { short: "같은 간격으로 ㅇ에서 호를 그어 ㅋ을 찾고, ㅌㅍ의 길이로 ㅋ에서 작은 호를 그어 ㅎ을 찾아요.", say: "간격은 그대로 두고 바늘을 점 ㅇ에 꽂아 호를 그려요. 선과 만난 점이 ㅋ이에요. 그다음 선분 ㅌㅍ의 길이를 재어 점 ㅋ에서 작은 호를 그으면, 두 호가 점 ㅎ에서 만나요.", hint: "바늘: 점 ㅇ, 그다음 점 ㅋ. 먼저 큰 호, 다음에 작은 호예요.",
        pin: { at: K, name: "ㅇ" }, rings: [{ at: Tp, name: "ㅌ" }, { at: Pp, name: "ㅍ" }], arcs: [{ c: K, r: ra, a0: angH - 16, a1: 16 }, { c: Kx, r: chord, a0: angKH - 18, a1: angKH + 18 }], need: 0.6, dots: [Kx, Hh], names: [["ㅋ", P(Kx.x + 16, Kx.y + 19)], ["ㅎ", P(Hh.x - 4, Hh.y - 25)]] },
      { short: "ㅇ에서 ㅎ을 지나는 반직선을 그어요.", say: "자를 점 ㅇ과 점 ㅎ에 대고 반직선을 그어요. 이 반직선과 처음 선 사이의 각이 각 ㅁㅂㅅ과 같아요.", hint: "자: 점 ㅇ과 점 ㅎ에 맞춰요. 연필은 ㅇ에서 ㅎ을 지나 끝까지 곧게.",
        rings: [{ at: K, name: "ㅇ" }, { at: Hh, name: "ㅎ" }], demo: { ruler: { a: K, b: rayEnd } }, guide: [linePts(K, rayEnd)], need: 0.7 },
      { short: "ㄱㄴ의 길이로 선 위에 호를 그어 ㅈ, ㄷㄹ의 길이로 반직선 위에 호를 그어 ㅊ을 찾아요.", say: "컴퍼스로 선분 ㄱㄴ의 길이를 재어, 점 ㅇ에서 선 위에 호를 그려요. 만난 점이 ㅈ이에요. 이어서 선분 ㄷㄹ의 길이를 재어, 점 ㅇ에서 반직선 위에 호를 그려요. 만난 점이 ㅊ이에요.", hint: "바늘: 점 ㅇ(그대로). 호는 선과 반직선을 가로지르게 짧게만 그어도 돼요.",
        rings: [{ at: S1[0], name: "ㄱ" }, { at: S1[1], name: "ㄴ" }, { at: S2[0], name: "ㄷ" }, { at: S2[1], name: "ㄹ" }],
        arcs: [{ c: K, r: la, a0: -8, a1: 8 }, { c: K, r: lb, a0: angH - 10, a1: angH + 10 }], need: 0.6, dots: [Zz, Cc], names: [["ㅈ", P(Zz.x + 16, Zz.y + 19)], ["ㅊ", P(Cc.x - 4, Cc.y - 25)]] },
      { short: "ㅈ과 ㅊ을 이어 삼각형을 완성하고, 같은 길이와 같은 각을 표시해요.", say: "점 ㅈ과 점 ㅊ을 이으면 삼각형 ㅇㅈㅊ이 완성돼요. 선분 ㅇㅈ은 ㄱㄴ과, 선분 ㅇㅊ은 ㄷㄹ과 길이가 같고, 두 변 사이의 각은 각 ㅁㅂㅅ과 같아요.", hint: "자: 점 ㅈ과 점 ㅊ에 맞춰요. ㅇㅈ과 ㄱㄴ에는 한 줄, ㅇㅊ과 ㄷㄹ에는 두 줄, 같은 각에는 작은 호를 그려요.",
        rings: [{ at: Zz, name: "ㅈ" }, { at: Cc, name: "ㅊ" }], demo: { ruler: { a: Zz, b: Cc } },
        guide: [linePts(Zz, Cc), arcPts(K, 34, angH, 0, 8), arcPts(V, 34, -th, 0, 8)], need: 0.5,
        ticks: [...tk(S1[0], S1[1], 1), ...tk(K, Zz, 1), ...tk(S2[0], S2[1], 2), ...tk(polar(K, 72, angH), Cc, 2)] },
      { short: "왜 삼각형이 하나로 정해지는지 아래 줄에 한 줄로 써요.", say: "끼인각이 정해지면 점 ㅇ에서 나가는 두 반직선이 정해져요. 그 위에 두 변의 길이를 옮긴 점은 하나씩뿐이에요. 왜 삼각형이 하나로 정해지는지 한 줄로 써 볼까요?", hint: "예: 끼인각이 정해지면 두 점의 자리가 하나씩뿐이라서, 이은 삼각형도 하나예요.", write: true, sample: "끼인각이 정해지면 두 반직선이 정해지고, 두 변의 길이를 옮긴 점도 하나씩뿐이에요. 그 두 점을 이은 삼각형은 하나로 정해져요." }
    ],
    done: "두 변의 길이와 끼인각이 정해지면, 삼각형을 하나로 그릴 수 있어요."
  },
  extra: {
    cover: {
      figTitle: "두 변과 끼인각으로 그리기",
      figSub: "변 둘과 그 사이의 각만 알면 삼각형이 하나로 정해져요. 컴퍼스로 길이와 각을 옮겨 그려요.",
      drop: "삼",
      lead: "각형을 그리려면 세 변의 길이가 모두 필요할까요? 꼭 그렇지는 않아요. 두 변의 길이와 그 두 변 사이의 각만 알아도 삼각형을 그릴 수 있어요.",
      body: "두 변 사이에 낀 각을 끼인각이라고 해요. 먼저 끼인각을 옮겨 반직선 두 개를 만들고, 그 위에 두 변의 길이를 컴퍼스로 옮겨 점을 찍어요. 두 점을 이으면 삼각형이 완성돼요. 오늘은 앞에서 배운 길이 옮기기와 각 만들기를 한꺼번에 써 봐요.",
      pre: ["끼인각이란 어떤 각일까요?", "두 변의 길이와 끼인각이 같으면 삼각형도 똑같이 그려질까요?"],
      chips: ["작도란", "끼인각", "각 만들기", "길이 옮기기", "개념 정리", "혼자 해 보기", "이유 쓰기", "스스로 확인"],
      noteQ: "두 변과 끼인각이 같은 삼각형은 모두 똑같을까요?",
      terms: [["끼인각", "삼각형에서 두 변 사이에 낀 각"], ["합동", "모양과 크기가 똑같아서 완전히 겹쳐지는 두 도형"]]
    },
    concept: {
      sections: [
        { h: "A", t: "순서대로 그리기", items: ["먼저 ∠ㅁㅂㅅ과 같은 {a}을 점 ㅇ에서 옮겨 그려요.", "그 위에 두 변의 {b}를 컴퍼스로 옮겨 점 ㅈ, 점 ㅊ을 찍어요."] },
        { flow: [["각 만들기", "끼인각을 옮겨", "점 ㅇ에서"], ["길이 옮기기", "두 변을 재어", "점 ㅈ, 점 ㅊ"], ["삼각형 완성", "두 점을 이어", "삼각형 ㅇㅈㅊ"]] },
        { h: "B", t: "끼인각", items: ["삼각형에서 두 변 사이에 {c}을 끼인각이라고 해요.", "[[seg:ㅇㅈ]]과 [[seg:ㅇㅊ]]의 끼인각은 점 {d}에 있는 각이에요."] },
        { h: "C", t: "왜 하나로 정해질까요", items: ["끼인각이 정해지면 점 ㅇ에서 나가는 두 반직선이 {e}.", "각 반직선 위에는 옮긴 길이만큼 떨어진 점이 {f} 하나뿐이에요.", "두 점을 잇는 선분도 {g}뿐이라서, 같은 값으로 그리면 삼각형이 {h}."] }
      ],
      ans: { a: "각", b: "길이", c: "낀 각", d: "ㅇ", e: "정해져요", f: "각각", g: "하나", h: "똑같이 그려져요" },
      chartTitle: "두 변과 끼인각이 삼각형을 정해요",
      chartNotes: ["점 ㅇ에서 끼인각과 같은 각을 그려요.", "두 반직선 위에 [[seg:ㄱㄴ]], [[seg:ㄷㄹ]]의 길이를 옮겨 점 ㅈ, 점 ㅊ을 찍어요.", "두 점을 이으면 삼각형 ㅇㅈㅊ이 하나로 정해져요."],
      table: { head: ["가지고 있는 것", "삼각형이 정해질까요?", "이유"], rows: [["두 변과 끼인각", "하나로 정해져요", "두 점의 자리가 정해져요"], ["두 변의 길이만", "정해지지 않아요", "각이 달라지면 모양도 달라져요"], ["한 변과 끼인각만", "정해지지 않아요", "나머지 한 변의 길이를 몰라요"]] },
      plusH: "더 알아보기 · SAS 합동",
      plusT: "두 변의 길이와 그 사이의 각이 각각 같은 두 삼각형은 완전히 겹쳐져요. 이것을 SAS 합동이라고 해요. 변(Side), 각(Angle), 변(Side)의 차례예요. 이 성질 덕분에 다른 사람이 같은 값으로 그려도 같은 삼각형이 나와요.",
      sideNote: ["그림 읽기", "파란 ○는 컴퍼스 바늘을 꽂는 곳이에요. 호는 지우지 않고 남겨 둬요."],
      chartSvg: (() => {
        const INK = "#1b1815", SOFT = "#8c877d", BL = "#2a5ab0", f = (n) => Math.round(n * 10) / 10;
        const T = (x, y, s, w = 600, c = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="13" font-weight="${w}" fill="${c}" font-family="GP Sans, sans-serif">${s}</text>`;
        const o = P(34, 176), z = polar(o, 168, 0), c = polar(o, 112, -th);
        must(near(angleAt(o, z, c), th), "그림의 끼인각");
        const ln = (a, b, col = INK, w = 1.5, d = "") => `<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" stroke="${col}" stroke-width="${w}"${d}/>`;
        const dot = (p, col = INK) => `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="3" fill="${col}"/>`;
        const tick = (a, b, n) => tk(a, b, n).map((t) => { const mx = (t.a.x + t.b.x) / 2, my = (t.a.y + t.b.y) / 2, L = dist(a, b), nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L; return `<line x1="${f(mx + nx * 6)}" y1="${f(my + ny * 6)}" x2="${f(mx - nx * 6)}" y2="${f(my - ny * 6)}" stroke="${INK}" stroke-width="1.3"/>`; }).join("");
        const arcA = arcPts(o, 30, -th, 0, 16).map((p, i) => `${i ? "L" : "M"}${f(p.x)} ${f(p.y)}`).join("");
        return `<svg viewBox="0 0 240 210" role="img" aria-label="두 변과 끼인각으로 정해지는 삼각형">
          ${ln(o, z)}${ln(o, c)}${ln(z, c, BL, 2.2, ' stroke-dasharray="5 4"')}
          <path d="${arcA}" fill="none" stroke="${BL}" stroke-width="1.3"/>${tick(o, z, 1)}${tick(o, c, 2)}
          ${dot(o)}${dot(z)}${dot(c, BL)}
          ${T(o.x - 2, o.y + 20, "ㅇ")}${T(z.x + 4, z.y + 20, "ㅈ")}${T(c.x + 14, c.y - 6, "ㅊ", 600, BL)}
          ${T(o.x + 58, o.y - 10, "끼인각", 500, BL)}${T(172, 118, "이으면 삼각형", 500, SOFT)}
          </svg>`;
      })()
    }
  }
};
