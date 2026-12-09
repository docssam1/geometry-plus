import { P, add, sub, mul, dist, foot, normal, mid, meet, average, circle, near, must, drawing, extra } from "./s5-kit.js?v=2";
const title = "방심과 오일러 직선", tri = [P(112, 30), P(42, 111), P(221, 111)], [a, b, c] = tri;
const pb = (a, b) => { const m = mid(a, b); return [m, add(m, normal(sub(b, a)))]; };
const o = meet(pb(a, b), pb(b, c)), g = average(tri), h = meet([a, foot(a, b, c)], [b, foot(b, c, a)]);
must(near(dist(g, h), 2 * dist(o, g)) && near(dist(o, h), dist(o, g) + dist(g, h)), "오일러 직선과 1 : 2");
const euler = drawing(tri, { lines: [[add(o, mul(sub(h, o), -0.13)), add(h, mul(sub(h, o), 0.13))]], names: [["ㅇ", o, add(o, P(25, 5))], ["ㅈ", g, add(g, P(25, -3))], ["ㅎ", h, add(h, P(25, 3))]] });
const [x, y, z] = [dist(b, c), dist(a, c), dist(a, b)];
const j = mul(add(add(mul(a, -x), mul(b, y)), mul(c, z)), 1 / (-x + y + z));
const [f, u, v] = [foot(j, b, c), foot(j, a, b), foot(j, a, c)], r = dist(j, f);
must([u, v].every((p) => near(dist(j, p), r)) && near(dist(b, f) + dist(f, c), x) && near(dist(a, u), z + dist(b, u)) && near(dist(a, v), y + dist(c, v)), "방접원의 세 접점");
const ex = drawing(tri, { lines: [[b, u], [c, v], [j, f]], paths: [circle(j, r)], names: [["ㅂ", j, add(j, P(29, 23))]] });
export default { note: null, extra: extra({ title, goal: "방접원이 닿는 곳과 오일러 직선에 놓이는 세 점을 구별해요.",
  intro: ["삼각형 밖에서 변 하나와 나머지 두 변의 연장선에 닿는 원을 방접원이라고 해요.", "삼각형의 중심들 사이에도 관계가 있어요. 정삼각형이 아니면 외심, 무게중심, 수심이 한 직선에 놓여요."],
  terms: [["방심", "방접원의 중심"], ["연장선", "변을 같은 방향으로 곧게 늘인 선"], ["오일러 직선", "외심, 무게중심, 수심을 지나는 직선"]], pre: ["방접원은 삼각형의 세 변 안쪽에 하나씩 닿을까요?", "외심에서 수심으로 갈 때 어떤 중심을 지날까요?"],
  chart: euler, chartTitle: "외심 ㅇ, 무게중심 ㅈ, 수심 ㅎ", chartNotes: ["점선은 오일러 직선이고, ㅈ은 ㅇ과 ㅎ 사이에 있어요.", "선분 ㅇㅈ : 선분 ㅈㅎ = 1 : 2예요."],
  sections: [["방심과 방접원", ["방접원은 한 변과 나머지 두 변의 {a}에 닿아요.", "어느 변에 닿는지에 따라 방심은 모두 {b}개예요."]], ["오일러 직선", ["외심 ㅇ, {c} ㅈ, 수심 ㅎ은 한 직선에 놓여요(정삼각형은 제외해요).", "선분 ㅇㅈ : 선분 ㅈㅎ = {d}예요."]]],
  ans: { a: "연장선", b: "3", c: "무게중심", d: "1 : 2" }, table: [["대상", "기억할 성질"], ["방심", "한 내각과 다른 두 외각의 이등분선의 교점"], ["오일러 직선", "외심 → 무게중심 → 수심"]],
  more: ["정삼각형에서는요?", "정삼각형에서는 외심, 무게중심, 수심이 한 점으로 겹쳐요. 이 점 하나로는 오일러 직선을 하나로 정할 수 없어요."],
  keys: [["변 ㄴㄷ", "방접원은 변 ㄴㄷ과 나머지 두 변의 연장선에 닿아요."], ["6 cm", "외심 ㅇ, 무게중심 ㅈ, 수심 ㅎ에서 ㅇㅈ : ㅈㅎ = 1 : 2라서 3 × 2 = 6"], ["6 cm", "ㅇㅈ은 ㅇㅎ의 1/3이라서 18 ÷ 3 = 6"], ["이유", "정삼각형은 외심·무게중심·수심이 모두 한 점이라서 두 점을 지나는 직선이 정해지지 않아요."]],
    practice: [
    { ask: "방접원이 닿는 세 곳을 표시해요. 연장선이 아닌 변의 이름을 써요.", svg: ex, ans: "닿는 변" },
    { ask: "점 ㅇ에서 ㅈ까지 3 cm라면 ㅈ에서 ㅎ까지의 길이를 구해요.", svg: euler, ans: "선분 ㅈㅎ" },
    { ask: "점 ㅇ에서 ㅎ까지 18 cm라면 ㅇ에서 ㅈ까지의 길이를 구해요.", svg: euler, ans: "선분 ㅇㅈ" },
    { ask: "정삼각형에서 오일러 직선을 하나로 정할 수 없는 이유를 써요.", writing: true, ans: "이유" }
  ] }) };
