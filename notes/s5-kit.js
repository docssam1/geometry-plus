// STEP 5 공용 좌표와 교재 조립. 화면 좌표라 +y는 아래쪽이에요.
export const P = (x, y) => ({ x, y });
export const add = (a, b) => P(a.x + b.x, a.y + b.y);
export const sub = (a, b) => P(a.x - b.x, a.y - b.y);
export const mul = (p, k) => P(p.x * k, p.y * k);
export const dot = (a, b) => a.x * b.x + a.y * b.y;
export const cross = (a, b) => a.x * b.y - a.y * b.x;
export const len = (p) => Math.hypot(p.x, p.y);
export const dist = (a, b) => len(sub(a, b));
export const unit = (p) => mul(p, 1 / len(p));
export const normal = (p) => P(-p.y, p.x);
export const mid = (a, b) => mul(add(a, b), 0.5);
export const average = (pts) => mul(pts.reduce(add), 1 / pts.length);
export const angle = (o, a, b) => Math.atan2(Math.abs(cross(sub(a, o), sub(b, o))), dot(sub(a, o), sub(b, o))) * 180 / Math.PI;
export const near = (x, y) => Math.abs(x - y) < 1e-7;
export const must = (ok, why) => { if (!ok) throw new Error(`STEP 5: ${why}`); };
export const edges = (pts) => pts.map((p, i) => [p, pts[(i + 1) % pts.length]]);
export const triangle = [P(285, 68), P(205, 237), P(437, 237)];
export const foot = (p, a, b) => { const d = sub(b, a); return add(a, mul(d, dot(sub(p, a), d) / dot(d, d))); };
export const meet = ([a, b], [c, d]) => {
  const u = sub(b, a), v = sub(d, c);
  must(!near(cross(u, v), 0), "교차하는 두 직선");
  return add(a, mul(u, cross(sub(c, a), v) / cross(u, v)));
};
export function circInt(a, ra, b, rb) {
  const d = dist(a, b), u = unit(sub(b, a)), x = (d * d + ra * ra - rb * rb) / (2 * d), h = Math.sqrt(ra * ra - x * x);
  must(h > 0, "두 원의 서로 다른 두 교점");
  return [-1, 1].map((sign) => {
    const p = add(add(a, mul(u, x)), mul(normal(u), sign * h));
    must(near(dist(a, p), ra) && near(dist(b, p), rb), "호의 반지름");
    return p;
  });
}
const dir = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
export function arc(c, r, start, sweep, n = 32) {
  return Array.from({ length: n + 1 }, (_, i) => { const a = start + sweep * i / n; return add(c, P(r * Math.cos(a), r * Math.sin(a))); });
}
export const arcAt = (c, p, half = 0.13) => arc(c, dist(c, p), dir(c, p) - half, 2 * half);
export const arcBetween = (c, a, b, r, pad = 0) => {
  const t = dir(c, a), delta = dir(c, b) - t, sweep = Math.atan2(Math.sin(delta), Math.cos(delta)), sign = Math.sign(sweep);
  return arc(c, r, t - sign * pad, sweep + 2 * sign * pad);
};
export const circle = (c, r) => arc(c, r, 0, 2 * Math.PI, 144);
export const right = (f, a, b, size = 9) => {
  const u = mul(unit(sub(a, f)), size), v = mul(unit(sub(b, f)), size);
  return [add(f, u), add(add(f, u), v), add(f, v)];
};
export function given(pts) {
  const c = average(pts);
  return { segs: edges(pts), dots: pts, names: pts.map((p, i) => ["ㄱㄴㄷ"[i], add(p, mul(unit(sub(p, c)), 18))]) };
}
function fit(pts, w, h, pad) {
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
  const x = Math.min(...xs), y = Math.min(...ys), dx = Math.max(...xs) - x, dy = Math.max(...ys) - y;
  const s = Math.min((w - 2 * pad) / dx, (h - 2 * pad) / dy);
  return (p) => P(w / 2 + s * (p.x - x - dx / 2), h / 2 + s * (p.y - y - dy / 2));
}
const xy = (p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
export function drawing(pts, { lines = [], paths = [], names = [], box = [300, 170], bounds = [] } = {}) {
  const g = given(pts), m = fit([...g.dots, ...lines.flat(), ...paths.flat(), ...names.flatMap(([, p, label]) => [p, label]), ...bounds], ...box, 22);
  const path = (p, col, dash = "") => `<path d="M${p.map((q) => xy(m(q))).join("L")}" fill="none" stroke="${col}" stroke-width="1.5"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const named = (t, p, label) => { const q = m(p), z = m(label); return `<circle cx="${q.x}" cy="${q.y}" r="2.4" fill="#1b1815"/><text x="${z.x}" y="${z.y}" dominant-baseline="middle" text-anchor="middle" font-family="GP Sans, sans-serif" font-size="14" fill="#1b1815" stroke="white" stroke-width="3" paint-order="stroke">${t}</text>`; };
  // 꼭짓점 이름은 축소하더라도 선에서 14 화면 단위 떨어지게 둬요.
  const c = m(average(pts));
  return g.segs.map((l) => path(l, "#1b1815")).join("") + lines.map((l) => path(l, "#2a5ab0", "5 3")).join("") + paths.map((l) => path(l, "#2a5ab0")).join("") + g.dots.map((p, i) => { const q = m(p), label = add(q, mul(unit(sub(q, c)), 14)); return `<circle cx="${q.x}" cy="${q.y}" r="2.4" fill="#1b1815"/><text x="${label.x}" y="${label.y}" dominant-baseline="middle" text-anchor="middle" font-size="14" font-family="GP Sans, sans-serif">${"ㄱㄴㄷ"[i]}</text>`; }).join("") + names.map((n) => named(...n)).join("");
}
export const svg = (body, title) => `<svg viewBox="0 0 300 170" role="img" aria-label="${title}">${body}</svg>`;
export function extra({ title, goal, intro, terms, pre, chart, chartTitle, sections, ans, chartNotes, table, more, practice, keys }) {
  return { title, goal, conceptOnly: !!practice,
    cover: { figTitle: chartTitle, figSub: goal, heroSvg: svg(chart, chartTitle), drop: intro[0][0], lead: intro[0].slice(1), body: intro[1], pre, chips: [...terms.map(([t]) => t), "개념 정리", practice ? "써 보기" : "따라 그리기"], noteQ: pre[0], terms },
    concept: { sections: sections.map(([t, items], i) => ({ h: "ABC"[i], t, items })), ans, chartTitle, chartSvg: svg(chart, chartTitle), chartNotes, table: { head: table[0], rows: table.slice(1) }, plusH: more[0], plusT: more[1], sideNote: ["그림 읽기", chartNotes[0]] },
    practice, keys
  };
}
export function construction({ title, goal, pts, steps, heads, key, sample, think, check, second, third, thirdTitle }) {
  const g = given(pts), all = [...g.dots, ...g.names.map(([, p]) => p), ...steps.flatMap((s) => [...s.guide.flat(), ...(s.names || []).map(([, p]) => p)])];
  const f = fit(all, 420, 316, 19), m = (p) => add(f(p), P(110, 14));
  const transform = (d) => ({ segs: d.segs.map((l) => l.map(m)), dots: d.dots.map(m), names: d.names.map(([t, p]) => [t, m(p)]) });
  return { title, given: transform(g), given2: given(second), given3: given(third), stagedGuides: true,
    tb: { goal, heads, key, sample, think, check, third: thirdTitle,
      know: ["눈금 없는 자와 컴퍼스를 써요. 그린 호는 지우지 않아요.", "작은 그림에서 이번에 그을 선을 보고, 큰 칸에 따라 그려요."] },
    steps: steps.map(({ short, guide, arcCount = 0, dots = [], names = [] }) => ({ short, guide: guide.map((l) => l.map(m)), arcCount, dots: dots.map(m), names: names.map(([t, p]) => [t, m(p)]) }))
  };
}
