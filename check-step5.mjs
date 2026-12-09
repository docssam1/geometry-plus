// 외부 엔진 없이 STEP 5 교재·학습지의 등록과 기하 모형을 독립 검산한다.
import assert from "node:assert/strict";
import { NOTES } from "./note-data.js";
import { EXTRA } from "./note-extra.js";
import { PROBLEMS } from "./problems.js";
import { GP_TYPES } from "./gp-generators.js";

const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const area2 = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
const distanceTo = (p, [a, b]) => Math.abs(area2(a, b, p)) / d(a, b);
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, `${a} != ${b}`);
const interior = (p, tri) => tri.every((a, i) => area2(a, tri[(i + 1) % 3], p) * area2(...tri) > 1e-7);
const radians = (a, b, c) => Math.acos(Math.max(-1, Math.min(1, (d(b, a) ** 2 + d(b, c) ** 2 - d(a, c) ** 2) / (2 * d(b, a) * d(b, c)))));
const deg = (a, b, c) => radians(a, b, c) * 180 / Math.PI;

for (let n = 1; n <= 6; n++) {
  const k = `s5:${n}`, e = EXTRA[k], note = NOTES[k];
  assert.equal(e.conceptOnly, n >= 3);
  assert.equal(GP_TYPES[PROBLEMS[k].types[0]].label, "성질 확인");
  assert.ok(e.concept.table.rows.length && e.concept.sections[0].items.some((s) => /\{[a-i]\}/.test(s)));
  assert.doesNotMatch(JSON.stringify({ e, note }), /NaN|undefined|격자|까닭/);
  if (n >= 3) { assert.equal(e.practice.length, 4); continue; }
  assert.equal(note.given.names.map(([s]) => s).join(""), "ㄱㄴㄷ");
  const [A, B, C] = note.given.dots, O = note.steps[1].dots[0];
  const ring = note.steps.at(-1).guide[0], R = d(O, ring[0]);
  ring.forEach((p) => close(d(O, p), R));
  if (n === 1) {
    [A, B, C].forEach((p) => close(d(O, p), R));
    const [a, b, c] = note.given3.dots;
    assert.ok(deg(b, a, c) > 90); // 비교 쪽에 실제 둔각삼각형을 준다.
  } else {
    assert.ok(interior(O, [A, B, C]));
    note.given.segs.forEach((edge) => close(distanceTo(O, edge), R));
    const F = note.steps[3].dots[0];
    close(d(B, F) + d(F, C), d(B, C));
    close(deg(O, F, C), 90);
    close(d(O, F), R);
  }
  const order = GP_TYPES[PROBLEMS[k].types.at(-1)];
  for (const difficulty of [1, 2, 3]) for (let i = 0; i < 40; i++) {
    const p = order.generator({ difficulty });
    assert.match(p.visual.html, /<polygon /);
    assert.doesNotMatch(p.visual.html, /<(path|line)\b/);
    assert.deepEqual([...p.visual.html.matchAll(/<text[^>]*>([^<]+)<\/text>/g)].map((m) => m[1]), ["ㄱ", "ㄴ", "ㄷ"]);
    assert.ok(order.verify(p));
  }
}

const angleType = GP_TYPES["gp-circumcenter-angle"], covered = new Set();
for (const difficulty of [1, 2, 3]) for (let i = 0; i < 120; i++) {
  const p = angleType.generator({ difficulty }), { A, B, C, O, a, smaller } = p.model;
  assert.ok(angleType.verify(p));
  close(deg(B, A, C), a);
  // 원주각 꼭짓점과 원의 중심이 현 ㄴㄷ의 같은 쪽이면 짧은 호, 반대쪽이면 긴 호.
  const side = area2(B, C, O), small = deg(B, O, C), semicircle = Math.abs(side) < 1e-7;
  const arc = semicircle ? 180 : side * area2(B, C, A) > 0 ? small : 360 - small;
  close(parseFloat(p.answer), smaller ? small : arc);
  if (a < 90) assert.ok(interior(O, [A, B, C]));
  else if (a === 90) { close(d(B, O), d(C, O)); close(d(B, O) + d(C, O), d(B, C)); }
  else assert.ok(!semicircle && side * area2(B, C, A) < 0);
  covered.add(a < 90 ? "acute" : a === 90 ? "right" : smaller ? "obtuse smaller" : "obtuse corresponding");
}
assert.equal(covered.size, 4);
console.log("STEP5_OK · 교재 6편 · 작도 순서 240문항 · 외심의 각 360문항");
