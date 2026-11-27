/* ============================================================
   COOKIE NOTICE
============================================================ */
(function () {
  const KEY = 'iora_cookie_consent';
  const PRIVACY_LINK = '#privacy';

  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { } };

  window.ioraConsent = {
    get: read,
    allowed: (cat) => { const c = read(); return !!(c && c[cat]); }
  };

  const el = document.createElement('div');
  el.className = 'ck-backdrop';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'false');
  el.setAttribute('aria-labelledby', 'ckTitle');
  el.innerHTML = `
    <div class="ck-card">
      <button class="ck-close" type="button" aria-label="Close"></button>
      <h2 class="ck-title" id="ckTitle">We use cookies</h2>
      <p class="ck-text">Iora Ecological Trust uses only essential cookies that keep this website working. We do not use advertising or tracking cookies. To learn more, read our <a href="${PRIVACY_LINK}">privacy &amp; cookie policy</a>.</p>
      <button class="ck-btn ck-btn-primary" type="button" data-act="ok">Got it</button>
    </div>`;
  document.body.appendChild(el);

  const show = () => requestAnimationFrame(() => el.classList.add('show'));
  const hide = () => el.classList.remove('show');
  function accept() {
    write({ necessary: true, preferences: false, analytics: false, ts: Date.now() });
    hide();
  }

  el.addEventListener('click', (e) => {
    if (e.target.closest('.ck-close') || e.target.closest('[data-act="ok"]')) accept();
    else if (e.target.closest('.ck-text a')) hide();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && el.classList.contains('show')) accept();
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-cookie-settings]')) { e.preventDefault(); show(); }
  });

  if (!read()) setTimeout(show, 1200);
})();