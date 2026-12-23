// 이어서 공부 — 편마다 영상 → 교재 쪽 → 학습지가 한 화면에서 차례로 이어진다(원장 2026-12-08).
import { STAGES, filmHref } from "./course.js?v=20261209m";
import { PROBLEMS } from "./problems.js?v=20261209p";
import { NOTES } from "./note-data.js?v=20261209r";
import { EXTRA } from "./note-extra.js?v=20261209r";
const $ = (id) => document.getElementById(id);
const NAMES = { basic1: "BASIC 1", count: "COUNT", basic2: "BASIC 2", s1: "STEP 1", s2: "STEP 2", s3: "STEP 3", s4: "STEP 4", s5: "STEP 5", s6: "STEP 6" };
const LS = "gp.progress.v1";
const AUTO_KEY = "gp.autoMode.v1";
const BOARD_BASE = "https://lete-on.gfieldacademy.net/fields-classic/question-bank/";
const load = () => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch { return {}; } };
const save = (p) => { try { localStorage.setItem(LS, JSON.stringify(p)); } catch { /* 저장이 막힌 브라우저 */ } };
const readAutoMode = () => { try { return localStorage.getItem(AUTO_KEY) !== "false"; } catch { return true; } };
let autoMode = readAutoMode();
const updateAutoButton = () => {
  const button = $("lnAuto");
  button.setAttribute("aria-pressed", String(autoMode));
  button.textContent = autoMode ? "오토 모드 켬" : "오토 모드 끔";
  button.title = autoMode ? "영상이 끝나면 다음 순서로 자동 이동합니다." : "영상이 끝나도 자동으로 이동하지 않습니다.";
};

// 모든 편을 한 줄로
const LIST = STAGES.flatMap((s) => s.items.map((item, n) => {
  const key = `${s.id}:${n + 1}`, pr = PROBLEMS[key];
  const steps = [];
  // 3D는 눈으로 보는 것, 공부는 판서(개념 강의)와 필기(원장 2026-12-09 「3d는 학습보다는 눈으로 보는거고 실제는 판서 필기가 학습」)
  // 영상이 여럿인 편(점·선·면과 선의 종류)은 3D 보기 → 판서를 영상마다 차례로
  const films = item.films || (item.film ? [item.film] : []), many = films.length > 1, mark = (k) => (many ? ` ${"①②③④⑤"[k]}` : "");
  films.forEach((f, k) => {
    const [b, id] = f.split("/"), sfx = k ? String(k) : "";
    steps.push({ id: `film${sfx}`, label: `3D 보기${mark(k)}`, src: filmHref(f) });
    steps.push({ id: `board${sfx}`, label: `판서${mark(k)}`, src: `${BOARD_BASE}proof.html?book=${b}&id=${id}&embed=1` });
  });
  if (NOTES[key] || EXTRA[key]?.conceptOnly) steps.push({ id: "note", label: EXTRA[key]?.conceptOnly ? "개념 노트" : "필기", src: `./textbook.html?k=${encodeURIComponent(key)}&embed=1` });
  if (pr && pr.types.length) steps.push({ id: "sheet", label: "학습지", src: `./sheet.html?k=${encodeURIComponent(key)}&embed=1` });
  return { key, stage: s, item, steps, name: item.title.split(" — ")[0] };
})).filter((e) => e.steps.length);

