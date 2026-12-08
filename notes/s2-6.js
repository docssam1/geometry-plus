// s2:5 「한 변과 양 끝 각으로 삼각형 그리기」 — 각 옮기기를 두 번 써서 삼각형을 그린다(영상 gp/triangle-asa).
// 점은 모두 원과 원·직선과 직선의 교점으로 계산하고, 같다고 말한 길이·각은 아래에서 1e-6 안으로 확인한다.
const P = (x, y) => ({ x, y });
const arcPts = (c, r, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)); });
const linePts = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => P(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n));
const RAD = Math.PI / 180, dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const polar = (c, r, deg) => P(c.x + r * Math.cos(deg * RAD), c.y + r * Math.sin(deg * RAD));
const dirDeg = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) / RAD;
const angleAt = (v, a, b) => { const d = Math.abs(dirDeg(v, a) - dirDeg(v, b)) % 360; return d > 180 ? 360 - d : d; };
const must = (ok, msg) => { if (!ok) throw new Error("s2:5 " + msg); };
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
// 두 원의 교점(위쪽 = y가 작은 쪽이 먼저)
function circInt(c1, r1, c2, r2) {
  const d = dist(c1, c2), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(r1 * r1 - a * a), ux = (c2.x - c1.x) / d, uy = (c2.y - c1.y) / d;
  const m = P(c1.x + a * ux, c1.y + a * uy);
  return [P(m.x - h * uy, m.y + h * ux), P(m.x + h * uy, m.y - h * ux)].sort((p, q) => p.y - q.y);
}
function lineInt(p, dp, q, dq) {
  const cr = dp.x * dq.y - dp.y * dq.x, t = ((q.x - p.x) * dq.y - (q.y - p.y) * dq.x) / cr;
  return P(p.x + dp.x * t, p.y + dp.y * t);
}
const unit = (deg) => P(Math.cos(deg * RAD), Math.sin(deg * RAD));

// ── 주어진 것: 변 ㄴㄷ, 각 ㄹ(점 ㄴ에 옮길 각), 각 ㅁ(점 ㄷ에 옮길 각) ──
const al = 65, be = 50, r = 60;
const N = P(190, 290), D = P(430, 290);
const L = P(140, 45), M = P(495, 48);
const Le1 = polar(L, 90, 0), Le2 = polar(L, 90, al);
const Me1 = polar(M, 90, 180), Me2 = polar(M, 90, 180 - be);
// 각 ㄹ에서 얻는 점
const Jr = polar(L, r, 0), Ch = polar(L, r, al), chordA = dist(Jr, Ch);
const Ko = polar(N, r, 0);                                 // 점 ㄴ의 호가 변 ㄴㄷ과 만나는 점 ㅋ
const Ta = circInt(N, r, Ko, chordA)[0];                   // 길이를 옮겨 얻은 점 ㅌ
// 각 ㅁ에서 얻는 점
const Pi = polar(M, r, 180), Hi = polar(M, r, 180 - be), chordB = dist(Pi, Hi);
const Si = polar(D, r, 180);                                // 점 ㅅ
const Ng = circInt(D, r, Si, chordB)[0];                    // 점 ㅇ
// 두 반직선이 만나는 점 ㄱ
const dN = unit(dirDeg(N, Ta)), dD = unit(dirDeg(D, Ng)), G = lineInt(N, dN, D, dD);
must(near(dist(L, Jr), r) && near(dist(L, Ch), r) && near(dist(N, Ko), r) && near(dist(N, Ta), r), "호 반지름");
must(near(dist(Ko, Ta), chordA) && near(dist(Si, Ng), chordB) && near(dist(D, Ng), r) && near(dist(M, Pi), r) && near(dist(M, Hi), r), "옮긴 길이");
must(near(angleAt(L, Jr, Ch), al) && near(angleAt(N, Ko, Ta), al), "각 ㄹ = 각 ㄴ");
must(near(angleAt(M, Pi, Hi), be) && near(angleAt(D, Si, Ng), be), "각 ㅁ = 각 ㄷ");
must(near(angleAt(N, D, G), al) && near(angleAt(D, N, G), be), "삼각형의 두 각");
must(G.y > 40 && G.y < 150 && G.x > N.x && G.x < D.x, "꼭짓점 ㄱ의 자리");
const rayN = polar(N, dist(N, G) + 12, dirDeg(N, G)), rayD = polar(D, dist(D, G) + 12, dirDeg(D, G));
const mk = (v, r0, a0, a1) => arcPts(v, r0, a0, a1, 10);       // 각 표시(작은 호)
const aN = dirDeg(N, G), aD = dirDeg(D, G);

