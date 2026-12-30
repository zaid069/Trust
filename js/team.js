/* Team page */

window.initTeamPage = function () {
  const pageEl = document.getElementById('page-team');
  if (!pageEl || pageEl.dataset.teamInit) return;
  pageEl.dataset.teamInit = '1';

  if (typeof seniorManagement === 'undefined') { console.warn('team.js: seniorManagement not found – load data.js first'); delete pageEl.dataset.teamInit; return; }
  /* sections after Senior Management: teamGroups (data.js); falls back to the old `volunteers` list */
  const groups = (typeof teamGroups !== 'undefined' && teamGroups.length) ? teamGroups
               : (typeof volunteers !== 'undefined' ? [{ id: 'volunteers', label: 'Volunteers', title: 'In the field, every season.', people: volunteers }] : []);

  /* ============================================================
     PAGE 1 — Senior Management
  ============================================================ */
  const people = seniorManagement.map(t => ({ name: t.name, role: t.role, img: t.img, bio: t.bio }));
  function makeItem(pp) {
    const item = document.createElement('div');
    item.className = 'pr-item' + (pp.bio ? '' : ' nobio');
    item.innerHTML = `<div class="pr-box" tabindex="0"><div class="pr-card"><img src="${pp.img}" alt="${pp.name}"><div class="pr-hov"><div class="hov-head"><h3>${pp.name}</h3><div class="role">${pp.role}</div></div><p>${pp.bio || ''}</p></div></div></div><div class="pr-name"><h3>${pp.name}</h3><span>${pp.role}</span></div>`;
    return item;
  }
  function fillRows(host, list, firstCount) {
    if (!host) { console.warn('[team] container missing (#prRows / #trRows) - check your index.html ids'); return; }
    [list.slice(0, firstCount), list.slice(firstCount)].forEach(group => {
      if (!group.length) return;
      const row = document.createElement('div');
      row.className = 'pr-row';
      group.forEach(pp => row.appendChild(makeItem(pp)));
      host.appendChild(row);
    });
  }
  fillRows(document.getElementById('prRows'), people, 4);


  document.addEventListener('click', e => {
    const box = e.target.closest('.pr-box');
    document.querySelectorAll('.pr-box.open').forEach(b => { if (b !== box) b.classList.remove('open'); });
    if (box) box.classList.toggle('open');
  });

  function TeamParallax(root, stage) {
    var rows = stage.querySelectorAll('.pr-row');
    var head = stage.querySelector('.pr-head');
    var START_X = [-60, 60];
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    var target = 0, current = 0, raf = 0, last = 0;

    function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
    function map(p, end, from, to) { return from + (to - from) * clamp(p / end, 0, 1); }

    var mobile = window.matchMedia('(max-width: 700px)');   // phones: plain stacked cards, no tilt
    function apply(p) {
      if (mobile.matches) {
        stage.style.transform = 'none'; stage.style.opacity = 1;
        root.style.setProperty('--dim', 0); stage.style.setProperty('--dim', 0); stage.style.setProperty('--names', 1);
        if (head) { head.style.opacity = 1; head.style.transform = 'none'; head.querySelectorAll('.eyebrow, .pr-title').forEach(function (el) { el.style.setProperty('opacity', '1', 'important'); el.style.setProperty('transform', 'none', 'important'); }); }
        for (var j = 0; j < rows.length; j++) rows[j].style.transform = 'none';
        return;
      }
      var settle = 1 - clamp(p / 0.35, 0, 1);
      var rotateX = map(p, 0.2, 15, 0);
      var M = window.innerWidth <= 700;
      var rotateZ = map(p, 0.2, M ? 14 : 20, 0);
      var translateY = map(p, 0.2, M ? -220 : -560, M ? 40 : 80); var scale = map(p, 0.2, M ? 1.15 : 1.45, 1);
      var dimV = (0.82 * (1 - clamp(p / 0.2, 0, 1))).toFixed(3); root.style.setProperty('--dim', dimV); stage.style.setProperty('--dim', dimV);
      stage.style.setProperty('--names', clamp((p - 0.18) / 0.04, 0, 1).toFixed(3));
      stage.classList.toggle('intro', p < 0.2);
      stage.style.opacity = map(p, 0.2, 0.85, 1);
      if (head) {
        var hp = clamp((p - 0.1) / 0.16, 0, 1);
        var hy = ((1 - hp) * 28).toFixed(1);
        head.style.opacity = '1'; head.style.transform = 'none';
        head.querySelectorAll('.eyebrow, .pr-title').forEach(function (el) {
          el.style.setProperty('opacity', hp.toFixed(3), 'important');
          el.style.setProperty('transform', 'translateY(' + hy + 'px)', 'important');
          el.style.setProperty('transition', 'none', 'important');
        });
      }
      stage.style.transform = 'perspective(1000px) translateY(' + translateY + 'px) rotateX(' + rotateX + 'deg) rotateZ(' + rotateZ + 'deg) scale(' + scale + ')';
      for (var i = 0; i < rows.length; i++)
        rows[i].style.transform = 'translateX(' + (START_X[i % 2] * (M ? 0.3 : 1) * settle) + 'px)';
    }

    function measure() {
      var r = root.getBoundingClientRect();
      if (!r.height) return;
      target = clamp(-r.top / r.height, 0, 1);
    }

    function frame(now) {
      raf = 0;
      var dt = Math.min(64, now - (last || now)); last = now;
      current += (target - current) * (1 - Math.exp(-dt / 70));
      if (Math.abs(target - current) < 0.0004) current = target;
      apply(current);
      if (current !== target) { raf = requestAnimationFrame(frame); } else { last = 0; }
    }

    function onScroll() { measure(); if (!raf) raf = requestAnimationFrame(frame); }

    function setMode() {
      root.classList.toggle('is-static', reduce.matches);
      if (reduce.matches) { stage.style.cssText = ''; if (head) head.style.opacity = ''; rows.forEach(function (r) { r.style.cssText = ''; }); }
      else { measure(); current = target; apply(current); }
    }

    document.addEventListener('scroll', function () { if (!reduce.matches) onScroll(); }, { passive: true, capture: true });
    window.addEventListener('resize', function () { if (!reduce.matches) onScroll(); });
    reduce.addEventListener('change', setMode);
    if (window.ResizeObserver) new ResizeObserver(function () { if (!reduce.matches) onScroll(); }).observe(root);
    setMode();
  }

  var _root = document.getElementById('teamParallax') || pageEl.querySelector('.team-parallax'),
    _stage = document.getElementById('prStage') || pageEl.querySelector('.pr-stage');
  if (_root && _stage) TeamParallax(_root, _stage); else console.warn('[team] #teamParallax / #prStage missing');

  /* ============================================================
     PAGE 2 — one block per group (same heading + card rows as the original Volunteers block)
  ============================================================ */
  const host = document.getElementById('teamGroups');
  if (!host) console.warn('[team] #teamGroups missing – use the new page 2 markup');
  else {
    host.innerHTML = '';
    groups.forEach(g => {
      const block = document.createElement('div');
      block.className = 'tr-group';
      block.innerHTML = '<div class="wrap tr-head"><div class="eyebrow reveal">' + g.label + '</div>' +
        (g.title ? '<h2 class="reveal">' + g.title + '</h2>' : '') + '</div>' +
        '<div class="wrap tr-body"><div class="tr-rows reveal"></div></div>';
      const rowsHost = block.querySelector('.tr-rows');
      for (let i = 0; i < g.people.length; i += 4) {          // rows of 4, like the original
        const row = document.createElement('div');
        row.className = 'pr-row';
        g.people.slice(i, i + 4).forEach(pp => row.appendChild(makeItem(pp)));
        rowsHost.appendChild(row);
      }
      host.appendChild(block);
    });
  }


  /* Scroll reveal for the team page */
  const revealIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible', 'in'); revealIO.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('#page-team .reveal').forEach(el => revealIO.observe(el));
};

(function () {
  function tryInit() { if (document.getElementById('page-team')) window.initTeamPage(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tryInit); else tryInit();
  new MutationObserver(tryInit).observe(document.documentElement, { childList: true, subtree: true });
})();