import { P, add, sub, mul, dot, cross, dist, unit, angle, near, must, edges, foot, triangle, meet, circInt, arcAt, arcBetween, circle, right, drawing, extra, construction } from "./s5-kit.js?v=2";

const title = "내심과 내접원 작도하기", goal = "세 각의 이등분선이 만나는 점을 찾아 내접원을 그려요.";
const [A, B, C] = triangle;
function bisect(v, a, b) {
  const r = Math.min(dist(v, a), dist(v, b)) * 0.25;
  // 꼭짓점을 중심으로 한 원과 두 반직선의 교점, 이어서 안쪽 두 호의 교점.
  const u = add(v, mul(unit(sub(a, v)), r)), w = add(v, mul(unit(sub(b, v)), r));
  const k = circInt(u, r, w, r).find((p) => !near(dist(p, v), 0));
  must(near(dist(v, u), dist(v, w)) && near(angle(v, a, k), angle(v, a, b) / 2) && near(angle(v, k, b), angle(v, a, k)), "같은 길이·각의 이등분");
  return { line: [v, k], arcs: [arcBetween(v, a, b, r, 0.09), arcAt(u, k, 0.22), arcAt(w, k, 0.22)] };
}
const bis = triangle.map((v, i) => bisect(v, triangle[(i + 1) % 3], triangle[(i + 2) % 3]));
const O = meet(bis[0].line, bis[1].line), F = foot(O, B, C), r = dist(O, F);
for (const [a, b] of edges(triangle)) {
  const f = foot(O, a, b);
  must(near(dot(sub(b, a), sub(f, O)), 0) && near(dist(O, f), r) && near(dist(a, f) + dist(f, b), dist(a, b)), "세 변 위의 수선의 발과 내접원의 반지름");
}
must(bis.every(({ line: [v, k] }) => near(cross(sub(O, v), sub(k, v)), 0) && dot(sub(O, v), sub(k, v)) > 0), "세 내각의 이등분선의 공통 교점");
// ㅇ에서 그은 호가 변 ㄴㄷ과 만날 두 점, 두 점에서 그은 호의 바깥 교점.
const d = unit(sub(C, B)), half = Math.min(dist(B, F), dist(C, F)) * 0.43;
const U = add(F, mul(d, -half)), V = add(F, mul(d, half)), R = dist(O, U);
const K = circInt(U, R, V, R).find((p) => !near(dist(p, O), 0));
must(near(dist(O, V), R) && near(cross(sub(F, O), sub(K, O)), 0) && dot(sub(K, F), sub(O, F)) < 0, "수선 작도의 양쪽 교점");
const nO = add(O, P(18, -7)), nF = add(F, P(17, 16));
const steps = bis.map(({ line: [v, k], arcs }, i) => ({
  short: ["꼭짓점 ㄱ에서 호를 그어 두 변과 만나게 해요. 만난 두 점에서 같은 간격으로 호를 그리고, 안쪽 교점과 ㄱ을 이어요.", "각 ㄴ도 같은 방법으로 이등분해요. 두 이등분선이 만나는 점을 ㅇ이라 해요.", "각 ㄷ의 이등분선도 그어요. 이 선도 점 ㅇ을 지나가요."][i],
  arcCount: arcs.length, guide: [...arcs, [v, add(v, mul(unit(sub(k, v)), Math.max(dist(v, k), dist(v, O)) + 7))]],
  ...(i === 1 ? { dots: [O], names: [["ㅇ", nO]] } : {})
}));
steps.push({ short: "ㅇ에서 호를 그어 변 ㄴㄷ과 두 점에서 만나게 해요. 간격을 그대로 두고 그 두 점에서 호를 그어 변 건너편에서 만나게 해요. 이 교점과 ㅇ을 이어 변과 만나는 점을 ㅎ이라 해요.",
  guide: [arcBetween(O, U, V, R, 0.10), arcAt(U, K, 0.16), arcAt(V, K, 0.16), [O, K], right(F, C, O)], arcCount: 3, dots: [F], names: [["ㅎ", nF]] },
{ short: "컴퍼스를 선분 ㅇㅎ의 길이만큼 벌려요. 점 ㅇ을 중심으로 세 변에 닿는 원을 그어요.", guide: [circle(O, r)] });
const note = construction({ title, goal, pts: triangle, steps, heads: ["각 ㄱ 이등분", "각 ㄴ 이등분과 교점 ㅇ", "각 ㄷ 이등분 확인", "변 ㄴㄷ에 수선", "내접원 그리기"],
  key: ["각의 이등분선 위의 점은 그 각의 두 변에서 같은 거리에 있어요.", "그래서 두 이등분선의 교점은 세 변에서 같은 거리에 있고, 나머지 이등분선 위에도 있어요."],
  sample: "변까지의 거리는 수선의 길이예요. 내심에서 세 변까지의 수선 길이가 같아서 같은 원에 세 변이 닿아요.",
  check: ["세 각의 이등분선이 점 ㅇ에서 만나나요?", "선분 ㅇㅎ과 변 ㄴㄷ이 직각으로 만나나요?", "원이 세 변에 한 점씩 닿나요?"],
  think: ["점 ㅇ에서 꼭짓점 ㄱ까지의 길이를 반지름으로 쓰면 왜 내접원이 되지 않을까요?"],
  second: [P(261, 97), P(205, 224), P(449, 244)], third: [P(231, 86), P(231, 257), P(419, 257)], thirdTitle: "3 직각삼각형에도 그려요" });
const feet = edges(triangle).map(([a, b]) => foot(O, a, b));
const chart = drawing(triangle, { lines: feet.map((f) => [O, f]), paths: [circle(O, r), ...feet.map((f, i) => right(f, triangle[i], O))], names: [["ㅇ", O, nO], ["ㅎ", F, nF]] });
export default { note, extra: extra({ title, goal, chart, chartTitle: "세 변에서 같은 거리에 있는 ㅇ",
  intro: ["삼각형의 세 변에 한 점씩 닿는 원을 내접원이라고 해요. 그 중심이 내심이에요.", "내심에서 변까지의 거리는 꼭짓점까지의 길이가 아니에요. 변에 수직으로 이은 선분의 길이예요."],
  terms: [["내심", "세 내각의 이등분선이 만나는 점"], ["수선의 발", "수선이 변과 만나는 점"]],
  pre: ["내접원의 중심에서 세 변까지의 거리는 어떤 관계일까요?", "어느 선분을 반지름으로 써야 할까요?"],
  sections: [["내심의 성질", ["내심은 삼각형의 {a}에 있어요.", "내심에서 세 {b}까지의 거리는 모두 같아요."]], ["내접원의 반지름", ["내심에서 한 변에 내린 {c}의 길이를 반지름으로 써요."]]],
  ans: { a: "안", b: "변", c: "수선" },
  chartNotes: ["점선은 내심에서 세 변에 내린 수선이에요.", "수선의 발은 내접원이 변에 닿는 점이에요."],
  table: [["비교", "외심", "내심"], ["만나는 선", "변의 수직이등분선", "내각의 이등분선"], ["같은 거리", "세 꼭짓점까지", "세 변까지"]],
  more: ["이등분선 두 개로 충분해요", "두 이등분선 위에 있는 점은 세 변까지의 거리가 같아요. 따라서 나머지 내각의 이등분선도 그 점을 지나가요."] }) };
