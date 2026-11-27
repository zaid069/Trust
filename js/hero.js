/* ============================================================
   HERO SLIDESHOW
============================================================ */
(function () {
  const slidesEl = document.getElementById('heroSlides');
  if (!slidesEl) return;

  heroImgs.forEach((src, i) => {
    const d = document.createElement('div');
    d.className = 'hero-slide' + (i === 0 ? ' active' : '');
    d.style.backgroundImage = `url('${src}')`;
    slidesEl.appendChild(d);
  });

  let idx = 0;
  setInterval(() => {
    const slides = slidesEl.querySelectorAll('.hero-slide');
    if (slides.length < 2) return;
    slides[idx].classList.remove('active');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('active');
  }, 5000);
})();