let at = 0, st = 0;
const parse = () => {
  const [k, s] = decodeURIComponent(location.hash.slice(1)).split("/");
  let i = LIST.findIndex((e) => e.key === k);
  if (i < 0) { const p = load(); i = Math.max(0, LIST.findIndex((e) => e.key === p.key)); st = Math.max(0, LIST[i].steps.findIndex((x) => x.id === p.step)); }
  else st = Math.max(0, LIST[i].steps.findIndex((x) => x.id === s));
  at = i;
};
function show() {
  const e = LIST[at], step = e.steps[st], p = load();
  $("lnExit").href = `./index.html#${encodeURIComponent(e.stage.id)}`;
  $("lnWhere").textContent = `${NAMES[e.stage.id] || e.stage.mark} · ${at + 1} / ${LIST.length}`;
  $("lnName").textContent = e.name;
  $("lnSteps").innerHTML = e.steps.map((x, i) => `<li class="${i === st ? "is-on" : i < st ? "is-done" : ""}"><button type="button" data-step="${i}"${i === st ? ' aria-current="step"' : ""}>${i < st ? "✓ " : ""}${x.label}</button></li>`).join("");
  { const ol = $("lnSteps"), on = ol.querySelector(".is-on"); if (on) ol.scrollLeft = on.offsetLeft - (ol.clientWidth - on.offsetWidth) / 2; }   // 휴대폰: 순서 줄이 넘치면 지금 걸음이 보이게
  $("lnBar").style.width = `${Math.round(((at + (st + 1) / e.steps.length) / LIST.length) * 100)}%`;
  const lastStep = st === e.steps.length - 1, nextE = LIST[at + 1];
  $("lnNext").textContent = !lastStep ? `다음 · ${e.steps[st + 1].label}` : nextE ? `다음 편 · ${nextE.name}` : "끝까지 왔어요";
  $("lnPrev").disabled = at === 0 && st === 0;
  const fr = $("lnFrame"); if (fr.dataset.src !== step.src) { fr.dataset.src = step.src; fr.src = step.src; }
  document.title = `${e.name} · Geometry Plus`;
  save({ ...p, key: e.key, step: step.id });
  history.replaceState(null, "", `#${encodeURIComponent(e.key)}/${step.id}`);
}
function toast(t) { const el = $("lnToast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 2600); }
$("lnNext").onclick = () => {
  const e = LIST[at];
  if (st < e.steps.length - 1) st += 1;
  else {
    const p = load(); p.done = { ...(p.done || {}), [e.key]: 1 }; save(p);
    const nxt = LIST[at + 1];
    if (!nxt) { toast("여기까지 모두 마쳤어요. 정말 잘했어요!"); return; }
    if (nxt.stage.id !== e.stage.id) toast(`${e.stage.title} 단계를 마쳤어요`);
    at += 1; st = 0;
  }
  show();
};
$("lnPrev").onclick = () => { if (st > 0) st -= 1; else if (at > 0) { at -= 1; st = LIST[at].steps.length - 1; } show(); };
$("lnAuto").onclick = () => {
  autoMode = !autoMode;
  try { localStorage.setItem(AUTO_KEY, String(autoMode)); } catch { /* 저장이 막힌 브라우저 */ }
  updateAutoButton();
};
updateAutoButton();
addEventListener("keydown", (ev) => { if (ev.target.closest("input,textarea")) return; if (ev.key === "ArrowRight") $("lnNext").click(); if (ev.key === "ArrowLeft") $("lnPrev").click(); });
// 영상이 끝나면 저절로 다음 걸음으로 넘어간다(영상 쪽이 끝을 알려 준다)
addEventListener("message", (ev) => {
  const d = ev.data; if (!autoMode || !d || d.type !== "concept-film" || d.event !== "done") return;
  if (!LIST[at].steps[st].id.startsWith("film") || st >= LIST[at].steps.length - 1) return;
  const from = `${at}:${st}`; toast("다음으로 넘어가요");
  setTimeout(() => { if (autoMode && `${at}:${st}` === from) $("lnNext").click(); }, 1400);
});
$("lnSteps").addEventListener("click", (ev) => {
  const btn = ev.target.closest("button[data-step]");
  if (!btn) return;
  const nextStep = Number(btn.dataset.step);
  if (!Number.isInteger(nextStep) || nextStep < 0 || nextStep >= LIST[at].steps.length || nextStep === st) return;
  st = nextStep; show();
});
parse(); show();
