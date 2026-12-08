import { current, sendCode, verifyCode } from "./auth.js?v=1";
const $ = (id) => document.getElementById(id);
const next = new URLSearchParams(location.search).get("next") || "index.html";
const go = () => location.replace(/^[\w./?=&%#:-]+$/.test(next) && !/^https?:|^\/\//.test(next) ? `./${next.replace(/^\.\//, "")}` : "./index.html");
if (current()) go();
const ok = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
$("why").onclick = () => { $("whyText").hidden = !$("whyText").hidden; };
$("f1").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("email").value.trim().toLowerCase();
  if (!ok(email)) { $("msg").textContent = "이메일 주소를 확인해 주세요."; return; }
  if (!$("agree").checked) { $("msg").textContent = "개인정보 수집·이용에 동의해 주세요."; return; }
  $("send").disabled = true; $("msg").textContent = "인증번호를 보내고 있어요…";
  try { await sendCode(email); $("f1").hidden = true; $("f2").hidden = false; $("otp").focus(); $("msg").style.color = "#1b3a78"; $("msg").textContent = `${email}로 인증번호를 보냈어요. 메일이 안 보이면 스팸함도 봐 주세요.`; }
  catch (err) { $("msg").style.color = "#c2452d"; $("msg").textContent = err.status === 429 ? "인증번호를 여러 번 보냈어요. 1분쯤 뒤에 다시 해 주세요." : "인증번호를 보내지 못했어요. 이메일을 확인하고 다시 해 주세요."; }
  finally { $("send").disabled = false; }
});
$("f2").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("email").value.trim().toLowerCase(), token = $("otp").value.replace(/\s+/g, "");
  if (!/^\d{6,10}$/.test(token)) { $("msg").style.color = "#c2452d"; $("msg").textContent = "메일로 받은 숫자를 넣어 주세요."; return; }
  $("verify").disabled = true; $("msg").style.color = "#1b3a78"; $("msg").textContent = "확인하고 있어요…";
  try { await verifyCode(email, token); go(); }
  catch { $("msg").style.color = "#c2452d"; $("msg").textContent = "인증번호가 맞지 않거나 시간이 지났어요. 다시 받아 주세요."; }
  finally { $("verify").disabled = false; }
});
$("again").onclick = () => { $("f2").hidden = true; $("f1").hidden = false; $("otp").value = ""; $("msg").textContent = ""; };
