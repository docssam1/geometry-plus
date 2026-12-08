// 필기하며 정리 — 따라 그리고, 이유를 손으로 쓴다. 연필 하나(흑연색), 선은 두 번 겹쳐 긋고 손 떨림을 준다.
import { NOTES } from "./note-data.js?v=20261208b";
const W = 640, H = 480, S = 2;                       // 종이 크기와 화면 배율
const $ = (id) => document.getElementById(id);
const key = new URLSearchParams(location.search).get("k") || "s2:7", note = NOTES[key];
if (!note) { document.body.innerHTML = '<p style="padding:60px 16px;text-align:center;font:600 16px sans-serif">이 편의 필기 화면은 아직 준비 중이에요.</p>'; throw new Error("no note"); }
const stageId = key.split(":")[0];
$("back").href = `./index.html#${stageId}`; $("ttl").textContent = note.title;
const guideC = $("guide"), inkC = $("ink"), gctx = guideC.getContext("2d"), ictx = inkC.getContext("2d");
const GRAPH = "#3d3a36";

// 같은 획은 다시 그려도 같은 떨림이 나오게 씨앗을 쓴다
const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
function wobble(pts, seed, amp) {
  const r = rng(seed), out = [];
  pts.forEach((p) => out.push({ x: p.x + (r() - .5) * amp, y: p.y + (r() - .5) * amp, p: p.p ?? .5 }));
  return out;
}
function trace(ctx, pts) {
  ctx.beginPath(); ctx.moveTo(pts[0].x * S, pts[0].y * S);
  for (let i = 1; i < pts.length - 1; i += 1) { const m = { x: (pts[i].x + pts[i + 1].x) / 2, y: (pts[i].y + pts[i + 1].y) / 2 }; ctx.quadraticCurveTo(pts[i].x * S, pts[i].y * S, m.x * S, m.y * S); }
  const l = pts[pts.length - 1]; ctx.lineTo(l.x * S, l.y * S); ctx.stroke();
}
function pencil(ctx, pts, seed, scale = 1, alpha = 1) {
  if (!pts.length) return;
  if (pts.length === 1) pts = [pts[0], { ...pts[0], x: pts[0].x + .01 }];
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = GRAPH;
  const avgP = pts.reduce((a, p) => a + (p.p ?? .5), 0) / pts.length;
  ctx.globalAlpha = .72 * alpha; ctx.lineWidth = (2.2 + 1.6 * avgP) * S * scale; trace(ctx, wobble(pts, seed, .5));
  ctx.globalAlpha = .34 * alpha; ctx.lineWidth = 1.5 * S * scale; trace(ctx, wobble(pts, seed + 7, 1.4));
  ctx.restore();
}
const dots = (ctx, list, alpha = 1) => { ctx.save(); ctx.fillStyle = GRAPH; ctx.globalAlpha = alpha; list.forEach((p) => { ctx.beginPath(); ctx.arc(p.x * S, p.y * S, 4.2 * S, 0, 7); ctx.fill(); }); ctx.restore(); };
const names = (ctx, list, alpha = 1) => { ctx.save(); ctx.fillStyle = GRAPH; ctx.globalAlpha = alpha; ctx.font = `600 ${22 * S}px Pretendard, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; list.forEach(([t, p]) => ctx.fillText(t, p.x * S, p.y * S)); ctx.restore(); };

let step = 0, strokes = [[]], pen = false, tool = "pen", peeked = false, warned = false;
const total = note.steps.length;

function drawGuide() {
  gctx.clearRect(0, 0, guideC.width, guideC.height);
  note.given.segs.forEach(([a, b], i) => pencil(gctx, [a, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, b].map((p) => ({ ...p, p: .8 })), 11 + i, 1.1));
  dots(gctx, note.given.dots); names(gctx, note.given.names);
  const st = note.steps[step];
  // 이전 단계에서 새로 생긴 점·이름도 보인다
  note.steps.slice(0, step + 1).forEach((s) => { if (s.dots) dots(gctx, s.dots, step > note.steps.indexOf(s) ? 1 : .55); if (s.names) names(gctx, s.names, step > note.steps.indexOf(s) ? 1 : .55); });
  if (st.guide) st.guide.forEach((poly, i) => {
    gctx.save(); gctx.setLineDash([2 * S, 7 * S]); gctx.lineCap = "round"; gctx.strokeStyle = GRAPH; gctx.globalAlpha = .42; gctx.lineWidth = 2.2 * S; trace(gctx, wobble(poly, 40 + i, .6)); gctx.restore();
  });
  if (st.write && peeked) {
    gctx.save(); gctx.fillStyle = GRAPH; gctx.globalAlpha = .38; gctx.font = `${26 * S}px "GP Pen", cursive`; gctx.textBaseline = "top";
    const words = st.sample.split(" "); let line = "", y = H * .75; const x = W * .11, maxW = W * .84;
    words.forEach((w) => { const t = line ? `${line} ${w}` : w; if (gctx.measureText(t).width > maxW * S && line) { gctx.fillText(line, x * S, y * S); line = w; y += 34; } else line = t; });
    gctx.fillText(line, x * S, y * S); gctx.restore();
  }
}
function redraw() {
  ictx.clearRect(0, 0, inkC.width, inkC.height);
  strokes.forEach((list, si) => list.forEach((s, i) => {
    if (s.erase) { ictx.save(); ictx.globalCompositeOperation = "destination-out"; ictx.lineCap = "round"; ictx.lineJoin = "round"; ictx.lineWidth = 20 * S; trace(ictx, s.pts.length > 1 ? s.pts : [s.pts[0], { ...s.pts[0], x: s.pts[0].x + .01 }]); ictx.restore(); }
    else pencil(ictx, s.pts, 1000 * si + i * 13 + 3);
  }));
}
// 점선을 얼마나 따라 그렸는지(점선 위 점마다 가까운 연필 점이 있는지)
function coverage() {
  const st = note.steps[step]; if (!st.guide || !st.guide.length) return 1;
  const mine = (strokes[step] || []).filter((s) => !s.erase).flatMap((s) => s.pts);
  const all = st.guide.flat(); if (!mine.length) return 0;
  let hit = 0; all.forEach((g) => { if (mine.some((m) => Math.hypot(m.x - g.x, m.y - g.y) < 16)) hit += 1; });
  return hit / all.length;
}
function show() {
  const st = note.steps[step]; warned = false; peeked = false;
  $("say").textContent = st.say; $("hint").textContent = st.hint || ""; $("fb").textContent = "";
  $("count").textContent = `${step + 1} / ${total}`;
  $("lines").hidden = !st.write; $("peek").hidden = !st.write; $("peek").textContent = "예시 보기";
  $("prev").disabled = step === 0; $("next").textContent = step === total - 1 ? "다 했어요" : "다음 ›";
  drawGuide(); redraw();
}
function say(t) { $("fb").textContent = t; }

// ── 그리기 ──
let cur = null;
const pos = (e) => { const r = inkC.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H, p: e.pressure > 0 ? e.pressure : .5 }; };
inkC.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "pen") pen = true;
  if (e.pointerType === "touch" && pen) return;       // 펜을 쓰는 중에 손바닥은 무시
  inkC.setPointerCapture(e.pointerId); e.preventDefault();
  cur = { erase: tool === "eraser", pts: [pos(e)] }; strokes[step].push(cur); live();
});
inkC.addEventListener("pointermove", (e) => { if (!cur || e.pointerType === "touch" && pen) return; const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; (ev.length ? ev : [e]).forEach((x) => cur.pts.push(pos(x))); live(); });
function end() {
  if (!cur) return; cur = null; redraw();
  const st = note.steps[step];
  if (st.guide && st.guide.length && st.need) { const c = coverage(); say(c >= st.need ? ["잘 따라 그렸어요!", "좋아요, 선이 곧아요.", "점선을 잘 따라갔어요."][step % 3] : "점선을 조금 더 따라가 볼까요?"); }
}
inkC.addEventListener("pointerup", end); inkC.addEventListener("pointercancel", end);
function live() { if (!cur) return; if (cur.erase) { redraw(); return; } redraw(); }

// ── 단추 ──
const setTool = (t) => { tool = t; $("tPen").classList.toggle("is-on", t === "pen"); $("tEraser").classList.toggle("is-on", t === "eraser"); };
$("tPen").onclick = () => setTool("pen"); $("tEraser").onclick = () => setTool("eraser");
$("tUndo").onclick = () => { strokes[step].pop(); redraw(); say(""); };
$("tClear").onclick = () => { strokes[step] = []; redraw(); say(""); };
$("peek").onclick = () => { peeked = !peeked; $("peek").textContent = peeked ? "예시 감추기" : "예시 보기"; drawGuide(); };
$("prev").onclick = () => { if (step > 0) { step -= 1; show(); } };
$("next").onclick = () => {
  const st = note.steps[step];
  if (st.need && coverage() < st.need && !warned) { warned = true; say("점선을 먼저 따라 그려 봐요. 그래도 넘어가려면 한 번 더 눌러요."); return; }
  if (st.write && !(strokes[step] || []).some((s) => !s.erase) && !warned) { warned = true; say("한 줄 써 보고 넘어가요. 그래도 넘어가려면 한 번 더 눌러요."); return; }
  if (step < total - 1) { step += 1; strokes[step] = strokes[step] || []; show(); return; }
  say(`다 했어요! ${note.done}`); $("next").textContent = "처음으로"; $("next").onclick = () => { location.href = $("back").href; };
};
document.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") $("next").click(); else if (e.key === "ArrowLeft") $("prev").click(); else if ((e.ctrlKey || e.metaKey) && e.key === "z") $("tUndo").click(); });
for (let i = 0; i < total; i += 1) strokes[i] = [];
(document.fonts?.ready || Promise.resolve()).then(show); show();
