/* ============================================================
   FOOTER
============================================================ */
document.querySelectorAll('footer a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    const target = link.getAttribute('href');
    if (target.length > 1 && location.hash === target) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
});