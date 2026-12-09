import { P, add, sub, mul, dot, cross, dist, unit, mid, near, must, edges, triangle, meet, circInt, arcAt, circle, drawing, extra, construction } from "./s5-kit.js?v=1";

const title = "외심과 외접원 작도하기", goal = "세 변의 수직이등분선이 만나는 점을 찾아 외접원을 그려요.";
const [A, B, C] = triangle;
function bisect([a, b]) {
  const r = dist(a, b) * 0.59, [u, v] = circInt(a, r, b, r), m = mid(a, b);
  must(near(cross(sub(m, u), sub(v, u)), 0) && near(dot(sub(v, u), sub(b, a)), 0), "수직이등분선의 중점·직각");
  return { line: [u, v], arcs: [arcAt(a, u), arcAt(b, u), arcAt(a, v), arcAt(b, v)] };
}
const sides = edges(triangle), bis = sides.map(bisect), O = meet(bis[0].line, bis[1].line);
const R = dist(O, A), nameO = ["ㅇ", O, add(O, P(15, 14))];
for (const [i, [a, b]] of sides.entries()) {
  const [u, v] = bis[i].line;
  must(near(cross(sub(O, u), sub(v, u)), 0) && near(dist(O, a), R) && near(dist(O, b), R), "세 수직이등분선의 교점과 외접원의 반지름");
}
const throughO = ([a, b]) => {
  const u = unit(sub(b, a)), points = [a, b, O].sort((p, q) => dot(sub(p, a), u) - dot(sub(q, a), u));
  return [add(points[0], mul(u, -7)), add(points[2], mul(u, 7))];
};
const steps = bis.map(({ arcs, line }, i) => ({ guide: [...arcs, throughO(line)], arcCount: arcs.length,
  short: ["변 ㄱㄴ 길이의 반보다 크게 컴퍼스를 벌려요. 양 끝에서 같은 간격으로 호를 그려 두 교점을 자로 이어요.", "변 ㄴㄷ에도 같은 방법을 써요. 두 수직이등분선이 만나는 점을 ㅇ이라 해요.", "변 ㄷㄱ의 수직이등분선도 작도해요. 이 선도 점 ㅇ을 지나가요."][i],
  ...(i === 1 ? { dots: [O], names: [[nameO[0], nameO[2]]] } : {}) }));
steps.push({ short: "컴퍼스를 선분 ㅇㄱ의 길이만큼 벌려요. 점 ㅇ에 바늘을 꽂고 세 꼭짓점을 지나는 원을 그어요.", guide: [circle(O, R)] });
const note = construction({ title, goal, pts: triangle, steps, heads: ["첫 수직이등분선", "둘째 선과 교점 ㅇ", "셋째 선 확인", "외접원 그리기"],
  key: ["첫 두 수직이등분선에서 선분 ㅇㄱ = 선분 ㅇㄴ, 선분 ㅇㄴ = 선분 ㅇㄷ이에요.", "그래서 점 ㅇ은 점 ㄷ과 점 ㄱ에서도 같은 거리에 있어요."],
  sample: "점 ㅇ에서 세 꼭짓점까지의 거리가 모두 같아서 한 원 위에 세 꼭짓점이 놓여요.",
  check: ["변마다 양 끝에서 같은 간격으로 호를 그었나요?", "세 수직이등분선이 점 ㅇ에서 만나나요?", "원이 세 꼭짓점을 모두 지나나요?"],
  think: ["수직이등분선 두 개만 그어도 외심을 찾을 수 있는 이유를 써 봐요."],
  second: [P(255, 118), P(162, 241), P(440, 210)], third: [P(272, 91), P(193, 181), P(423, 181)], thirdTitle: "3 둔각삼각형에도 그려요" });
const chart = drawing(triangle, { paths: [circle(O, R)], lines: [[O, A], [O, B], [O, C]], names: [nameO] });
export default { note, extra: extra({ title, goal, chart, chartTitle: "세 꼭짓점에서 같은 거리에 있는 ㅇ",
  intro: ["삼각형의 세 꼭짓점을 모두 지나는 원을 외접원이라고 해요. 그 원의 중심이 외심이에요.", "변 양 끝에서 같은 거리에 있는 점을 찾으면 원의 중심을 찾을 수 있어요."],
  terms: [["수직이등분선", "선분의 가운데를 직각으로 지나는 직선"], ["외심", "세 변의 수직이등분선이 만나는 점"]],
  pre: ["외심에서 세 꼭짓점까지의 거리는 어떤 관계일까요?", "외심은 언제나 삼각형 안에 있을까요?"],
  sections: [["외심의 성질", ["외심은 세 {a}에서 같은 거리에 있어요.", "외접원의 반지름은 외심에서 꼭짓점까지의 {b}예요."]], ["같은 호를 바라보는 각", ["점 ㄱ을 지나지 않는 호 ㄴㄷ에 대응하는 중심각은 ∠ㄴㄱㄷ의 {c}배예요."]]],
  ans: { a: "꼭짓점", b: "거리", c: "2" },
  chartNotes: ["점선 세 개는 외접원의 반지름이에요.", "외심이 변 위에 있거나 삼각형 밖에 있어도 반지름 세 개의 길이는 같아요."],
  table: [["삼각형", "외심의 위치"], ["예각삼각형", "삼각형 안"], ["직각삼각형", "빗변의 가운데"], ["둔각삼각형", "삼각형 밖"]],
  more: ["어느 호인가요?", "∠ㄴㄱㄷ이 예각이면 점 ㄱ을 지나지 않는 호는 짧은 쪽이에요. 직각이면 반원이에요. 둔각이면 긴 쪽이어서 그 호의 중심각은 180°보다 커요. 이때 작은 ∠ㄴㅇㄷ은 360°에서 그 중심각을 뺀 크기예요."] }) };
