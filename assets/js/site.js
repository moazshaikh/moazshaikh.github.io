// Moaz Shaikh portfolio: navigation, scroll reveal, case-study contents, poster zoom.
(function () {
  // Mobile navigation
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  // Reveal sections as they scroll into view
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add('in'));
  }

  // Highlight the current section in a case study's contents list
  const toc = document.querySelectorAll('.toc a');
  if (toc.length && 'IntersectionObserver' in window) {
    const map = new Map();
    toc.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) map.set(s, a); });
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { toc.forEach(a => a.classList.remove('active')); map.get(e.target)?.classList.add('active'); }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    map.forEach((_, s) => spy.observe(s));
  }

  // Year in footer
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // ---------- Zoomable poster viewer ----------
  const viewer = document.querySelector('.viewer');
  if (!viewer) return;
  const stage = viewer.querySelector('.viewer-stage');
  const img = stage.querySelector('img');
  const level = viewer.querySelector('.zoom-level');
  let scale = 1, minScale = 0.1, x = 0, y = 0, lastFocus = null;
  const pointers = new Map();
  let pinchStart = null, dragStart = null;

  function apply() {
    img.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    if (level) level.textContent = Math.round(scale / minScale * 100) + '%';
  }
  function fit() {
    const w = stage.clientWidth, h = stage.clientHeight;
    const iw = img.naturalWidth || 4800, ih = img.naturalHeight || 3600;
    scale = Math.min((w - 40) / iw, (h - 110) / ih);
    minScale = scale;
    x = (w - iw * scale) / 2; y = (h - 70 - ih * scale) / 2 + 10;
    apply();
  }
  function zoomAt(factor, cx, cy) {
    const next = Math.min(Math.max(scale * factor, minScale * 0.6), minScale * 12);
    const f = next / scale;
    x = cx - (cx - x) * f; y = cy - (cy - y) * f; scale = next; apply();
  }
  function center() { return [stage.clientWidth / 2, stage.clientHeight / 2]; }

  function open() {
    lastFocus = document.activeElement;
    if (!img.getAttribute('src') && img.dataset.src) img.src = img.dataset.src;
    viewer.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (img.complete && img.naturalWidth) fit(); else img.addEventListener('load', fit, { once: true });
    viewer.querySelector('.viewer-close').focus();
  }
  function close() {
    viewer.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('[data-open-viewer]').forEach(b => b.addEventListener('click', open));
  viewer.querySelector('.viewer-close').addEventListener('click', close);
  viewer.querySelector('[data-zoom="in"]').addEventListener('click', () => zoomAt(1.4, ...center()));
  viewer.querySelector('[data-zoom="out"]').addEventListener('click', () => zoomAt(1 / 1.4, ...center()));
  viewer.querySelector('[data-zoom="fit"]').addEventListener('click', fit);
  window.addEventListener('resize', () => { if (viewer.classList.contains('open')) fit(); });

  document.addEventListener('keydown', e => {
    if (!viewer.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === '+' || e.key === '=') zoomAt(1.25, ...center());
    else if (e.key === '-') zoomAt(0.8, ...center());
    else if (e.key === '0') fit();
    else if (e.key === 'ArrowLeft') { x += 60; apply(); }
    else if (e.key === 'ArrowRight') { x -= 60; apply(); }
    else if (e.key === 'ArrowUp') { y += 60; apply(); }
    else if (e.key === 'ArrowDown') { y -= 60; apply(); }
  });

  stage.addEventListener('wheel', e => {
    e.preventDefault();
    const r = stage.getBoundingClientRect();
    zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });

  stage.addEventListener('dblclick', e => {
    const r = stage.getBoundingClientRect();
    if (scale > minScale * 2.5) fit(); else zoomAt(2.5, e.clientX - r.left, e.clientY - r.top);
  });

  stage.addEventListener('pointerdown', e => {
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) { dragStart = { px: e.clientX, py: e.clientY, x, y }; stage.classList.add('dragging'); }
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const r = stage.getBoundingClientRect();
      pinchStart = { d: Math.hypot(a.x - b.x, a.y - b.y), scale, x, y, cx: (a.x + b.x) / 2 - r.left, cy: (a.y + b.y) / 2 - r.top };
      dragStart = null;
    }
  });
  stage.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinchStart && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const next = Math.min(Math.max(pinchStart.scale * Math.hypot(a.x - b.x, a.y - b.y) / pinchStart.d, minScale * 0.6), minScale * 12);
      const f = next / pinchStart.scale;
      scale = next; x = pinchStart.cx - (pinchStart.cx - pinchStart.x) * f; y = pinchStart.cy - (pinchStart.cy - pinchStart.y) * f;
      apply();
    } else if (dragStart) {
      x = dragStart.x + (e.clientX - dragStart.px); y = dragStart.y + (e.clientY - dragStart.py); apply();
    }
  });
  function end(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchStart = null;
    if (pointers.size === 1) { const p = [...pointers.values()][0]; dragStart = { px: p.x, py: p.y, x, y }; }
    if (pointers.size === 0) { dragStart = null; stage.classList.remove('dragging'); }
  }
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
})();