// 한 번 더 해 보는 칸: 새 각과 새 변
function given(base, ang, vertices, names) {
  const [A1, B1] = base, [V1, V2] = vertices, [a1, a2] = ang;
  return {
    segs: [[A1, B1], [V1, polar(V1, 90, 0)], [V1, polar(V1, 90, a1)], [V2, polar(V2, 90, 180)], [V2, polar(V2, 90, 180 - a2)]],
    dots: [A1, B1, V1, V2], names: [[names[0], P(A1.x - 18, A1.y + 20)], [names[1], P(B1.x + 18, B1.y + 20)], [names[2], P(V1.x - 18, V1.y + 20)], [names[3], P(V2.x + 18, V2.y + 20)]]
  };
}
const g2 = given([P(190, 290), P(410, 290)], [40, 72], [P(140, 45), P(495, 48)], ["ㅅ", "ㅇ", "ㅂ", "ㅎ"]);
const g3 = given([P(200, 270), P(400, 240)], [58, 58], [P(140, 45), P(495, 48)], ["ㅌ", "ㅍ", "ㅊ", "ㅋ"]);

const note = {
  title: "한 변과 양 끝 각으로 삼각형 그리기",
  film: "gp/triangle-asa",
  given: {
    segs: [[N, D], [L, Le1], [L, Le2], [M, Me1], [M, Me2]],
    dots: [N, D, L, M],
    names: [["ㄴ", P(N.x - 18, N.y + 22)], ["ㄷ", P(D.x + 18, D.y + 22)], ["ㄹ", P(L.x - 18, L.y + 20)], ["ㅁ", P(M.x + 18, M.y + 20)]]
  },
  tb: {
    goal: "컴퍼스로 각을 옮겨, 변 하나와 그 양 끝의 두 각이 정해진 삼각형을 그려요.",
    heads: ["컴퍼스 벌리기", "같은 간격 호", "길이 옮기기", "반직선 긋기", "반대쪽 호", "길이 옮기기", "삼각형 완성", "이유 쓰기"],
    steps: [
      "각 ㄹ의 두 변에 닿도록 컴퍼스를 알맞게 벌려요. 변보다 길면 안 돼요.",
      "바늘을 점 ㄹ에 꽂고 두 변을 지나는 호를 그어요. 두 변과 만난 점은 점 ㅈ, 점 ㅊ이에요. 간격은 그대로! 바늘을 점 ㄴ에 꽂고 변 ㄴㄷ과 만나는 호를 그어요. 만난 점은 점 ㅋ이에요.",
      "점 ㅈ과 점 ㅊ 사이의 길이를 컴퍼스로 재요. 바늘을 점 ㅋ에 꽂고 그 길이로 호를 그려 점 ㄴ의 호와 만나는 점 ㅌ을 찍어요.",
      "점 ㄴ과 점 ㅌ을 자로 이어 [[ray:ㄴㅌ]]을 길게 그어요.",
      "처음 간격으로 바늘을 점 ㅁ에 꽂고 호를 그려요. 두 변과 만난 점은 점 ㅍ, 점 ㅎ이에요. 같은 간격으로 바늘을 점 ㄷ에 꽂고 변 ㄷㄴ과 만나는 호를 그려 점 ㅅ을 찍어요.",
      "점 ㅍ과 점 ㅎ 사이의 길이를 재요. 바늘을 점 ㅅ에 꽂고 그 길이로 호를 그려 점 ㄷ의 호와 만나는 점 ㅇ을 찍어요.",
      "점 ㄷ과 점 ㅇ을 이어 [[ray:ㄷㅇ]]을 길게 그어요. 두 반직선이 만난 곳이 점 ㄱ이에요. 각 표시를 해 봐요.",
      "한 변과 양 끝 각이 같으면 삼각형이 하나로 정해져요. 왜 그런지 한 줄로 써 봐요."
    ],
    know: [
      "눈금 없는 자와 컴퍼스만 써요. 그린 호는 지우지 않고 남겨 둬요.",
      "파란 ○는 컴퍼스 바늘을 꽂는 곳이에요.",
      "[[ray:ㄴㅌ]]은 반직선 ㄴㅌ이에요. 점 ㄴ에서 시작해 점 ㅌ을 지나 한쪽으로 끝없이 곧은 선이에요."
    ],
    symbols: "[[ray:ㄴㅌ]]은 반직선 ㄴㅌ(점 ㄴ에서 시작해 점 ㅌ을 지나 한쪽으로 끝없이 곧은 선)이에요. [[seg:ㄴㄷ]]은 선분 ㄴㄷ(두 점 사이의 곧은 선)이에요.",
    check: ["각 ㄹ과 각 ㄴ을 같은 간격의 호로 옮겼나요?", "점 ㅈ, ㅊ 사이의 길이와 점 ㅋ, ㅌ 사이의 길이가 같나요?", "각 ㅁ도 점 ㄷ에 같은 방법으로 옮겼나요?", "두 반직선이 만나는 점 ㄱ을 찾아 삼각형 ㄱㄴㄷ을 만들었나요?"],
    think: ["두 각이 너무 커서 두 반직선이 만나지 않으면 삼각형을 그릴 수 있을까요? 이유와 함께 써 봐요.", "[[seg:ㄴㄷ]]과 각 ㅁ은 그대로 두고 각 ㄹ만 더 크게 바꾸면 삼각형은 어떻게 달라질까요?"],
    key: [
      "각을 옮길 때는 같은 간격의 호를 긋고, 두 변 사이의 길이를 옮겨요.",
      "각이 정해지면 반직선의 방향이 정해져요.",
      "두 반직선이 만나는 점은 딱 하나라서 삼각형도 하나로 정해져요.",
      "한 변과 그 양 끝 각이 같으면 삼각형은 완전히 겹쳐요. 이것을 ASA 합동이라고 해요."
    ],
    sample: "[[ray:ㄴㅌ]]과 [[ray:ㄷㅇ]]은 방향이 정해진 반직선이고, 두 반직선이 만나는 점은 하나뿐이에요. 그래서 같은 변과 같은 두 각으로는 삼각형이 하나만 나와요."
  },
  given2: g2,
  given3: g3,
  think: ["두 각이 너무 커서 두 반직선이 만나지 않으면 삼각형을 그릴 수 있을까요? 이유와 함께 써 봐요.", "각 ㄹ만 더 크게 바꾸면 삼각형은 어떻게 달라질까요?"],
  check: ["각 ㄹ과 각 ㄴ을 같은 간격의 호로 옮겼어요.", "점 ㅈ, ㅊ 사이의 길이와 점 ㅋ, ㅌ 사이의 길이가 같아요.", "각 ㅁ도 점 ㄷ에 같은 방법으로 옮겼어요.", "두 반직선이 만나는 점 ㄱ으로 삼각형을 만들었어요."],
  steps: [
    { short: "컴퍼스를 각 ㄹ의 두 변에 닿도록 알맞게 벌려요.", say: "먼저 컴퍼스를 벌려요. 바늘을 각 ㄹ의 꼭짓점에 꽂고, 연필 끝이 두 변에 닿도록 벌려요. 두 변보다 짧아야 해요. 이 간격으로 각을 옮겨 올 거예요.", hint: "바늘: 점 ㄹ · 연필 끝: 두 변 위. 벌린 간격은 호를 그리는 동안 그대로예요.",
      demo: { open: { c: L, r: r, a: 0 } }, mark: [{ at: Jr, text: "이만큼", dy: 32 }], need: 0 },
    { short: "점 ㄹ에서 호를 그리고, 같은 간격으로 점 ㄴ에서도 호를 그려요.", say: "바늘을 점 ㄹ에 꽂고 두 변을 지나는 호를 그어요. 두 변과 만난 점이 점 ㅈ, 점 ㅊ이에요. 간격은 그대로 두고 바늘을 점 ㄴ에 꽂아, 변 ㄴㄷ과 만나는 호를 그려요. 만난 점은 점 ㅋ이에요.", hint: "바늘: 점 ㄹ, 그다음 점 ㄴ. 두 호의 반지름은 같아요.",
      pin: { at: L, name: "ㄹ" }, rings: [{ at: N, name: "ㄴ" }], arcs: [{ c: L, r, a0: -12, a1: al + 12 }, { c: N, r, a0: -88, a1: 6 }], need: 0.5,
      dots: [Jr, Ch, Ko], names: [["ㅈ", P(Jr.x + 14, Jr.y - 14)], ["ㅊ", P(Ch.x - 16, Ch.y + 6)], ["ㅋ", P(Ko.x, Ko.y + 22)]] },
    { short: "점 ㅈ, ㅊ 사이의 길이를 재어 점 ㅋ에서 호를 그려요. 만난 점이 점 ㅌ이에요.", say: "컴퍼스를 점 ㅈ과 점 ㅊ에 맞춰 두 점 사이의 길이를 재요. 그 길이를 그대로 옮겨 바늘을 점 ㅋ에 꽂고 호를 그려요. 점 ㄴ에서 그은 호와 만나는 점이 점 ㅌ이에요.", hint: "바늘: 점 ㅋ. 연필 끝은 ㅈ과 ㅊ 사이 길이만큼 벌려요.",
      pin: { at: Ko, name: "ㅋ" }, arcs: [{ c: Ko, r: chordA, a0: dirDeg(Ko, Ta) - 28, a1: dirDeg(Ko, Ta) + 28 }], need: 0.5,
      dots: [Ta], names: [["ㅌ", P(Ta.x - 12, Ta.y - 20)]] },
    { short: "점 ㄴ과 점 ㅌ을 자로 이어 반직선 ㄴㅌ을 길게 그어요.", say: "점 ㄴ과 점 ㅌ에 자를 대고, 점 ㅌ을 지나 길게 선을 그어요. 점 ㄴ에서 시작하는 반직선 ㄴㅌ이에요. 이 반직선과 변 ㄴㄷ 사이의 각이 각 ㄹ과 같아요.", hint: "자: 점 ㄴ과 점 ㅌ에 맞춰요. 점 ㅌ을 지나 조금 더 길게 그어요.",
      rings: [{ at: N, name: "ㄴ" }, { at: Ta, name: "ㅌ" }], demo: { ruler: { a: N, b: rayN } }, guide: [linePts(N, rayN)], need: 0.7 },
    { short: "같은 간격으로 점 ㅁ에서 호를 그리고, 점 ㄷ에서도 호를 그려요.", say: "이번에는 각 ㅁ을 점 ㄷ으로 옮겨요. 처음 간격으로 바늘을 점 ㅁ에 꽂고 두 변을 지나는 호를 그려요. 만난 점은 점 ㅍ, 점 ㅎ이에요. 같은 간격으로 바늘을 점 ㄷ에 꽂고, 변 ㄷㄴ과 만나는 호를 그려요. 만난 점은 점 ㅅ이에요.", hint: "바늘: 점 ㅁ, 그다음 점 ㄷ. 두 호의 반지름은 처음과 같아요.",
      pin: { at: M, name: "ㅁ" }, rings: [{ at: D, name: "ㄷ" }], arcs: [{ c: M, r, a0: 118, a1: 192 }, { c: D, r, a0: 172, a1: 250 }], need: 0.5,
      dots: [Pi, Hi, Si], names: [["ㅍ", P(Pi.x - 4, Pi.y - 20)], ["ㅎ", P(Hi.x - 24, Hi.y + 2)], ["ㅅ", P(Si.x, Si.y + 22)]] },
    { short: "점 ㅍ, ㅎ 사이의 길이를 재어 점 ㅅ에서 호를 그려요. 만난 점이 점 ㅇ이에요.", say: "컴퍼스를 점 ㅍ과 점 ㅎ에 맞춰 두 점 사이의 길이를 재요. 그 길이로 바늘을 점 ㅅ에 꽂고 호를 그려요. 점 ㄷ에서 그은 호와 만나는 점이 점 ㅇ이에요.", hint: "바늘: 점 ㅅ. 연필 끝은 ㅍ과 ㅎ 사이 길이만큼 벌려요.",
      pin: { at: Si, name: "ㅅ" }, arcs: [{ c: Si, r: chordB, a0: dirDeg(Si, Ng) - 28, a1: dirDeg(Si, Ng) + 28 }], need: 0.5,
      dots: [Ng], names: [["ㅇ", P(Ng.x + 22, Ng.y - 20)]] },
    { short: "점 ㄷ과 점 ㅇ을 이어 반직선을 긋고, 두 반직선이 만난 점을 ㄱ이라 써요. 각 표시를 해요.", say: "점 ㄷ과 점 ㅇ에 자를 대고 반직선 ㄷㅇ을 길게 그어요. 두 반직선이 만나는 점이 점 ㄱ이에요. 삼각형 ㄱㄴㄷ이 완성됐어요. 점 ㄴ과 점 ㄷ에 각 표시도 해 줘요.", hint: "자: 점 ㄷ과 점 ㅇ에 맞춰요. 점 ㄱ은 두 반직선이 만나는 곳이에요.",
      rings: [{ at: D, name: "ㄷ" }, { at: Ng, name: "ㅇ" }], demo: { ruler: { a: D, b: rayD } }, need: 0.7,
      guide: [linePts(D, rayD), mk(N, 26, aN, 0), mk(D, 26, 180, aD + 360)], dots: [G], names: [["ㄱ", P(G.x - 24, G.y + 4)]] },
    { short: "왜 삼각형이 하나로 정해지는지 아래 줄에 한 줄로 써요.", say: "한 변과 그 양 끝 각이 정해지면 삼각형이 하나로 정해져요. 각을 옮기면 두 반직선의 방향이 정해지고, 두 반직선이 만나는 점은 하나뿐이니까요. 왜 그런지 한 줄로 써 볼까요?", hint: "예: 각이 정해져서 반직선이 정해지고, 두 반직선이 만나는 점은 하나라서요.", write: true, sample: "두 각을 옮기면 두 반직선의 방향이 정해져요. 두 반직선이 만나는 점은 하나뿐이라서 삼각형도 하나로 정해져요." }
  ],
  done: "한 변과 그 양 끝 각이 정해지면 삼각형이 하나로 정해져요(ASA 합동)."
};

