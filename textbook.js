// 교재 쪽 — 인쇄해서 종이에 필기한다(원장 2026-12-08: 태블릿이 아니라 교재를 내려받아 인쇄·필기·문제 풀이).
// 1쪽: 미리 인쇄된 선분·각 + 컴퍼스 바늘 자리(○) + 단계 목록 + 이유 쓰는 줄 / 2쪽: 맞춰 보는 완성 그림과 정리.
import { NOTES } from "./note-data.js?v=20261209q";
import { EXTRA } from "./note-extra.js?v=20261209q";
import { STAGES } from "./course.js?v=20261209m";
import { linkText } from "./curriculum.js?v=20261209i";
import { symHtml } from "https://lete-on.gfieldacademy.net/fields-classic/question-bank/geo-notation.js?v=20261208z";
const $ = (id) => document.getElementById(id);
const key = new URLSearchParams(location.search).get("k") || "s2:9", XC = EXTRA[key];
// 작도가 없는 편(점·선·면 등)은 개념 노트만: 표지 · 개념 정리 · 써 보기
const CONCEPT = !NOTES[key] && !!(XC && XC.conceptOnly), note = NOTES[key] || (CONCEPT ? { title: XC.title, steps: [], tb: { goal: XC.goal } } : null);
const NAMES = { basic1: "BASIC · 기본 도형", count: "COUNT · 사고력 세기", s1: "STEP 1 · 각과 평행", s2: "STEP 2 · 작도와 합동", s3: "STEP 3 · 넓이와 길이", s4: "STEP 4 · 닮음", s5: "STEP 5 · 삼각형의 중심", s6: "STEP 6 · 원" };
if (!note) { $("pages").innerHTML = '<p class="tb-missing">이 편의 교재 쪽은 아직 준비 중이에요.</p>'; throw new Error("no note"); }
const [sid] = key.split(":"), esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
$("back").href = `./index.html#${sid}`; $("pdf").href = `./pdf/${key.replace(":", "-")}.pdf`;
$("print").onclick = () => print(); document.title = `${note.title} · 교재 · Geometry Plus`;
const CIRC = "①②③④⑤⑥⑦⑧⑨";
const T = note.tb || {}, S = (t) => symHtml(esc(t));           // 점·선분·직선 기호가 있는 글

