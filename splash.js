/* 첫 접속 때만: 지필드 로고가 나왔다 사라지고 Geometry Plus 가 나타난 뒤 화면이 열린다(HS Advisor와 같은 방식). 누르면 건너뜀. */
(function () {
  'use strict';
  const el = document.getElementById('splash'); if (!el) return;
  const done = () => { el.remove(); document.body.classList.remove('is-splashing'); };
  let seen = false; try { seen = sessionStorage.getItem('gpSplash') === '1'; } catch (e) { /* 저장소 막힘 */ }
  if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash) { done(); return; }
  try { sessionStorage.setItem('gpSplash', '1'); } catch (e) { /* 무시 */ }
  document.body.classList.add('is-splashing');
  el.addEventListener('click', done);
  el.addEventListener('animationend', (e) => { if (e.animationName === 'sp-out') done(); });
  setTimeout(done, 6000);   // 애니메이션이 막혀도 반드시 열기
})();
