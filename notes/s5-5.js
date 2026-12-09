import { P, add, sub, dot, near, must, angle, foot, meet, right, triangle, drawing, extra } from "./s5-kit.js?v=2";
const title = "삼각형의 수심", [a, b, c] = triangle;
const feet = [foot(a, b, c), foot(b, c, a), foot(c, a, b)], heights = triangle.map((p, i) => [p, feet[i]]);
const h = meet(heights[0], heights[1]);
for (let i = 0; i < 3; i++) must(near(dot(sub(h, triangle[i]), sub(triangle[(i + 1) % 3], triangle[(i + 2) % 3])), 0), "세 높이의 공통 교점");
must(near(angle(h, b, c) + angle(a, b, c), 180), "예각삼각형의 수심 각");
const chart = drawing(triangle, { lines: heights, paths: feet.map((f, i) => right(f, triangle[(i + 1) % 3], triangle[i])), names: [["ㅎ", h, add(h, P(-19, -17))]] });
export default { note: null, extra: extra({ title, goal: "높이의 뜻을 알고, 삼각형 모양에 따라 수심의 위치를 찾아요.",
  intro: ["삼각형의 꼭짓점에서 맞은편 변이나 그 연장선에 내린 수선이 높이예요.", "꼭짓점마다 하나씩 그은 높이의 직선 세 개는 한 점에서 만나요. 이 점을 수심이라고 해요."],
  terms: [["높이", "꼭짓점에서 맞은편 변이 놓인 직선에 내린 수선"], ["수심", "세 높이의 직선이 만나는 점"]], pre: ["높이는 맞은편 변과 몇 도로 만날까요?", "높이를 삼각형 밖으로 늘여야 할 때도 있을까요?"],
  chart, chartTitle: "세 높이의 직선이 만나는 점 ㅎ", chartNotes: ["점선 세 개는 각 꼭짓점에서 내린 높이예요.", "작은 네모는 높이가 맞은편 변과 직각을 이룬다는 표시예요."],
  sections: [["높이와 수심", ["높이는 맞은편 변이 놓인 직선에 {a}이에요.", "세 높이의 직선이 만나는 점을 {b}이라고 해요."]], ["예각삼각형에서 각 구하기", ["∠ㄴㅎㄷ과 ∠ㄴㄱㄷ을 더하면 {c}예요."]]],
  ans: { a: "수직", b: "수심", c: "180°" }, table: [["삼각형", "수심의 위치"], ["예각삼각형", "삼각형 안"], ["직각삼각형", "직각인 꼭짓점"], ["둔각삼각형", "삼각형 밖"]],
  more: ["각을 더하면 왜 180°일까요?", "예각삼각형에서 ㄴ과 ㄷ에서 내린 높이의 발, 꼭짓점 ㄱ, 수심 ㅎ을 이으면 사각형이 생겨요. 높이의 발 두 곳이 직각이라 나머지 두 각의 합이 180°예요. 그중 ㅎ의 각은 ∠ㄴㅎㄷ과 맞꼭지각이에요."],
  keys: [["수심", "두 높이가 만나는 점이 수심이고, 세 번째 높이도 이 점을 지나요."], ["128°", "∠ㄴㅎㄷ = 180° − 52° = 128°"], ["점 ㄴ", "직각삼각형의 수심은 직각인 꼭짓점이에요."], ["삼각형의 바깥", "둔각삼각형은 높이의 직선이 삼각형 밖에서 만나요."]],
    practice: [
    { ask: "꼭짓점 ㄱ과 ㄴ에서 높이를 내려요. 두 높이의 직선이 만나는 점을 표시해요.", svg: drawing(triangle), ans: "만난 점의 이름" },
    { ask: "예각삼각형에서 ∠ㄴㄱㄷ = 52°일 때 ∠ㄴㅎㄷ을 구해요.", svg: chart, ans: "∠ㄴㅎㄷ" },
    { ask: "점 ㄴ의 각이 직각이에요. 수심이 어느 꼭짓점인지 표시하고 써요.", svg: drawing([P(45, 28), P(45, 128), P(195, 128)], { paths: [right(P(45, 128), P(45, 28), P(195, 128))] }), ans: "수심의 위치" },
    { ask: "둔각삼각형에서 변을 필요하면 늘여 높이의 직선 두 개를 그어요. 수심이 어디에 있나요?", svg: drawing([P(105, 102), P(24, 144), P(201, 144)], { bounds: [P(120, 0)] }), ans: "수심의 위치" }
  ] }) };
