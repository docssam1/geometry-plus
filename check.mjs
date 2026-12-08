// 과정표의 영상 id가 실제 논증에 있는지 본다: node check.mjs (lete-on 저장소가 옆 폴더 ../lete-on 에 있어야 한다 — 영상·문제 엔진은 lete-on에 있다. 다른 곳이면 LETEON_DIR)
import { STAGES } from "./course.js";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const LETEON = pathToFileURL(resolve(process.env.LETEON_DIR || new URL("../lete-on", import.meta.url).pathname)).href + "/";
const have = new Set();
for (const b of ["g1", "g2", "g3", "g4", "g5", "c3", "c4g", "gp"]) { const { PROOFS } = await import(`${LETEON}fields-classic/question-bank/course2-proofs/${b}.js`); for (const p of PROOFS) have.add(`${b}/${p.id}`); }
const used = new Set(); let bad = 0;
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
console.log(bad ? `실패 ${bad}` : `GEOMETRY_PLUS_OK · 영상 ${used.size}편`); process.exit(bad ? 1 : 0);
