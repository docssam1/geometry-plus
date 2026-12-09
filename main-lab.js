(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const board = byId('board'), triangles = byId('triangle-board'), home = byId('home');
  if (!board || !triangles || !home) return;
  const toggle = byId('lab-play'), sceneButtons = [...document.querySelectorAll('[data-lab-scene]')];
  const previews = [...document.querySelectorAll('.flow .fl-svg')];
  const inView = new Set();
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const arcs = [...byId('circles').children], circles = byId('circles'), line = byId('axis');
  const bisector = byId('bis'), square = byId('right'), spot = byId('spot');
  const dot = byId('dot'), halo = byId('halo'), pname = byId('pname'), legs = byId('legs');
  const caption = byId('caption'), hint = byId('hint');
  const CIRCLE_MS = 6350, TRIANGLE_MS = 4300, TRIANGLE_FROM = 4.19;
  let chosen = -1, elapsed = 0, last = null, frame = 0, userPaused = false, heroVisible = true;
  const clamp = x => Math.max(0, Math.min(1, x));
  const ease = x => (1 - Math.cos(Math.PI * clamp(x))) / 2;
  const text = (el, val) => { if (el.textContent !== val) el.textContent = val; };
  arcs.forEach(el => { el.style.strokeDasharray = '1'; });
  line.style.strokeDasharray = '1';
  function drawCircle(t) {
    const a = clamp(t / 1500), b = clamp((t - 1500) / 1000);
    const y = 50 + 176 * ease((t - 2500) / 2800);
    arcs.forEach(el => { el.style.strokeDashoffset = 1 - a; });
    circles.style.opacity = 1 - .77 * b;
    bisector.style.opacity = t >= 1500 ? 1 : 0;
    line.style.strokeDashoffset = 1 - b;
    square.style.opacity = clamp((b - .5) * 4);
    spot.style.opacity = t >= 2500 ? 1 : 0;
    for (const el of [halo, dot]) el.setAttribute('cy', y.toFixed(2));
    pname.setAttribute('y', (y - 9).toFixed(2));
    legs.setAttribute('d', 'M134 138 L200 ' + y.toFixed(2) + ' L266 138');
    const value = Math.hypot(66, y - 138) / 22;
    text(caption, t < 1500 ? '같은 반지름으로 두 원 그리기' : t < 2500 ? '두 교점을 이으면 수직이등분선' : 'PA = PB' + (Math.abs(value - 5) < .001 ? ' = 5' : ' ≈ ' + value.toFixed(2)));
    text(hint, t < 2500 ? '선분 AB = 6' : 'P가 움직여도 두 거리는 같아요');
  }
  function selectScene(scene) {
    if (chosen === scene) return;
    chosen = scene;
    board.toggleAttribute('hidden', scene !== 0);
    triangles.toggleAttribute('hidden', scene !== 1);
    sceneButtons.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === scene)));
  }
  function draw() {
    if (elapsed < CIRCLE_MS) { selectScene(0); drawCircle(elapsed); }
    else {
      selectScene(1);
      const t = (elapsed - CIRCLE_MS) / 1000;
      triangles.setCurrentTime(TRIANGLE_FROM + t);
      text(caption, t >= 3.55 ? '모두 13개' : '삼각형은 모두 몇 개일까요?');
      text(hint, '크기와 방향별로 나누어 세어요');
    }
  }
  const active = () => !document.hidden && !home.hidden && !byId('splash');
  const playing = () => active() && !motion.matches && !userPaused;
  function tick(now) {
    frame = 0;
    if (!playing() || !heroVisible) { last = null; return; }
    if (last === null || now - last >= 30) {
      if (last !== null) elapsed = (elapsed + Math.min(now - last, 100)) % (CIRCLE_MS + TRIANGLE_MS);
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame); frame = 0; last = null;
    if (playing() && heroVisible) frame = requestAnimationFrame(tick);
    previews.forEach(svg => {
      if (playing() && inView.has(svg)) svg.unpauseAnimations();
      else svg.pauseAnimations();
    });
    toggle.hidden = motion.matches;
    text(toggle, userPaused ? '재생' : '일시정지');
    toggle.setAttribute('aria-label', userPaused ? '광고 모션 재생' : '광고 모션 일시정지');
  }
  triangles.pauseAnimations();
  previews.forEach(svg => { svg.pauseAnimations(); svg.setCurrentTime(6.65); });
  const visibility = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (target === board.parentElement) heroVisible = isIntersecting;
      else if (isIntersecting) inView.add(target);
      else inView.delete(target);
    });
    sync();
  }, { threshold: .15 });
  visibility.observe(board.parentElement);
  previews.forEach(svg => visibility.observe(svg));
  toggle.onclick = () => { userPaused = !userPaused; sync(); };
  sceneButtons.forEach((btn, i) => btn.onclick = () => {
    elapsed = i ? CIRCLE_MS + (motion.matches || userPaused ? 4.03 * 1000 : 0) : (motion.matches || userPaused ? CIRCLE_MS - 1 : 0);
    draw(); sync();
  });
  const observe = new MutationObserver(sync);
  observe.observe(document.body, { childList: true });
  observe.observe(home, { attributes: true, attributeFilter: ['hidden'] });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', () => {
    if (motion.matches) { elapsed = chosen === 1 ? CIRCLE_MS + 4030 : CIRCLE_MS - 1; draw(); }
    sync();
  });
  elapsed = motion.matches ? CIRCLE_MS - 1 : 0;
  draw(); sync();
})();
