import { P, add, sub, mul, dot, cross, dist, unit, normal, mid, near, edges, meet, circInt, arcAt, circle, right, extra } from "./s5-kit.js?v=2";

// 교재 작도 칸의 좌표를 그대로 써요. 원과 호의 점은 중심과 반지름에서 계산해요.
const must = (ok, why) => { if (!ok) throw new Error(`STEP 6: ${why}`); };
const at = (c, r, a) => add(c, P(r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)));
const on = (p, { c, r }) => near(dist(p, c), r);
const label = (t, p, dx, dy) => [t, p, add(p, P(dx, dy))];
const radialLabel = (t, p, c) => [t, p, add(p, mul(unit(sub(p, c)), 18))];
const given = (circles, dots = [], names = []) => ({ circles, segs: [], dots, names: names.map(([t, , pos]) => [t, pos]) });
const step = (short, { arcs = [], lines = [], dots = [], names = [] }) => ({
  short, guide: [...arcs, ...lines], arcCount: arcs.length, dots, names: names.map(([t, , pos]) => [t, pos])
});
function lesson({ title, goal, initial, solo, moreGiven, steps, heads, key, sample, check, think, second, third, know, ...concept }) {
  must(steps.length === heads.length && steps.length <= 5, "단계 제목과 개수");
  return {
    note: { title, given: initial, given2: solo, given3: moreGiven, stagedGuides: true, steps,
      tb: { goal, heads, key, sample, check, think, second, third, know: ["눈금 없는 자와 컴퍼스를 써요. 그린 호는 지우지 않아요.", know] } },
    extra: extra({ title, goal, ...concept })
  };
}

// 같은 간격의 두 호가 만드는 수직이등분선. 호의 교점을 양쪽 모두 이용해요.
function bisect(a, b, r, half = 0.13) {
  const m = mid(a, b), [u, v] = circInt(a, r, b, r), d = unit(sub(v, u));
  must(r > dist(a, b) / 2 && near(cross(sub(m, u), d), 0) && near(dot(d, sub(b, a)), 0), "수직이등분선의 중점과 직각");
  return { m, d, line: [u, v], arcs: [arcAt(a, u, half), arcAt(b, u, half), arcAt(a, v, half), arcAt(b, v, half)] };
}
function extend({ m, d, line }, pts = [], pad = 7) {
  const ts = [...line, ...pts].map((p) => dot(sub(p, m), d));
  return [add(m, mul(d, Math.min(...ts) - pad)), add(m, mul(d, Math.max(...ts) + pad))];
}

