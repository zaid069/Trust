/* ============================================================
   NAV SCROLL STATE
============================================================ */
const siteNav = document.getElementById('siteNav');

function updateNavStyle() {
  siteNav.classList.toggle('scrolled', window.scrollY > 40);

  const navBottom = siteNav.getBoundingClientRect().bottom;
  const el = document.elementFromPoint(window.innerWidth / 2, navBottom + 2);
  if (el) {
    const sec = el.closest('.section-stone, .section-forest, .section-charcoal, .hero');
    siteNav.classList.toggle('on-light', !!(sec && sec.classList.contains('section-stone')));
  }
}
window.addEventListener('scroll', updateNavStyle);
window.addEventListener('resize', updateNavStyle);
updateNavStyle();

/* ============================================================
   MOBILE MENU TOGGLE
============================================================ */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navClose = document.getElementById('navClose');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuToggle.classList.toggle('active', open);
  menuToggle.setAttribute('aria-expanded', open);
  document.body.classList.toggle('nav-open', open);
}
menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navClose.addEventListener('click', () => setMenu(false));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
window.matchMedia('(min-width:901px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
