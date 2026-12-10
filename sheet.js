// 지오메트리 Plus 학습지(원장 2026-12-08 「문제은행에서 가져와서 학습지처럼 꾸미면」 「학습지 디자인은? 잘 만들어 정확하게 유형명 표시하고」).
// 문제는 문제은행 생성기가 그 자리에서 만든다(지어내지 않는다). 그림도 문제은행과 같은 그리기를 쓴다.
// 주소: sheet.html?k=<단계 id>:<편 번호>  (예 count:5)
import { STAGES } from "./course.js?v=20261209m";
import { PROBLEMS } from "./problems.js?v=20261209p";
import { linkText } from "./curriculum.js?v=20261209i";
import { GP_TYPES } from "./gp-generators.js?v=20261209m";
import { GENERATORS } from "https://lete-on.gfieldacademy.net/fields-classic/question-bank/generators.js?v=20261208m";
import { typeById } from "https://lete-on.gfieldacademy.net/fields-classic/question-bank/source-data.js?v=20261208m";
import { symHtml } from "https://lete-on.gfieldacademy.net/fields-classic/question-bank/geo-notation.js?v=20261208u";
// 길이를 나타내는 두 글자(「AB = 16cm」「PQ의 길이」「AB : AC」)는 선분 기호로(원장 2026-12-08 「정확한 수학 수식 기호와 표현」). ∠ABC·삼각형 ABC 같은 세 글자는 건드리지 않는다
const seg = (html) => html.replace(/(?<![A-Z∠△]|선분 )\b([A-Z]{2})\b(?=\s*(=|:|의 길이|\+|−|×))/g, "[[seg:$1]]");
// 단위 제곱(cm² → ㎠)과 「선분의 제곱」(DA² → 선분 DA 위 막대 + 위 첨자 2)은 수식 바꾸기 전에 먼저 — 그냥 두면 「c m²」「기울어진 A²」가 된다
const units = (html) => html.replace(/cm²/g, "㎠").replace(/(\d)\s*m²/g, "$1㎡").replace(/(?<![A-Z∠△]|선분 )\b([A-Z]{2})²/g, "[[seg:$1]]<sup>2</sup>");
const mathText = (html) => symHtml(seg(units(html)));

const BOOK_RENDERERS = { book3: ["03", "20261208h"], book5: ["05", "20261208h"], book6: ["06", "20261208h"], book9: ["09", "20261121c"] };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const plain = (v) => String(v ?? "").replace(/<[^>]+>/g, "").trim();

// 문제은행 화면(app.js) 안에만 있던 그림 세 가지 — 같은 모양으로 옮겨 둔다
const LOCAL = {
  "g1-summer-circle-points": (v) => {
    const pts = Array.from({ length: v.points }, (_, i) => { const a = -Math.PI / 2 + (Math.PI * 2 * i) / v.points; return `<circle cx="${(120 + Math.cos(a) * 82).toFixed(1)}" cy="${(120 + Math.sin(a) * 82).toFixed(1)}" r="5"/>`; }).join("");
    return `<svg class="gs-svg" viewBox="0 0 240 240" role="img" aria-label="원 위의 ${v.points}개 점"><circle cx="120" cy="120" r="82" fill="none" stroke="#7a6f5c" stroke-width="1.6"/><g fill="#191511">${pts}</g></svg>`;
  },
  "triangle-fan-count": (v) => {
    const ax = 180, ay = 22, by = 205, bh = 145;
    const rays = Array.from({ length: v.rayCount }, (_, i) => `<line x1="${ax}" y1="${ay}" x2="${ax - bh + (bh * 2 * i) / (v.rayCount - 1)}" y2="${by}"/>`).join("");
    const hs = v.horizontalFractions.map((f) => { const y = ay + (by - ay) * f, w = bh * f; return `<line x1="${ax - w}" y1="${y}" x2="${ax + w}" y2="${y}"/>`; }).join("");
    return `<svg class="gs-svg" viewBox="0 0 360 230" role="img" aria-label="꼭짓점에서 여러 선과 가로선으로 나뉜 삼각형"><g stroke="#191511" stroke-width="2" stroke-linecap="round">${rays}${hs}<line x1="${ax - bh}" y1="${by}" x2="${ax + bh}" y2="${by}"/></g></svg>`;
  },
  "cell-shape": (v) => {
    const u = 30, rs = v.cells.map((c) => c[0]), cs = v.cells.map((c) => c[1]), r0 = Math.min(...rs), c0 = Math.min(...cs);
    const w = u * (Math.max(...cs) - c0 + 1) + 2, h = u * (Math.max(...rs) - r0 + 1) + 2;
    return `<svg class="gs-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="칸을 붙여 만든 도형"><g fill="#fff" stroke="#191511" stroke-width="1.6">${v.cells.map(([r, c]) => `<rect x="${1 + u * (c - c0)}" y="${1 + u * (r - r0)}" width="${u}" height="${u}"/>`).join("")}</g></svg>`;
  }
};

