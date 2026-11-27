/* ============================================================
   SENTINEL GALLERY
============================================================ */
(function () {
  const grid = document.getElementById('sentinelGrid');
  if (!grid) return;

  /* ---- Build the cards ---- */
  sentinels.forEach(s => {
    const el = document.createElement('div');
    el.className = 'sentinel-item';
    el.innerHTML = `
      <img src="${s.img}" alt="${s.title}">
      <div class="cap"><h5>${s.title}</h5><div class="loc">${s.loc}</div></div>
      <div class="curtain">
        <div class="curtain-inner">
          <div class="curtain-head">
            <span class="curtain-num">${s.n} / 07</span>
            <h5>${s.title}</h5>
            <div class="curtain-loc">${s.loc}</div>
          </div>
          <p class="curtain-desc">${s.desc}</p>
        </div>
      </div>`;
    grid.appendChild(el);
  });

  /* ---- Horizontal scroll ---- */
  const home = document.getElementById('page-home');
  const scrollContainer = document.getElementById('sentinelScroll');
  if (!home || !scrollContainer) return;

  function update() {
    queued = false;
    if (!home.classList.contains('active')) return;

    const rect = scrollContainer.getBoundingClientRect();
    const winH = window.innerHeight;
    const scrollH = scrollContainer.offsetHeight - winH;

    const progress = scrollH > 0 ? Math.max(0, Math.min(-rect.top / scrollH, 1)) : 0;

    const viewportWidth = window.innerWidth;
    const totalDistance = grid.scrollWidth - viewportWidth + (viewportWidth * 0.1);

    grid.style.transform = `translateX(${-progress * totalDistance}px)`;
  }

  let queued = false;
  function schedule() {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  new MutationObserver(schedule).observe(home, { attributes: true, attributeFilter: ['class'] });
  schedule();
})();