// 표지·개념 쪽은 같은 좌표를 비율 그대로 줄여 담고, 원은 SVG 원으로 그려요.
function chart({ circles, outlines = [], lines = [], aux = [], points = [], names = [] }) {
  const all = [...circles, ...outlines].flatMap(({ c, r }) => [add(c, P(-r, -r)), add(c, P(r, r))])
    .concat(lines.flat(), aux.flat(), points, names.map(([, , p]) => p));
  const xs = all.map((p) => p.x), ys = all.map((p) => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const k = Math.min(270 / (maxX - minX), 142 / (maxY - minY));
  const map = (p) => P(150 + k * (p.x - (minX + maxX) / 2), 85 + k * (p.y - (minY + maxY) / 2));
  const f = (x) => x.toFixed(3), ink = "#1b1815", blue = "#2a5ab0";
  const disk = ({ c, r }, stroke, dash = "") => { const p = map(c); return `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(k * r)}" fill="none" stroke="${stroke}" stroke-width="1.45"${dash}/>`; };
  const path = (ps, stroke, dash = "") => `<path d="${ps.map((p, i) => { const q = map(p); return `${i ? "L" : "M"}${f(q.x)} ${f(q.y)}`; }).join("")}" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"${dash}/>`;
  const dash = ' stroke-dasharray="4 3"';
  return circles.map((c) => disk(c, ink)).join("") + outlines.map((c) => disk(c, blue, dash)).join("")
    + aux.map((ps) => path(ps, blue, dash)).join("") + lines.map((ps) => path(ps, blue)).join("")
    + points.map((p) => { const q = map(p); return `<circle cx="${f(q.x)}" cy="${f(q.y)}" r="2.1" fill="${ink}"/>`; }).join("")
    + names.map(([t, , p]) => { const q = map(p); return `<text x="${f(q.x)}" y="${f(q.y)}" text-anchor="middle" dominant-baseline="middle" font-family="GP Sans, sans-serif" font-size="12" fill="${ink}" stroke="white" stroke-width="2.5" paint-order="stroke">${t}</text>`; }).join("");
}

function centerLesson() {
  const title = "원의 중심 찾기", goal = "평행하지 않은 두 현의 수직이등분선으로 원의 중심을 찾아요.";
  const g = { c: P(320, 175), r: 103 };
  const pts = [-174, -84, -42, 34].map((a) => at(g.c, g.r, a));
  const chords = [pts.slice(0, 2), pts.slice(2)], bs = chords.map(([a, b]) => bisect(a, b, dist(a, b) * 0.64));
  must(pts.every((p) => on(p, g)) && !near(cross(sub(pts[1], pts[0]), sub(pts[3], pts[2])), 0), "원 위의 평행하지 않은 두 현");
  const o = meet(bs[0].line, bs[1].line);
  must(near(dist(o, g.c), 0) && pts.every((p) => near(dist(o, p), g.r)), "두 현에서 찾은 중심과 반지름");
  const axes = bs.map((b) => extend(b, [o]));
  const names = pts.map((p, i) => radialLabel("ㄱㄴㄷㄹ"[i], p, g.c)), center = label("ㅇ", o, 12, 16);
  return lesson({ title, goal, initial: given([g]),
    solo: given([{ c: P(318, 183), r: 109 }]), moreGiven: given([{ c: P(334, 177), r: 87 }]),
    know: "처음에는 원만 주어져요. 현의 양 끝점은 원 위에서 직접 골라요.",
    second: "2 새 원의 중심 찾기", third: "3 더 작은 원의 중심 찾기",
    heads: ["현 두 개 긋기", "첫 수직이등분선", "둘째 수직이등분선"],
    steps: [
      step("원 위에 네 점을 골라 현 ㄱㄴ과 현 ㄷㄹ을 그어요. 두 현은 평행하지 않게 그어요.", { lines: chords, dots: pts, names }),
      step("현 ㄱㄴ 길이의 반보다 크게 컴퍼스를 벌려요. 양 끝에서 같은 간격으로 호를 그려 두 교점을 자로 이어요.", { arcs: bs[0].arcs, lines: [axes[0]] }),
      step("현 ㄷㄹ에도 같은 방법을 써요. 두 수직이등분선을 연장해 만나는 점을 ㅇ이라 해요.", { arcs: bs[1].arcs, lines: [axes[1]], dots: [o], names: [center] })
    ],
    key: ["현의 양 끝은 중심에서 같은 거리에 있어요.", "평행하지 않은 두 현을 고르면 수직이등분선이 한 점에서 만나요."],
    sample: "중심은 현의 양 끝에서 같은 거리에 있으므로 각 현의 수직이등분선 위에 있어요. 따라서 두 선의 교점이 원의 중심이에요.",
    check: ["두 현이 평행하지 않나요?", "각 현의 양 끝에서 같은 간격으로 호를 그렸나요?", "점 ㅇ에서 원 위의 점들까지의 거리가 같은가요?"],
    think: ["평행한 두 현을 고르면 두 수직이등분선은 어떻게 될까요?"],
    chart: chart({ circles: [g], lines: chords, aux: axes, points: [...pts, o], names: [...names, center] }),
    chartTitle: "두 수직이등분선의 교점 ㅇ",
    intro: ["원이 하나 그려져 있어요. 가운데 점이 지워졌다면 어떻게 다시 찾을 수 있을까요?", "원 위의 두 점을 이은 현에 주목해요. 현마다 중심이 놓일 직선 하나를 찾을 수 있어요."],
    terms: [["현", "원 위의 두 점을 이은 선분"], ["수직이등분선", "선분의 가운데를 직각으로 지나는 직선"]],
    pre: ["원의 중심에서 현의 양 끝까지 잰 두 거리는 어떨까요?", "현 하나만 그어서 중심을 한 점으로 정할 수 있을까요?"],
    sections: [["현과 중심", ["현 양 끝에서 중심까지의 거리는 원의 {a}라서 서로 같아요.", "따라서 중심은 현의 {b} 위에 있어요."]], ["두 현으로 한 점 찾기", ["평행하지 않은 두 현의 수직이등분선은 한 점에서 만나요. 그 {c}이 원의 중심이에요."]]],
    ans: { a: "반지름", b: "수직이등분선", c: "교점" },
    chartNotes: ["원 위의 점을 이은 두 선분이 현 ㄱㄴ과 현 ㄷㄹ이에요.", "두 점선은 각 현의 수직이등분선이에요."],
    table: [["고른 현", "중심을 찾는 데 알 수 있는 것"], ["현 하나", "중심이 놓인 직선 하나"], ["평행하지 않은 두 현", "중심이 되는 교점 하나"]],
    more: ["평행한 현은 왜 피할까요?", "평행한 두 현의 수직이등분선은 같은 중심을 지나고 방향도 같아요. 그래서 한 직선으로 겹쳐 중심을 한 점으로 정할 수 없어요."]
  });
}

function tangentGiven(g, p, oPos, pPos) {
  must(dist(g.c, p) > g.r, "주어진 점은 원의 바깥");
  return given([g], [g.c, p], [label("ㅇ", g.c, ...oPos), label("ㅍ", p, ...pPos)]);
}
function tangentLesson() {
  const title = "원 밖의 점에서 접선 긋기", goal = "중심과 원 밖의 점을 지름의 양 끝으로 하는 원을 그려 접점 두 개를 찾아요.";
  const g = { c: P(246, 176), r: 83 }, o = g.c, p = P(462, 147);
  const b = bisect(o, p, dist(o, p) * 0.58, 0.09), m = meet([o, p], b.line), aux = { c: m, r: dist(m, o) };
  const [a, z] = circInt(o, g.r, aux.c, aux.r), radii = [[o, a], [o, z]], tangents = [[p, a], [p, z]];
  must(near(dist(m, mid(o, p)), 0) && on(o, aux) && on(p, aux), "지름 ㅇㅍ의 원");
  must(!near(dist(a, z), 0) && [a, z].every((t) => on(t, g) && on(t, aux) && near(dot(sub(o, t), sub(p, t)), 0)), "서로 다른 두 접점과 직각");
  must(near(dist(p, a), dist(p, z)), "한 점에서 그은 두 접선의 길이");
  const oName = label("ㅇ", o, -13, 17), pName = label("ㅍ", p, 20, -2);
  const mName = label("ㅁ", m, 16, 14), tNames = [label("ㄱ", a, -13, 14), label("ㄴ", z, 12, -15)];
  return lesson({ title, goal, initial: tangentGiven(g, p, [-13, 17], [20, -2]),
    solo: tangentGiven({ c: P(370, 139), r: 77 }, P(173, 219), [14, -15], [-18, 10]),
    moreGiven: tangentGiven({ c: P(333, 226), r: 73 }, P(271, 65), [13, 16], [-17, -9]),
    know: "점 ㅇ은 주어진 원의 중심이고, 점 ㅍ은 원 밖에 있어요.",
    second: "2 점 ㅍ에서 두 접선 긋기", third: "3 새 위치에서 두 접선 긋기",
    heads: ["선분 ㅇㅍ 긋기", "중점 ㅁ 찾기", "접점 두 개 찾기", "두 접선 긋기"],
    steps: [
      step("원의 중심 ㅇ과 원 밖의 점 ㅍ을 자로 이어요.", { lines: [[o, p]] }),
      step("선분 ㅇㅍ의 수직이등분선을 작도해요. 이 선이 선분 ㅇㅍ과 만나는 점을 ㅁ이라 해요.", { arcs: [...b.arcs, extend(b)], dots: [m], names: [mName] }),
      step("점 ㅁ을 중심으로 점 ㅇ을 지나는 원을 그어요. 두 원의 교점을 ㄱ, ㄴ이라 해요.", { arcs: [circle(m, aux.r)], dots: [a, z], names: tNames }),
      step("점 ㅍ에서 점 ㄱ과 점 ㄴ을 각각 자로 이어요.", { lines: tangents })
    ],
    key: ["∠ㅇㄱㅍ과 ∠ㅇㄴㅍ은 모두 지름 ㅇㅍ을 보는 원주각이에요.", "접점에서 반지름과 수직인 직선은 접선이에요."],
    sample: "지름을 보는 원주각은 90°예요. 그래서 직선 ㅍㄱ과 직선 ㅍㄴ은 각 접점에서 반지름에 수직이에요.",
    check: ["새로 그린 원이 점 ㅇ과 점 ㅍ을 지나나요?", "두 원의 교점을 모두 찾았나요?", "점 ㅍ과 두 교점을 각각 이었나요?"],
    think: ["점 ㅍ에서 두 접점까지의 거리가 같은 까닭은 무엇일까요?"],
    chart: chart({ circles: [g], outlines: [aux], lines: [...tangents, right(a, o, p), right(z, o, p)], aux: [[o, p], ...radii], points: [o, p, m, a, z], names: [oName, pName, mName, ...tNames] }),
    chartTitle: "지름 ㅇㅍ을 보는 두 직각",
    intro: ["원 밖의 한 점에서 원에 딱 닿는 직선을 그으려면, 원 위의 어느 점에 자를 대야 할까요?", "중심과 원 밖의 점을 잇는 선분을 지름으로 삼아 원을 하나 더 그리면 두 접점을 찾을 수 있어요."],
    terms: [["접선", "원과 한 점에서 만나는 직선"], ["접점", "접선과 원이 만나는 점"]],
    pre: ["접점에서 반지름과 접선은 어떤 각을 이룰까요?", "지름을 보는 원주각은 몇 도일까요?"],
    sections: [["지름과 원주각", ["점 ㅁ을 중심으로 그린 원의 지름 중 하나는 선분 {a}이에요.", "이 지름을 보는 원주각은 {b}°예요."]], ["접점에서의 직각", ["접점에서 접선과 반지름은 서로 {c}이에요."]]],
    ans: { a: "ㅇㅍ", b: "90", c: "수직" },
    chartNotes: ["점선 원은 선분 ㅇㅍ을 지름으로 그린 원이에요.", "작은 네모는 반지름과 접선이 이루는 직각을 나타내요."],
    table: [["그린 것", "구하는 것"], ["선분 ㅇㅍ의 수직이등분선", "선분 ㅇㅍ의 중점 ㅁ"], ["선분 ㅇㅍ을 지름으로 하는 원", "접점 ㄱ과 ㄴ"]],
    more: ["접점이 왜 두 개일까요?", "점 ㅍ이 원 밖에 있으면 두 원이 서로 다른 두 점에서 만나요. 점 ㅍ이 원 위에 있으면 두 접점이 하나로 합쳐져 접선도 하나뿐이에요."]
  });
}

function polygonGiven(...gs) {
  const dots = gs.map((g) => g.c);
  return given(gs, dots, dots.map((p, i) => label("ㅇㅁ"[i], p, ...(i ? [-18, 1] : [-13, 16]))));
}
function polygonLesson() {
  const title = "정육각형·정사각형을 원에 그리기", goal = "원 위의 점들을 자와 컴퍼스로 찾아 정육각형과 정사각형을 그려요.";
  const h = { c: P(214, 176), r: 72 }, s = { c: P(426, 176), r: 70 };
  const first = at(h.c, h.r, -90), hex = [first], hexArcs = [];
  for (let i = 0; i < 6; i++) {
    const a = hex[i];
    const next = circInt(h.c, h.r, a, h.r).find((b) => cross(sub(a, h.c), sub(b, h.c)) > 0);
    must(next !== undefined && on(next, h) && near(dist(a, next), h.r)
      && near(dot(sub(a, h.c), sub(next, h.c)), h.r * h.r / 2), "반지름 간격과 60° 중심각");
    hexArcs.push(arcAt(a, next, 0.105));
    if (i < 5) hex.push(next);
    else must(near(dist(next, first), 0), "여섯 번째 호는 처음 점으로");
  }
  const a = at(s.c, s.r, -132), c = add(s.c, sub(s.c, a));
  const b = bisect(a, c, s.r * 1.46, 0.105);
  const [u, v] = [add(s.c, mul(b.d, s.r)), add(s.c, mul(b.d, -s.r))];
  const sq = [a, u, c, v], hexEdges = edges(hex), sqEdges = edges(sq);
  must(near(dist(b.m, s.c), 0) && near(dist(a, c), 2 * s.r) && near(dist(u, v), 2 * s.r)
    && near(dot(sub(c, a), sub(v, u)), 0), "중심에서 수직으로 만나는 두 지름");
  must(sq.every((p, i) => on(p, s) && near(dot(sub(sq[(i + 1) % 4], p), sub(sq[(i + 3) % 4], p)), 0))
    && sqEdges.every(([p, q]) => near(dist(p, q), Math.SQRT2 * s.r)), "정사각형의 네 직각과 같은 변 길이");
  const names = [label("ㅇ", h.c, -13, 16), label("ㅁ", s.c, -18, 1)];
  return lesson({ title, goal, initial: polygonGiven(h, s),
    solo: polygonGiven({ c: P(319, 177), r: 109 }), moreGiven: polygonGiven({ c: P(318, 174), r: 96 }),
    know: "따라 그리는 칸에서 왼쪽 원에는 정육각형, 오른쪽 원에는 정사각형을 그려요.",
    second: "2 혼자 정육각형 그리기", third: "3 새 원에 정사각형 그리기",
    heads: ["정육각형: 반지름 옮기기", "정육각형: 점 잇기", "정사각형: 지름 긋기", "정사각형: 수직인 지름 긋기", "정사각형: 점 잇기"],
    steps: [
      step("왼쪽 원 위에 점 하나를 골라요. 반지름만큼 컴퍼스를 벌려 같은 방향으로 원 위에 점을 차례로 찍어요.", { arcs: hexArcs, dots: hex }),
      step("처음 점으로 돌아왔나요? 원을 따라 이웃한 여섯 점을 차례로 이어요.", { lines: hexEdges }),
      step("오른쪽 원의 중심을 지나도록 직선을 그어 원과 만나는 두 점을 이어요.", { lines: [[a, c]], dots: [a, c] }),
      step("그 지름의 수직이등분선을 작도해요. 이 선이 원과 만나는 두 점을 표시해요.", { arcs: b.arcs, lines: [extend(b, [u, v], 3)], dots: [u, v] }),
      step("두 지름의 끝점 네 개를 원을 따라 차례로 이어요.", { lines: sqEdges })
    ],
    key: ["반지름과 같은 길이의 현은 60°의 중심각을 만들어요.", "서로 수직인 두 지름이 원을 90°씩 네 부분으로 나눠요."],
    sample: "정육각형에서는 중심과 이웃한 두 꼭짓점이 정삼각형을 만들어요. 정사각형에서는 수직인 두 지름의 끝을 이으면 네 변이 같고 네 각이 직각이에요.",
    check: ["정육각형의 여섯 변이 반지름과 같은가요?", "정사각형의 두 대각선이 원의 지름이고 직각으로 만나나요?", "두 도형의 꼭짓점이 모두 원 위에 있나요?"],
    think: ["이 원에 내접하는 정삼각형을 얻으려면 정육각형의 어느 점들을 이으면 될까요?"],
    chart: chart({ circles: [h, s], lines: [...hexEdges, ...sqEdges], aux: [[h.c, hex[0]], [h.c, hex[1]], [a, c], [u, v]], points: [h.c, s.c, ...hex, ...sq], names }),
    chartTitle: "반지름 간격과 서로 수직인 지름",
    intro: ["원 위에 점을 고르게 찍으면 정다각형을 그릴 수 있어요. 점을 몇 개, 어떻게 고르면 될까요?", "정육각형은 반지름을 옮겨 그리고, 정사각형은 서로 수직인 두 지름을 그어 꼭짓점을 찾아요."],
    terms: [["내접", "다각형의 모든 꼭짓점이 원 위에 놓이는 것"], ["중심각", "꼭짓점이 원의 중심이고 두 변이 원과 만나는 각"]],
    pre: ["컴퍼스를 반지름만큼 벌려 원을 한 바퀴 돌면 몇 칸으로 나뉠까요?", "서로 수직인 두 지름은 원을 몇 등분할까요?"],
    sections: [["원의 반지름과 정육각형", ["정육각형의 한 변과 이웃한 두 반지름은 {a}을 만들어요.", "따라서 이웃한 꼭짓점 사이의 중심각은 {b}°예요."]], ["두 지름과 정사각형", ["서로 수직인 두 지름이 만드는 중심각은 모두 {c}°예요."]]],
    ans: { a: "정삼각형", b: "60", c: "90" },
    chartNotes: ["왼쪽에서 점선 두 개와 그 사이의 한 변이 정삼각형을 만들어요.", "오른쪽 정사각형의 두 대각선은 서로 수직인 지름이에요."],
    table: [["도형", "중심각", "꼭짓점 찾는 법"], ["정육각형", "60°", "반지름을 옮겨 원 위에 점 찍기"], ["정사각형", "90°", "서로 수직인 두 지름의 끝점 찾기"]],
    more: ["네 각은 왜 모두 직각일까요?", "정사각형의 한 꼭짓점에서 그 양옆 꼭짓점을 보면, 그 각은 지름을 보는 원주각이에요. 네 꼭짓점에서 모두 같은 이유로 직각이 생겨요."]
  });
}

export default { "s6:5": centerLesson(), "s6:6": tangentLesson(), "s6:7": polygonLesson() };