const q = new URLSearchParams(location.search);
const key = q.get("k") || "count:5";
const [stageId, no] = key.split(":");
const stage = STAGES.find((s) => s.id === stageId);
const item = stage?.items[Number(no) - 1];
const plan = PROBLEMS[key];
const root = document.getElementById("sheet");

async function main() {
  if (!stage || !item || !plan) { root.innerHTML = `<p class="gs-missing">이 학습지를 찾지 못했어요.</p>`; return; }
  const title = item.title.split(" — ")[0];
  document.title = `${title} · 지오메트리 Plus 학습지`;
  if (!plan.types.length) { root.innerHTML = `<p class="gs-missing">「${esc(title)}」 학습지는 준비 중이에요.</p>`; return; }

  const books = {};
  await Promise.all(Object.entries(BOOK_RENDERERS).map(async ([kind, [nn, tag]]) => { books[kind] = (await import(`https://lete-on.gfieldacademy.net/fields-classic/question-bank/book${nn}-renderers.js?v=${tag}`))[`book${nn}Markup`]; }));
  const visualOf = (v) => {
    if (!v) return "";
    if (v.kind === "c2" || v.kind === "fig") return `<div class="visual ${v.kind}-visual">${v.html}</div>`;
    if (books[v.kind]) return `<div class="visual book${BOOK_RENDERERS[v.kind][0]}-visual">${books[v.kind](v)}</div>`;
    if (LOCAL[v.kind]) return `<div class="visual gs-local">${LOCAL[v.kind](v)}</div>`;
    return null;   // 그릴 수 없는 그림 — 그 문제는 내지 않는다
  };

  // 유형마다 몇 문제: 모두 10~12문항이 되게, 난이도는 쉬운 것부터
  // 검사용: &t=<유형 id>면 그 유형만(그림 검사기가 유형 하나씩 보게)
  const requestedType = q.get("t");
  const only = key !== "s6:3" || plan.types.includes(requestedType) ? requestedType : null;
  // STEP 6 내접사각형 전용: 검증한 문제은행 유형만 사용한다.
  // 180° 이상 중심각은 원본 SVG의 작은 각 표시와 맞지 않아 제외한다.
  const validCyclic = (id, p) => {
    const family = p.meta?.family;
    if (id === "c4-cyclic-quad") return family === "cyclic-opp";
    if (id !== "c3-cyclic-quad") return false;
    return family === "cyclic-opposite" || family === "cyclic-outer" ||
      (family === "cyclic-center" && Number.isFinite(p.meta.c) && p.meta.c > 0 && p.meta.c < 180);
  };
  // 문제은행 유형 + 지오메트리 Plus 전용 유형(gp-generators.js, 은행에 없던 사고력 세기)
  const genOf = (t) => (GP_TYPES[t.id] ? GP_TYPES[t.id].generator : GENERATORS[t.generator]);
  const types = (only ? [only] : plan.types).map((id) => GP_TYPES[id] || typeById(id)).filter((t) => t && genOf(t));
  const per = types.length === 1 ? 6 : types.length <= 3 ? 4 : 2;   // 두 칸이 비지 않게 짝수
  const level = q.get("level") === "easy" || q.get("level") === "hard" ? q.get("level") : "";
  const LADDER = { "": { 2: [1, 2], 4: [1, 2, 2, 3], 6: [1, 1, 2, 2, 3, 3] }, easy: { 2: [1, 1], 4: [1, 1, 1, 2], 6: [1, 1, 1, 1, 2, 2] }, hard: { 2: [2, 3], 4: [2, 2, 3, 3], 6: [2, 2, 3, 3, 3, 3] } };
  const ladder = LADDER[level][per];
  const seed = Number(q.get("seed")) || Math.floor(Math.random() * 1e6);
  // 같은 seed면 같은 학습지(생성기는 Math.random을 쓴다 — 만드는 동안만 seed로 바꿔 끼운다). 검사기가 같은 문제를 여러 화면 폭에서 볼 수 있게
  const nativeRandom = Math.random;
  let st = seed >>> 0;
  Math.random = () => { st = (st + 0x6d2b79f5) >>> 0; let t = st; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // 평행각 유형은 여러 소유형 중 무작위로 뽑으므로, 해당 편의 핵심 유형은 첫 문항에 보장한다.
  const requiredParallelFamily = { "s1:2": "parallel-corresponding", "s1:3": "parallel-corresponding", "s1:4": "parallel-bend", "s2:13": "parallel-corresponding" };
  const sections = [];
  for (const t of types) {
    const g = genOf(t), seen = new Set(), list = [];
    const target = t.id.startsWith("gp-order-") && types.length > 1 ? 1 : t.id.startsWith("gp-fact-") && !only ? 2 : per;
    const requiredFamily = t.id === "c2-parallel-angle" ? requiredParallelFamily[key] : t.id === "c4-power-point" && key === "s6:4" ? "power-chords" : null;
    const lockAllToFamily = key === "s6:4" && t.id === "c4-power-point";
    for (let i = 0, attempt = seed % 97; list.length < target && attempt < seed % 97 + 400; attempt += 1) {
      let p = null;
      const requireFamily = Boolean(requiredFamily) && (lockAllToFamily || i === 0);
      const difficulty = requireFamily ? (requiredFamily === "parallel-bend" ? 2 : 1) : ladder[Math.min(i, ladder.length - 1)];
      try { p = g({ max: 30, difficulty }, attempt); } catch { p = null; }
      if (!p || !p.prompt) continue;
      if (key === "s6:3" && !validCyclic(t.id, p)) continue;
      if (requireFamily && p.meta?.family !== requiredFamily) continue;
      const pic = visualOf(p.visual);
      if (pic === null) continue;
      const sig = t.id.startsWith("gp-fact-") && !only ? plain(p.prompt).split("\n")[0] : plain(p.prompt) + "|" + plain(p.answer) + "|" + JSON.stringify(p.visual || "");
      if (seen.has(sig)) continue;
      seen.add(sig); list.push({ ...p, pic }); i += 1;
    }
    if (list.length) sections.push({ type: { ...t, label: (plan.labels || {})[t.id] || t.label }, list });
  }
  Math.random = nativeRandom;

  let n = 0;
  const body = sections.map((s, si) => `
    <section class="gs-type c${(si % 6) + 1}">
      <header class="gs-type-head"><span class="gs-type-no">유형 ${si + 1}</span><h2>${esc(s.type.label)}</h2><span class="gs-type-cat">${esc(s.type.middle || "")}</span></header>
      <div class="gs-grid">${s.list.map((p) => { n += 1; return `
        <article class="gs-q" data-type="${esc(s.type.id)}">
          <div class="gs-q-no">${String(n).padStart(2, "0")}</div>
          <p class="gs-q-text">${mathText(esc(plain(p.prompt)).replaceAll("\n", "<br>"))}</p>
          ${p.pic}
          <div class="gs-q-ans"><span>답</span><i></i></div>
        </article>`; }).join("")}
      </div>
    </section>`).join("");
  let m = 0;
  const answers = sections.map((s, si) => `<div class="gs-key-type"><b>유형 ${si + 1}</b> ${esc(s.type.label)}</div><ol class="gs-key-list" start="${m + 1}">${s.list.map((p) => { m += 1; return `<li><span>${String(m).padStart(2, "0")}</span>${mathText(esc(plain(p.answer)))}</li>`; }).join("")}</ol>`).join("");

  root.innerHTML = `
    <div class="gs-paper">
      <header class="gs-head">
        <div class="gs-kicker"><span>GEOMETRY PLUS · 학습지</span><span>${esc(stage.mark)} · ${esc(stage.title)}</span></div>
        <div class="gs-title"><span class="gs-no">${esc(String(key).split(":")[1] || "")}</span><div><h1>${esc(title)}</h1>${item.title.includes(" — ") ? `<p class="gs-lead">${esc(item.title.split(" — ").slice(1).join(" — "))}</p>` : ""}</div><p class="gs-goal"><b>교과 연결</b>${esc(linkText(key))}</p></div>
        <div class="gs-info"><span><b>학습지</b>유형 ${sections.length}개 · ${n}문항</span><span class="gs-who"><span>이름<i></i></span><span>날짜<i></i></span><span>맞은 개수<i></i>/ ${n}</span></span></div>
        <ol class="gs-types">${sections.map((s, si) => `<li class="c${(si % 6) + 1}"><b>유형 ${si + 1}</b>${esc(s.type.label)}<small>${s.list.length}문항</small></li>`).join("")}</ol>
      </header>
      ${body}
    </div>
    <div class="gs-paper gs-key" id="key">
      <header class="gs-head gs-head-key"><div class="gs-band"><span>GEOMETRY PLUS</span><span>정답</span></div><h1>${esc(title)} 정답</h1></header>
      ${answers}
    </div>`;
  const lv = document.getElementById("level"); lv.value = level;
  lv.onchange = () => { const u = new URL(location.href); if (lv.value) u.searchParams.set("level", lv.value); else u.searchParams.delete("level"); u.searchParams.set("seed", String(Math.floor(nativeRandom() * 1e6))); location.href = u.href; };
  document.getElementById("again").onclick = () => { const u = new URL(location.href); u.searchParams.set("seed", String(Math.floor(nativeRandom() * 1e6))); location.href = u.href; };
  const keyBtn = document.getElementById("showKey");
  keyBtn.onclick = () => { document.body.classList.toggle("show-key"); keyBtn.textContent = document.body.classList.contains("show-key") ? "정답 숨기기" : "정답 보기"; };
  document.getElementById("print").onclick = () => print();
  document.body.classList.add("is-ready");
}
main().catch((e) => { root.innerHTML = `<p class="gs-missing">학습지를 만들지 못했어요: ${esc(e.message)}</p>`; });
