/* =====================================================================
   FINIUS GROWTH — THE GOLDEN ORBIT (7-Scene Scroll-Driven Intro)
   Drives the cinematic 7-scene intro around the website's own 5-ring
   currency sphere (#hero-3d-stage), then lands it cleanly in its exact
   resting Hero position before continuing into the normal website.
   ===================================================================== */

export function initGoldenOrbit() {
  const track = document.getElementById('orbit-intro-track');
  if (!track) return;

  const stickyStage = document.getElementById('orbit-intro-sticky');
  const canvas = document.getElementById('orbit-canvas');
  if (!stickyStage || !canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  const radialBg = document.getElementById('orbit-radial-bg');
  const darkBackdrop = document.getElementById('orbit-backdrop-dark');
  const heroGridOverlay = document.querySelector('#hero-section .hero-grid-overlay');
  const labelsLayer = document.getElementById('orbit-labels-layer');
  const scene1Headline = document.getElementById('orbit-s1-headline');
  const brandReveal = document.getElementById('orbit-brand-reveal');
  const heroLeftCol = document.getElementById('orbit-hero-left');
  const heroSphereAnchor = document.getElementById('hero-sphere-anchor');
  const heroSphereStage = document.getElementById('hero-3d-stage');
  const heroSphereWorld = document.getElementById('hero-3d-world');
  const heroEmblemWrap = document.getElementById('hero-3d-emblem-wrap');
  const heroEmblemWhiteOverlay = document.getElementById('hero-emblem-white-overlay');
  const heroKeywords = document.querySelectorAll('#hero-3d-stage .hero-keyword-pill');
  const sceneNav = document.getElementById('orbit-scene-nav');
  const controlsPill = document.getElementById('orbit-controls-pill');
  const scrollCue = document.getElementById('orbit-scroll-cue');
  const autoplayBtn = document.getElementById('orbit-autoplay-btn');
  const autoplayIcon = document.getElementById('orbit-autoplay-icon');
  const autoplayLabel = document.getElementById('orbit-autoplay-label');
  const replayBtn = document.getElementById('orbit-replay-btn');
  const skipBtn = document.getElementById('orbit-skip-btn');

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Respect reduced motion: immediately display settled Hero with zero intro lock
    track.classList.add('orbit-reduced-motion');
    if (heroSphereStage) heroSphereStage.style.transform = '';
    if (heroEmblemWrap) heroEmblemWrap.style.opacity = '1';
    if (heroLeftCol) {
      heroLeftCol.style.opacity = '1';
      heroLeftCol.style.transform = '';
    }
    if (heroEmblemWhiteOverlay) heroEmblemWhiteOverlay.style.opacity = '0';
    heroKeywords.forEach((kw) => {
      kw.style.opacity = '1';
    });
    if (sceneNav) sceneNav.hidden = true;
    if (controlsPill) controlsPill.hidden = true;
    if (scrollCue) scrollCue.hidden = true;
    return;
  }

  /* -------------------------------------------------------------------
     1. CONSTANTS, SCENES & 18 ORBITING WEALTH CONCEPTS
     ------------------------------------------------------------------- */
  const SCENES = [
    { num: '01', name: 'The Golden Universe', targetP: 0.04 },
    { num: '02', name: 'Words Enter Orbit', targetP: 0.24 },
    { num: '03', name: 'The Orbit', targetP: 0.42 },
    { num: '04', name: 'The Acceleration', targetP: 0.56 },
    { num: '05', name: 'The Convergence', targetP: 0.72 },
    { num: '06', name: 'The Brand Reveal', targetP: 0.84 },
    { num: '07', name: 'Hero Transition', targetP: 1.0 },
  ];

  const ORBIT_WORDS = [
    // Primary (Scene 2) — evenly distributed around 360°
    { text: 'FOUNDERS', tier: 'primary', enter: 0.145, r: 1.56, inc: 0.34, asc: 0.25, phase: 0.0, speed: 1.0, size: 1.06 },
    { text: 'INDIVIDUALS', tier: 'primary', enter: 0.16, r: 1.66, inc: -0.28, asc: 1.15, phase: 1.05, speed: 0.96, size: 1.02 },
    { text: 'FAMILIES', tier: 'primary', enter: 0.175, r: 1.72, inc: 0.48, asc: 2.25, phase: 2.1, speed: 0.92, size: 1.04 },
    { text: 'FORESIGHT', tier: 'primary', enter: 0.19, r: 1.58, inc: -0.44, asc: 3.35, phase: 3.14, speed: 1.04, size: 1.06 },
    { text: 'STRATEGY', tier: 'primary', enter: 0.205, r: 1.68, inc: 0.22, asc: 4.45, phase: 4.19, speed: 0.98, size: 1.08 },
    { text: 'CLARITY', tier: 'primary', enter: 0.22, r: 1.54, inc: -0.52, asc: 5.45, phase: 5.24, speed: 1.06, size: 1.02 },
    // Secondary (Scene 2)
    { text: 'COMPOUNDING', tier: 'secondary', enter: 0.232, r: 1.92, inc: 0.58, asc: 0.75, phase: 0.52, speed: 0.86, size: 0.92 },
    { text: 'STEWARDSHIP', tier: 'secondary', enter: 0.244, r: 1.86, inc: -0.22, asc: 1.85, phase: 1.57, speed: 0.9, size: 0.92 },
    { text: 'LIQUIDITY', tier: 'secondary', enter: 0.254, r: 1.98, inc: 0.4, asc: 2.85, phase: 2.62, speed: 0.84, size: 0.92 },
    { text: 'PRESERVATION', tier: 'secondary', enter: 0.264, r: 1.82, inc: -0.48, asc: 3.95, phase: 3.67, speed: 0.88, size: 0.94 },
    { text: 'GROWTH', tier: 'secondary', enter: 0.274, r: 2.02, inc: 0.14, asc: 4.95, phase: 4.71, speed: 0.94, size: 0.96 },
    { text: 'LEGACY', tier: 'secondary', enter: 0.284, r: 1.88, inc: -0.6, asc: 5.85, phase: 5.76, speed: 0.85, size: 0.94 },
    // Tertiary (Scene 3)
    { text: 'ALLOCATION', tier: 'tertiary', enter: 0.308, r: 2.12, inc: 0.46, asc: 0.45, phase: 0.28, speed: 0.82, size: 0.9 },
    { text: 'DISCIPLINE', tier: 'tertiary', enter: 0.324, r: 2.18, inc: -0.34, asc: 1.55, phase: 1.33, speed: 0.78, size: 0.9 },
    { text: 'DIVERSIFICATION', tier: 'tertiary', enter: 0.34, r: 2.24, inc: 0.26, asc: 2.65, phase: 2.38, speed: 0.75, size: 0.88 },
    { text: 'CROSS-BORDER', tier: 'tertiary', enter: 0.356, r: 2.08, inc: -0.5, asc: 3.65, phase: 3.43, speed: 0.8, size: 0.9 },
    { text: 'OPEN ARCHITECTURE', tier: 'tertiary', enter: 0.372, r: 2.26, inc: 0.62, asc: 4.65, phase: 4.48, speed: 0.72, size: 0.86 },
    { text: 'LONG-TERM WEALTH', tier: 'tertiary', enter: 0.388, r: 2.14, inc: -0.22, asc: 5.55, phase: 5.52, speed: 0.77, size: 0.88 },
  ];

  // Build orbiting DOM labels once
  const labelEls = labelsLayer
    ? ORBIT_WORDS.map((w) => {
        const el = document.createElement('div');
        el.className = `orbit-label ${w.tier}`;
        el.innerHTML = `<span class="orbit-label-dot"></span><span>${w.text}</span>`;
        labelsLayer.appendChild(el);
        return el;
      })
    : [];

  function getTrackScrollRange() {
    return Math.max(1, track.offsetHeight - window.innerHeight);
  }

  function getTrackTopDoc() {
    return track.getBoundingClientRect().top + window.scrollY;
  }

  // Build right-edge 7-step scene indicator
  const stepBtns = sceneNav
    ? SCENES.map((s, idx) => {
        const btn = document.createElement('button');
        btn.className = `orbit-scene-step${idx === 0 ? ' active' : ''}`;
        btn.type = 'button';
        btn.setAttribute('aria-label', `Go to scene ${s.num}: ${s.name}`);
        btn.innerHTML = `
          <span class="orbit-scene-step-label">${s.name}</span>
          <span class="orbit-scene-step-num">${s.num}</span>
          <span class="orbit-scene-step-dot"></span>
        `;
        btn.addEventListener('click', () => {
          stopAutoPlay();
          const top = getTrackTopDoc() + s.targetP * getTrackScrollRange();
          window.scrollTo({ top, behavior: 'smooth' });
        });
        sceneNav.appendChild(btn);
        return btn;
      })
    : [];

  /* -------------------------------------------------------------------
     2. DETERMINISTIC PRNG & MATH HELPERS
     ------------------------------------------------------------------- */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const clamp = (v, min = 0, max = 1) => (v < min ? min : v > max ? max : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const easeInOutCubic = (t) => {
    t = clamp(t);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  /* -------------------------------------------------------------------
     3. PRE-COMPUTE ~1,200 EXACT LOGO PARTICLES (Scenes 5 & 6)
        Exact viewBox="0 0 100 100" geometry of Finius Growth emblem
     ------------------------------------------------------------------- */
  const rng = mulberry32(20261228);
  const PARTICLE_COUNT = 1200;
  const COS45 = Math.cos(-Math.PI / 4);
  const SIN45 = Math.sin(-Math.PI / 4);

  function rotateEmblemPt(lx, ly) {
    return {
      x: (lx * COS45 - ly * SIN45) / 50,
      y: (lx * SIN45 + ly * COS45) / 50,
    };
  }

  const particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    let tx = 0;
    let ty = 0;
    let isCream = false;

    if (i < 520) {
      const ang = (i / 520) * Math.PI * 2 + (rng() - 0.5) * 0.015;
      const rad = 0.95 + (rng() - 0.5) * 0.016;
      tx = Math.cos(ang) * rad;
      ty = Math.sin(ang) * rad;
      isCream = false;
    } else if (i < 610) {
      const pt = rotateEmblemPt(-3.5 + rng() * 7.0, -13.0 + rng() * 7.0);
      tx = pt.x;
      ty = pt.y;
      isCream = false;
    } else if (i < 860) {
      const pt = rotateEmblemPt(-12.0 + rng() * 24.0, -3.5 + rng() * 7.0);
      tx = pt.x;
      ty = pt.y;
      isCream = true;
    } else {
      const pt = rotateEmblemPt(-17.5 + rng() * 35.0, 6.0 + rng() * 7.0);
      tx = pt.x;
      ty = pt.y;
      isCream = true;
    }

    const bTheta = rng() * Math.PI * 2;
    const bPhi = Math.acos(2 * rng() - 1);
    const bRad = 0.28 + Math.pow(rng(), 0.72) * 1.15;
    particles.push({
      tx,
      ty,
      bx: Math.sin(bPhi) * Math.cos(bTheta) * bRad,
      by: Math.sin(bPhi) * Math.sin(bTheta) * bRad,
      bz: Math.cos(bPhi) * bRad * 0.85,
      swirlAngle: (rng() - 0.5) * 2.4,
      size: 0.75 + rng() * 1.45,
      isCream,
      delay: rng() * 0.16,
      seed: rng() * Math.PI * 2,
    });
  }

  /* -------------------------------------------------------------------
     4. HIGH-DPI CANVAS & ANCHOR MEASUREMENT
     ------------------------------------------------------------------- */
  let W = window.innerWidth;
  let H = window.innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, 2);
  let anchorOffsetX = 0;
  let anchorOffsetY = 0;
  let anchorRadius = 180;

  function measureAnchor() {
    if (!heroSphereAnchor || !stickyStage) return;
    const stageRect = stickyStage.getBoundingClientRect();
    const anchorRect = heroSphereAnchor.getBoundingClientRect();
    const anchorCy = anchorRect.top - stageRect.top + anchorRect.height / 2;
    const isNarrow = window.innerWidth < 900;
    const targetViewportY = isNarrow ? window.innerHeight * 0.43 : window.innerHeight * 0.5;
    const targetStageY = targetViewportY - stageRect.top;
    anchorOffsetX = window.innerWidth * 0.5 - (anchorRect.left + anchorRect.width / 2);
    anchorOffsetY = targetStageY - anchorCy;
    anchorRadius = Math.min(anchorRect.width, anchorRect.height) * 0.41;
  }

  function resize() {
    W = stickyStage.clientWidth || window.innerWidth;
    H = stickyStage.clientHeight || window.innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    measureAnchor();
  }

  window.addEventListener('resize', resize);
  resize();

  /* -------------------------------------------------------------------
     5. 3D ROTATION & PERSPECTIVE PROJECTION
     ------------------------------------------------------------------- */
  function rotatePoint(p, yaw, pitch, roll) {
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const x1 = p.x * cy + p.z * sy;
    const y1 = p.y;
    const z1 = -p.x * sy + p.z * cy;
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const x2 = x1;
    const y2 = y1 * cp - z1 * sp;
    const z2 = y1 * sp + z1 * cp;
    if (roll) {
      const cr = Math.cos(roll);
      const sr = Math.sin(roll);
      return { x: x2 * cr - y2 * sr, y: x2 * sr + y2 * cr, z: z2 };
    }
    return { x: x2, y: y2, z: z2 };
  }

  function projectPoint(p, cx, cy, radius, fov) {
    const zCam = fov - p.z;
    const scale = fov / Math.max(0.6, zCam);
    return {
      x: cx + p.x * radius * scale,
      y: cy - p.y * radius * scale,
      z: p.z,
      scale,
    };
  }

  function getOrbitWorldPos(w, p) {
    const accel = smoothstep(0.45, 0.64, p);
    const angle = w.phase + p * 7.8 * w.speed + accel * accel * 5.2 * w.speed;
    const enterT = easeOutCubic(clamp((p - w.enter) / 0.085, 0, 1));
    const rBase = lerp(w.r * 2.15, w.r, enterT);
    const convergeT = smoothstep(0.565, 0.662, p);
    const rFinal = rBase * (1 - Math.pow(convergeT, 1.85));
    const lx = Math.cos(angle) * rFinal;
    const lz = Math.sin(angle) * rFinal;
    const ly = Math.sin(angle * 0.92 + w.phase) * rFinal * 0.08;
    return rotatePoint({ x: lx, y: ly, z: lz }, w.asc, w.inc, 0);
  }

  /* -------------------------------------------------------------------
     6. SCROLL TARGET, AUTO-PLAY, SKIP & REPLAY
     ------------------------------------------------------------------- */
  let targetP = 0;
  let currentP = 0;
  let timeSec = 0;
  let autoPlay = false;
  let lastFrame = performance.now();
  let trackVisible = true;

  function readScrollTarget() {
    const rect = track.getBoundingClientRect();
    const total = getTrackScrollRange();
    targetP = clamp(-rect.top / total, 0, 1);
    trackVisible = rect.bottom > window.innerHeight * 0.55;
  }

  window.addEventListener('scroll', readScrollTarget, { passive: true });

  function stopAutoPlay() {
    if (!autoPlay) return;
    autoPlay = false;
    if (autoplayBtn) autoplayBtn.classList.remove('active');
    if (autoplayIcon) autoplayIcon.textContent = '▶';
    if (autoplayLabel) autoplayLabel.textContent = 'Auto-Play';
  }

  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((evt) => {
    window.addEventListener(
      evt,
      (e) => {
        if (e.target && e.target.closest && e.target.closest('#orbit-controls-pill')) return;
        stopAutoPlay();
      },
      { passive: true }
    );
  });

  if (autoplayBtn) {
    autoplayBtn.addEventListener('click', () => {
      if (autoPlay) {
        stopAutoPlay();
      } else {
        if (targetP >= 0.995) {
          window.scrollTo({ top: getTrackTopDoc(), behavior: 'auto' });
          targetP = 0;
          currentP = 0;
        }
        autoPlay = true;
        autoplayBtn.classList.add('active');
        if (autoplayIcon) autoplayIcon.textContent = '❚❚';
        if (autoplayLabel) autoplayLabel.textContent = 'Pause';
      }
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      stopAutoPlay();
      window.scrollTo({ top: getTrackTopDoc(), behavior: 'smooth' });
    });
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      stopAutoPlay();
      const top = getTrackTopDoc() + getTrackScrollRange();
      window.scrollTo({ top, behavior: 'smooth' });
    });
  }

  /* -------------------------------------------------------------------
     7. MAIN RENDER LOOP
     ------------------------------------------------------------------- */
  function render(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    timeSec += dt;

    if (autoPlay) {
      const nextP = clamp(targetP + dt * 0.052, 0, 1);
      window.scrollTo({ top: getTrackTopDoc() + nextP * getTrackScrollRange(), behavior: 'auto' });
      targetP = nextP;
      if (nextP >= 1) stopAutoPlay();
    }

    currentP += (targetP - currentP) * Math.min(1, dt * 8.0);
    const p = Math.abs(targetP - currentP) < 0.00015 ? targetP : currentP;

    const isMobile = W < 900;
    const isDarkTheme = document.documentElement.classList.contains('dark');
    const baseDim = Math.min(W, H);

    // Refresh anchor offset periodically while near transition
    if (heroSphereAnchor) {
      measureAnchor();
    }

    // Scene blend weights
    const heroBlend = easeInOutCubic(smoothstep(0.86, 0.99, p));
    const revealAlpha = smoothstep(0.75, 0.8, p) * (1 - smoothstep(0.84, 0.895, p));
    const accelBoost = smoothstep(0.46, 0.64, p) * (1 - smoothstep(0.66, 0.74, p));

    // Toggle dark-intro state class on #orbit-intro-sticky
    const introDarkActive = !isDarkTheme && heroBlend < 0.85;
    stickyStage.classList.toggle('is-intro-dark', introDarkActive);

    // Sphere glides from viewport center (anchorOffsetX, anchorOffsetY) to (0, 0) exact Hero slot
    const introScale = (isMobile ? 0.96 : 1.08) * (1 + accelBoost * 0.06);
    const sphereX = lerp(anchorOffsetX, 0, heroBlend);
    const sphereY = lerp(anchorOffsetY, 0, heroBlend);
    const sphereScale = lerp(introScale, 1, heroBlend);

    // Globe starts crisp at full opacity in Scene 1, dips smoothly during Scene 6 Brand Reveal, returns crisp in Scene 7
    const sphereDip = 1 - 0.8 * smoothstep(0.73, 0.79, p) * (1 - smoothstep(0.87, 0.94, p));
    const sphereOpacity = sphereDip;
    const stageOpacity = heroBlend > 0.01 ? lerp(sphereOpacity, 1, heroBlend) : sphereOpacity;

    if (heroSphereStage) {
      heroSphereStage.style.transform = `translate3d(${sphereX.toFixed(1)}px, ${sphereY.toFixed(1)}px, 0) scale(${sphereScale.toFixed(3)})`;
      heroSphereStage.style.opacity = stageOpacity.toFixed(3);
    }

    // Keep the sphere emblem hidden until after the meteorites collide and the Brand Reveal finishes
    if (heroEmblemWrap) {
      const emblemAlpha = smoothstep(0.895, 0.965, p);
      heroEmblemWrap.style.opacity = emblemAlpha.toFixed(3);
    }

    // Keep the upright white-line emblem overlay visible on obsidian backdrop in Light Mode
    if (heroEmblemWhiteOverlay) {
      const overlayAlpha = isDarkTheme ? 0 : 1 - heroBlend;
      heroEmblemWhiteOverlay.style.opacity = overlayAlpha.toFixed(3);
    }

    // Fade in the 6 resting Hero keyword pills as Scene 7 settles
    const kwRestingAlpha = smoothstep(0.88, 0.985, p);
    heroKeywords.forEach((kw) => {
      kw.style.opacity = kwRestingAlpha.toFixed(3);
    });

    // Center coordinates of the sphere on the canvas
    const stageRect = stickyStage.getBoundingClientRect();
    const anchorRect = heroSphereAnchor ? heroSphereAnchor.getBoundingClientRect() : null;
    const cx = anchorRect
      ? anchorRect.left - stageRect.left + anchorRect.width / 2 + sphereX
      : W * 0.5;
    const cy = anchorRect
      ? anchorRect.top - stageRect.top + anchorRect.height / 2 + sphereY
      : H * 0.5;
    const globeRadius = Math.max(
      110,
      (anchorRadius > 0 ? anchorRadius : baseDim * 0.22) * sphereScale
    );
    const fov = 4.6;

    // Gentle orbital canvas rotation synced with scroll
    const yaw = timeSec * 0.16 + p * 3.85 + smoothstep(0.3, 0.6, p) * 1.45;
    const pitch = 0.34 + Math.sin(p * Math.PI * 1.6) * 0.14;

    // Backdrop & radial glow
    const glowX = (cx / Math.max(1, W)) * 100;
    const glowY = (cy / Math.max(1, H)) * 100;
    const glowIntensity = 0.22 + accelBoost * 0.16 + revealAlpha * 0.06 - heroBlend * 0.08;

    if (darkBackdrop) {
      // Dark Mode stays obsidian (#0A0A0A); Light Mode transitions smoothly to Warm Alabaster
      const bdOpacity = isDarkTheme ? 1 - heroBlend * 0.96 : 1 - heroBlend;
      darkBackdrop.style.opacity = clamp(bdOpacity, 0, 1).toFixed(3);
    }

    if (radialBg) {
      radialBg.style.background = `radial-gradient(circle at ${glowX.toFixed(1)}% ${glowY.toFixed(1)}%, rgba(201, 169, 100, ${glowIntensity.toFixed(3)}) 0%, rgba(110, 86, 41, ${(glowIntensity * 0.48).toFixed(3)}) 24%, rgba(7, 6, 4, 0.58) 54%, #000000 80%)`;
      radialBg.style.opacity = isDarkTheme
        ? (1 - heroBlend * 0.5).toFixed(3)
        : (1 - heroBlend).toFixed(3);
    }

    if (heroGridOverlay) {
      heroGridOverlay.style.opacity = isDarkTheme
        ? (0.28 + heroBlend * 0.55).toFixed(3)
        : (heroBlend * 0.4).toFixed(3);
    }

    // Clear canvas
    ctx.clearRect(0, 0, W, H);

    const canvasActive = p < 0.995;
    if (canvasActive) {
      // Soft halo behind our sphere
      const haloAlpha = sphereDip * (1 - heroBlend * 0.72);
      if (haloAlpha > 0.01) {
        const haloGrad = ctx.createRadialGradient(
          cx,
          cy,
          globeRadius * 0.78,
          cx,
          cy,
          globeRadius * 1.38
        );
        haloGrad.addColorStop(0, `rgba(223, 196, 132, ${(0.12 * haloAlpha).toFixed(3)})`);
        haloGrad.addColorStop(0.5, `rgba(142, 112, 56, ${(0.05 * haloAlpha).toFixed(3)})`);
        haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, globeRadius * 1.38, 0, Math.PI * 2);
        ctx.fill();

        // Luminous champagne-gold comet glint circling our sphere (prominent in Scene 1)
        const glintStrength = (1 - smoothstep(0.18, 0.34, p) * 0.55) * haloAlpha;
        const glintAngle = -Math.PI * 0.65 + p * 6.5 + timeSec * 0.55;
        const arcLen = 0.62;
        for (let s = 0; s < 14; s++) {
          const t0 = s / 14;
          const t1 = (s + 1) / 14;
          const a0 = glintAngle - arcLen * (1 - t0);
          const a1 = glintAngle - arcLen * (1 - t1);
          ctx.strokeStyle = `rgba(247, 245, 238, ${(t1 * t1 * 0.88 * glintStrength).toFixed(3)})`;
          ctx.lineWidth = 1.2 + t1 * 1.8;
          ctx.beginPath();
          ctx.arc(cx, cy, globeRadius * 1.07, a0, a1);
          ctx.stroke();
        }
        const gx = cx + Math.cos(glintAngle) * globeRadius * 1.07;
        const gy = cy + Math.sin(glintAngle) * globeRadius * 1.07;
        const glintGrad = ctx.createRadialGradient(gx, gy, 0, gx, gy, 18);
        glintGrad.addColorStop(0, `rgba(247, 245, 238, ${(0.92 * glintStrength).toFixed(3)})`);
        glintGrad.addColorStop(0.4, `rgba(223, 196, 132, ${(0.45 * glintStrength).toFixed(3)})`);
        glintGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glintGrad;
        ctx.beginPath();
        ctx.arc(gx, gy, 18, 0, Math.PI * 2);
        ctx.fill();
      }

      // Orbiting 18 words, curved trails & constellation links (Scenes 2–5)
      const orbitActive = p >= 0.135 && p <= 0.685;
      const projectedNodes = [];

      if (orbitActive) {
        const globalOrbitFade = 1 - smoothstep(0.642, 0.678, p);
        const trailLen = lerp(0.018, 0.055, smoothstep(0.28, 0.5, p));

        for (let i = 0; i < ORBIT_WORDS.length; i++) {
          const w = ORBIT_WORDS[i];
          const el = labelEls[i];
          if (!el) continue;

          if (p < w.enter) {
            el.style.opacity = '0';
            continue;
          }

          const enterAlpha = smoothstep(w.enter, w.enter + 0.045, p);
          const nodeAlpha = enterAlpha * globalOrbitFade;

          const wp = getOrbitWorldPos(w, p);
          const rp = rotatePoint(wp, yaw * 0.25, pitch * 0.35, 0);
          const pr = projectPoint(rp, cx, cy, globeRadius, fov);
          projectedNodes.push({ x: pr.x, y: pr.y, z: rp.z, alpha: nodeAlpha });

          // Curved champagne-gold comet trail
          const steps = 16;
          let prevT = null;
          for (let s = 0; s <= steps; s++) {
            const frac = s / steps;
            const tp = Math.max(w.enter, p - trailLen * (1 - frac));
            const twp = getOrbitWorldPos(w, tp);
            const trp = rotatePoint(twp, yaw * 0.25, pitch * 0.35, 0);
            const tpr = projectPoint(trp, cx, cy, globeRadius, fov);
            if (prevT) {
              const ta = frac * frac * 0.58 * nodeAlpha;
              ctx.strokeStyle = `rgba(223, 196, 132, ${ta.toFixed(3)})`;
              ctx.lineWidth = (w.tier === 'primary' ? 1.5 : 1.05) * frac;
              ctx.beginPath();
              ctx.moveTo(prevT.x, prevT.y);
              ctx.lineTo(tpr.x, tpr.y);
              ctx.stroke();
            }
            prevT = tpr;
          }

          // Gold head node + halo
          const headR = (w.tier === 'primary' ? 3.4 : 2.5) * pr.scale;
          const headGlow = ctx.createRadialGradient(pr.x, pr.y, 0, pr.x, pr.y, headR * 4.5);
          headGlow.addColorStop(0, `rgba(247, 245, 238, ${(0.95 * nodeAlpha).toFixed(3)})`);
          headGlow.addColorStop(0.35, `rgba(223, 196, 132, ${(0.55 * nodeAlpha).toFixed(3)})`);
          headGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = headGlow;
          ctx.beginPath();
          ctx.arc(pr.x, pr.y, headR * 4.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(247, 245, 238, ${nodeAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pr.x, pr.y, headR * 0.72, 0, Math.PI * 2);
          ctx.fill();

          const depthNorm = clamp((rp.z + 2.1) / 4.2, 0, 1);
          const labelFade = nodeAlpha * lerp(0.34, 1.0, depthNorm) * (1 - smoothstep(0.58, 0.65, p));
          const labelScale =
            (isMobile ? 0.76 : 0.94) *
            w.size *
            lerp(0.76, 1.16, depthNorm) *
            (1 + accelBoost * 0.14 * depthNorm);
          el.style.opacity = labelFade.toFixed(3);
          el.style.transform = `translate3d(${(pr.x + 12).toFixed(1)}px, ${(pr.y - 10).toFixed(1)}px, 0) scale(${labelScale.toFixed(3)})`;
        }

        // Constellation connecting arcs in Scene 4
        const linkStrength = smoothstep(0.47, 0.56, p) * (1 - smoothstep(0.62, 0.67, p));
        if (linkStrength > 0.01) {
          ctx.lineWidth = 0.65;
          for (let i = 0; i < projectedNodes.length; i++) {
            for (let j = i + 1; j < projectedNodes.length; j++) {
              const a = projectedNodes[i];
              const b = projectedNodes[j];
              const d = Math.hypot(a.x - b.x, a.y - b.y);
              if (d < globeRadius * 1.15) {
                const la =
                  (1 - d / (globeRadius * 1.15)) * 0.28 * linkStrength * Math.min(a.alpha, b.alpha);
                ctx.strokeStyle = `rgba(201, 169, 100, ${la.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
              }
            }
          }
        }
      } else {
        for (let i = 0; i < labelEls.length; i++) {
          labelEls[i].style.opacity = '0';
        }
      }

      // Scene 5: Central convergence flare
      const flareIntensity = smoothstep(0.635, 0.672, p) * (1 - smoothstep(0.695, 0.76, p));
      if (flareIntensity > 0.01) {
        const fr = globeRadius * (0.35 + flareIntensity * 0.8);
        const fg = ctx.createRadialGradient(cx, cy, 0, cx, cy, fr);
        fg.addColorStop(0, `rgba(247, 245, 238, ${(0.95 * flareIntensity).toFixed(3)})`);
        fg.addColorStop(0.22, `rgba(223, 196, 132, ${(0.65 * flareIntensity).toFixed(3)})`);
        fg.addColorStop(0.55, `rgba(184, 149, 82, ${(0.22 * flareIntensity).toFixed(3)})`);
        fg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(cx, cy, fr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Scenes 5 & 6: ~1,200 golden & cream particles assembling into exact Finius Growth SVG logo position
      if (p >= 0.655 && p <= 0.895) {
        const revealLogoEl = document.getElementById('orbit-reveal-logo-svg');
        let pCx = cx;
        let pCy = cy;
        let logoRadiusPx = Math.min(220, Math.max(148, W * 0.21)) * 0.5;
        if (revealLogoEl) {
          const lr = revealLogoEl.getBoundingClientRect();
          if (lr.width > 20) {
            pCx = lr.left - stageRect.left + lr.width / 2;
            pCy = lr.top - stageRect.top + lr.height / 2;
            logoRadiusPx = lr.width * 0.5;
          }
        }
        const burstT = easeOutCubic(smoothstep(0.665, 0.715, p));
        const assembleRaw = smoothstep(0.698, 0.785, p);
        const pGlobalFade =
          (1 - smoothstep(0.8, 0.84, p) * 0.82) * (1 - smoothstep(0.86, 0.895, p));

        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          const aT = easeInOutCubic(
            clamp((assembleRaw - pt.delay * 0.55) / (1 - pt.delay * 0.55), 0, 1)
          );
          const sx = pt.bx * burstT;
          const sy = pt.by * burstT;
          const swirl = Math.sin(aT * Math.PI) * pt.swirlAngle * 0.22;
          const curX = lerp(sx, pt.tx, aT) - Math.sin(swirl) * (1 - aT) * 0.12;
          const curY = lerp(sy, pt.ty, aT) + Math.cos(swirl) * (1 - aT) * 0.04;
          const px = lerp(cx, pCx, aT) + curX * logoRadiusPx * lerp(1.8, 1.0, aT);
          const py = lerp(cy, pCy, aT) + curY * logoRadiusPx * lerp(1.8, 1.0, aT);
          const shimmer = 0.72 + 0.28 * Math.sin(timeSec * 3.0 + pt.seed);
          const alpha = clamp(shimmer * pGlobalFade * smoothstep(0.655, 0.678, p), 0, 0.96);

          ctx.fillStyle = pt.isCream
            ? `rgba(247, 245, 238, ${alpha.toFixed(3)})`
            : `rgba(201, 169, 100, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, pt.size * lerp(1.3, 0.95, aT), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // DOM overlays sync
    if (scene1Headline) {
      const s1Alpha = (1 - smoothstep(0.115, 0.165, p)) * smoothstep(0.0, 0.025, p + 0.025);
      scene1Headline.style.opacity = s1Alpha.toFixed(3);
      scene1Headline.style.transform = `translate3d(0, ${lerp(12, 0, smoothstep(0.0, 0.05, p)).toFixed(1)}px, 0)`;
    }

    if (brandReveal) {
      brandReveal.style.opacity = revealAlpha.toFixed(3);
      brandReveal.style.transform = `translate3d(0, ${lerp(10, 0, revealAlpha).toFixed(1)}px, 0) scale(${lerp(0.96, 1.0, revealAlpha).toFixed(3)})`;
    }

    if (heroLeftCol) {
      const leftAlpha = smoothstep(0.84, 0.975, p);
      heroLeftCol.style.opacity = leftAlpha.toFixed(3);
      heroLeftCol.style.transform = `translate3d(0, ${lerp(22, 0, leftAlpha).toFixed(1)}px, 0)`;
    }

    if (scrollCue) {
      scrollCue.style.opacity = p < 0.03 ? (1 - p / 0.03).toFixed(3) : '0';
    }

    if (replayBtn) {
      replayBtn.style.display = p > 0.87 ? 'inline-flex' : 'none';
    }
    if (skipBtn) {
      skipBtn.style.display = p < 0.87 ? 'inline-flex' : 'none';
    }

    // Show/hide fixed HUD controls cleanly when user scrolls past the intro into normal site
    const sceneNavVisible = trackVisible && heroBlend < 0.88;
    if (sceneNav) {
      sceneNav.style.opacity = sceneNavVisible ? '1' : '0';
      sceneNav.style.pointerEvents = sceneNavVisible ? 'auto' : 'none';
    }
    if (controlsPill) {
      controlsPill.style.opacity = trackVisible ? '1' : '0';
      controlsPill.style.pointerEvents = trackVisible ? 'auto' : 'none';
    }

    // Keep right-edge chapter indicator in sync
    let activeIdx = 0;
    if (p >= 0.87) activeIdx = 6;
    else if (p >= 0.76) activeIdx = 5;
    else if (p >= 0.64) activeIdx = 4;
    else if (p >= 0.48) activeIdx = 3;
    else if (p >= 0.3) activeIdx = 2;
    else if (p >= 0.14) activeIdx = 1;

    for (let i = 0; i < stepBtns.length; i++) {
      stepBtns[i].classList.toggle('active', i === activeIdx);
    }

    // Avoid unused warning if heroSphereWorld referenced for future extension
    void heroSphereWorld;

    requestAnimationFrame(render);
  }

  readScrollTarget();
  currentP = targetP;
  requestAnimationFrame(render);
}