// 개념 정리 그림: 두 각의 크기에 따라 반직선이 만나는 모습
function chart() {
  const INK = "#1b1815", SOFT = "#8c877d", BLUE = "#2a5ab0", B1 = P(40, 150), B2 = P(200, 150);
  const ln = (a, b, c, w = 1.3, d = "") => `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  const tx = (x, y, s, c = INK, sz = 12, w = 600) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="${w}" fill="${c}" font-family="GP Sans, sans-serif">${s}</text>`;
  const apex = (a) => P(120, 150 - 80 * Math.tan(a * RAD));
  const a1 = apex(28), a2 = apex(58);
  const far = (v, deg, len = 105) => polar(v, len, deg);
  return `<svg viewBox="0 0 240 210" role="img" aria-label="두 각의 크기에 따라 두 반직선이 만나는 모습">
    ${ln(B1, B2, INK, 1.6)}${ln(B1, a1, INK)}${ln(B2, a1, INK)}${ln(B1, a2, SOFT, 1.2, "5 3")}${ln(B2, a2, SOFT, 1.2, "5 3")}
    ${ln(B1, far(B1, -100), BLUE, 1.2, "3 3")}${ln(B2, far(B2, 180 + 100), BLUE, 1.2, "3 3")}
    <circle cx="${B1.x}" cy="${B1.y}" r="3" fill="${INK}"/><circle cx="${B2.x}" cy="${B2.y}" r="3" fill="${INK}"/><circle cx="${a1.x}" cy="${a1.y.toFixed(1)}" r="3" fill="${INK}"/><circle cx="${a2.x}" cy="${a2.y.toFixed(1)}" r="3" fill="${SOFT}"/>
    ${tx(B1.x, 170, "ㄴ")}${tx(B2.x, 170, "ㄷ")}${tx(a1.x + 28, a1.y + 4, "작은 각", INK, 11, 500)}${tx(a2.x + 24, a2.y + 4, "큰 각", SOFT, 11, 500)}${tx(30, 28, "너무 큰 각", BLUE, 11, 500)}${tx(205, 28, "만나지 않아요", BLUE, 11, 500)}
    ${tx(120, 198, "두 각이 클수록 만나는 점이 멀어져요", INK, 10.5, 500)}</svg>`;
}