// ── 그림(SVG) ──
const INK = "#1b1815", SOFT = "#8c877d", GREEN = "#2a5ab0";
const f = (n) => Math.round(n * 10) / 10;
const pathOf = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${f(p.x)} ${f(p.y)}`).join("");
// 「혼자 해 봐요」는 따라 그린 것과 다른 모양이어야 한다(원장 2026-12-09): 주어진 것을 통째로 돌리고, 칸(110~530 × 14~330)에 들어가게 줄여 가운데에 놓는다
// 선분이 한두 개뿐이면(선분 하나·직선과 점) 비스듬히 돌리고, 여러 개면(길이 막대·각·삼각형) 좌우를 뒤집는다 — 막대는 가로 그대로 두고 각의 방향이 바뀐다
function turn(g) {
  const pts = [...g.segs.flat(), ...g.dots, ...g.names.map(([, p]) => p)];
  if (!pts.length) return g;
  const cx = pts.reduce((a, p) => a + p.x, 0) / pts.length, cy = pts.reduce((a, p) => a + p.y, 0) / pts.length;
  const flip = g.segs.length > 2, r = 24 * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r);
  const rot = flip ? (p) => ({ x: 2 * cx - p.x, y: p.y }) : (p) => ({ x: cx + (p.x - cx) * c - (p.y - cy) * sn, y: cy + (p.x - cx) * sn + (p.y - cy) * c });
  const all = pts.map(rot), xs = all.map((p) => p.x), ys = all.map((p) => p.y);
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), k = Math.min(1, 380 / (w || 1), 270 / (h || 1));
  const mx = (Math.max(...xs) + Math.min(...xs)) / 2, my = (Math.max(...ys) + Math.min(...ys)) / 2;
  const T = (p) => { const q = rot(p); return { x: 320 + (q.x - mx) * k, y: 172 + (q.y - my) * k }; };
  return { segs: g.segs.map(([a, b]) => [T(a), T(b)]), dots: g.dots.map(T), names: g.names.map(([t, p]) => [t, T(p)]) };
}
function figure(done, second, guideStep) {
  const o = [], g = second === 3 ? note.given3 : second ? (note.given2.circles?.length ? note.given2 : turn(note.given2)) : note.given;
  (g.circles || []).forEach(({ c, r }) => o.push(`<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="none" stroke="${INK}" stroke-width="1.5"/>`));
  g.segs.forEach(([a, b]) => o.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>`));
  g.dots.forEach((p) => o.push(`<circle cx="${p.x}" cy="${p.y}" r="2.5" fill="${INK}"/>`));
  g.names.forEach(([t, p]) => o.push(`<text x="${p.x}" y="${p.y}" text-anchor="middle" dominant-baseline="middle" font-size="19" font-weight="500" fill="${INK}" font-family="GP Sans, sans-serif">${t}</text>`));
  if (second) return o.join("");
  if (!done) {                                                         // 바늘 자리: 번호 있는 ○
    // 따라 그리는 길잡이: 흐린 점선만(완성 도형을 진하게 인쇄하지 않는다 — 원장 2026-12-09 「가이드는 있어도 도형이 있으면 안 돼」)
    note.steps.forEach((st, i) => {
      if (guideStep != null && i > guideStep) return;
      const current = i === guideStep;
      (st.guide || []).forEach((poly) => o.push(`<path d="${pathOf(poly)}" fill="none" stroke="${current ? "#8298bd" : guideStep == null ? "#aab6cc" : "#cbd4e3"}" stroke-width="${current ? 2.5 : 1}" stroke-dasharray="${guideStep == null ? "3 4" : "6 5"}" stroke-linecap="round"/>`));
    });
    const pins = {};                                                   // 같은 자리에 꽂는 단계는 한 ○에 모아 쓴다
    note.steps.forEach((st, i) => { if (st.pin) { const k = `${st.pin.at.x},${st.pin.at.y}`; (pins[k] = pins[k] || { p: st.pin.at, n: [], name: st.pin.name }).n.push(i + 1); } });
    Object.values(pins).forEach(({ p, n, name }) => o.push(`<circle cx="${p.x}" cy="${p.y}" r="11" fill="none" stroke="${GREEN}" stroke-width="1.4"/><text x="${p.x}" y="${p.y - 18}" text-anchor="middle" font-size="14" font-weight="700" fill="${GREEN}" font-family="GP Sans, sans-serif">바늘 ${n.join("·")}${name ? ` (${name})` : ""}</text>`));
    return o.join("");
  }
  note.steps.forEach((st) => {
    const arcCount = st.arcCount ?? st.arcs?.length ?? 0;
    if (arcCount) {
      st.guide.slice(0, arcCount).forEach((pts) => o.push(`<path d="${pathOf(pts)}" fill="none" stroke="${SOFT}" stroke-width="1"/>`));
      st.guide.slice(arcCount).forEach((poly) => o.push(`<path d="${pathOf(poly)}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`));
    }
    else if (st.guide) st.guide.forEach((poly) => o.push(`<path d="${pathOf(poly)}" fill="none" stroke="${INK}" stroke-width="${poly.length < 12 ? 1.1 : 1.5}" stroke-linejoin="round"/>`));
    (st.ticks || []).forEach((tk) => { const mx = (tk.a.x + tk.b.x) / 2, my = (tk.a.y + tk.b.y) / 2, L = Math.hypot(tk.b.x - tk.a.x, tk.b.y - tk.a.y), nx = -(tk.b.y - tk.a.y) / L, ny = (tk.b.x - tk.a.x) / L; o.push(`<line x1="${f(mx + nx * 7)}" y1="${f(my + ny * 7)}" x2="${f(mx - nx * 7)}" y2="${f(my - ny * 7)}" stroke="${INK}" stroke-width="1.4"/>`); });
    (st.dots || []).forEach((p) => o.push(`<circle cx="${p.x}" cy="${p.y}" r="2.5" fill="${INK}"/>`));
    (st.names || []).forEach(([t, p]) => o.push(`<text x="${p.x}" y="${p.y}" text-anchor="middle" dominant-baseline="middle" font-size="19" font-weight="500" fill="${INK}" font-family="GP Sans, sans-serif">${t}</text>`));
  });
  return o.join("");
}
const svg = (done, second, guideStep) => `<svg viewBox="110 14 420 316" role="img" aria-label="${guideStep != null ? `${guideStep + 1}단계 길잡이` : done ? "완성 그림" : "그리는 칸"}">${figure(done, second, guideStep)}</svg>`;

