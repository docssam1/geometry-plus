import { P, add, mid, dist, average, near, must, triangle, drawing, extra } from "./s5-kit.js?v=2";
const title = "삼각형의 무게중심", [a, b, c] = triangle, g = average(triangle);
const mids = [mid(b, c), mid(c, a), mid(a, b)], medians = triangle.map((p, i) => [p, mids[i]]);
for (const [p, m] of medians) must(near(dist(p, g), 2 * dist(g, m)) && near(dist(p, g) + dist(g, m), dist(p, m)), "중선 위의 무게중심과 2 : 1");
const names = [["ㅈ", g, add(g, P(18, -10))], ["ㄹ", mids[0], add(mids[0], P(0, 20))]];
const chart = drawing(triangle, { lines: medians, names });
export default { note: null, extra: extra({ title, goal: "중선과 무게중심의 뜻을 알고, 중선 위의 길이를 2 : 1로 나누어요.",
  intro: ["삼각형의 꼭짓점과 맞은편 변의 가운데를 이은 선분을 중선이라고 해요.", "세 중선은 한 점에서 만나요. 이 점이 무게중심이에요. 중선 위에서는 무게중심이 꼭짓점보다 변의 가운데에 더 가까워요."],
  terms: [["중선", "꼭짓점에서 맞은편 변의 가운데까지 이은 선분"], ["무게중심", "세 중선이 만나는 점"]], pre: ["변 ㄴㄷ의 가운데와 이어야 하는 꼭짓점은 어디인가요?", "무게중심이 중선의 한가운데일까요?"],
  chart, chartTitle: "중선을 2 : 1로 나누는 점 ㅈ", chartNotes: ["ㄹ은 변 ㄴㄷ의 가운데이고 점선 세 개는 중선이에요.", "선분 ㄱㅈ이 선분 ㅈㄹ의 두 배예요."],
  sections: [["중선 찾기", ["변 ㄴㄷ의 가운데 ㄹ을 꼭짓점 {a}과 이으면 중선이에요.", "세 중선이 만나는 점을 {b}이라고 해요."]], ["길이의 비", ["선분 ㄱㅈ : 선분 ㅈㄹ = {c}이에요.", "중선 ㄱㄹ 전체를 세 칸으로 보면 꼭짓점에서 ㅈ까지는 두 칸이에요."]]],
  ans: { a: "ㄱ", b: "무게중심", c: "2 : 1" }, table: [["중선 위의 선분", "길이의 비로 본 칸 수"], ["꼭짓점 → 무게중심", "2칸"], ["무게중심 → 변의 가운데", "1칸"], ["중선 전체", "3칸"]],
  more: ["넓이도 비교해요", "중선 ㄱㄹ 양쪽의 두 삼각형은 밑변 ㄴㄹ과 ㄹㄷ의 길이가 같고 꼭짓점 ㄱ에서 밑변까지의 높이도 같아요. 그래서 두 넓이가 같아요."],
  keys: [["무게중심", "세 중선은 한 점에서 만나고, 그 점이 무게중심이에요."], ["10 cm", "무게중심은 중선을 꼭짓점 쪽에서 2 : 1로 나눠요. 15 × 2 ÷ 3 = 10"], ["12 cm", "ㅈㄹ이 1이면 ㄱㄹ은 3이라서 4 × 3 = 12"], ["이유", "ㄴㄹ과 ㄹㄷ의 길이가 같고, 두 삼각형의 높이도 같아서 넓이가 같아요."]],
    practice: [
    { ask: "세 변의 가운데를 찾고, 중선 세 개를 그어요. 만난 점의 이름을 써요.", svg: drawing([P(125, 18), P(40, 125), P(240, 108)]), ans: "만난 점" },
    { ask: "중선 ㄱㄹ이 15 cm일 때 선분 ㄱㅈ의 길이를 구해요.", svg: drawing(triangle, { lines: [medians[0]], names }), ans: "선분 ㄱㅈ" },
    { ask: "선분 ㅈㄹ이 4 cm이면 중선 ㄱㄹ은 몇 cm인지 써요.", svg: drawing(triangle, { lines: [medians[0]], names }), ans: "중선 ㄱㄹ" },
    { ask: "삼각형 ㄱㄴㄹ과 ㄱㄹㄷ의 넓이가 같은 이유를 써요.", svg: drawing(triangle, { lines: [medians[0]], names: [names[1]] }), ans: "이유" }
  ] }) };
