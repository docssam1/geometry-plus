// STEP 6 concept notes. Positive polar angles run clockwise in SVG coordinates.
const INK = "#1b1815", BLUE = "#2a5ab0", OCHRE = "#9b521f", SOFT = "#8c877d";
const R = 62, O = [150, 85];
const rad = (deg) => deg * Math.PI / 180;
const deg = (radians) => radians * 180 / Math.PI;
const plus = ([x, y], [u, v]) => [x + u, y + v];
const minus = ([x, y], [u, v]) => [x - u, y - v];
const scale = ([x, y], k) => [x * k, y * k];
const length = ([x, y]) => Math.hypot(x, y);
const orbit = (a, r = R, o = O) => plus(o, [r * Math.cos(rad(a)), r * Math.sin(rad(a))]);
const bearing = ([x, y], [u, v]) => deg(Math.atan2(v - y, u - x));
const turn = (n) => (n % 360 + 360) % 360;
const n = (x) => Number(x.toFixed(9));
const xy = (p) => p.map(n).join(" ");
const at = ([x, y], names) => `${names[0]}="${n(x)}" ${names[1]}="${n(y)}"`;
const esc = (s) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
const line = (a, b, color = INK, dashed = false) => `<line ${at(a, ["x1", "y1"])} ${at(b, ["x2", "y2"])} stroke="${color}" stroke-width="1.7"${dashed ? ' stroke-dasharray="5 3"' : ""}/>`;
const arc = (o, r, start, sweep, color = BLUE, width = 2) => `<path d="M${xy(orbit(start, r, o))} A${r} ${r} 0 ${Math.abs(sweep) > 180 ? 1 : 0} ${sweep >= 0 ? 1 : 0} ${xy(orbit(start + sweep, r, o))}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
const rim = () => `<circle cx="150" cy="85" r="${R}" fill="none" stroke="${SOFT}" stroke-width="1.5"/>`;
const text = (s, p, color = INK) => `<text ${at(p, ["x", "y"])} dominant-baseline="middle" text-anchor="middle" font-family="GP Sans, sans-serif" font-size="14" font-weight="600" fill="${color}" stroke="white" stroke-width="2.5" paint-order="stroke">${esc(s)}</text>`;
const dot = (p, name, label) => `<circle ${at(p, ["cx", "cy"])} r="2.5" fill="${INK}"/>${text(name, label)}`;
const names = (pts) => Object.entries(pts).map(([name, p]) => dot(p, name, plus(p, scale(minus(p, O), 15 / R)))).join("");
const origin = () => dot(O, "O", plus(O, [0, 13]));
const corner = (p, a, b, r, color = BLUE) => {
  const start = bearing(p, a), sweep = turn(bearing(p, b) - start + 180) - 180;
  return arc(p, r, start, sweep, color);
};
const square = (p, a, b) => {
  const u = scale(minus(a, p), 11 / length(minus(a, p))), v = scale(minus(b, p), 11 / length(minus(b, p)));
  return `<path d="M${xy(plus(p, u))} L${xy(plus(plus(p, u), v))} L${xy(plus(p, v))}" fill="none" stroke="${BLUE}" stroke-width="2"/>`;
};
const polygon = (pts, color) => `<polygon points="${pts.map(xy).join(" ")}" fill="${color}" fill-opacity=".10"/>`;
const frame = (body, label) => `<svg viewBox="0 0 300 170" role="img" aria-label="${esc(label)}">${body}</svg>`;

// Use the arc whose interior does not contain the vertex, never the shorter arc by default.
const intercepted = (a, b, p) => {
  const cw = turn(b - a);
  return turn(p - a) < cw ? cw - 360 : cw;
};
function inscribed(a, b, p, { q, highlight = false, given = "", rays = false } = {}) {
  const pts = { A: orbit(a), B: orbit(b), P: orbit(p) }, { A, B, P } = pts;
  const sweep = intercepted(a, b, p);
  let compare = "";
  if (q !== undefined) {
    const Q = pts.Q = orbit(q);
    compare = line(Q, A) + line(Q, B) + corner(Q, A, B, 15, OCHRE);
  }
  return rim() + (highlight ? arc(O, R, a, sweep, BLUE, 3.6) : "") + line(P, A) + line(P, B) + compare
    + (rays ? line(O, A, SOFT, true) + line(O, B, SOFT, true) + arc(O, 22, a, sweep, OCHRE, 1.9) + origin() : "")
    + corner(P, A, B, 16) + names(pts) + (given ? text(given, [233, 119]) : "");
}
function diameter(a, p, { mark = false, radii = false, atA = "", neutral = false } = {}) {
  const pts = { A: orbit(a), B: orbit(a + 180), P: orbit(p) }, { A, B, P } = pts;
  return rim() + (radii ? arc(O, R, a, intercepted(a, a + 180, p), BLUE, 3.6) : "")
    + line(A, B, neutral ? INK : BLUE) + line(P, A) + line(P, B) + (radii ? line(O, P, SOFT, true) : "")
    + (mark ? square(P, A, B) : "") + (atA ? corner(A, B, P, 20, OCHRE) + text(atA, [105, 75], OCHRE) : "")
    + names(pts) + (radii ? origin() : "");
}
function cyclic(a, b, c, d, { pair = "AC", arcs = false } = {}) {
  const pts = { A: orbit(a), B: orbit(b), C: orbit(c), D: orbit(d) }, { A, B, C, D } = pts;
  const [ends, angles, focus, other] = pair === "AC"
    ? [[B, D], [b, d, a, c], A, C] : [[A, C], [a, c, b, d], B, D];
  const [start, end, f, g] = angles;
  return rim() + (arcs ? arc(O, R, start, intercepted(start, end, f), BLUE, 3.6)
    + arc(O, R, start, intercepted(start, end, g), OCHRE, 3.6) : "")
    + line(A, B) + line(B, C) + line(C, D) + line(D, A)
    + corner(focus, ...ends, 16) + corner(other, ...ends, 16, OCHRE) + names(pts);
}

// Model around P=(0,0). Equal products make the two chords give the same radius.
function chords(pa, pb, pc, pd, tilt, { join = false, matching = false, values = false } = {}) {
  if (Math.abs(pa * pb - pc * pd) > 1e-8) throw new Error("The intersecting chords are not concyclic.");
  const [ux, uy] = orbit(tilt, 1, [0, 0]);
  const cx = (pb - pa) / 2, cy = ((pc - pd) / 2 - cx * ux) / uy;
  const center = [cx, cy], fit = R / length(plus(center, [pa, 0]));
  const project = (p) => plus(O, scale(minus(p, center), fit));
  const pts = { A: project([-pa, 0]), B: project([pb, 0]), C: project([pc * ux, pc * uy]), D: project([-pd * ux, -pd * uy]) };
  const { A, B, C, D } = pts, P = project([0, 0]);
  const mid = (a, b) => scale(plus(a, b), .5);
  return rim() + (join ? polygon([A, P, C], BLUE) + polygon([D, P, B], OCHRE) : "")
    + line(A, B) + line(C, D) + (join ? line(A, C, BLUE) + line(D, B, OCHRE) : "")
    + (matching ? corner(A, P, C, 19) + corner(D, P, B, 19) + corner(C, A, P, 15, OCHRE)
      + corner(C, A, P, 18, OCHRE) + corner(B, D, P, 15, OCHRE) + corner(B, D, P, 18, OCHRE) : "")
    + names(pts) + dot(P, "P", plus(P, [14, -10]))
    + (values ? text(String(pa), plus(mid(A, P), [0, -11])) + text(String(pb), plus(mid(B, P), [3, 13]))
      + text(String(pc), plus(mid(C, P), [14, 0])) + text(String(pd), plus(mid(D, P), [-13, 1])) : "");
}

function lesson({ title, goal, figTitle, hero, intro, body, pre, terms, sections, ans, chartTitle, chart, chartNotes, table, more, sideNote, practice, keys }) {
  return { note: null, extra: { conceptOnly: true, title, goal,
    cover: { figTitle, figSub: goal, heroSvg: frame(hero, figTitle), drop: intro[0], lead: intro.slice(1), body,
      pre, chips: [...terms.map(([term]) => term), "개념 정리", "써 보기"], noteQ: pre[0], terms },
    concept: { sections: sections.map(([t, items], i) => ({ h: "ABC"[i], t, items })), ans,
      chartTitle, chartSvg: frame(chart, chartTitle), chartNotes, table: { head: table[0], rows: table.slice(1) },
      plusH: more[0], plusT: more[1], sideNote },
    practice, keys
  } };
}

export default {
  "s6:1": lesson({
    title: "원주각과 중심각",
    goal: "원주각이 보는 호를 고르고, 호의 각도와 원주각의 크기를 구해요.",
    figTitle: "같은 두 끝점을 보는 각",
    hero: inscribed(125, 55, -90, { highlight: true, rays: true }),
    intro: "원 위의 점 P를 원 위의 다른 두 점 A, B에 각각 이으면 원주각 ∠APB가 생겨요.",
    body: "A에서 B까지 가는 호는 두 개예요. 그중 꼭짓점 P를 지나지 않는 호가 ∠APB가 보는 호예요. 무조건 짧은 호를 고르는 건 아니에요.",
    pre: ["∠APB가 보는 파란 호는 왜 P를 지나지 않을까요?", "P를 짧은 호 위로 옮기면 어느 호를 보게 될까요?"],
    terms: [["원주각", "꼭짓점이 원 위에 있고 두 변이 원의 현을 따라가는 각"], ["중심각", "중심 O에서 두 반지름 사이에 호를 따라 잰 각"]],
    sections: [["어느 호를 볼까요?", ["∠APB가 보는 호는 A와 B를 잇는 두 호 중 {a}를 지나지 않는 호예요.", "그 호의 각도는 중심 O에서 바로 그 호를 따라 잰 중심각의 크기예요."]],
      ["원주각은 호의 각도의 절반", ["원주각 = 보는 호의 각도 ÷ {b}예요.", "큰 호를 보면 중심에서 잰 각은 {c}보다 커요. 이때 작은 ∠AOB를 반으로 나누면 안 돼요."]]],
    ans: { a: "P", b: "2", c: "180°" },
    chartTitle: "큰 호를 보는 원주각",
    chart: inscribed(125, 55, 90, { highlight: true, rays: true }),
    chartNotes: ["P는 70°인 작은 호 위에 있어요. ∠APB는 파란 큰 호를 봐요.", "중심에서 큰 호를 따라 재면 360° − 70° = 290°예요. 이 반사각의 절반인 145°가 원주각이에요."],
    table: [["보는 호", "호의 각도", "원주각"], ["작은 호", "70°", "35°"], ["큰 호", "290°", "145°"]],
    more: ["왜 절반일까요?", "P를 지나는 지름 PQ를 그어요. OA = OP이므로 외각 ∠AOQ는 ∠APQ의 두 배예요. B 쪽도 같아요. PQ의 위치에 따라 두 각과 두 호의 각도를 각각 더하거나 빼면 돼요."],
    sideNote: ["반사각", "180°보다 크고 360°보다 작은 각이에요. 큰 호에 대응하는 중심각이 그 예예요."],
    practice: [
      { ask: "파란 호 AB의 각도가 72°예요. ∠APB를 구해요.", svg: inscribed(126, 54, -90, { highlight: true, given: "72°" }), ans: "∠APB" },
      { ask: "작은 호 AB는 60°예요. ∠APB가 보는 호를 굵게 덧그리고 각을 구해요.", svg: inscribed(120, 60, 90), ans: "∠APB" },
      { ask: "∠APB = 44°예요. 두 원주각이 함께 보는 호를 덧그리고 ∠AQB를 구해요.", svg: inscribed(134, 46, -125, { q: -50 }), ans: "∠AQB" },
      { ask: "원주각이 110°라면 왜 작은 호가 아니라 큰 호를 보는지 써요.", writing: true, ans: "이유" }
    ],
    keys: [
      ["36°", "P를 지나지 않는 파란 호가 ∠APB가 보는 호예요. 72° ÷ 2 = 36°예요."],
      ["큰 호 AB / 150°", "P가 작은 호 위에 있으므로 P를 피해 원의 다른 쪽으로 도는 큰 호를 덧그려요. 큰 호는 360° − 60° = 300°이므로 ∠APB = 150°예요."],
      ["아래쪽 작은 호 AB / 44°", "P와 Q를 모두 지나지 않는 아래쪽 호 AB를 덧그려요. 두 원주각은 같은 88°짜리 호를 보므로 둘 다 44°예요."],
      ["보는 호는 220°", "보는 호의 각도는 원주각의 두 배이므로 110° × 2 = 220°예요. 220°는 180°보다 크므로 큰 호예요. 나머지 140°짜리 호에는 꼭짓점이 있어요."]
    ]
  }),
  "s6:2": lesson({
    title: "지름을 보는 원주각",
    goal: "지름을 보는 원주각이 직각임을 설명하고, 직각에서 지름을 찾아요.",
    figTitle: "반원을 보는 각",
    hero: diameter(180, -110, { mark: true, radii: true }),
    intro: "지름 AB의 양 끝을 원 위의 다른 점 P에 이으면 ∠APB는 언제나 직각이에요.",
    body: "P를 움직이면 삼각형 모양은 달라져요. 하지만 P를 지나지 않는 호 AB는 언제나 반원이어서, 그 호를 보는 각은 그대로예요.",
    pre: ["P가 위쪽 반원에 있을 때 ∠APB는 어느 쪽 반원을 볼까요?", "반대로 ∠APB가 직각이면 AB는 어떤 선분일까요?"],
    terms: [["지름", "원의 중심을 지나고 양 끝이 원 위에 있는 선분"], ["반원", "지름의 양 끝을 잇는 두 호 중 하나"]],
    sections: [["지름에서 직각으로", ["지름 AB의 양 끝을 잇는 두 호는 각각 {a}인 반원이에요.", "P가 원 위에 있으면 ∠APB = 180° ÷ 2 = {b}예요."]],
      ["직각에서 지름으로", ["원 위의 세 점 A, P, B에서 ∠APB가 직각이면, 보는 호는 90° × 2 = 180°예요.", "180°인 호의 양 끝을 잇는 AB는 {c}이에요."]]],
    ans: { a: "180°", b: "90°", c: "지름" },
    chartTitle: "반원의 절반, 직각",
    chart: diameter(165, -67, { mark: true, radii: true }),
    chartNotes: ["선분 AB는 중심 O를 지나요. 파란 호 AB는 P가 없는 반원이에요.", "작은 네모는 ∠APB가 직각이라는 표시예요."],
    table: [["알고 있는 것", "보는 호의 각도", "알 수 있는 것"], ["AB가 지름", "180°", "∠APB = 90°"], ["∠APB = 90°", "180°", "AB가 지름"]],
    more: ["직각삼각형의 빗변", "원에 내접하는 직각삼각형에서는 직각의 맞은편 변, 즉 빗변이 지름이에요. 중심은 빗변의 중점이에요."],
    sideNote: ["P의 자리", "P는 A, B와 다른 원 위의 점이어야 해요. 두 반원 중 어느 쪽에 있어도 돼요."],
    practice: [
      { ask: "AB는 지름이에요. ∠APB를 구해요.", svg: diameter(159, -105), ans: "∠APB" },
      { ask: "AB는 지름이고 ∠PAB = 28°예요. ∠ABP를 구해요.", svg: diameter(180, -56, { mark: true, atA: "28°" }), ans: "∠ABP" },
      { ask: "∠APB = 90°예요. 직각 표시를 그리고 지름인 선분을 굵게 덧그어요.", svg: diameter(215, 109, { neutral: true }), ans: "지름인 선분" },
      { ask: "P를 원 위가 아닌 지름의 중점 O에 두면 왜 90°가 아닌지 써요.", writing: true, ans: "∠AOB와 이유" }
    ],
    keys: [
      ["90°", "지름 AB의 양 끝을 잇는 호는 두 개 모두 180°예요. P를 지나지 않는 반원의 절반이므로 ∠APB = 90°예요."],
      ["62°", "AB가 지름이므로 ∠APB = 90°예요. 삼각형의 내각의 합에서 180° − 90° − 28° = 62°예요."],
      ["P에 직각 표시 / AB", "P에서 PA와 PB 사이에 작은 네모를 그려요. ∠APB가 90°이므로 보는 호가 180°예요. 이 반원의 양 끝을 잇는 AB가 지름이에요."],
      ["∠AOB = 180°", "O는 원 위가 아니라 지름 AB 위에 있어요. OA와 OB가 서로 반대 방향이므로 ∠AOB는 평각이에요. 원주각 정리의 조건인 ‘꼭짓점이 원 위에 있다’를 만족하지 않아요."]
    ]
  }),
  "s6:3": lesson({
    title: "원에 내접하는 사각형",
    goal: "호의 각도를 이용해 내접사각형의 마주 보는 두 각의 합을 구해요.",
    figTitle: "마주 보는 각, 나뉜 두 호",
    hero: cyclic(-145, -48, 45, 146, { arcs: true }),
    intro: "원 위의 네 점 A, B, C, D를 원을 따라 차례로 이으면 원에 내접하는 사각형이 돼요.",
    body: "마주 보는 각 A와 각 C는 둘 다 B와 D를 끝점으로 하는 호를 봐요. 다만 서로 다른 쪽의 호를 봐요. 두 호를 합치면 원 한 바퀴예요.",
    pre: ["각 A와 각 C 중 어느 쪽이 파란 호를 볼까요?", "각 B가 80°라면 마주 보는 각 D는 몇 도일까요?"],
    terms: [["내접사각형", "네 꼭짓점이 모두 한 원 위에 있는 사각형"], ["대각", "사각형에서 꼭짓점이 서로 마주 보는 두 내각"]],
    sections: [["마주 보는 두 각이 보는 호", ["∠BAD는 C를 지나는 호 BD를, ∠BCD는 A를 지나는 호 BD를 봐요.", "이 두 호를 합하면 원 한 바퀴, {a}예요."]],
      ["두 각의 합은 180°", ["각각 자기 호의 각도의 절반이므로 ∠BAD + ∠BCD = {b}예요.", "다른 대각 쌍인 {c}와 ∠ADC의 합도 180°예요."]]],
    ans: { a: "360°", b: "180°", c: "∠ABC" },
    chartTitle: "대각이 보는 두 호의 합",
    chart: cyclic(-150, -40, 46, 152, { arcs: true }),
    chartNotes: ["파란 각 A는 C를 지나는 파란 호 BD를 봐요.", "갈색 각 C는 A를 지나는 갈색 호 BD를 봐요. 192° + 168° = 360°예요."],
    table: [["꼭짓점", "보는 호의 각도", "원주각"], ["A", "192°", "96°"], ["C", "168°", "84°"]],
    more: ["어느 두 각을 더할까요?", "180°를 만드는 것은 서로 마주 보는 내각이에요. 꼭짓점이 이웃한 각에 이 규칙을 쓰면 안 돼요."],
    sideNote: ["호를 따라 읽기", "‘C를 지나는 호 BD’는 B에서 C를 거쳐 D로 가는 호예요. 세 글자로 쓰면 호 BCD예요."],
    practice: [
      { ask: "∠BAD = 112°예요. ∠BCD를 구해요.", svg: cyclic(-150, -67, 42, 157), ans: "∠BCD" },
      { ask: "각 A는 (x + 38)°, 각 C는 (2x + 10)°예요. x를 구해요.", svg: cyclic(-145, -45, 40, 119), ans: "x" },
      { ask: "각 B는 74°예요. 각 B가 보는 호를 굵게 덧그리고 각 D를 구해요.", svg: cyclic(-155, -50, 57, 132, { pair: "BD" }), ans: "∠ADC" },
      { ask: "각 A와 각 C의 합이 180°인 까닭을 두 호를 이용해 써요.", writing: true, ans: "이유" }
    ],
    keys: [
      ["68°", "∠BAD와 ∠BCD는 마주 보는 두 내각이에요. ∠BCD = 180° − 112° = 68°예요."],
      ["x = 44", "각 A와 각 C의 합은 180°이므로 (x + 38) + (2x + 10) = 180이에요. 3x = 132이므로 x = 44예요. 두 각은 각각 82°, 98°예요."],
      ["호 ADC / 106°", "A에서 D를 거쳐 C까지, 꼭짓점 B가 없는 쪽의 호를 덧그려요. 각 D는 각 B의 대각이므로 180° − 74° = 106°예요."],
      ["두 호의 각도 합 360°의 절반", "각 A는 C를 지나는 호 BD를 보고, 각 C는 A를 지나는 호 BD를 봐요. 두 호가 원 한 바퀴를 이루고 각 원주각은 자기 호의 각도의 절반이므로 두 각의 합은 360° ÷ 2 = 180°예요."]
    ]
  }),
  "s6:4": lesson({
    title: "원 안에서 만나는 두 현의 곱",
    goal: "닮음을 이용해 같은 현의 두 조각 길이의 곱을 비교해요.",
    figTitle: "두 현의 교점 P",
    hero: chords(6, 4, 3, 8, 62, { values: true }),
    intro: "원 안에서 현 AB와 현 CD가 점 P에서 만나요. 두 현은 각각 두 조각으로 나뉘어요.",
    body: "같은 현 위에 있는 두 조각의 길이를 곱하면 두 곱이 같아요. A와 C를, D와 B를 이어 생기는 두 삼각형에서 그 이유를 찾아봐요.",
    pre: ["현 AB의 두 조각은 어느 것끼리 곱해야 할까요?", "A와 D에서 같은 크기의 원주각을 찾을 수 있을까요?"],
    terms: [["현", "원 위의 두 점을 잇는 선분"], ["방멱 정리", "원 안의 한 점을 지나는 현은 그 점이 나누는 두 조각의 길이 곱이 일정하다는 정리"]],
    sections: [["같은 호를 보는 각 찾기", ["∠PAC와 ∠PDB는 같은 호 {a}를 봐요. ∠ACP와 ∠DBP는 같은 호 AD를 봐요.", "두 각이 각각 같으므로 △APC ∽ △{b}예요. 대응은 A↔D, P↔P, C↔B예요."]],
      ["대응하는 변의 비를 곱셈식으로", ["대응하는 길이의 비는 PA/PD = PC/PB예요.", "양변에 PD × PB를 곱하면 PA × PB = {c}예요."]]],
    ans: { a: "BC", b: "DPB", c: "PC × PD" },
    chartTitle: "두 닮은 삼각형",
    chart: chords(6, 4, 3, 8, 62, { join: true, matching: true }),
    chartNotes: ["한 줄로 표시한 각은 호 BC를, 두 줄로 표시한 각은 호 AD를 봐요.", "P의 두 각은 맞꼭지각이에요. 닮음식은 꼭짓점의 대응 순서에 맞춰 써요."],
    table: [["△APC의 변", "△DPB의 대응변", "대응변의 비"], ["PA", "PD", "PA/PD"], ["PC", "PB", "PC/PB"]],
    more: ["그림의 길이로 확인", "표지에서는 PA × PB = 6 × 4 = 24이고, PC × PD = 3 × 8 = 24예요. 같은 현 위의 두 조각끼리 곱해요."],
    sideNote: ["P는 중심이 아니어도 돼요", "P가 어디에 있든 원 안에서 두 현이 만나면 이 관계가 성립해요."],
    practice: [
      { ask: "PA = 4, PB = 9, PC = 3이에요. PD를 구해요.", svg: chords(4, 9, 3, 12, 68), ans: "PD" },
      { ask: "AB = 13, PA = 5, PC = 4예요. PB를 구한 뒤 PD를 구해요.", svg: chords(5, 8, 4, 10, 74), ans: "PB, PD" },
      { ask: "AC와 DB를 그리고, △APC와 닮은 삼각형을 대응 순서로 써요.", svg: chords(7, 6, 4, 10.5, 110), ans: "닮음식" },
      { ask: "‘PA × PC = PB × PD’를 바르게 고치고, 대응변의 비로 설명해요.", writing: true, ans: "바른 식과 이유" }
    ],
    keys: [
      ["PD = 12", "같은 현 위의 두 조각끼리 곱하면 4 × 9 = 3 × PD예요. PD = 36 ÷ 3 = 12예요."],
      ["PB = 8, PD = 10", "P가 선분 AB 위에 있으므로 PB = 13 − 5 = 8이에요. 5 × 8 = 4 × PD이므로 PD = 40 ÷ 4 = 10이에요."],
      ["AC와 DB / △APC ∽ △DPB", "A와 D의 각은 같은 호 BC를 보고, C와 B의 각은 같은 호 AD를 봐요. 따라서 A↔D, P↔P, C↔B 순서로 대응해요."],
      ["PA × PB = PC × PD", "△APC ∽ △DPB에서 PA는 PD에, PC는 PB에 대응해요. PA/PD = PC/PB의 양변에 PD × PB를 곱하면 같은 현의 두 조각끼리 곱한 식이 나와요."]
    ]
  })
};
