/* ============================================================
   INIT
============================================================ */
initRevealObservers();
updateNavStyle();
const initHash = location.hash.replace('#', '') || 'home';
setActivePage(initHash, false);
