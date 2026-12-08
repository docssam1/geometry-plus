// 교재 쪽 — 인쇄해서 종이에 필기한다(원장 2026-12-08: 태블릿이 아니라 교재를 내려받아 인쇄·필기·문제 풀이).
// 1쪽: 미리 인쇄된 선분·각 + 컴퍼스 바늘 자리(○) + 단계 목록 + 이유 쓰는 줄 / 2쪽: 맞춰 보는 완성 그림과 정리.
import { NOTES } from "./note-data.js?v=20261208m";
import { STAGES } from "./course.js?v=20261208j";
import { linkText } from "./curriculum.js?v=20261208d";
import { symHtml } from "https://lete-on.gfieldacademy.net/fields-classic/question-bank/geo-notation.js?v=20261208z";
const $ = (id) => document.getElementById(id);
const key = new URLSearchParams(location.search).get("k") || "s2:7", note = NOTES[key];
const NAMES = { s1: "STEP 1 · 각과 평행", s2: "STEP 2 · 작도와 합동", s3: "STEP 3 · 넓이와 길이", s4: "STEP 4 · 닮음", s5: "STEP 5 · 삼각형의 중심", s6: "STEP 6 · 원" };
if (!note) { $("pages").innerHTML = '<p class="tb-missing">이 편의 교재 쪽은 아직 준비 중이에요.</p>'; throw new Error("no note"); }
const [sid] = key.split(":"), esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
$("back").href = `./index.html#${sid}`; $("pdf").href = `./pdf/${key.replace(":", "-")}.pdf`;
$("print").onclick = () => print(); document.title = `${note.title} · 교재 · Geometry Plus`;
const CIRC = "①②③④⑤⑥⑦⑧⑨";
const T = note.tb || {}, S = (t) => symHtml(esc(t));           // 점·선분·직선 기호가 있는 글

// ── 그림(SVG) ──
const INK = "#1b1815", SOFT = "#8c877d", GREEN = "#2f6b4a";
const f = (n) => Math.round(n * 10) / 10;
const pathOf = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${f(p.x)} ${f(p.y)}`).join("");
function figure(done, second) {
  const o = [], g = second === 3 ? note.given3 : second ? note.given2 : note.given;
  g.segs.forEach(([a, b]) => o.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>`));
  g.dots.forEach((p) => o.push(`<circle cx="${p.x}" cy="${p.y}" r="2.5" fill="${INK}"/>`));
  g.names.forEach(([t, p]) => o.push(`<text x="${p.x}" y="${p.y}" text-anchor="middle" dominant-baseline="middle" font-size="19" font-weight="500" fill="${INK}" font-family="GP Sans, sans-serif">${t}</text>`));
  if (second) return o.join("");
  if (!done) {                                                         // 바늘 자리: 번호 있는 ○
    note.steps.forEach((st, i) => { if (st.pin) { const p = st.pin.at; o.push(`<circle cx="${p.x}" cy="${p.y}" r="11" fill="none" stroke="${GREEN}" stroke-width="1.4"/><text x="${p.x}" y="${p.y - 18}" text-anchor="middle" font-size="14" font-weight="700" fill="${GREEN}" font-family="GP Sans, sans-serif">바늘 ${i + 1}</text>`); } });
    return o.join("");
  }
  note.steps.forEach((st) => {
    if (st.arcs) st.arcs.forEach((a, i) => { const pts = st.guide[st.arcs.indexOf(a)]; o.push(`<path d="${pathOf(pts)}" fill="none" stroke="${SOFT}" stroke-width="1"/>`); });
    else if (st.guide) st.guide.forEach((poly) => o.push(`<path d="${pathOf(poly)}" fill="none" stroke="${INK}" stroke-width="${poly.length < 12 ? 1.1 : 1.5}" stroke-linejoin="round"/>`));
    (st.ticks || []).forEach((tk) => { const mx = (tk.a.x + tk.b.x) / 2, my = (tk.a.y + tk.b.y) / 2, L = Math.hypot(tk.b.x - tk.a.x, tk.b.y - tk.a.y), nx = -(tk.b.y - tk.a.y) / L, ny = (tk.b.x - tk.a.x) / L; o.push(`<line x1="${f(mx + nx * 7)}" y1="${f(my + ny * 7)}" x2="${f(mx - nx * 7)}" y2="${f(my - ny * 7)}" stroke="${INK}" stroke-width="1.4"/>`); });
    (st.dots || []).forEach((p) => o.push(`<circle cx="${p.x}" cy="${p.y}" r="2.5" fill="${INK}"/>`));
    (st.names || []).forEach(([t, p]) => o.push(`<text x="${p.x}" y="${p.y}" text-anchor="middle" dominant-baseline="middle" font-size="19" font-weight="500" fill="${INK}" font-family="GP Sans, sans-serif">${t}</text>`));
  });
  return o.join("");
}
const svg = (done, second) => `<svg viewBox="110 14 420 316" role="img" aria-label="${done ? "완성 그림" : "그리는 칸"}">${figure(done, second)}</svg>`;

