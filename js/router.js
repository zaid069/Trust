/* ============================================================
   ROUTER
============================================================ */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('load', () => window.scrollTo({ top: 0, behavior: 'instant' }));

const pages = ['home', 'initiatives', 'resources', 'team', 'contact', 'privacy'];
const transitionLayer = document.getElementById('page-transition');

function setActivePage(name, animate) {
  if (!pages.includes(name)) name = 'home';
  const go = () => {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + name).classList.add('active');
    document.querySelectorAll('#navLinks a').forEach(a => a.classList.toggle('current', a.dataset.page === name));
    window.scrollTo({ top: 0, behavior: 'instant' });
    initRevealObservers();
    updateNavStyle();
  };
  if (!animate) { go(); return; }
  transitionLayer.classList.add('run', 'in');
  setTimeout(() => {
    go();
    transitionLayer.classList.remove('in');
    transitionLayer.classList.add('out');
    setTimeout(() => transitionLayer.classList.remove('run', 'out'), 1400);
  }, 1400);
}

window.addEventListener('hashchange', () => {
  if (location.href.endsWith('#')) return;
  const name = location.hash.replace('#', '') || 'home';
  setActivePage(name, true);
});