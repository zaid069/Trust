/* ============================================================
   RESOURCES
   ============================================================ */
(() => {
  const settings = { word: "RESOURCES", scrollLength: 2.4, interactive: true, tilt: 1.2 /* degrees */ };
  const $ = id => document.getElementById(id);
  const track = $("resTrack"), stage = $("resStage"), zoom = $("resZoom"), glyphs = $("resGlyphs"),
    sheet = $("resSheet"), back = $("resBack"), intro = $("resIntro"), resContent = $("resContent");

  const FAMILY = '"Plus Jakarta Sans", Arial, sans-serif';
  const ctx = document.createElement("canvas").getContext("2d");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  const monthTabs = $("monthTabs");
  const monthPanels = $("monthPanels");
  const numSections = typeof months !== "undefined" ? months.length : 0;
  let currentActiveIndex = 0;
  let isClickScrolling = false;

  function setActiveSubsection(idx, animateScroll = false) {
    if (idx < 0 || idx >= numSections) return;
    currentActiveIndex = idx;

    if (monthTabs) {
      monthTabs.querySelectorAll(".month-tab").forEach((t, i) => {
        const isActive = i === idx;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", isActive ? "true" : "false");
      });
    }

    if (monthPanels) {
      monthPanels.querySelectorAll(".month-panel").forEach((p, i) => {
        const isActive = i === idx;
        p.classList.toggle("active", isActive);
        p.classList.toggle("exiting-up", i < idx);
      });
    }

    if (animateScroll) {
      isClickScrolling = true;
      const targetScroll = zoomLen + idx * getSubsectionStep();
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
      setTimeout(() => { isClickScrolling = false; }, 600);
    }
  }

  if (monthTabs && monthPanels && numSections > 0) {
    monthTabs.innerHTML = "";
    monthPanels.innerHTML = "";
    months.forEach((m, i) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "month-tab" + (i === 0 ? " active" : "");
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", i === 0 ? "true" : "false");
      tab.setAttribute("aria-controls", "mp-" + i);
      tab.textContent = m.m;
      tab.addEventListener("click", () => {
        setActiveSubsection(i, true);
      });
      monthTabs.appendChild(tab);

      const panel = document.createElement("div");
      panel.className = "month-panel" + (i === 0 ? " active" : "");
      panel.id = "mp-" + i;
      panel.innerHTML = `
        <img src="${m.img}" alt="${m.title}">
        <div>
          <div class="eyebrow">${m.m}</div>
          <h3>${m.title}</h3>
          <p>${m.desc}</p>
          <div class="mp-stats">
            ${m.stats.map(s => `<div><div class="num">${s[0]}</div><div class="lbl">${s[1]}</div></div>`).join("")}
          </div>
          ${m.pdf ? `<div class="mp-actions"><a class="mp-report btn btn-primary" href="${m.pdf}" target="_blank" rel="noopener">View report</a></div>` : ""}
        </div>`;
      monthPanels.appendChild(panel);
    });
  }

  const annualBox = document.querySelector("#page-resources .annual-archive");
  if (annualBox && typeof annuals !== "undefined" && annuals.length) {
    annualBox.innerHTML = annuals.map(a => `
      <article class="month-panel active annual-panel">
        <img src="${a.img}" alt="${a.title}">
        <div>
          <div class="eyebrow">${a.yr}</div>
          <h3>${a.title}</h3>
          ${a.desc ? `<p>${a.desc}</p>` : ""}
          <div class="mp-stats">
            ${a.stats.map(s => `<div><div class="num">${s[0]}</div><div class="lbl">${s[1]}</div></div>`).join("")}
          </div>
          ${a.pdf ? `<div class="mp-actions"><a class="mp-report btn btn-primary" href="${a.pdf}" target="_blank" rel="noopener">View report</a></div>` : ""}
        </div>
      </article>`).join("");
  }

  // Scroll budget calculation
  let zoomLen = 1, extra = 0, timelineBudget = 0;
  const getSubsectionStep = () => (H || 800) * 0.3;

  function panelShift(idx) {
    const p = monthPanels && monthPanels.children[idx];
    if (!p || !H) return 0;
    const bottom = monthPanels.offsetTop + p.offsetHeight;
    return clamp(bottom + 30 - H, 0, extra);
  }

  function sizeTrack() {
    if (!stage || !track || !resContent) return;
    W = stage.clientWidth;
    H = stage.clientHeight;
    zoomLen = settings.scrollLength * H;

    const subStep = getSubsectionStep();
    timelineBudget = Math.max(0, numSections - 1) * subStep;

    const contentH = resContent.scrollHeight;
    extra = Math.max(0, contentH - H + 80);

    track.style.height = (H + zoomLen + timelineBudget + extra) + "px";
  }

  const scrolled = () => {
    if (!track) return 0;
    return Math.max(0, -track.getBoundingClientRect().top);
  };

  const photo = $("resPhoto"), probe = new Image();
  if (photo) {
    probe.onload = () => fitPhoto();
    probe.src = photo.getAttribute("href");
  }
  function fitPhoto() {
    if (!photo || !probe.naturalWidth || !W) return;
    photo.setAttribute("preserveAspectRatio", "none");
    const k = Math.max(W / probe.naturalWidth, H / probe.naturalHeight);
    const w = probe.naturalWidth * k, h = probe.naturalHeight * k;
    photo.setAttribute("x", (W - w) / 2); photo.setAttribute("y", (H - h) / 2);
    photo.setAttribute("width", w); photo.setAttribute("height", h);
  }

  let boxes = [];
  let origin = { x: 0, y: 0 };
  let W = 0, H = 0;
  let chars = [], xsList = [], baseY = 0, fontStr = "", S_target = 1;
  const MAX_ZOOM = 45;
  let sat = null, SW = 0;

  function layout() {
    if (!stage || !track) return;
    W = stage.clientWidth; H = stage.clientHeight;
    if (W === 0 || H === 0) return;
    fitPhoto();
    chars = [...settings.word]; const n = chars.length;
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
      const left = xs[i] - m.actualBoundingBoxLeft, right = xs[i] + m.actualBoundingBoxRight;
      return { left, right, top: base - m.actualBoundingBoxAscent, bottom: base + m.actualBoundingBoxDescent };
    });

    if (intro) {
      intro.style.setProperty("--intro-top", (Math.max(...boxes.map(b => b.bottom)) + Math.max(28, H * 0.07)) + "px");
    }
    xsList = xs; baseY = base; fontStr = ctx.font; buildMask();
    if (glyphs) {
      glyphs.setAttribute("font-family", FAMILY);
      glyphs.setAttribute("font-size", size);
      glyphs.setAttribute("x", xs.join(" "));
      glyphs.setAttribute("y", base);
      glyphs.textContent = settings.word;
    }

    if (!origin.x) setOriginToLetter(1);
    else setOrigin(origin.x, origin.y);

    sizeTrack();
    update();
  }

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
    if (x0 < 0 || y0 < 0 || x1 > W || y1 > H || !sat) return false;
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
    if (!boxes[i]) return;
    const b = boxes[i]; setOrigin((b.left + b.right) / 2, (b.top + b.bottom) / 2);
  }
  const targetScale = () => S_target;

  function progress() {
    return clamp(scrolled() / zoomLen);
  }

  function update() {
    const page = document.getElementById("page-resources");
    if (!page || !page.classList.contains("active") || !zoom || !sheet || !back || !resContent) return;

    const sc = scrolled();
    const p = progress();
    const z = clamp(p / 0.88);
    const s = Math.pow(targetScale(), z);
    const rot = settings.tilt * Math.sin(Math.PI * z);
    zoom.setAttribute("transform",
      "translate(" + origin.x + " " + origin.y + ") rotate(" + rot + ") scale(" + s + ") translate(" + (-origin.x) + " " + (-origin.y) + ")");
    if (intro) intro.style.opacity = 1 - clamp(p / 0.08);

    const c = clamp((p - 0.25) / 0.6);
    resContent.style.opacity = c;
    sheet.setAttribute("opacity", 1 - ease(clamp((p - 0.78) / 0.1)));
    back.style.pointerEvents = p > 0.9 ? "auto" : "none";

    if (sc >= zoomLen) {
      const scrollAfterZoom = sc - zoomLen;
      const subStep = getSubsectionStep();

      if (!isClickScrolling && numSections > 0) {
        const subIndex = clamp(Math.floor((scrollAfterZoom + subStep * 0.4) / subStep), 0, numSections - 1);
        if (subIndex !== currentActiveIndex) {
          setActiveSubsection(subIndex, false);
        }
      }

      if (scrollAfterZoom <= timelineBudget) {
        resContent.style.transition = "transform .45s cubic-bezier(.16,.84,.44,1)";
        resContent.style.transform = "scale(1) translateY(" + (-panelShift(currentActiveIndex)) + "px)";
      } else {
        resContent.style.transition = "none";
        const lastShift = panelShift(numSections - 1);
        const annualScroll = scrollAfterZoom - timelineBudget;
        const yShift = -(lastShift + clamp(annualScroll, 0, Math.max(0, extra - lastShift)));
        resContent.style.transform = "scale(1) translateY(" + yShift + "px)";
      }
    } else {
      if (currentActiveIndex !== 0 && !isClickScrolling) {
        setActiveSubsection(0, false);
      }
      resContent.style.transition = "none";
      resContent.style.transform = "scale(" + (0.9 + 0.1 * ease(c)) + ") translateY(0px)";
    }
  }

  if (settings.interactive && stage) {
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

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", () => {
    const page = document.getElementById("page-resources");
    if (page && page.classList.contains("active")) layout();
  });

  const page = document.getElementById("page-resources");
  if (page && page.classList.contains("active")) {
    layout();
  } else if (page) {
    const obs = new MutationObserver(() => {
      if (page.classList.contains("active")) { layout(); }
    });
    obs.observe(page, { attributes: true, attributeFilter: ["class"] });
  }
  if (document.fonts) document.fonts.load("700 100px " + FAMILY).then(() => {
    if (page && page.classList.contains("active")) layout();
  });
})();