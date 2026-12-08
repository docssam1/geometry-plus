// Geometry Plus 첫 화면: 레벨 카드 → 레벨 화면(#L1…) → 단계 화면(#단계 id), 프로그램 소개 장면 네 개
import { STAGES, LEVELS, levelOf, filmHref } from "./course.js?v=20261208j";
import { PROBLEMS } from "./problems.js?v=20261208u";
import { NOTES } from "./note-data.js?v=20261208m";
import { linkText, CURRICULUM_BASIS } from "./curriculum.js?v=20261208d";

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
  return `<a class="stage-card level-card ${l.color}" role="listitem" href="#${l.id}">
    <span class="sc-no">${esc(l.no)} · ${esc(l.name)}</span>
    <span class="sc-name">${esc(l.ko)}</span>
    <span class="sc-tag">${esc(l.tag)}</span>
    <span class="sc-desc">${esc(l.desc)}</span>
    <span class="sc-meta">${l.stages.length}단계 · ${c.n}편 · 권장 ${esc(l.who)}</span>
    <span class="sc-arrow" aria-hidden="true">→</span>
  </a>`;
}).join("");

const stageCard = (s) => {
  const films = s.items.filter((i) => i.film).length, sheets = s.items.filter((_, n) => sheetOf(s, n)).length;
  return `<a class="stage-card ${COLORS[s.id] || "c-slate"}" role="listitem" href="#${s.id}">
    <span class="sc-no">${esc(NAMES[s.id] || s.mark)}</span>
    <span class="sc-name">${esc(s.title)}</span>
    <span class="sc-desc">${esc(s.lead)}</span>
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
  view.innerHTML = `
    <div class="sv-head"><a class="sv-back" href="#">← 레벨 고르기</a>
      <div class="sv-title"><p class="eyebrow">${esc(l.no)} · ${esc(l.name)}</p><h1>${esc(l.ko)}</h1><p class="sv-tag">${esc(l.tag)}</p><p>${esc(l.desc)}</p><span class="sv-need">권장 ${esc(l.who)} · ${l.stages.length}단계 · ${c.n}편 · 영상 ${c.f} · 학습지 ${c.w}</span></div></div>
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
    const note = NOTES[`${s.id}:${n + 1}`] ? `<a class="sv-btn is-sub" href="./textbook.html?k=${encodeURIComponent(`${s.id}:${n + 1}`)}">교재 · 필기 쪽</a>` : "";
    const film = i.film ? `<a class="sv-btn is-main" href="${filmHref(i.film)}">▶ 3D로 설명</a>` : `<span class="sv-btn is-off">▶ 3D로 설명</span>`;
    const sheet = pr ? `<a class="sv-btn is-sub" href="./sheet.html?k=${encodeURIComponent(`${s.id}:${n + 1}`)}">학습지</a>` : `<span class="sv-btn is-off" title="${esc(PROBLEMS[`${s.id}:${n + 1}`]?.note || "")}">학습지 준비 중</span>`;
    return `<li class="sv-item${i.film ? " is-ready" : ""}"><span class="sv-no">${n + 1}</span><div class="sv-body">
      <div class="sv-tags">${tags}</div><h3>${esc(name)}</h3>${rest.length ? `<p>${esc(rest.join(" — "))}</p>` : ""}${i.ask ? `<p>${esc(i.ask)}</p>` : ""}
      <p class="sv-link"><b>교과 연결</b>${esc(linkText(`${s.id}:${n + 1}`))}</p>
      <div class="sv-acts">${film}${note}${sheet}</div></div></li>`;
  }).join("");
  const films = s.items.filter((i) => i.film).length;
  view.innerHTML = `
    <div class="sv-head"><a class="sv-back" href="#${levelOf(s.id)?.id || ""}">← ${esc(levelOf(s.id)?.ko || "레벨")} 단계 고르기</a>
      <div class="sv-title"><p class="eyebrow">${esc(levelOf(s.id)?.no || "")} ${esc(levelOf(s.id)?.ko || "")} · ${esc(NAMES[s.id] || s.mark)}</p><h1>${esc(s.title)}</h1><p>${esc(s.lead)}</p><span class="sv-need">먼저 알아야 할 것 · ${esc(s.need)}</span></div></div>
    <nav class="sv-tabs" aria-label="다른 단계">${STAGES.filter((x) => levelOf(x.id) === levelOf(s.id)).map((x) => `<a href="#${x.id}"${x.id === s.id ? ' aria-current="page"' : ""}>${esc(NAMES[x.id] || x.mark)} ${esc(x.title)}</a>`).join("")}</nav>
    <ol class="sv-list">${items}</ol>
    <p class="sv-count">${s.items.length}편 가운데 ${films}편을 영상으로 볼 수 있어요. 교과 연결은 ${CURRICULUM_BASIS}이에요.</p>`;
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();

