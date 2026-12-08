// 과정표의 영상 id가 실제 논증에 있는지 본다: node check.mjs (lete-on 저장소가 옆 폴더 ../lete-on 에 있어야 한다 — 영상·문제 엔진은 lete-on에 있다. 다른 곳이면 LETEON_DIR)
import { ALL_STAGES as STAGES } from "./course.js";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const LETEON = pathToFileURL(resolve(process.env.LETEON_DIR || new URL("../lete-on", import.meta.url).pathname)).href + "/";
const have = new Set();
for (const b of ["g1", "g2", "g3", "g4", "g5", "c3", "c4g", "gp"]) { const { PROOFS } = await import(`${LETEON}fields-classic/question-bank/course2-proofs/${b}.js`); for (const p of PROOFS) have.add(`${b}/${p.id}`); }
const used = new Set(); let bad = 0;
for (const s of STAGES) for (const i of s.items) for (const f of (i.films || []).filter((x) => x !== i.film)) { if (!have.has(f)) { bad += 1; console.log("없는 영상:", s.id, f); } if (used.has(f)) { bad += 1; console.log("두 번 쓴 영상:", f); } used.add(f); }
for (const s of STAGES) for (const i of s.items) if (i.film) { if (!have.has(i.film)) { bad += 1; console.log("없는 영상:", s.id, i.film); } if (used.has(i.film)) { bad += 1; console.log("두 번 쓴 영상:", i.film); } used.add(i.film); }
// 표기 검사(원장 2026-12-08 「정확한 수학 수식 기호와 표현」): 지오메트리 Plus 글에 빗금 분수(3/4)를 쓰지 않는다
const { PROOFS: GP } = await import(`${LETEON}fields-classic/question-bank/course2-proofs/gp.js`);
for (const pr of GP) for (const [i, sc] of pr.scenes.entries()) for (const k of ["say", "line", "why"]) {
  const t = typeof sc[k] === "function" ? "" : String(sc[k] || "");
  if (/(^|[^\d])\d+\s*\/\s*\d+(?!\d)/.test(t)) { bad += 1; console.log("빗금 분수:", pr.id, i + 1, k, t); }
  if (/\[\[(?!(seg|ray|line):)/.test(t)) { bad += 1; console.log("모르는 기호:", pr.id, i + 1, k, t); }
}
// 교과 연결이 모든 편에 있는지
const { LINKS } = await import("./curriculum.js");
for (const st of STAGES) st.items.forEach((_, i) => { if (!LINKS[`${st.id}:${i + 1}`]) { bad += 1; console.log("교과 연결 없음:", `${st.id}:${i + 1}`); } });
for (const k of Object.keys(LINKS)) { const [sid, n] = k.split(":"); if (!STAGES.find((x) => x.id === sid)?.items[Number(n) - 1]) { bad += 1; console.log("없는 편의 교과 연결:", k); } }
// 지오메트리 Plus 전용 생성기(gp-generators.js): 유형마다 난이도 1~3 × 40번 만들어 보고, 각 유형의 verify(좌표 모형에서 답을 따로 다시 계산)가 모두 맞는지,
// 글·그림에 NaN·undefined가 없는지, 빗금 분수가 없는지, 문제가 충분히 나오는지(버린 비율) 본다. problems.js 가 적은 gp- 유형이 실제로 있는지도 본다.
{
  const { GP_TYPES } = await import("./gp-generators.js");
  const { PROBLEMS } = await import("./problems.js");
  for (const [k, pr] of Object.entries(PROBLEMS)) for (const id of pr.types) if (id.startsWith("gp-") && !GP_TYPES[id]) { bad += 1; console.log("없는 전용 유형:", k, id); }
  let made = 0;
  for (const t of Object.values(GP_TYPES)) {
    if (!t.verify && t.id !== "gp-intersection-count" && !["gp-region-count", "gp-angle-count", "gp-star-cell"].includes(t.id)) { bad += 1; console.log("verify 없음:", t.id); }
    for (const difficulty of [1, 2, 3]) {
      let ok = 0, nul = 0;
      for (let i = 0; i < 40; i += 1) {
        let p = null; try { p = t.generator({ difficulty }); } catch (e) { bad += 1; console.log("예외:", t.id, difficulty, e.message); continue; }
        if (!p) { nul += 1; continue; }
        const blob = `${p.prompt}|${p.answer}|${p.visual ? p.visual.html : ""}`;
        if (/NaN|undefined|Infinity/.test(blob)) { bad += 1; console.log("NaN·undefined:", t.id, difficulty); continue; }
        if (/(^|[^\d])\d+\s*\/\s*\d+(?!\d)/.test(`${p.prompt}|${p.answer}`)) { bad += 1; console.log("빗금 분수:", t.id, p.prompt.slice(0, 60)); }
        if (t.verify) { let v = false; try { v = t.verify(p); } catch (e) { v = false; } if (!v) { bad += 1; console.log("답 불일치:", t.id, difficulty, p.prompt.slice(0, 70), p.answer); continue; } }
        ok += 1; made += 1;
      }
      if (ok < 28) { bad += 1; console.log("문제가 너무 적게 나옴:", t.id, difficulty, `${ok}/40`); }
    }
  }
  console.log(`전용 생성기 ${Object.keys(GP_TYPES).length}유형 × 난이도 3 × 40회 → 맞는 문제 ${made}개`);
}
console.log(bad ? `실패 ${bad}` : `GEOMETRY_PLUS_OK · 영상 ${used.size}편`); process.exit(bad ? 1 : 0);
