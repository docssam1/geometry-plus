// Geometry Plus 첫 화면: 레벨 카드 → 레벨 화면(#L1…) → 단계 화면(#단계 id), 프로그램 소개 장면 네 개
import { STAGES, LEVELS, levelOf, filmHref } from "./course.js?v=20261209m";
import { PROBLEMS } from "./problems.js?v=20261209p";
import { NOTES } from "./note-data.js?v=20261209q";
import { EXTRA } from "./note-extra.js?v=20261209q";
import { linkText, CURRICULUM_BASIS } from "./curriculum.js?v=20261209i";

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const $ = (id) => document.getElementById(id);
const COLORS = { basic1: "c-orange", count: "c-pink", basic2: "c-blue", s1: "c-violet", s2: "c-teal", s3: "c-green", s4: "c-amber", s5: "c-indigo", s6: "c-slate" };
const NAMES = { basic1: "BASIC 1", count: "COUNT", basic2: "BASIC 2", s1: "STEP 1", s2: "STEP 2", s3: "STEP 3", s4: "STEP 4", s5: "STEP 5", s6: "STEP 6" };
const sheetOf = (stage, n) => { const pr = PROBLEMS[`${stage.id}:${n + 1}`]; return pr && pr.types.length ? pr : null; };

const total = STAGES.reduce((a, s) => a + s.items.length, 0), ready = STAGES.reduce((a, s) => a + s.items.filter((i) => i.film).length, 0);
$("tally").textContent = `${LEVELS.length}레벨 · ${STAGES.length}단계 · ${total}편`;
const stageById = (id) => STAGES.find((x) => x.id === id);
const countOf = (ids) => ids.map(stageById).reduce((a, s) => ({ n: a.n + s.items.length, f: a.f + s.items.filter((i) => i.film).length, w: a.w + s.items.filter((_, k) => sheetOf(s, k)).length }), { n: 0, f: 0, w: 0 });

// 첫 화면: 레벨 네 장
$("stages").innerHTML = LEVELS.map((l) => {
  const c = countOf(l.stages);
  const meta = l.summary || `${l.stages.length}단계 · ${c.n}편 · 권장 ${l.who}`;
  return `<a class="stage-card level-card ${l.color}" role="listitem" href="#${l.id}">
    <span class="sc-no">${esc(l.no)} · ${esc(l.name)}</span>
    <span class="sc-name">${esc(l.ko)}</span>
    <span class="sc-tag">${esc(l.tag)}</span>
    <span class="sc-desc">${esc(l.desc)}</span>
    <span class="sc-meta">${esc(meta)}</span>
    <span class="sc-arrow" aria-hidden="true">→</span>
  </a>`;
}).join("");

const stageCard = (s) => {
  const films = s.items.filter((i) => i.film).length, sheets = s.items.filter((_, n) => sheetOf(s, n)).length;
  return `<a class="stage-card stage-card-display ${COLORS[s.id] || "c-slate"}" role="listitem" href="#${s.id}">
    <span class="sc-no">${esc(NAMES[s.id] || s.mark)}</span>
    <span class="sc-name">${esc(s.title)}</span>
    <span class="sc-meta">${s.items.length}편 · 영상 ${films} · 학습지 ${sheets}</span>
    <span class="sc-arrow" aria-hidden="true">→</span>
  </a>`;
};
const levelTabs = (cur) => `<nav class="sv-tabs" aria-label="레벨">${LEVELS.map((x) => `<a href="#${x.id}"${x.id === cur ? ' aria-current="page"' : ""}>${esc(x.no)} ${esc(x.ko)}</a>`).join("")}</nav>`;

// 레벨 화면: 그 레벨의 단계 카드
function showLevel(l) {
  $("home").hidden = true; const view = $("stageView"); view.hidden = false;
  document.title = `${l.ko} · Geometry Plus`;
  const c = countOf(l.stages);
  const overview = l.summary || `권장 ${l.who} · ${l.stages.length}단계 · ${c.n}편 · 영상 ${c.f} · 학습지 ${c.w}`;
  view.innerHTML = `
    <div class="sv-head"><a class="sv-back" href="#">← 레벨 고르기</a>
      <div class="sv-title"><p class="eyebrow">${esc(l.no)} · ${esc(l.name)}</p><h1>${esc(l.ko)}</h1><p class="sv-tag">${esc(l.tag)}</p><p>${esc(l.desc)}</p><span class="sv-need">${esc(overview)}</span></div></div>
    ${levelTabs(l.id)}
    <div class="stage-grid level-stages" role="list" aria-label="단계 선택">${l.stages.map((id) => stageCard(stageById(id))).join("")}</div>`;
  scrollTo(0, 0);
}
function route() {
  const h = location.hash.slice(1), lv = LEVELS.find((l) => l.id === h);
  if (lv) showLevel(lv); else showStage(h);
}

