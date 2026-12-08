// 로그인하지 않았으면 로그인 화면으로 보낸다(화면 쪽 잠금).
(function () {
  var ok = false;
  try { var s = JSON.parse(localStorage.getItem("gp.auth")); ok = !!(s && s.email && s.refresh); } catch (e) { /* 저장이 막힌 브라우저 */ }
  if (ok) return;
  var here = location.pathname.split("/").pop() || "index.html";
  var target = "./login.html?next=" + encodeURIComponent(here + location.search + location.hash);
  if (window.top !== window) window.top.location.replace(target); else location.replace(target);
})();
