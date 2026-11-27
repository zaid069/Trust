/* ============================================================
   FOCUS AREA
============================================================ */
(function () {
  const container = document.getElementById('focusCols');
  if (!container) return;

  // Prevent double initialization
  if (container.querySelector('.col')) return;



  let activeIndex = -1;
  let autoTimer = null;
  let isTransitioning = false;

  // build columns
  focusData.forEach((d, i) => {
    const col = document.createElement('div');
    col.className = 'col' + (i === 0 ? ' active' : ' inactive');
    col.innerHTML = `
      <div class="progress-track"><div class="progress-fill"></div></div>
      <div class="col-num">${d.num}</div>
      <div class="col-title">${d.title}</div>
      <div class="col-sub">${d.sub}</div>
      <ul class="col-points">${d.points.map(p => '<li>' + p + '</li>').join('')}</ul>
      <div class="col-image"><img src="${d.img}" alt="${d.title}"></div>
    `;
    col.addEventListener('click', () => {
      if (!isTransitioning) goTo(i);
    });
    container.appendChild(col);
  });

  const cols = container.querySelectorAll('.col');

  function goTo(idx) {
    if (isTransitioning || activeIndex === idx) return;

    isTransitioning = true;
    activeIndex = idx;

    cols.forEach((c, i) => {
      c.classList.toggle('active', i === idx);
      c.classList.toggle('inactive', i !== idx);
    });

    // Reset all progress bars immediately
    cols.forEach(c => {
      const fill = c.querySelector('.progress-fill');
      fill.style.transition = 'none';
      fill.style.height = '0%';
      void fill.offsetHeight; // Force reflow
    });

    // Start progress animation after a brief delay
    setTimeout(() => {
      const activeFill = cols[idx].querySelector('.progress-fill');
      activeFill.style.transition = 'height 15s linear';
      activeFill.style.height = '100%';
      isTransitioning = false;
    }, 50);

    resetAuto();
  }

  function next() {
    goTo((activeIndex + 1) % focusData.length);
  }

  function resetAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(next, 15000);
  }

  goTo(0);
})();