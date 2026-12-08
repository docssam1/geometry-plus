/* 첫 접속 때만: 지필드 로고가 나왔다 사라지고 Geometry Plus 가 나타난 뒤 화면이 열린다(HS Advisor와 같은 방식). 누르면 건너뜀. */
(function () {
  'use strict';
  const el = document.getElementById('splash'); if (!el) return;
  const done = () => { el.remove(); document.body.classList.remove('is-splashing'); };
  let seen = false; try { seen = sessionStorage.getItem('gpSplash') === '1'; } catch (e) { /* 저장소 막힘 */ }
  const force = /[?&]splash=1/.test(location.search);
  if (!force && (seen || matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash)) { done(); return; }
  try { sessionStorage.setItem('gpSplash', '1'); } catch (e) { /* 무시 */ }
  document.body.classList.add('is-splashing');
  // 글자마다 통통 튀게: Geometry · Plus 를 글자 조각으로 나눈다
  const word = el.querySelector('.sp-word');
  if (word) {
    let i = 0;
    const part = (t, cls) => '<span class="sp-w ' + cls + '">' + [...t].map((c) => '<span class="sp-l" style="--i:' + (i++) + '">' + c + '</span>').join('') + '</span>';
    word.setAttribute('aria-label', 'Geometry Plus');
    word.innerHTML = part('Geometry', 'sp-g') + part('Plus', 'sp-plus');
  }
  // 로고가 사라지기 전 별빛이 반짝인다
  const logo = el.querySelector('.sp-logo');
  if (logo) [[16, 24, 15, '.7s'], [82, 30, 11, '.95s'], [64, 82, 13, '1.15s'], [34, 76, 9, '.85s'], [50, 10, 10, '1.3s']].forEach(([x, y, sz, d]) => {
    const st = document.createElement('i'); st.className = 'sp-star';
    st.style.cssText = '--x:' + x + '%;--y:' + y + '%;--s:' + sz + 'px;--d:' + d; logo.appendChild(st);
  });
  el.addEventListener('click', done);
  el.addEventListener('animationend', (e) => { if (e.animationName === 'sp-out') done(); });
  setTimeout(done, 7000);   // 애니메이션이 막혀도 반드시 열기
})();