// ── 쪽 ──
const stepNo = (sid.replace(/\D/g, "") || "");
const kicker = (kind) => `<div class="tb-kicker"><span>GEOMETRY PLUS</span><span>${esc(NAMES[sid] || sid)} · ${kind}</span></div>`;
const title = (kind) => `${kicker(kind)}<header class="tb-title"><span class="tb-no">${esc(stepNo)}</span><h1>${esc(note.title)}</h1><p class="tb-goal"><b>학습 목표</b>${esc(T.goal || "")}</p></header>`;
const who = `<div class="tb-info"><span><b>교과 연결</b>${esc(linkText(key))}</span><span class="tb-who"><span>이름<i></i></span><span>날짜<i></i></span></span></div>`;
const steps = note.steps.map((st, i) => `<li><span class="no">${i + 1}</span><span><span class="hd">${esc((T.heads || [])[i] || "")}</span><span class="tx">${S((T.steps || [])[i] || st.short || st.say)}</span></span></li>`).join("");
const checks = (T.check || note.check || []).map((t) => `<li><i></i><span>${S(t)}</span></li>`).join("");
const know = `<div class="tb-know"><h2>알아 둘 것</h2><ul>${(T.know || []).map((t) => `<li>${S(t)}</li>`).join("")}</ul></div>`;
const foot = (txt, n) => `<div class="tb-foot"><span>${txt}</span><span>${n} / 2</span></div>`;
const p1 = `<section class="tb-page">${title("필기 쪽")}${who}${know}
  <div class="tb-cols">
    <div class="tb-colL">
      <div class="tb-draw"><span class="tb-draw-tag">1 따라 그려요</span>${svg(false)}</div>
      <div class="tb-draw"><span class="tb-draw-tag">2 혼자 해 봐요 <span class="tb-home">집에서 한 번 더</span></span>${svg(false, 2)}</div>
    </div>
    <div class="tb-colR">
      <div><span class="tb-tag">예제</span><ol class="tb-steps">${steps}</ol></div>
      <div class="tb-side tb-why"><h2>왜 그럴까요?</h2><div class="tb-line"></div><div class="tb-line"></div><div class="tb-line"></div></div>
    </div>
  </div>
  ${foot(`영상 · ${esc(note.title)} (3D로 설명)`, 1)}</section>`;
const p2 = `<section class="tb-page">${title("비교해 보기")}
  <p class="tb-lead" style="margin-top:10px">내가 그린 그림과 비교해 봐요. 호의 위치는 조금 달라도 괜찮아요.</p>
  <div class="tb-fill"><div class="tb-row">
    <div class="tb-draw"><span class="tb-draw-tag">완성</span>${svg(true)}</div>
    <div class="tb-keyside"><h2>핵심 정리</h2><ul>${(T.key || []).map((t) => `<li><span>${S(t)}</span></li>`).join("")}</ul>
    <h2>이유 예시</h2><p>${S(T.sample || note.steps[note.steps.length - 1].sample)}</p></div>
  </div>
  <div class="tb-row">
    <div class="tb-draw"><span class="tb-draw-tag">3 비스듬한 선분도 해 봐요</span>${svg(false, 3)}</div>
    <div class="tb-side"><h2>스스로 확인해요</h2><ul class="tb-check">${checks}</ul>
      <h2>생각해 봐요</h2><ul class="tb-check tb-think">${(T.think || note.think || []).map((t) => `<li><b>Q</b><span>${S(t)}</span></li>`).join("")}</ul><div class="tb-line"></div><div class="tb-line"></div></div>
  </div></div>
  ${foot("다 했으면 학습지로 이어서 풀어요.", 2)}</section>`;
$("pages").innerHTML = p1 + p2;