// ── 쪽 ──
const X = EXTRA[key] || {};
const stepNo = (sid.replace(/\D/g, "") || key.split(":")[1] || "");
const stepName = esc(NAMES[sid] || sid);
// 큰 머리 띠(표지 쪽) · 얇은 머리줄(나머지 쪽)
const band = `<header class="tb-band"><div class="tb-band-in"><div class="tb-band-top"><span class="tb-pill">GEOMETRY PLUS</span><span>${stepName}</span></div>
  <div class="tb-band-title"><span class="tb-no">${esc(stepNo)}</span><h1>${esc(note.title)}</h1></div></div><span class="tb-band-r">GFIELD 지오메트리<b>${CONCEPT ? "개념 노트" : `${esc(String(key.split(":")[1]).padStart(2, "0"))}번째 작도`}</b></span><div class="tb-dash"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></header>`;
const run = (kind) => `<header class="tb-run"><span>${stepName} · ${kind}</span><span class="tb-run-t">${esc(note.title)}<b class="tb-no tb-no-s">${esc(stepNo)}</b></span></header>`;
const who = `<div class="tb-info"><span><b>연결</b>${esc(linkText(key))}</span><span class="tb-who"><span>이름<i></i></span><span>날짜<i></i></span></span></div>`;
const steps = note.steps.map((st, i) => `<li><span class="no">${i + 1}</span><span><span class="hd">${esc((T.heads || [])[i] || "")}</span><span class="tx">${S((T.steps || [])[i] || st.short || st.say)}</span></span>${note.stagedGuides ? `<span class="tb-stage-guide">${svg(false, 0, i)}</span>` : ""}</li>`).join("");
const checks = (T.check || note.check || []).map((t) => `<li><i></i><span>${S(t)}</span></li>`).join("");
const know = `<div class="tb-know"><h2>알아 둘 것</h2><ul>${(T.know || []).map((t) => `<li>${S(t)}</li>`).join("")}</ul></div>`;
const foot = (txt, n) => `<div class="tb-foot"><span>${txt}</span><span>${esc(note.title)} <b>${n}</b></span></div>`;
const wrap = (head, body, n, ft = "") => `<section class="tb-page">${head}<div class="tb-in">${body}${foot(ft, n)}</div></section>`;
const lines = (n) => Array.from({ length: n }, () => '<div class="tb-line"></div>').join("");

// 0쪽: 표지 — 그림 카드 + 도입 글 + 알아볼까요 + 차례 칩 + 플러스 노트
function coverPage() {
  const c = X.cover;
  const ill = c.heroSvg || `<svg viewBox="110 14 420 316" role="img" aria-label="선분의 수직이등분선 그림">${figure(true)}</svg>`;
  const body = `<div class="tb-cv">
    <div class="tb-cv-main">
      <div class="tb-hero"><div class="tb-hero-t"><b>${esc(c.figTitle)}</b><span>${esc(c.figSub)}</span></div><div class="tb-hero-f">${ill}</div></div>
      <p class="tb-lead1"><span class="tb-drop">${esc(c.drop)}</span>${S(c.lead)}</p>
      <p class="tb-lead2">${S(c.body)}</p>
      <div class="tb-ask"><span class="tb-ask-tag">알아볼까요</span><h2>미리 생각하기</h2>
        ${c.pre.map((q, i) => `<div class="tb-q"><p>${i + 1}. ${S(q)}</p>${lines(3)}</div>`).join("")}
      </div>
      <div class="tb-chips">${c.chips.map((t, i) => `<span><b>${i + 1}</b>${esc(t)}</span>`).join("")}</div>
    </div>
    <aside class="tb-cv-side"><div class="tb-plus"><span class="tb-plus-tag">플러스 노트</span>
      <h3>오늘의 질문</h3><p>${S(c.noteQ)}</p>
      <h3>용어풀이</h3>${c.terms.map(([a, b]) => `<p><b>${esc(a)}</b> ${S(b)}</p>`).join("")}</div></aside>
  </div>`;
  return wrap(band, body, 1);
}

