/* ============================================================
   COUNTERS
============================================================ */
function runCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const dur = 1800; const start = performance.now();
  function tick(t) {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (p < 1) requestAnimationFrame(tick); else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(tick);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { runCounter(e.target); counterObserver.unobserve(e.target); }
  });
}, { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

/* ============================================================
   REVEAL ON SCROLL
============================================================ */
let revealObserver;
function initRevealObservers() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: .14 });
  document.querySelectorAll('.page.active .reveal').forEach(el => {
    if (!el.classList.contains('visible')) revealObserver.observe(el);
  });
}

/* ============================================================
   TOPOGRAPHIC CONTOUR BACKGROUND 
============================================================ */
function drawContour(el, seedColor) {
  const svgns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgns, 'svg');
  svg.setAttribute('viewBox', '0 0 1000 500');
  svg.setAttribute('preserveAspectRatio', 'none');
  for (let i = 0; i < 9; i++) {
    const path = document.createElementNS(svgns, 'path');
    const yBase = 40 + i * 48;
    let d = `M -20 ${yBase}`;
    for (let x = 0; x <= 1020; x += 100) {
      const y = yBase + Math.sin((x / 140) + i) * 22 + Math.cos((x / 260) + i * 1.4) * 14;
      d += ` L ${x} ${y}`;
    }
    path.setAttribute('d', d);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', seedColor || '#eee8da');
    path.setAttribute('stroke-width', '1');
    svg.appendChild(path);
  }
  el.appendChild(svg);
}
document.querySelectorAll('.contour').forEach(el => drawContour(el));