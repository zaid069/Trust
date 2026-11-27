/* ============================================================
   INITIATIVES
   ============================================================ */
(() => {
  const settings = { word: "INITIATIVES", scrollLength: 2.4, interactive: true, tilt: 1.2 /* degrees */ };
  const $ = id => document.getElementById(id);
  const track = $("track"), stage = $("stage"), zoom = $("zoom"), glyphs = $("glyphs"),
    sheet = $("sheet"), back = $("back"), intro = $("intro"), archive = $("archive"),
    list = $("list"), listWrap = $("listWrap"), search = $("search"), photo = $("photo"),
    side = document.querySelector(".side"), cats = document.querySelector(".cats");

  const FAMILY = '"Plus Jakarta Sans", Arial, sans-serif';
  const ctx = document.createElement("canvas").getContext("2d");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  // CATS and CAT_KEYS must stay in the same order
  const CATS = ["All Initiatives", "Nature & Restoration", "Biodiversity", "Climate & Carbon",
    "Communities & Livelihoods", "Education & Innovation", "Engagement & Outreach"];
  const CAT_KEYS = ["all", "nature", "biodiversity", "climate", "communities", "education", "engagement"];
  const ITEMS = faqData.map(f => ({ t: f.q, d: f.a, c: Math.max(0, CAT_KEYS.indexOf(f.cat)) }));
  let activeCat = 0;

  function renderCats() {
    cats.textContent = "";
    CATS.forEach((name, i) => {
      const li = document.createElement("li");
      if (i === activeCat) li.className = "on";
      const b = document.createElement("button");
      b.type = "button"; b.textContent = name;
      b.setAttribute("aria-pressed", i === activeCat);
      b.addEventListener("click", () => { activeCat = i; search.value = ""; refresh(); });
      li.appendChild(b); cats.appendChild(li);
    });
  }

  function refresh() {
    renderCats(); renderList(search.value); sizeTrack();
    const trackTop = window.scrollY + track.getBoundingClientRect().top;
    if (scrolled() > zoomLen) window.scrollTo(0, trackTop + zoomLen);
    update();
  }

  let openIdx = -1;
  function renderList(q = "") {
    list.textContent = "";
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const inTitle = it => terms.every(w => it.t.toLowerCase().includes(w));
    const inText = it => terms.every(w => (it.t + " " + it.d + " " + CATS[it.c]).toLowerCase().includes(w));
    let hits = ITEMS.map((it, i) => [it, i]).filter(([it]) => activeCat === 0 || it.c === activeCat);
    if (terms.length) hits = hits.filter(([it]) => inText(it)).sort((a, b) => inTitle(b[0]) - inTitle(a[0]));

    hits.forEach(([it, i]) => {
      const li = document.createElement("li");
      li.className = "row" + (i === openIdx ? " open" : "");
      li.dataset.i = i;
      const head = document.createElement("button");
      head.className = "head"; head.type = "button";
      head.setAttribute("aria-expanded", i === openIdx);
      head.setAttribute("aria-controls", "body-" + i);
      const n = document.createElement("span");
      n.className = "n"; n.textContent = String(i + 1).padStart(2, "0");
      const h = document.createElement("h3"); h.textContent = it.t;
      const p = document.createElement("span");
      p.className = "plus"; p.textContent = "+"; p.setAttribute("aria-hidden", "true");
      head.append(n, h, p);
      const body = document.createElement("div");
      body.className = "body"; body.id = "body-" + i;
      const inner = document.createElement("div");
      const para = document.createElement("p"); para.textContent = it.d;
      inner.appendChild(para); body.appendChild(inner);
      head.addEventListener("click", () => toggle(i));
      li.append(head, body); list.appendChild(li);
    });
    if (!hits.length) {
      const e = document.createElement("li");
      e.className = "none"; e.textContent = "No initiatives match that search.";
      list.appendChild(e);
    }
  }

  function toggle(i) {
    openIdx = openIdx === i ? -1 : i;
    list.querySelectorAll(".row").forEach(li => {
      const open = Number(li.dataset.i) === openIdx;
      li.classList.toggle("open", open);
      li.querySelector(".head").setAttribute("aria-expanded", open);
    });
    const t0 = performance.now();
    (function tick() { sizeTrack(); update(); if (performance.now() - t0 < 450) requestAnimationFrame(tick); })();
  }

  let zoomLen = 1, extra = 0;
  function sizeTrack() {
    zoomLen = settings.scrollLength * H;
    const target = getComputedStyle(cats).display === "none" ? listWrap.clientHeight
      : side.offsetTop + side.offsetHeight - listWrap.offsetTop;
    extra = Math.max(0, list.scrollHeight - target);
    track.style.height = (H + zoomLen + extra) + "px";
  }
  const scrolled = () => Math.max(0, -track.getBoundingClientRect().top);

  const probe = new Image();
  probe.onload = () => fitPhoto();
  probe.src = photo.getAttribute("href");
  function fitPhoto() {
    if (!probe.naturalWidth || !W) return;
    photo.setAttribute("preserveAspectRatio", "none");
    const k = Math.max(W / probe.naturalWidth, H / probe.naturalHeight);
    const w = probe.naturalWidth * k, h = probe.naturalHeight * k;
    photo.setAttribute("x", (W - w) / 2); photo.setAttribute("y", (H - h) / 2);
    photo.setAttribute("width", w); photo.setAttribute("height", h);
  }

  let boxes = [];
  let origin = { x: 0, y: 0 };
  let W = 0, H = 0;

  function layout() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    W = w; H = h;
    fitPhoto(); sizeTrack();
    chars = [...settings.word];
    const n = chars.length;
    ctx.font = "700 100px " + FAMILY;
    const ls100 = -2;
    const total100 = ctx.measureText(settings.word).width + (n - 1) * ls100;
    const size = 100 * Math.min(W * 0.72, 1150) / total100;
    const k = size / 100;
    ctx.font = "700 " + size + "px " + FAMILY;
    const capH = ctx.measureText("H").actualBoundingBoxAscent;
    const x0 = (W - total100 * k) / 2;
    const base = H / 2 + capH / 2;

    const xs = chars.map((ch, i) => x0 + ctx.measureText(settings.word.slice(0, i + 1)).width - ctx.measureText(ch).width + i * ls100 * k);
    boxes = chars.map((ch, i) => {
      const m = ctx.measureText(ch);
      return {
        left: xs[i] - m.actualBoundingBoxLeft, right: xs[i] + m.actualBoundingBoxRight,
        top: base - m.actualBoundingBoxAscent, bottom: base + m.actualBoundingBoxDescent
      };
    });

    intro.style.setProperty("--intro-top", (Math.max(...boxes.map(b => b.bottom)) + Math.max(28, H * 0.07)) + "px");
    xsList = xs; baseY = base; fontStr = ctx.font; buildMask();
    glyphs.setAttribute("font-family", FAMILY);
    glyphs.setAttribute("font-size", size);
    glyphs.setAttribute("x", xs.join(" "));
    glyphs.setAttribute("y", base);
    glyphs.textContent = settings.word;

    if (!origin.x) setOriginToLetter(1);
    else setOrigin(origin.x, origin.y);
    update();
  }

  const MAX_ZOOM = 45;
  let sat = null, SW = 0, chars = [], xsList = [], baseY = 0, fontStr = "", S_target = 1;
  function buildMask() {
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d"); g.font = fontStr; g.fillStyle = "#000";
    chars.forEach((ch, i) => g.fillText(ch, xsList[i], baseY));
    const d = g.getImageData(0, 0, W, H).data;
    SW = W + 1; sat = new Int32Array(SW * (H + 1));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++)
      sat[(y + 1) * SW + x + 1] = (d[(y * W + x) * 4 + 3] > 128 ? 1 : 0) + sat[y * SW + x + 1] + sat[(y + 1) * SW + x];
  }

  function full(x0, y0, x1, y1) {
    x0 = Math.floor(x0); y0 = Math.floor(y0); x1 = Math.ceil(x1); y1 = Math.ceil(y1);
    if (x0 < 0 || y0 < 0 || x1 > W || y1 > H) return false;
    return sat[y1 * SW + x1] - sat[y0 * SW + x1] - sat[y1 * SW + x0] + sat[y0 * SW + x0] === (x1 - x0) * (y1 - y0);
  }

  function setOrigin(px, py) {
    if (!boxes.length) return;
    let box = boxes[0], d = Infinity;
    boxes.forEach(b => { const dd = Math.max(b.left - px, 0, px - b.right); if (dd < d) { d = dd; box = b; } });
    let best = null;
    for (const r of [40, 28, 18, 12, 8, 5, 3, 1, 0]) {
      let bd = Infinity;
      for (let y = Math.floor(box.top); y <= box.bottom; y++)
        for (let x = Math.floor(box.left); x <= box.right; x++) {
          if (!full(x - r, y - r, x + r + 1, y + r + 1)) continue;
          const dd = (x - px) * (x - px) + (y - py) * (y - py);
          if (dd < bd) { bd = dd; best = { x, y }; }
        }
      if (best) break;
    }
    origin = best || { x: (box.left + box.right) / 2, y: (box.top + box.bottom) / 2 };

    const m = 1.04, ok = S => full(origin.x - m * origin.x / S, origin.y - m * origin.y / S,
      origin.x + m * (W - origin.x) / S, origin.y + m * (H - origin.y) / S);
    let lo = 1, hi = 3000;
    if (!ok(hi)) lo = hi; else for (let i = 0; i < 30; i++) { const mid = Math.sqrt(lo * hi); ok(mid) ? hi = mid : lo = mid; }
    S_target = Math.min(hi, MAX_ZOOM);
  }
  function setOriginToLetter(i) {
    const b = boxes[i]; setOrigin((b.left + b.right) / 2, (b.top + b.bottom) / 2);
  }

  const progress = () => clamp(scrolled() / zoomLen);

  function update() {
    const p = progress();
    const z = clamp(p / 0.88);
    const s = Math.pow(S_target, z);
    const rot = settings.tilt * Math.sin(Math.PI * z);
    zoom.setAttribute("transform",
      "translate(" + origin.x + " " + origin.y + ") rotate(" + rot + ") scale(" + s + ") translate(" + (-origin.x) + " " + (-origin.y) + ")");
    intro.style.opacity = 1 - clamp(p / 0.08);
    const c = clamp((p - 0.25) / 0.6);
    archive.style.opacity = c;
    archive.style.transform = "scale(" + (0.9 + 0.1 * ease(c)) + ")";
    sheet.setAttribute("opacity", 1 - ease(clamp((p - 0.78) / 0.1)));
    back.style.pointerEvents = p > 0.9 ? "auto" : "none";
    list.style.transform = "translateY(" + (-clamp(scrolled() - zoomLen, 0, extra)) + "px)";
  }

  if (settings.interactive) {
    const aim = e => {
      if (progress() > 0.01) return;
      const r = stage.getBoundingClientRect();
      setOrigin(e.clientX - r.left, e.clientY - r.top); update();
    };
    stage.addEventListener("pointermove", aim);
    stage.addEventListener("pointerdown", aim);
    stage.addEventListener("keydown", e => {
      if (progress() > 0.01 || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      const cur = boxes.findIndex(b => origin.x >= b.left && origin.x <= b.right);
      const next = clamp((cur < 0 ? 1 : cur) + (e.key === "ArrowRight" ? 1 : -1), 0, boxes.length - 1);
      setOriginToLetter(next); update(); e.preventDefault();
    });
  }

  search.addEventListener("input", () => { if (search.value.trim()) activeCat = 0; refresh(); });
  window.addEventListener("scroll", update, { passive: true });

  // ---- Init ----
  renderCats();
  renderList();
  new ResizeObserver(layout).observe(stage);
  if (document.fonts) document.fonts.load("700 100px " + FAMILY).then(layout);
})();