// 1쪽: 개념 정리 — 빈칸 + 흐름 상자 + 표 + 개념 더하기
function blanks(t, ans) { return S(t).replace(/\{([a-i])\}/g, (m, k) => `<span class="tb-bl"><i>${"ⓐⓑⓒⓓⓔⓕⓖⓗⓘ"["abcdefghi".indexOf(k)]}</i></span>`); }
function chartSvg() {
  const A = { x: 40, y: 100 }, B = { x: 200, y: 100 }, r = 106, ix = 120, iy = Math.sqrt(r * r - 80 * 80);
  const arc = (c, a0, a1) => { const pts = []; for (let a = a0; a <= a1; a += 3) pts.push(`${pts.length ? "L" : "M"}${f(c.x + r * Math.cos(a * Math.PI / 180))} ${f(c.y + r * Math.sin(a * Math.PI / 180))}`); return `<path d="${pts.join("")}" fill="none" stroke="${SOFT}" stroke-width="1.1"/>`; };
  const t = (x, y, s, w = 600) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="13" font-weight="${w}" fill="${INK}" font-family="GP Sans, sans-serif">${s}</text>`;
  return `<svg viewBox="0 0 240 210" role="img" aria-label="두 호가 만나는 그림">${arc(A, -52, 52)}${arc(B, 128, 232)}
    <line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="${INK}" stroke-width="1.4"/><line x1="${ix}" y1="${100 - iy - 8}" x2="${ix}" y2="${100 + iy + 8}" stroke="${GREEN}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <circle cx="${A.x}" cy="${A.y}" r="3" fill="${INK}"/><circle cx="${B.x}" cy="${B.y}" r="3" fill="${INK}"/><circle cx="${ix}" cy="${100 - iy}" r="3" fill="${GREEN}"/><circle cx="${ix}" cy="${100 + iy}" r="3" fill="${GREEN}"/><circle cx="${ix}" cy="100" r="3" fill="${GREEN}"/>
    ${t(A.x - 2, 122, "ㄱ")}${t(B.x + 2, 122, "ㄴ")}${t(ix + 12, 100 - iy - 4, "ㅈ")}${t(ix + 12, 100 + iy + 14, "ㅊ")}${t(ix + 11, 118, "ㅁ")}
    <path d="M${ix} 100 h8 v-8 h-8" fill="none" stroke="${INK}" stroke-width="1"/>
    ${t(120, 196, "간격 &gt; 반 일 때", 500)}</svg>`;
}
function conceptPage() {
  const c = X.concept, ans = c.ans;
  const secs = c.sections.map((s) => s.flow
    ? `<div class="tb-flow">${s.flow.map(([a, b, d], i) => `${i ? '<span class="tb-arr">→</span>' : ""}<div><b>${esc(a)}</b><strong>${esc(b)}</strong><small>${S(d)}</small></div>`).join("")}</div>`
    : `<section class="tb-sec"><h2><b>${s.h}</b>${esc(s.t)}</h2><ol>${s.items.map((t) => `<li>${blanks(t, ans)}</li>`).join("")}</ol></section>`).join("");
  const tbl = c.table;
  const side = `<aside class="tb-cs-side"><div class="tb-plus"><span class="tb-plus-tag">플러스 노트</span><h3>${esc(c.sideNote[0])}</h3><p>${S(c.sideNote[1])}</p></div>
    <p class="tb-ans">${Object.entries(ans).map(([k, v]) => `<span><i>${"ⓐⓑⓒⓓⓔⓕⓖⓗⓘ"["abcdefghi".indexOf(k)]}</i> ${esc(v)}</span>`).join(" ")}</p></aside>`;
  const body = `<div class="tb-cs"><div class="tb-cs-main">
    <p class="tb-ck">CONCEPT · 개념</p><h2 class="tb-h2">개념 정리</h2>
    ${secs}
    <div class="tb-chart"><h3>${esc(c.chartTitle)}</h3><div class="tb-chart-b"><div class="tb-chart-f">${c.chartSvg || chartSvg()}</div><ul>${c.chartNotes.map((t) => `<li>${S(t)}</li>`).join("")}</ul></div>
      <table><thead><tr>${tbl.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${tbl.rows.map((r) => `<tr>${r.map((d, i) => i ? `<td>${esc(d)}</td>` : `<th>${esc(d)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>
    <div class="tb-plusbox"><span>개념 더하기</span><h3>${esc(c.plusH)}</h3><p>${S(c.plusT)}</p></div>
  </div>${side}</div>`;
  return wrap(run("개념 정리"), body, 2);
}

// 실습 쪽(필기)
const n1 = X.cover ? 3 : 1, n2 = n1 + 1;
const p1 = CONCEPT ? "" : wrap(run("필기 쪽"), `${who}${know}
  <div class="tb-cols">
    <div class="tb-colL">
      <div class="tb-draw"><span class="tb-draw-tag">1 따라 그려요</span>${svg(false)}</div>
      <div class="tb-draw"><span class="tb-draw-tag">${esc(T.second || "2 혼자 해 봐요")} <span class="tb-home">집에서 한 번 더</span></span>${svg(false, 2)}</div>
    </div>
    <div class="tb-colR">
      <div><span class="tb-tag">예제</span><ol class="tb-steps">${steps}</ol></div>
      <div class="tb-side tb-why"><h2>왜 그럴까요?</h2>${lines(3)}</div>
    </div>
  </div>`, n1, "");
const p2 = CONCEPT ? "" : wrap(run("비교해 보기"), `
  <div class="tb-fill"><div class="tb-row">
    <div class="tb-draw"><span class="tb-draw-tag">완성</span>${svg(true)}</div>
    <div class="tb-keyside"><h2>핵심 정리</h2><ul>${(T.key || []).map((t) => `<li><span>${S(t)}</span></li>`).join("")}</ul>
    <h2>이유 예시</h2><p>${S(T.sample || note.steps[note.steps.length - 1].sample)}</p></div>
  </div>
  <div class="tb-row">
    <div class="tb-draw"><span class="tb-draw-tag">${T.third || "3 비스듬한 선분도 해 봐요"}</span>${svg(false, 3)}</div>
    <div class="tb-side"><h2>스스로 확인해요</h2><ul class="tb-check">${checks}</ul>
      <h2>생각해 봐요</h2><ul class="tb-check tb-think">${(T.think || note.think || []).map((t) => `<li><b>Q</b><span>${S(t)}</span></li>`).join("")}</ul>${lines(2)}</div>
  </div></div>`, n2);
// 써 보기(개념 노트 3쪽): 미리 찍힌 점에 이어 그리고, 이름과 기호를 쓴다
function practicePage() {
  const boxes = (X.practice || []).map((q, i) => `<div class="tb-pr"><p class="tb-pr-q"><b>${i + 1}</b><span>${S(q.ask)}</span></p>
    <div class="tb-draw tb-pr-box">${q.writing ? `<div class="tb-pr-writing">${lines(5)}</div>` : `<svg viewBox="0 0 300 170">${q.svg || ""}${(q.pts || []).map(([n, x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${INK}"/><text x="${x}" y="${y + 24}" text-anchor="middle" font-size="17" font-weight="500" fill="${INK}" font-family="GP Sans, sans-serif">${n}</text>`).join("")}</svg>`}</div>
    <p class="tb-pr-a">${esc(q.ans || "이름과 기호")} <i></i></p></div>`).join("");
  return wrap(run("써 보기"), `${who}<div class="tb-prs">${boxes}</div>`, 3);
}
// 정답(써 보기 다음 쪽)
function keyPage() {
  const K = X.keys || [];
  if (!K.length) return "";
  const rows = K.map(([a, why], i) => `<li><b class="tb-key-no">${i + 1}</b><div><strong>${S(a)}</strong><p class="tb-key-w">${S(why)}</p></div></li>`).join("");
  return wrap(run("정답"), `<div class="tb-keyhead"><p class="tb-ck">ANSWER · 정답</p><h2 class="tb-h2">써 보기 정답</h2></div><ol class="tb-keys">${rows}</ol>`, 4);
}
$("pages").innerHTML = CONCEPT ? coverPage() + conceptPage() + practicePage() + keyPage() : (X.cover ? coverPage() + conceptPage() : "") + p1 + p2;
