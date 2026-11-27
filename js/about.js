/* ============================================================
   ABOUT 
============================================================ */
(function () {
  const home = document.getElementById('page-home');
  const panel = document.getElementById('about-section');
  if (!home || !panel) return;

  const wrap = panel.parentElement;
  const mobile = window.matchMedia('(max-width:900px)');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  function update() {
    queued = false;
    if (!home.classList.contains('active')) return;

    const winH = window.innerHeight;
    let translateY, scale, radius, width, shadow;

    if (mobile.matches) {
      const top = wrap.getBoundingClientRect().top;
      const progress = clamp((winH - top) / (winH * 0.9));

      translateY = (1 - progress) * 16;
      scale = 0.92 + (0.08 * progress);
      radius = 32 * (1.1 - progress);
      width = 100;
      shadow = 0.3 * (1 - progress);
      panel.style.transformOrigin = '50% 0';
    } else {
      const rect = panel.getBoundingClientRect();

      const progress = Math.max(0, Math.min((winH * 3 - rect.top) / (winH * 3), 1));

      translateY = (1 - progress) * 120;
      radius = 75 * (1.1 - progress);
      scale = 0.45 + (0.55 * progress);
      width = 60 + (40 * progress);
      shadow = 0.3 * (1 - progress);
      panel.style.transformOrigin = '';
    }

    panel.style.transform = `translateY(${translateY}vh) scale(${scale})`;
    panel.style.borderRadius = `${radius}px ${radius}px 0 0`;

    panel.style.width = `${width}%`;
    panel.style.marginLeft = 'auto';
    panel.style.marginRight = 'auto';
    panel.style.boxShadow = `0 -2px 60px rgba(0,0,0,${shadow})`;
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