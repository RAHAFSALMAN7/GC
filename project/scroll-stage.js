/* ===================================================================
   Gulf Consult — Signature scroll centerpiece engine
   One project: Vision → Planning → Engineering → Construction → Landmark
   A single tower silhouette evolves: blueprint → drawing → 3D → photo.
=================================================================== */
(function () {
  "use strict";
  const SVGNS = "http://www.w3.org/2000/svg";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- geometry (shared so the tower is ONE consistent form) ---------- */
  const CX = 470, BASE = 882, N = 28, FH = 19;
  const TOP = BASE - N * FH;            // 350
  const DX = 78, DY = -46;              // isometric depth vector
  const wHalf = (i) => (i >= 24 ? 86 : i >= 20 ? 104 : 120);
  const yAt = (i) => BASE - i * FH;

  // front silhouette (absolute viewBox coords), with stepped setback crown
  const y20 = yAt(20), y24 = yAt(24);
  const SIL = [
    [CX - 120, BASE], [CX - 120, y20], [CX - 104, y20], [CX - 104, y24],
    [CX - 86, y24], [CX - 86, TOP], [CX + 86, TOP], [CX + 86, y24],
    [CX + 104, y24], [CX + 104, y20], [CX + 120, y20], [CX + 120, BASE],
  ];
  const silPath = "M" + SIL.map((p) => p.join(",")).join(" L") + " Z";
  // box that bounds the front silhouette (for the photo foreignObject)
  const BX = CX - 120, BY = TOP, BW = 240, BH = BASE - TOP;
  const silPct = SIL.map(([x, y]) =>
    (((x - BX) / BW) * 100).toFixed(2) + "% " + (((y - BY) / BH) * 100).toFixed(2) + "%"
  ).join(", ");

  /* ---------- helpers ---------- */
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const map = (v, a, b) => clamp((v - a) / (b - a));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function mix(c1, c2, t) {
    const a = hx(c1), b = hx(c2);
    return `rgb(${Math.round(lerp(a[0], b[0], t))},${Math.round(lerp(a[1], b[1], t))},${Math.round(lerp(a[2], b[2], t))})`;
  }
  function hx(h) { h = h.replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function el(tag, attrs) { const n = document.createElementNS(SVGNS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; }

  /* ---------- build the stage ---------- */
  const stage = document.getElementById("stage");
  const gGrid = el("g", {}), gVision = el("g", {}), gPlan = el("g", {}),
        gElev = el("g", {}), gMass = el("g", {}), gPhoto = el("g", {}), gFrame = el("g", {});
  stage.append(gPlan, gVision, gElev, gMass, gPhoto, gFrame);

  /* VISION — pulsing seed + ghost silhouette */
  const ghost = el("path", { d: silPath, fill: "none", stroke: "rgba(127,176,240,0.4)", "stroke-width": 1, "stroke-dasharray": "3 7" });
  const seed = el("circle", { cx: CX, cy: 612, r: 5, fill: "#5B92FF" });
  const seedRing = el("circle", { cx: CX, cy: 612, r: 5, fill: "none", stroke: "#5B92FF", "stroke-width": 1.4 });
  gVision.append(ghost, seed, seedRing);

  /* PLANNING — top-down master plan */
  (function buildPlan() {
    const pcx = CX, pcy = 588;
    gPlan.append(el("rect", { x: pcx - 250, y: pcy - 170, width: 500, height: 340, fill: "none", stroke: "rgba(127,176,240,0.28)", "stroke-width": 1 }));
    // context plaza
    gPlan.append(el("circle", { cx: pcx, cy: pcy, r: 150, fill: "none", stroke: "rgba(127,176,240,0.22)", "stroke-width": 1, "stroke-dasharray": "2 6" }));
    // roads
    gPlan.append(el("line", { x1: pcx - 250, y1: pcy + 120, x2: pcx + 250, y2: pcy + 120, stroke: "rgba(127,176,240,0.2)", "stroke-width": 1 }));
    gPlan.append(el("line", { x1: pcx + 150, y1: pcy - 170, x2: pcx + 150, y2: pcy + 170, stroke: "rgba(127,176,240,0.2)", "stroke-width": 1 }));
    // tower footprint
    gPlan.append(el("rect", { x: pcx - 120, y: pcy - 78, width: 240, height: 156, fill: "rgba(30,78,180,0.18)", stroke: "#5B92FF", "stroke-width": 1.5 }));
    // core
    gPlan.append(el("rect", { x: pcx - 34, y: pcy - 24, width: 68, height: 48, fill: "none", stroke: "rgba(127,176,240,0.6)", "stroke-width": 1 }));
    // grid columns inside footprint
    for (let k = -2; k <= 2; k++) gPlan.append(el("line", { x1: pcx + k * 50, y1: pcy - 78, x2: pcx + k * 50, y2: pcy + 78, stroke: "rgba(127,176,240,0.16)", "stroke-width": 0.8 }));
    for (let k = -1; k <= 1; k++) gPlan.append(el("line", { x1: pcx - 120, y1: pcy + k * 45, x2: pcx + 120, y2: pcy + k * 45, stroke: "rgba(127,176,240,0.16)", "stroke-width": 0.8 }));
    // dimension line
    gPlan.append(el("line", { x1: pcx - 120, y1: pcy - 100, x2: pcx + 120, y2: pcy - 100, stroke: "rgba(127,176,240,0.4)", "stroke-width": 1 }));
    [pcx - 120, pcx + 120].forEach((x) => gPlan.append(el("line", { x1: x, y1: pcy - 106, x2: x, y2: pcy - 94, stroke: "rgba(127,176,240,0.4)", "stroke-width": 1 })));
    const dim = el("text", { x: pcx, y: pcy - 108, fill: "#7FB0F0", "font-family": "Space Mono, monospace", "font-size": 13, "text-anchor": "middle" });
    dim.textContent = "48.0 m"; gPlan.append(dim);
    // north arrow
    const ncx = pcx + 210, ncy = pcy - 140;
    gPlan.append(el("path", { d: `M${ncx},${ncy - 14} L${ncx + 7},${ncy + 6} L${ncx},${ncy} L${ncx - 7},${ncy + 6} Z`, fill: "#7FB0F0" }));
    const nt = el("text", { x: ncx, y: ncy - 18, fill: "#7FB0F0", "font-family": "Space Mono, monospace", "font-size": 12, "text-anchor": "middle" });
    nt.textContent = "N"; gPlan.append(nt);
  })();

  /* ENGINEERING — front elevation as drawable line art */
  const elevPaths = [];
  function addElev(d, w, cls) {
    const p = el("path", { d, fill: "none", stroke: "#7FB0F0", "stroke-width": w || 1.4, "stroke-linejoin": "round" });
    const len = 1400; // approx; we animate via dasharray fraction
    p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
    p.__len = len; p.__cls = cls || "line"; gElev.append(p); elevPaths.push(p); return p;
  }
  addElev(silPath, 1.8, "outline");
  for (let i = 1; i < N; i++) { const y = yAt(i), w = wHalf(i); addElev(`M${CX - w},${y} L${CX + w},${y}`, 0.8, "floor"); }
  for (let m = -2; m <= 2; m++) addElev(`M${CX + m * 48},${BASE} L${CX + m * 48},${TOP + 10}`, 0.7, "mull");
  // ground line
  addElev(`M${CX - 220},${BASE} L${CX + 260},${BASE}`, 1.2, "ground");

  /* CONSTRUCTION — isometric massing, assembled floor by floor */
  const floors = [];
  for (let i = 0; i < N; i++) {
    const yB = yAt(i), yT = yAt(i + 1), w = wHalf(i), xL = CX - w, xR = CX + w;
    const g = el("g", {});
    const front = el("polygon", { points: `${xL},${yB} ${xR},${yB} ${xR},${yT} ${xL},${yT}`, fill: "rgba(38,94,208,0.5)", stroke: "rgba(127,176,240,0.7)", "stroke-width": 0.8 });
    const side = el("polygon", { points: `${xR},${yB} ${xR + DX},${yB + DY} ${xR + DX},${yT + DY} ${xR},${yT}`, fill: "rgba(15,40,96,0.78)", stroke: "rgba(127,176,240,0.45)", "stroke-width": 0.8 });
    g.append(side, front);
    if (i === N - 1 || i === 19 || i === 23) {
      const top = el("polygon", { points: `${xL},${yT} ${xR},${yT} ${xR + DX},${yT + DY} ${xL + DX},${yT + DY}`, fill: "rgba(91,146,255,0.55)", stroke: "rgba(127,176,240,0.7)", "stroke-width": 0.8 });
      g.append(top);
    }
    gMass.append(g); floors.push(g);
  }
  // a tower crane that climbs with the build
  const crane = el("g", {});
  const cMast = el("line", { x1: CX + 150, y1: BASE, x2: CX + 150, y2: TOP - 40, stroke: "rgba(127,176,240,0.55)", "stroke-width": 2 });
  const cJibL = el("line", { x1: CX + 150, y1: TOP - 30, x2: CX - 40, y2: TOP - 30, stroke: "rgba(127,176,240,0.55)", "stroke-width": 2 });
  const cJibR = el("line", { x1: CX + 150, y1: TOP - 30, x2: CX + 220, y2: TOP - 30, stroke: "rgba(127,176,240,0.55)", "stroke-width": 2 });
  const cHoist = el("line", { x1: CX + 40, y1: TOP - 30, x2: CX + 40, y2: TOP + 10, stroke: "rgba(127,176,240,0.45)", "stroke-width": 1 });
  crane.append(cMast, cJibL, cJibR, cHoist);
  gMass.append(crane);

  /* LANDMARK — real photo, clipped to the tower silhouette */
  const fo = el("foreignObject", { x: BX, y: BY, width: BW, height: BH });
  const slot = document.createElement("image-slot");
  slot.id = "cinema-photo";
  slot.setAttribute("shape", "rect");
  slot.setAttribute("placeholder", "Drop completed tower photo");
  slot.style.cssText = `width:${BW}px;height:${BH}px;display:block;clip-path:polygon(${silPct});-webkit-clip-path:polygon(${silPct});`;
  fo.appendChild(slot);
  gPhoto.append(fo);
  // gold frame around finished tower
  const frame = el("path", { d: silPath, fill: "none", stroke: "rgba(240,194,122,0)", "stroke-width": 2 });
  gFrame.append(frame);

  /* ---------- HUD refs ---------- */
  const sticky = document.getElementById("cinema");
  const atmos = document.getElementById("atmos");
  const gridLayer = document.getElementById("gridLayer");
  const spineSteps = [...document.querySelectorAll(".spine .step")];
  const spineEl = document.getElementById("spine");
  const caps = [...document.querySelectorAll(".cap")];
  const impact = document.getElementById("impact");
  const projTag = document.getElementById("projTag");
  const videoChip = document.getElementById("videoChip");
  const readoutTx = document.getElementById("readoutTx");
  const readoutBar = document.getElementById("readoutBar");
  const readoutEl = document.querySelector(".readout");
  const topCoord = document.getElementById("topCoord");
  const statEls = [...document.querySelectorAll(".impact .v")];
  const nav = document.getElementById("nav");

  const PHASES = ["VISION", "PLANNING", "ENGINEERING", "CONSTRUCTION", "LANDMARK"];
  const COORDS = ["1:2000", "1:500", "1:100", "1:50", "1:1"];

  function fmt(elm, val) {
    const suf = elm.dataset.suffix || "";
    let v = Math.round(val);
    if (suf.includes("m²") && elm.dataset.to === "186") return v + suf; // K m²
    if (suf === " m") return v + "<small>m</small>";
    return v + suf;
  }

  /* ---------- the render loop ---------- */
  let p = 0, lastStep = -1;
  function render() {
    /* progress through the cinema section */
    if (typeof window.FORCE_P === "number") {
      p = clamp(window.FORCE_P);
    } else {
      const rect = sticky.getBoundingClientRect();
      const total = sticky.offsetHeight - window.innerHeight;
      p = clamp(-rect.top / total);
    }

    /* phase index */
    const step = p < 0.16 ? 0 : p < 0.36 ? 1 : p < 0.60 ? 2 : p < 0.82 ? 3 : 4;
    const warm = clamp(map(p, 0.66, 0.92));

    /* ---- atmosphere: cool -> warm ---- */
    const bgTop = mix("#0B1838", "#241204", warm);
    const bgMid = mix("#070C18", "#150A04", warm);
    const glow = warm < 0.5
      ? `radial-gradient(ellipse 60% 55% at 48% 56%, rgba(30,78,180,${0.28 + 0.2 * (1 - warm)}), transparent 70%)`
      : `radial-gradient(ellipse 70% 60% at 48% 52%, rgba(230,139,62,${0.18 + 0.22 * warm}), transparent 72%)`;
    atmos.style.background = `${glow}, linear-gradient(180deg, ${bgTop}, ${bgMid})`;

    /* ---- grid ---- */
    const gridOp = lerp(0, 0.42, map(p, 0.02, 0.18)) * (1 - 0.7 * warm) + 0.02;
    gridLayer.style.opacity = gridOp;
    gridLayer.style.transform = `translateY(${(-p * 40)}px)`;

    /* ---- VISION ---- */
    const vOut = 1 - map(p, 0.13, 0.2);
    gVision.style.opacity = (map(p, 0, 0.04) * vOut).toFixed(3);
    const pulse = reduce ? 1 : (1 + Math.sin(Date.now() / 380) * 0.0);
    const ringR = 5 + map(p, 0, 0.16) * 120;
    seedRing.setAttribute("r", ringR);
    seedRing.setAttribute("stroke", `rgba(91,146,255,${(0.6 * vOut).toFixed(3)})`);
    ghost.style.opacity = (map(p, 0.06, 0.15) * vOut * 0.8).toFixed(3);

    /* ---- PLANNING ---- */
    const planIn = map(p, 0.13, 0.22), planOut = 1 - map(p, 0.32, 0.40);
    gPlan.style.opacity = (planIn * planOut).toFixed(3);
    gPlan.style.transform = `scale(${lerp(0.95, 1, planIn)})`;
    gPlan.style.transformOrigin = "470px 588px";

    /* ---- ENGINEERING (draw on) ---- */
    const elevDraw = map(p, 0.36, 0.56);
    const elevOut = 1 - map(p, 0.60, 0.67);
    gElev.style.opacity = (clamp(map(p, 0.34, 0.40)) * elevOut).toFixed(3);
    elevPaths.forEach((pp, i) => {
      const stag = (i / elevPaths.length) * 0.5;
      const dt = ease(clamp((elevDraw - stag) / (1 - stag)));
      pp.style.strokeDashoffset = pp.__len * (1 - dt);
    });

    /* ---- CONSTRUCTION (assemble) ---- */
    const massGrow = map(p, 0.58, 0.80);
    const massFade = 1 - 0.72 * map(p, 0.86, 0.97); // recede behind photo, keep faint edges
    gMass.style.opacity = (clamp(map(p, 0.56, 0.62)) * massFade).toFixed(3);
    const built = clamp(massGrow * (N + 3), 0, N);
    floors.forEach((g, i) => {
      const t = clamp(built - i);
      g.style.opacity = t.toFixed(3);
      g.style.transform = `translateY(${((1 - t) * 12).toFixed(2)}px)`;
    });
    // crane climbs to the current build height
    const cTop = BASE - built * FH - 46;
    cMast.setAttribute("y2", cTop);
    cJibL.setAttribute("y1", cTop + 10); cJibL.setAttribute("y2", cTop + 10);
    cJibR.setAttribute("y1", cTop + 10); cJibR.setAttribute("y2", cTop + 10);
    cHoist.setAttribute("y1", cTop + 10); cHoist.setAttribute("y2", BASE - built * FH + 6);
    crane.style.opacity = (clamp(map(p, 0.60, 0.66)) * (1 - map(p, 0.80, 0.88))).toFixed(3);

    /* ---- LANDMARK (photo + frame) ---- */
    const photoIn = ease(map(p, 0.84, 0.965));
    gPhoto.style.opacity = photoIn.toFixed(3);
    fo.style.transform = `scale(${lerp(1.04, 1, photoIn)})`;
    fo.style.transformOrigin = "470px 882px";
    frame.setAttribute("stroke", `rgba(240,194,122,${(0.7 * photoIn).toFixed(3)})`);

    /* ---- HUD ---- */
    if (step !== lastStep) {
      spineSteps.forEach((s, i) => s.classList.toggle("on", i === step));
      caps.forEach((c, i) => c.classList.toggle("on", i === step));
      spineEl.classList.toggle("warm", step === 4);
      readoutTx.textContent = `PHASE 0${step + 1} / ${PHASES[step]}`;
      topCoord.innerHTML = `N 26.28° · E 50.20° &nbsp; SCALE ${COORDS[step]}`;
      lastStep = step;
    }
    readoutBar.style.width = (p * 100).toFixed(1) + "%";
    readoutBar.style.background = warm > 0.6 ? "#FFB061" : "#5B92FF";

    const done = p > 0.85;
    impact.classList.toggle("on", done);
    projTag.classList.toggle("on", done);
    videoChip.classList.toggle("on", done);
    const cTo = ease(map(p, 0.85, 0.98));
    readoutEl.style.opacity = (1 - cTo).toFixed(2);
    statEls.forEach((s) => {
      const to = +s.dataset.to;
      const from = to > 1900 ? 1980 : 0;
      s.innerHTML = fmt(s, lerp(from, to, cTo));
    });

    /* nav background */
    nav.classList.toggle("solid", window.scrollY > 40);
  }

  /* ---------- drive with rAF ---------- */
  let ticking = false;
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(() => { render(); ticking = false; }); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", render);
  window.__render = render;
  // animation tick for the vision pulse (light)
  function loop() { if (p < 0.18) render(); requestAnimationFrame(loop); }
  render();
  if (!reduce) requestAnimationFrame(loop);
})();