// ── 단계 화면 ──
function showStage(id) {
  const s = STAGES.find((x) => x.id === id);
  const home = $("home"), view = $("stageView");
  if (!s) { home.hidden = false; view.hidden = true; document.title = "Geometry Plus · 지필드 기하 학습"; return; }
  home.hidden = true; view.hidden = false;
  document.title = `${s.title} · Geometry Plus`;
  const items = s.items.map((i, n) => {
    const [name, ...rest] = i.title.split(" — "), pr = sheetOf(s, n);
    const tags = `<i>${esc(i.level)}</i>${i.build ? `<i class="is-build">작도</i>` : ""}${i.film ? "" : `<i class="is-soon">영상 준비 중</i>`}`;
    const note = (NOTES[`${s.id}:${n + 1}`] || EXTRA[`${s.id}:${n + 1}`]?.conceptOnly) ? `<a class="sv-btn is-sub" href="./textbook.html?k=${encodeURIComponent(`${s.id}:${n + 1}`)}">${s.id === "s6" && EXTRA[`s6:${n + 1}`]?.conceptOnly ? "개념 노트" : "필기 교재"}</a>` : "";
    const film = `<a class="sv-btn is-main" href="./learn.html#${encodeURIComponent(`${s.id}:${n + 1}`)}/${i.film ? "film" : "note"}">▶ 시작하기</a>`;   // 3D 보기 → 판서 → 필기 → 학습지가 한 화면에서 이어진다
    const sheet = pr ? `<a class="sv-btn is-sub" href="./sheet.html?k=${encodeURIComponent(`${s.id}:${n + 1}`)}">학습지</a>` : PROBLEMS[`${s.id}:${n + 1}`]?.none ? "" : `<span class="sv-btn is-off" title="${esc(PROBLEMS[`${s.id}:${n + 1}`]?.note || "")}">학습지 준비 중</span>`;
    return `<li class="sv-item${i.film ? " is-ready" : ""}"><span class="sv-no">${n + 1}</span><div class="sv-body">
      <div class="sv-tags">${tags}</div><h3>${esc(name)}</h3>${rest.length ? `<p>${esc(rest.join(" — "))}</p>` : ""}${i.ask ? `<p>${esc(i.ask)}</p>` : ""}
      <p class="sv-link"><b>교과 연결</b>${esc(linkText(`${s.id}:${n + 1}`))}</p>
      <div class="sv-acts">${film}${note}${sheet}</div></div></li>`;
  }).join("");
  const films = s.items.filter((i) => i.film).length;
  view.innerHTML = `
    <div class="sv-head"><a class="sv-back" href="#${levelOf(s.id)?.id || ""}">← ${esc(levelOf(s.id)?.ko || "레벨")} 단계 고르기</a>
      <div class="sv-title"><p class="eyebrow">${esc(levelOf(s.id)?.no || "")} ${esc(levelOf(s.id)?.ko || "")} · ${esc(NAMES[s.id] || s.mark)}</p><h1>${esc(s.title)}</h1>${s.lead ? `<p>${esc(s.lead)}</p>` : ""}<span class="sv-need">먼저 알아야 할 것 · ${esc(s.need)}</span></div></div>
    <nav class="sv-tabs" aria-label="다른 단계">${STAGES.filter((x) => levelOf(x.id) === levelOf(s.id)).map((x) => `<a href="#${x.id}"${x.id === s.id ? ' aria-current="page"' : ""}>${esc(NAMES[x.id] || x.mark)} ${esc(x.title)}</a>`).join("")}</nav>
    ${s.id === "s6" ? `<div class="sv-acts"><a class="sv-btn is-sub" href="./pdf/s6-circle-book.pdf" download>원 단원 교재 모음 PDF</a></div>` : ""}
    <ol class="sv-list">${items}</ol>`;
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();

// 「이어서 하기」 큰 단추 — 한 번 누르면 영상 → 교재 → 학습지가 차례로 이어진다
(() => {
  let p = {}; try { p = JSON.parse(localStorage.getItem("gp.progress.v1")) || {}; } catch { /* 저장이 막힌 브라우저 */ }
  const all = STAGES.flatMap((s) => s.items.map((i, n) => ({ key: `${s.id}:${n + 1}`, name: i.title.split(" — ")[0] })));
  const cur = all.find((e) => e.key === p.key), done = Object.keys(p.done || {}).length;
  $("startMain").textContent = cur ? "이어서 하기" : "시작하기";
  $("startSub").textContent = cur ? `${cur.name} · ${done}편 마쳤어요` : "";
  $("startBtn").href = cur ? `./learn.html#${encodeURIComponent(p.key)}/${p.step || "film"}` : "./learn.html";
})();
