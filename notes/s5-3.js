import { P, add, mul, dist, near, must, angle, triangle, arcBetween, drawing, extra } from "./s5-kit.js?v=1";

function diagram(pts, whole = false) {
  const [a, b, c] = pts, [x, y, z] = [dist(b, c), dist(c, a), dist(a, b)];
  const o = mul(add(add(mul(a, x), mul(b, y)), mul(c, z)), 1 / (x + y + z));
  must(near(angle(o, b, c), 90 + angle(a, b, c) / 2), "내심에서 본 각");
  return drawing(pts, { lines: [[b, o], [c, o]], paths: [arcBetween(o, b, c, 19), ...(whole ? [arcBetween(a, b, c, 21)] : [])], names: [["ㅇ", o, add(o, P(0, -24))]] });
}
const title = "내심에서 본 각";
export default { note: null, extra: extra({ title, goal: "각의 이등분과 삼각형의 세 각의 합으로 내심에서 본 각을 구해요.",
  intro: ["내심 ㅇ과 두 꼭짓점 ㄴ, ㄷ을 이으면 작은 삼각형 ㅇㄴㄷ이 생겨요.", "이 작은 삼각형의 두 밑각은 원래 각 ㄴ과 각 ㄷ의 절반씩이에요. 두 밑각의 합을 알면 점 ㅇ에서 본 각을 구할 수 있어요."],
  terms: [["내심", "세 내각의 이등분선이 만나는 점"], ["∠ㄴㅇㄷ", "점 ㅇ에서 점 ㄴ과 점 ㄷ을 바라본 각"]], pre: ["∠ㅇㄴㄷ은 어떤 각의 절반일까요?", "∠ㄴㅇㄷ은 90°보다 작을 수 있을까요?"],
  chart: diagram(triangle, true), chartTitle: "삼각형 ㅇㄴㄷ의 세 각", chartNotes: ["점선은 각 ㄴ과 각 ㄷ의 이등분선 일부예요.", "두 작은 각의 합은 (180° − ∠ㄴㄱㄷ)의 절반이에요."],
  sections: [["두 각을 반으로", ["∠ㅇㄴㄷ은 ∠ㄱㄴㄷ의 {a}이에요.", "∠ㅇㄷㄴ도 ∠ㄱㄷㄴ의 절반이에요."]], ["세 각의 합", ["삼각형 ㅇㄴㄷ의 세 각의 합은 {b}예요.", "따라서 ∠ㄴㅇㄷ = {c} + (∠ㄴㄱㄷ의 절반)이에요."]]],
  ans: { a: "절반", b: "180°", c: "90°" }, table: [["∠ㄴㄱㄷ", "그 각의 절반", "∠ㄴㅇㄷ"], ["50°", "25°", "115°"], ["90°", "45°", "135°"]],
  more: ["늘 둔각이에요", "삼각형의 각 ㄱ은 0°보다 크고 180°보다 작아요. 그래서 ∠ㄴㅇㄷ은 90°보다 크고 180°보다 작아요."],
  practice: [
    { ask: "∠ㄴㄱㄷ = 64°예요. ∠ㄴㅇㄷ을 구해요.", svg: diagram(triangle, true), ans: "∠ㄴㅇㄷ" },
    { ask: "∠ㄴㅇㄷ = 120°예요. ∠ㄴㄱㄷ을 구해요.", svg: diagram([P(100, 28), P(22, 130), P(205, 130)]), ans: "∠ㄴㄱㄷ" },
    { ask: "각 ㄴ과 각 ㄷ이 각각 70°, 50°예요. 작은 삼각형의 두 밑각을 구해 그림에 쓰고 ∠ㄴㅇㄷ을 구해요.", svg: diagram([P(65, 25), P(25, 135), P(160, 135)]), ans: "∠ㄴㅇㄷ" },
    { ask: "∠ㄴㅇㄷ이 언제나 90°보다 큰 이유를 써요.", writing: true, ans: "이유" }
  ] }) };
