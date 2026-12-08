// 「필기하며 정리」 — 편마다 따라 그리는 단계(원장 2026-12-08 「이제 필기하며 정리해 볼까요」 · 종이 질감 + 연필 스케치).
// 좌표는 가로 640 × 세로 480 종이. 키 = "<단계 id>:<편 번호>"(problems.js와 같은 키).
// given: 처음부터 인쇄돼 있는 것(진한 선·점·이름) / steps[].guide: 따라 그릴 흐린 점선 / steps[].write: 이유를 손으로 쓰는 단계
const P = (x, y) => ({ x, y });
const arcPts = (c, r, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)); });
const linePts = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => P(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n));

const A = P(170, 170), B = P(470, 170), R = 190;
const half = Math.sqrt(R * R - 150 * 150);   // 두 호의 교점이 선분 위·아래로 떨어진 거리
const U = P(320, 170 - half), D = P(320, 170 + half);

export const NOTES = {
  "s2:7": {
    title: "선분의 수직이등분선 작도하기",
    film: "g4/construct-perpendicular-bisector",
    given: { segs: [[A, B]], dots: [A, B], names: [["ㄱ", P(A.x - 18, A.y + 22)], ["ㄴ", P(B.x + 18, B.y + 22)]] },
    steps: [
      { say: "선분 ㄱㄴ이 있어요. 컴퍼스를 선분 ㄱㄴ의 반보다 더 길게 벌려요. 벌린 간격은 끝까지 그대로예요.", hint: "컴퍼스가 없으면 그냥 읽고 「다음」을 눌러요.", guide: [], need: 0 },
      { say: "ㄱ에 바늘을 꽂고, 선분 위쪽과 아래쪽에 호를 그려요.", hint: "점선을 따라 천천히 그어 봐요.", guide: [arcPts(A, R, -50, -12), arcPts(A, R, 12, 50)], need: 0.6 },
      { say: "ㄴ에 바늘을 꽂고, 간격은 그대로. 같은 방법으로 호를 그려요. 두 호가 만나는 점이 생겨요.", hint: "ㄱ에서 그은 호와 위·아래에서 만나요.", guide: [arcPts(B, R, 168, 130), arcPts(B, R, 192, 230)], need: 0.6, names: [["ㅈ", P(U.x + 16, U.y - 10)], ["ㅊ", P(D.x + 16, D.y + 18)]], dots: [U, D] },
      { say: "두 만난 점 ㅈ, ㅊ을 자로 이어 직선을 그어요.", hint: "ㅈ에서 ㅊ까지 한 번에 곧게.", guide: [linePts(P(U.x, U.y - 24), P(D.x, D.y + 24))], need: 0.7 },
      { say: "이 직선이 선분 ㄱㄴ의 수직이등분선이에요. 왜 그런지 한 줄로 써 볼까요?", hint: "예: ㅈ은 ㄱ, ㄴ에서 같은 거리 → ㅈㅊ으로 접으면 ㄱ이 ㄴ에 꼭 겹쳐요.", write: true, sample: "ㅈ, ㅊ은 ㄱ, ㄴ에서 같은 거리예요. 그래서 직선 ㅈㅊ으로 접으면 ㄱ이 ㄴ에 꼭 겹쳐요." }
    ],
    done: "선분을 똑같이 둘로 나누고(이등분), 직각으로 만나는(수직) 선이에요."
  }
};