const extra = {
  cover: {
    figTitle: "한 변과 두 각으로 삼각형 만들기",
    figSub: "각도기 없이 컴퍼스로 각을 옮겨서, 변 하나와 그 양 끝 각이 정해진 삼각형을 그려요.",
    drop: "한",
    lead: "변의 길이와, 그 변의 양쪽 끝에 놓일 두 각의 크기를 알려 주면 삼각형을 그릴 수 있어요. 각도기도 필요 없어요. 컴퍼스로 각을 그대로 옮겨 오면 되니까요.",
    body: "두 각에서 나온 두 반직선이 어디선가 만나면 그곳이 삼각형의 남은 꼭짓점이에요. 그런데 그 점은 한 곳뿐일까요? 오늘은 각 만들기를 두 번 써서 직접 그리면서, 삼각형이 하나로 정해지는 이유를 찾아봐요.",
    pre: ["두 각이 너무 크면 두 반직선이 만날 수 있을까요?", "같은 변과 같은 두 각으로 그린 삼각형 둘은 서로 어떻게 생겼을까요?"],
    chips: ["각 만들기", "컴퍼스 간격", "따라 그리기", "반직선 긋기", "개념 정리", "혼자 해 보기", "이유 쓰기", "스스로 확인"],
    noteQ: "각도기 없이 같은 크기의 각을 어떻게 옮길까요?",
    terms: [["각 만들기", "컴퍼스로 한 각과 같은 크기의 각을 다른 곳에 그리는 일"], ["ASA 합동", "한 변과 그 양 끝 각이 같은 두 삼각형은 완전히 겹쳐요"]]
  },
  concept: {
    sections: [
      { h: "A", t: "각 만들기", items: ["각의 꼭짓점에 컴퍼스 {a}을 꽂고, 두 변과 만나도록 {b}를 그어요.", "두 변과 만난 두 점 사이의 {c}를 컴퍼스로 재어 옮겨요.", "새 꼭짓점에서도 {d} 간격으로 호를 그려야 해요."] },
      { flow: [["각 만들기", "점 ㄴ에서 한 번", "반직선 ㄴㅌ"], ["각 만들기", "점 ㄷ에서 한 번", "반직선 ㄷㅇ"], ["삼각형 완성", "두 반직선이 만나요", "점 ㄱ"]] },
      { h: "B", t: "한 변과 양 끝 각", items: ["삼각형의 한 변과 그 양쪽 끝의 두 각이 정해지면, 두 각을 옮겨 그은 두 {e}이 만나는 점이 남은 꼭짓점이에요.", "한 변과 양 끝 각이 정해지면 삼각형은 {f}로 정해져요."] },
      { h: "C", t: "왜 그럴까요", items: ["각을 옮기면 두 반직선의 방향이 정해져요. 두 반직선이 만나는 점은 {g}뿐이에요.", "그래서 같은 변과 같은 두 각으로 그린 삼각형 둘은 완전히 {h}.", "이런 두 삼각형은 서로 {i}이에요."] }
    ],
    ans: { a: "바늘", b: "호", c: "길이", d: "같은", e: "반직선", f: "하나", g: "한 점", h: "겹쳐져요", i: "합동" },
    chartTitle: "두 각의 크기에 따라 반직선이 만나는 모습",
    chartSvg: chart(),
    chartNotes: ["두 각이 작으면 두 반직선이 가까이에서 만나요.", "두 각이 클수록 만나는 점이 점점 멀어져요.", "두 각의 합이 180° 이상이면 두 반직선이 영영 만나지 않아요."],
    table: { head: ["두 각", "두 반직선", "삼각형"], rows: [["합이 작을 때", "가까이서 만나요", "그릴 수 있어요"], ["합이 클 때", "멀리서 만나요", "그릴 수 있어요"], ["합이 180° 이상", "만나지 않아요", "그릴 수 없어요"]] },
    plusH: "더 알아보기 · 삼각형이 하나로 정해지는 조건",
    plusT: "앞에서 두 변과 그 사이의 각으로도 삼각형을 하나로 그릴 수 있었어요. 한 변과 그 양 끝 각도 마찬가지예요. 이렇게 삼각형이 하나로 정해지는 조건을 알면, 두 삼각형을 겹쳐 보지 않고도 합동인지 알 수 있어요.",
    sideNote: ["그림 읽기", "파란 ○는 컴퍼스 바늘을 꽂는 곳이에요. 같은 간격으로 그은 호는 지우지 않고 남겨 둬요."]
  }
};

export default { note, extra };