// ── 프로그램 소개 장면(그림은 이 화면에서 새로 그린 것) ──
const SCENES = [
  // 1. 3D로 설명: 판 위에 선분이 그려지고 자막
  `<svg viewBox="0 0 560 392"><defs><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2f36"/><stop offset="1" stop-color="#1c1e23"/></linearGradient></defs>
    <rect x="8" y="8" width="544" height="376" rx="20" fill="url(#bd)"/>
    <g stroke="#b8913f" stroke-opacity=".22">${Array.from({ length: 9 }, (_, i) => `<line x1="${40 + i * 60}" y1="24" x2="${20 + i * 64}" y2="368"/>`).join("")}${Array.from({ length: 5 }, (_, i) => `<line x1="20" y1="${60 + i * 70}" x2="540" y2="${56 + i * 72}"/>`).join("")}</g>
    <rect x="26" y="24" width="210" height="50" rx="10" fill="#111" fill-opacity=".8"/><text x="40" y="44" fill="#d6b86f" font-size="11" font-weight="800" letter-spacing="1.2">GEOMETRY PLUS · BASIC</text><text x="40" y="64" fill="#fff" font-size="16" font-weight="700">선의 종류</text>
    <line class="k-draw" pathLength="1" x1="150" y1="180" x2="400" y2="180" stroke="#ffb26b" stroke-width="5" stroke-linecap="round" style="--in:.6s;--t:1.1s"/>
    <g class="k-pop" style="--in:.4s"><circle cx="150" cy="180" r="7" fill="#ffd28a"/></g><g class="k-pop" style="--in:1.6s"><circle cx="400" cy="180" r="7" fill="#ffd28a"/></g>
    <text class="k-in" x="150" y="216" fill="#fff" font-size="20" text-anchor="middle" style="--in:.8s">ㄱ</text><text class="k-in" x="400" y="216" fill="#fff" font-size="20" text-anchor="middle" style="--in:1.8s">ㄴ</text>
    <g class="k-in" style="--in:2.2s"><rect x="360" y="246" width="170" height="54" rx="12" fill="#111" stroke="#d6b86f" stroke-opacity=".6"/><circle cx="384" cy="273" r="12" fill="#d6b86f"/><text x="384" y="278" font-size="13" font-weight="800" text-anchor="middle" fill="#111">2</text><text x="404" y="268" fill="#fff" font-size="14" font-weight="700">선분 ㄱㄴ</text><text x="404" y="288" fill="#d6b86f" font-size="11.5">끝점 2개</text></g>
    <g class="k-in" style="--in:2.6s"><rect x="70" y="316" width="420" height="44" rx="12" fill="#111" fill-opacity=".85"/><text x="280" y="344" fill="#fff" font-size="16" text-anchor="middle">두 점 ㄱ, ㄴ을 곧게 이은 선을 <tspan fill="#ffb26b">선분</tspan>이라고 해요.</text></g>
  </svg>`,
  // 2. 필기하며 정리: 종이 결 + 연필 스케치(원장 2026-12-08 「필기하며 정리하기에는 종이 질감 연필 스케치야」 — 사이언스 랩 연필 그림 pencil-svg.js와 같은 방식: 흑연 선 두 번 · 손 떨림 · 종이 알갱이)
  `<svg viewBox="0 0 560 392"><defs>
      <filter id="pp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .35  0 0 0 0 .33  0 0 0 0 .3  0 0 0 .09 0"/></filter>
      <filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2" xChannelSelector="R" yChannelSelector="G"/></filter>
    </defs>
    <rect x="8" y="8" width="544" height="376" rx="14" fill="#fffdf8"/><rect x="8" y="8" width="544" height="376" rx="14" filter="url(#pp)"/>
    ${Array.from({ length: 9 }, (_, i) => `<line x1="34" y1="${62 + i * 36}" x2="526" y2="${62 + i * 36}" stroke="#c9d6e4" stroke-width=".8" opacity=".55"/>`).join("")}
    <line x1="70" y1="22" x2="70" y2="370" stroke="#e8a4a4" stroke-width=".9" opacity=".6"/>
    <text x="86" y="52" class="pen" font-size="22" fill="#3a3a3a">이제 필기하며 정리해 볼까요?</text>
    <g filter="url(#wob)" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g class="k-pop" style="--in:.3s"><circle cx="150" cy="190" r="4.5" fill="#2f2f2f" stroke="none"/></g><g class="k-pop" style="--in:.4s"><circle cx="300" cy="190" r="4.5" fill="#2f2f2f" stroke="none"/></g>
      <path class="k-draw" pathLength="1" d="M150 190 C 230 189, 340 192, 470 189" stroke="#2f2f2f" stroke-width="2.2" opacity=".85" style="--in:.9s;--t:1.4s"/>
      <path class="k-draw" pathLength="1" d="M151 191.5 C 232 190.5, 342 193, 468 190.5" stroke="#555" stroke-width="1" opacity=".45" style="--in:1s;--t:1.4s"/>
      <path class="k-draw" pathLength="1" d="M454 180 L471 189 L454 199" stroke="#2f2f2f" stroke-width="2.2" style="--in:2.3s;--t:.4s"/>
      <path class="k-draw" pathLength="1" d="M137 185 C 136 175, 160 172, 164 186 C 167 199, 143 205, 137 194 C 134 188, 140 181, 147 180" stroke="#3a3a3a" stroke-width="1.6" style="--in:2.8s;--t:.6s"/>
    </g>
    <text x="150" y="226" font-size="24" text-anchor="middle" fill="#2f2f2f" class="pen">ㄱ</text><text x="300" y="226" font-size="24" text-anchor="middle" fill="#2f2f2f" class="pen">ㄴ</text>
    <g class="k-in" style="--in:3.3s"><text x="96" y="296" font-size="27" fill="#2f2f2f" class="pen">반직선 ㄱㄴ : 출발점 ㄱ, ㄴ 쪽으로 끝없이</text></g>
    <g class="k-in" style="--in:4.1s"><text x="96" y="334" font-size="24" fill="#5a5a5a" class="pen">반직선 ㄴㄱ과는 달라요!</text></g>
  </svg>`,
  // 3. 학습지
  `<svg viewBox="0 0 560 392"><rect x="88" y="14" width="384" height="370" rx="6" fill="#fff" stroke="#e2d9c6"/>
    <text x="110" y="44" fill="#2f6b4a" font-size="9.5" font-weight="800" letter-spacing="1.4">GEOMETRY PLUS</text><line x1="110" y1="52" x2="450" y2="52" stroke="#2f6b4a" stroke-width="1.4"/>
    <text x="110" y="80" fill="#191511" font-size="20" font-weight="700" font-family="serif">삼각형의 개수</text>
    <line x1="110" y1="96" x2="450" y2="96" stroke="#191511" stroke-width="1"/><line x1="110" y1="99" x2="450" y2="99" stroke="#191511" stroke-width="1"/>
    <g class="k-in" style="--in:.3s"><rect x="110" y="110" width="340" height="24" fill="#e9f0e7"/><rect x="110" y="110" width="4" height="24" fill="#2f6b4a"/><text x="122" y="127" font-size="10" font-weight="800" fill="#1e4631">유형 1</text><text x="160" y="127" font-size="12.5" fill="#191511" font-family="serif">크고 작은 삼각형의 전체 개수</text></g>
    ${[0, 1].map((c) => `<g class="k-in" style="--in:${0.7 + c * 0.4}s"><text x="${116 + c * 172}" y="158" font-size="12" font-weight="800" fill="#2f6b4a">0${c + 1}</text><text x="${136 + c * 172}" y="158" font-size="10.5" fill="#191511" font-family="serif">삼각형은 모두 몇 개인가요?</text>
      <g fill="none" stroke="#7a6f5c" stroke-width="1.6"><path d="M${200 + c * 172} 178 L${150 + c * 172} 262 L${250 + c * 172} 262 Z"/><line x1="${200 + c * 172}" y1="178" x2="${184 + c * 172}" y2="262"/><line x1="${200 + c * 172}" y1="178" x2="${216 + c * 172}" y2="262"/>${c ? `<line x1="${200 + c * 172}" y1="178" x2="${200 + c * 172}" y2="262"/>` : ""}</g>
      <text x="${206 + c * 172}" y="292" font-size="10" fill="#7a6f5c">답</text><line x1="${220 + c * 172}" y1="292" x2="${276 + c * 172}" y2="292" stroke="#191511"/></g>`).join("")}
    <text class="k-in hand" x="${232}" y="289" font-size="20" fill="#2f6fe0" style="--in:2s">6개</text>
    <g class="k-pop" style="--in:2.4s"><circle cx="248" cy="282" r="20" fill="none" stroke="#e8503a" stroke-width="2.4"/></g>
    <g class="k-in" style="--in:2.8s"><rect x="110" y="318" width="340" height="24" fill="#e9f0e7"/><rect x="110" y="318" width="4" height="24" fill="#2f6b4a"/><text x="122" y="335" font-size="10" font-weight="800" fill="#1e4631">유형 2</text><text x="160" y="335" font-size="12.5" fill="#191511" font-family="serif">크고 작은 삼각형 세기</text></g>
  </svg>`,
  // 4. 정확한 기호
  `<svg viewBox="0 0 560 392"><rect x="8" y="8" width="544" height="376" rx="20" fill="#fff"/>
    ${[["선분 ㄱㄴ", "seg", "#f39a1e"], ["반직선 ㄱㄴ", "ray", "#2f9e5f"], ["직선 ㄱㄴ", "line", "#2f6fe0"]].map(([name, k, col], i) => {
      const y = 92 + i * 86, x0 = 300, x1 = 352;
      const head = (x, d) => `<path d="M${x - 8 * d} ${y - 42} L${x} ${y - 36} L${x - 8 * d} ${y - 30}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
      return `<g class="k-in" style="--in:${0.3 + i * 0.7}s"><text x="60" y="${y}" font-size="22" font-weight="800" fill="#1a1a1a">${name}</text><text x="236" y="${y}" font-size="15" fill="#8a8a8a">기호</text>
        <line class="k-draw" pathLength="1" x1="${x0}" y1="${y - 36}" x2="${x1}" y2="${y - 36}" stroke="${col}" stroke-width="2.4" stroke-linecap="round" style="--in:${0.6 + i * 0.7}s;--t:.5s"/>${k !== "seg" ? head(x1, 1) : ""}${k === "line" ? head(x0, -1) : ""}
        <text x="${(x0 + x1) / 2}" y="${y}" font-size="26" text-anchor="middle" fill="#1a1a1a">ㄱㄴ</text>
        <text x="400" y="${y}" font-size="16" font-weight="700" fill="${k === "ray" ? "#e8503a" : "#16734b"}">${k === "ray" ? "ㄴㄱ과 달라요" : "= ㄴㄱ"}</text></g>`;
    }).join("")}
    <g class="k-in" style="--in:2.6s"><line x1="60" y1="300" x2="500" y2="300" stroke="#ececec"/>
      <text x="60" y="350" font-size="22" font-weight="800" fill="#1a1a1a">분수</text>
      <text x="200" y="350" font-size="26" fill="#bbb" text-decoration="line-through">3/4</text>
      <text x="270" y="350" font-size="22" fill="#8a8a8a">→</text>
      <text x="330" y="333" font-size="22" text-anchor="middle" fill="#1a1a1a">3</text><line x1="316" y1="341" x2="344" y2="341" stroke="#1a1a1a" stroke-width="2"/><text x="330" y="366" font-size="22" text-anchor="middle" fill="#1a1a1a">4</text></g>
  </svg>`
];
const tabs = [...document.querySelectorAll(".pi-tab")], stage = $("piStage"), pi = $("programIntro"), pause = $("piPause");
let cur = 0, timer = null;
function go(i) {
  cur = (i + SCENES.length) % SCENES.length;
  tabs.forEach((t, j) => { t.classList.toggle("is-on", j === cur); t.toggleAttribute("aria-current", j === cur); });
  stage.innerHTML = SCENES[cur];
  const prog = tabs[cur].querySelector(".pi-prog"); prog.style.animation = "none"; void prog.offsetWidth; prog.style.animation = "";
}
function arm() { clearTimeout(timer); if (pi.classList.contains("is-paused") || matchMedia("(prefers-reduced-motion: reduce)").matches) return; timer = setTimeout(() => { go(cur + 1); arm(); }, 7000); }
tabs.forEach((t) => t.addEventListener("click", () => { go(Number(t.dataset.i)); arm(); }));
pause.addEventListener("click", () => {
  const on = pause.getAttribute("aria-pressed") !== "true";
  pause.setAttribute("aria-pressed", String(on)); pause.setAttribute("aria-label", on ? "다시 재생" : "멈추기");
  pi.classList.toggle("is-paused", on); if (on) clearTimeout(timer); else arm();
});
go(0); arm();

// 「이어서 하기」 큰 단추 — 한 번 누르면 영상 → 교재 → 학습지가 차례로 이어진다
(() => {
  let p = {}; try { p = JSON.parse(localStorage.getItem("gp.progress.v1")) || {}; } catch { /* 저장이 막힌 브라우저 */ }
  const all = STAGES.flatMap((s) => s.items.map((i, n) => ({ key: `${s.id}:${n + 1}`, name: i.title.split(" — ")[0] })));
  const cur = all.find((e) => e.key === p.key), done = Object.keys(p.done || {}).length;
  $("startMain").textContent = cur ? "이어서 하기" : "시작하기";
  $("startSub").textContent = cur ? `${cur.name} · ${done}편 마쳤어요` : "점·선·면부터 차근차근";
  $("startBtn").href = cur ? `./learn.html#${encodeURIComponent(p.key)}/${p.step || "film"}` : "./learn.html";
})();
