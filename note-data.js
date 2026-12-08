// 「필기하며 정리」 — 편마다 따라 그리는 단계(원장 2026-12-08 「이제 필기하며 정리해 볼까요」 · 종이 질감 + 연필 스케치).
// 좌표는 가로 640 × 세로 480 종이. 키 = "<단계 id>:<편 번호>"(problems.js와 같은 키).
// given: 처음부터 인쇄돼 있는 것(진한 선·점·이름) / steps[].guide: 따라 그릴 흐린 점선 / steps[].write: 이유를 손으로 쓰는 단계
const P = (x, y) => ({ x, y });
const arcPts = (c, r, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)); });
const linePts = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => P(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n));

const A = P(170, 170), B = P(470, 170), R = 190;
const half = Math.sqrt(R * R - 150 * 150);   // 두 호의 교점이 선분 위·아래로 떨어진 거리
const U = P(320, 170 - half), D = P(320, 170 + half), M = P(320, 170);

export const NOTES = {
  "s2:7": {
    title: "선분의 수직이등분선 작도하기",
    film: "g4/construct-perpendicular-bisector",
    given: { segs: [[A, B]], dots: [A, B], names: [["ㄱ", P(A.x - 18, A.y + 22)], ["ㄴ", P(B.x + 18, B.y + 22)]] },
    // pin = 컴퍼스 바늘을 꽂는 점, demo = 컴퍼스 시범(open: 간격을 벌리는 것 / arcs: 호를 긋는 것 / ruler: 자로 잇는 것)
    steps: [
      { short: "컴퍼스를 선분 ㄱㄴ의 반보다 길게 벌려요.", say: "먼저 컴퍼스를 벌려요. 바늘을 점 ㄱ에 꽂고, 연필 끝을 선분 ㄱㄴ의 반보다 더 멀리 벌려요.", hint: "바늘: 점 ㄱ · 연필 끝: 선분 위 이만큼(반보다 길게). 벌린 간격은 끝까지 그대로예요.",
        pin: { at: A, name: "ㄱ" }, demo: { open: { c: A, r: R, a: 0 } }, mark: [{ at: P((A.x + B.x) / 2, A.y), text: "반", dy: 30 }, { at: P(A.x + R, A.y), text: "여기까지 벌려요", dy: 60 }], need: 0 },
      { short: "바늘을 ㄱ에 꽂고, 선분을 가로질러 위에서 아래로 호를 그려요.", say: "바늘을 점 ㄱ에 꽂고, 선분 위쪽에서 아래쪽까지, 선분을 가로질러 호를 한 번에 그려요.", hint: "바늘: 점 ㄱ. 연필이 위에서 아래로 쭉 지나가요. 중간에 떼지 않아요.",
        pin: { at: A, name: "ㄱ" }, arcs: [{ c: A, r: R, a0: -50, a1: 50 }], need: 0.6 },
      { short: "간격은 그대로, 바늘을 ㄴ에 꽂고 호를 그려요. 두 호가 만난 위·아래 점을 ㅈ, ㅊ이라 써요.", say: "간격은 그대로. 이번에는 바늘을 점 ㄴ으로 옮겨 꽂고, 같은 방법으로 호를 선분을 가로질러 그려요. 두 호가 만나는 점이 위·아래에 생겨요.", hint: "바늘: 점 ㄴ. ㄱ에서 그은 호와 위·아래에서 만나요.",
        pin: { at: B, name: "ㄴ" }, arcs: [{ c: B, r: R, a0: 130, a1: 230 }], need: 0.6, names: [["ㅈ", P(U.x + 16, U.y - 10)], ["ㅊ", P(D.x + 16, D.y + 18)]], dots: [U, D] },
      { short: "ㅈ, ㅊ을 자로 이어요. 선분 ㄱㄴ과 만난 점을 ㅁ이라 써요.", say: "두 만난 점 ㅈ, ㅊ에 자를 대고 이어 직선을 그어요. 이 직선이 선분 ㄱㄴ과 만나는 점을 ㅁ이라 해요.", hint: "자: 점 ㅈ과 점 ㅊ에 맞춰요. 연필은 ㅈ에서 ㅊ까지 한 번에 곧게.",
        rings: [{ at: U, name: "ㅈ" }, { at: D, name: "ㅊ" }], demo: { ruler: { a: P(U.x, U.y - 24), b: P(D.x, D.y + 24) } }, guide: [linePts(P(U.x, U.y - 24), P(D.x, D.y + 24))], need: 0.7, dots: [M], names: [["ㅁ", P(M.x + 16, M.y + 20)]] },
      { short: "ㅈ, ㅊ을 ㄱ, ㄴ과 이어요. 같은 길이(ㅈㄱ = ㅈㄴ)는 짧은 줄 하나로 표시해요.", say: "이번에는 점 ㅈ과 ㅊ을 선분의 양 끝 ㄱ, ㄴ과 이어 봐요. ㅈㄱ, ㅈㄴ은 컴퍼스를 벌린 간격과 같아서 길이가 같아요. 두 변이 같은 삼각형, 이등변삼각형이 두 개 생겨요.", hint: "ㅈ에서 ㄱ과 ㄴ으로, ㅊ에서 ㄱ과 ㄴ으로 네 줄을 그어요. 같은 길이는 짧은 줄 하나로 표시해요.",
        rings: [{ at: U, name: "ㅈ" }], guide: [linePts(U, A), linePts(U, B), linePts(D, A), linePts(D, B)], need: 0.6,
        ticks: [{ a: U, b: A }, { a: U, b: B }, { a: D, b: A }, { a: D, b: B }] },
      { short: "ㄱㅁ = ㅁㄴ을 짧은 줄로, ㅈㅊ ⊥ ㄱㄴ을 직각 표시(작은 네모)로 나타내요.", say: "이등변삼각형 ㅈㄱㄴ에서 꼭대기 ㅈ과 밑변의 한가운데 ㅁ을 이은 선을 봐요. 이 선은 밑변 ㄱㄴ을 똑같이 둘로 나누고, 밑변과 직각으로 만나요.", hint: "직각 표시(작은 네모)와, ㄱㅁ = ㅁㄴ을 나타내는 짧은 줄을 점선 따라 그려요.",
        guide: [[P(M.x, M.y), P(M.x + 18, M.y), P(M.x + 18, M.y - 18), P(M.x, M.y - 18), P(M.x, M.y)], linePts(P((A.x + M.x) / 2, A.y - 12), P((A.x + M.x) / 2, A.y + 12), 8), linePts(P((M.x + B.x) / 2, A.y - 12), P((M.x + B.x) / 2, A.y + 12), 8)], need: 0.5,
        ticks: [{ a: U, b: A }, { a: U, b: B }] },
      { short: "왜 수직이등분선인지 아래 줄에 한 줄로 써요.", say: "그래서 직선 ㅈㅊ은 선분 ㄱㄴ을 똑같이 둘로 나누고(이등분) 직각으로 만나요(수직). 수직이등분선이에요. 왜 그런지 한 줄로 써 볼까요?", hint: "예: ㅈㄱ = ㅈㄴ인 이등변삼각형이라서, ㅈㅊ은 ㄱㄴ을 똑같이 나누고 수직이에요.", write: true, sample: "ㅈㄱ = ㅈㄴ인 이등변삼각형이에요. 그래서 ㅈㅊ은 밑변 ㄱㄴ을 똑같이 둘로 나누고 직각으로 만나요." }
    ],
    done: "선분을 똑같이 둘로 나누고(이등분), 직각으로 만나는(수직) 선이에요."
  }
};
// 호 정보에서 점선 길잡이를 만든다
Object.values(NOTES).forEach((n) => n.steps.forEach((st) => { if (st.arcs && !st.guide) st.guide = st.arcs.map((a) => arcPts(a.c, a.r, a.a0, a.a1)); }));
