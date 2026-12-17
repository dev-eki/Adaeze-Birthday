/* ==========================================================================
   NWEKE ADAEZE — 22ND BIRTHDAY EXPERIENCE (60FPS + INTERACTIVE EDITION)
   Clean, modular Vanilla JS with easy local media configuration.
   ========================================================================== */

/**
 * MEDIA_CONFIG
 * --------------------------------------------------------------------------
 * Drop your local photos, videos, and song into `./assets/` next to
 * `index.html`, or update the paths below to match your exact filenames.
 *
 * Supported types for each moment card:
 *   - type: "video" -> auto-plays muted loop on the card + opens with sound in GLightbox
 *   - type: "image" -> displays high-res photo on the card + opens full-screen in GLightbox
 */
const MEDIA_CONFIG = {
  ambientSong: "./assets/song.mp3",

  moments: [
    {
      id: "car-cruises",
      indexLabel: "01",
      type: "video",
      src: "./assets/car-video-1.mp4",
      poster: "",
      badgeText: "Tap to Watch with Sound",
      title: "Car Cruises & Your Videos",
      caption:
        "My favorite view isn't the road\u2014it's you in the passenger seat, acting shy while making your videos and laughing with me."
    },
    {
      id: "cinema-date",
      indexLabel: "02",
      type: "video",
      src: "./assets/cinema-date.mp4",
      poster: "",
      badgeText: "Tap to View Moment",
      title: "Our Cinema Date",
      caption:
        "Sitting shoulder-to-shoulder in the dark, sharing snacks, whispering jokes through the movie, and wishing the drive back took twice as long."
    },
    {
      id: "hotel-getaway",
      indexLabel: "03",
      type: "video",
      src: "./assets/hotel-moment.mp4",
      poster: "",
      badgeText: "Tap to Watch with Sound",
      title: "Our Hotel Getaway",
      caption:
        "Food, drinks, cold AC, and just the two of us locked away from all the noise\u2014my favorite kind of peace with you."
    }
  ],

  reasons: [
    {
      tag: "Mood Lifter",
      text: "Your contagious laugh on late-night chats\u2014the way talking to you makes me forget how stressful work was."
    },
    {
      tag: "Inside Joke",
      text: "How you look at me when you're being a total 'Cheeky Girl' (and calling me 'Cheaky Boy')."
    },
    {
      tag: "Us Time",
      text: "Our shared love for good kisses, eye contact, warm hugs, and quiet alone time together."
    },
    {
      tag: "Royal Title",
      text: "Official title: 'Mrs. Rice'\u2014food really isn't just food with you, and watching you enjoy it always makes me smile."
    },
    {
      tag: "Signature Style",
      text: "Your elite taste in perfumes, wristwatches, and running Dze's Sparkles\u2014always smelling amazing and looking timeless."
    },
    {
      tag: "Pure Magic",
      text: "Your sweet, soft heart that makes every single day with you feel effortless."
    }
  ],

  secretReason: {
    tag: "Secret #07 Unlocked",
    text: "From confusing you in church back then to celebrating your 22nd together\u2014happy birthday, Ekanem's Girl."
  }
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const lenis = initSmoothScroll();
  const threeScene = initThreeBackground();
  const quest = initQuestTracker();
  initPreloaderAndHero(lenis);
  initLoveTerminal(quest, threeScene);
  initChatReceiptsQuiz(quest);
  const audioController = initAmbientAudio();
  const lightboxManager = initLightbox(audioController);
  renderMomentsGallery(lightboxManager);
  renderReasonsDeck(quest);
  initEnvelopeReveal(quest);
  initBirthdayCakeFinale(quest, threeScene);
  initScrollReveals();
});

/* ==========================================================================
   1. QUEST TRACKER & INTERACTIVE TOASTS
   ========================================================================== */

function initQuestTracker() {
  const completed = new Set();
  const total = 5;
  const labels = {
    code: "Run Love Code",
    quiz: "Pass Chat Receipts Quiz",
    deck: "Swipe to Card 06",
    letter: "Open the Wax Seal",
    wish: "Blow Out Candles"
  };

  const pill = document.getElementById("quest-pill");
  const countEl = document.getElementById("quest-count");
  const banner = document.getElementById("quest-complete-banner");
  const closeBtn = document.getElementById("quest-banner-close");
  const celebrateBtn = document.getElementById("quest-confetti-again");

  const showCompleteBanner = () => {
    if (!banner) return;
    banner.classList.add("is-visible");
    banner.setAttribute("aria-hidden", "false");
    fireLuxuryConfetti({ particleCount: 95, spread: 85, origin: { y: 0.55 } });
  };

  if (closeBtn && banner) {
    closeBtn.addEventListener("click", () => {
      banner.classList.remove("is-visible");
      banner.setAttribute("aria-hidden", "true");
    });
  }

  if (celebrateBtn) {
    celebrateBtn.addEventListener("click", () => {
      fireLuxuryConfetti({ particleCount: 100, spread: 90, origin: { y: 0.6 } });
      spawnFloatingHearts(10);
    });
  }

  if (pill) {
    pill.addEventListener("click", () => {
      if (completed.size >= total) {
        showCompleteBanner();
        return;
      }
      const remaining = Object.keys(labels)
        .filter((k) => !completed.has(k))
        .map((k) => labels[k]);
      showMagicToast(`Next surprise: ${remaining[0]}`);
    });
  }

  return {
    complete(stepKey, toastMessage) {
      if (completed.has(stepKey)) return;
      completed.add(stepKey);

      const dot = document.querySelector(`[data-quest-dot="${stepKey}"]`);
      if (dot) dot.classList.add("is-done");
      if (countEl) countEl.textContent = `${completed.size}/${total} Unlocked`;

      if (toastMessage) showMagicToast(toastMessage);

      if (completed.size === total) {
        setTimeout(showCompleteBanner, 1200);
      }
    },
    getCompletedCount: () => completed.size
  };
}

let toastTimer = null;
function showMagicToast(message) {
  const toast = document.getElementById("magic-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-shown");
  }, 3200);
}

function spawnFloatingHearts(count = 8) {
  const symbols = ["\u2665", "\u2728", "\u2661"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "floating-heart";
    el.textContent = symbols[i % symbols.length];
    const startX = 20 + Math.random() * 60;
    const startY = 62 + Math.random() * 20;
    el.style.left = `${startX}vw`;
    el.style.top = `${startY}vh`;
    document.body.appendChild(el);

    if (typeof gsap !== "undefined") {
      gsap.fromTo(
        el,
        { opacity: 0, y: 0, scale: 0.6 },
        {
          opacity: 1,
          y: -140 - Math.random() * 110,
          x: (Math.random() - 0.5) * 90,
          scale: 1 + Math.random() * 0.45,
          duration: 1.4 + Math.random() * 0.6,
          delay: i * 0.06,
          ease: "power2.out",
          onComplete: () => {
            gsap.to(el, {
              opacity: 0,
              duration: 0.35,
              onComplete: () => el.remove()
            });
          }
        }
      );
    } else {
      setTimeout(() => el.remove(), 1400);
    }
  }
}

/* ==========================================================================
   2. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER SYNC (LOW-LATENCY TUNED)
   ========================================================================== */

function initSmoothScroll() {
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (typeof Lenis === "undefined") {
    return {
      scrollTo: (target) => {
        const el = typeof target === "string" ? document.querySelector(target) : target;
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };
  }

  const lenis = new Lenis({
    lerp: 0.14,
    smoothWheel: true,
    wheelMultiplier: 1.0
  });

  if (typeof ScrollTrigger !== "undefined") {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  document.querySelectorAll("[data-scroll-to]").forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      const target = anchor.getAttribute("data-scroll-to");
      if (target) {
        lenis.scrollTo(target, { offset: -24, duration: 1.0 });
      }
    });
  });

  return lenis;
}

/* ==========================================================================
   3. LIGHTWEIGHT THREE.JS 3D ATMOSPHERE (60FPS OPTIMIZED)
   ========================================================================== */

function initThreeBackground() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof THREE === "undefined") {
    return { boostSparkle: () => {} };
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    80
  );
  camera.position.z = 16;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    powerPreference: "high-performance"
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));

  const ambientLight = new THREE.AmbientLight(0xfff4f7, 1.25);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffd9e8, 1.35);
  keyLight.position.set(8, 10, 12);
  scene.add(keyLight);

  const goldRimLight = new THREE.PointLight(0xd4af37, 1.15, 42);
  goldRimLight.position.set(-9, -6, 8);
  scene.add(goldRimLight);

  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  // A. Lightweight Translucent Rose-Quartz Spheres (8 spheres, 18x18 segments)
  const spheres = [];
  const sphereGeo = new THREE.SphereGeometry(1, 18, 18);
  const sphereColors = [0xfad2e1, 0xf7b8d0, 0xffe4ee, 0xf3d8a8];

  for (let i = 0; i < 8; i++) {
    const mat = new THREE.MeshPhongMaterial({
      color: sphereColors[i % sphereColors.length],
      specular: 0xffffff,
      shininess: 85,
      transparent: true,
      opacity: 0.36 + (i % 3) * 0.08
    });
    const mesh = new THREE.Mesh(sphereGeo, mat);
    const radius = 0.55 + Math.random() * 0.95;
    mesh.scale.setScalar(radius);

    const basePos = {
      x: (Math.random() - 0.5) * 22,
      y: (Math.random() - 0.5) * 15,
      z: (Math.random() - 0.5) * 8 - 2
    };
    mesh.position.set(basePos.x, basePos.y, basePos.z);

    spheres.push({
      mesh,
      basePos,
      speed: 0.35 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      driftAmp: 0.45 + Math.random() * 0.45
    });
    worldGroup.add(mesh);
  }

  // B. Soft Glowing Bokeh Particles (65 particles)
  const bokehTexture = createSoftBokehTexture();
  const particleCount = 65;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const palette = [
    new THREE.Color(0xfad2e1),
    new THREE.Color(0xffffff),
    new THREE.Color(0xe9c46a),
    new THREE.Color(0xf4b6cf)
  ];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 28;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;

    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const bokehGeo = new THREE.BufferGeometry();
  bokehGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  bokehGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const bokehMat = new THREE.PointsMaterial({
    size: 0.62,
    map: bokehTexture,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const bokehPoints = new THREE.Points(bokehGeo, bokehMat);
  worldGroup.add(bokehPoints);

  // C. Floating Rose Petals (12 petals)
  const petals = [];
  const petalShape = new THREE.Shape();
  petalShape.moveTo(0, 0);
  petalShape.bezierCurveTo(0.28, 0.25, 0.32, 0.68, 0, 0.9);
  petalShape.bezierCurveTo(-0.32, 0.68, -0.28, 0.25, 0, 0);
  const petalGeo = new THREE.ShapeGeometry(petalShape, 8);

  for (let i = 0; i < 12; i++) {
    const pMat = new THREE.MeshBasicMaterial({
      color: i % 3 === 0 ? 0xf7b9d2 : 0xfce0eb,
      transparent: true,
      opacity: 0.58,
      side: THREE.DoubleSide
    });
    const petal = new THREE.Mesh(petalGeo, pMat);
    const scale = 0.3 + Math.random() * 0.22;
    petal.scale.setScalar(scale);
    petal.position.set(
      (Math.random() - 0.5) * 24,
      (Math.random() - 0.5) * 16,
      (Math.random() - 0.5) * 7
    );
    petal.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);

    petals.push({
      mesh: petal,
      fallSpeed: 0.01 + Math.random() * 0.01,
      swayFreq: 0.6 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      rotSpeed: {
        x: (Math.random() - 0.5) * 0.012,
        y: (Math.random() - 0.5) * 0.015,
        z: (Math.random() - 0.5) * 0.01
      }
    });
    worldGroup.add(petal);
  }

  const targetOffset = { x: 0, y: 0 };
  const currentOffset = { x: 0, y: 0 };
  let sparkleBoost = 0;

  window.addEventListener(
    "pointermove",
    (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetOffset.x = nx * 1.15;
      targetOffset.y = ny * 0.75;
    },
    { passive: true }
  );

  window.addEventListener(
    "deviceorientation",
    (e) => {
      if (e.gamma !== null && e.beta !== null) {
        const gx = Math.max(-30, Math.min(30, e.gamma)) / 30;
        const gy = Math.max(-30, Math.min(30, e.beta - 45)) / 30;
        targetOffset.x = gx * 1.25;
        targetOffset.y = -gy * 0.9;
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
  });

  const clock = new THREE.Clock();
  let rafId = null;

  function animate() {
    rafId = requestAnimationFrame(animate);
    if (document.hidden) return;

    const t = clock.getElapsedTime();
    sparkleBoost *= 0.95;

    currentOffset.x += (targetOffset.x - currentOffset.x) * 0.05;
    currentOffset.y += (targetOffset.y - currentOffset.y) * 0.05;

    worldGroup.rotation.y = currentOffset.x * 0.1;
    worldGroup.rotation.x = -currentOffset.y * 0.07;
    camera.position.x = currentOffset.x * 0.45;
    camera.position.y = currentOffset.y * 0.35;
    camera.lookAt(0, 0, 0);

    for (let i = 0; i < spheres.length; i++) {
      const s = spheres[i];
      s.mesh.position.y =
        s.basePos.y + Math.sin(t * s.speed + s.phase) * s.driftAmp;
    }

    bokehPoints.rotation.y = t * (0.015 + sparkleBoost * 0.08);
    bokehMat.size = 0.62 + sparkleBoost * 0.25;

    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.mesh.position.y -= p.fallSpeed + sparkleBoost * 0.02;
      p.mesh.position.x += Math.sin(t * p.swayFreq + p.phase) * 0.008;
      p.mesh.rotation.x += p.rotSpeed.x;
      p.mesh.rotation.y += p.rotSpeed.y;
      p.mesh.rotation.z += p.rotSpeed.z;

      if (p.mesh.position.y < -10) {
        p.mesh.position.y = 10;
        p.mesh.position.x = (Math.random() - 0.5) * 24;
      }
    }

    renderer.render(scene, camera);
  }

  animate();

  return {
    boostSparkle: () => {
      sparkleBoost = 1;
    }
  };
}

function createSoftBokehTexture() {
  const size = 48;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    1,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.38, "rgba(255, 232, 242, 0.72)");
  grad.addColorStop(1, "rgba(255, 232, 242, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

/* ==========================================================================
   4. PRELOADER, HERO STAGGER & CONFETTI CTA
   ========================================================================== */

function initPreloaderAndHero(lenis) {
  const preloader = document.getElementById("preloader");
  const preloaderBar = document.getElementById("preloader-bar");
  const heroItems = document.querySelectorAll(".hero-stagger");
  const openBtn = document.getElementById("open-experience-btn");

  const runHeroEntrance = () => {
    if (typeof gsap === "undefined") return;
    gsap.fromTo(
      heroItems,
      { y: 22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform"
      }
    );
  };

  if (typeof gsap !== "undefined" && preloader && preloaderBar) {
    gsap.set(heroItems, { opacity: 0, y: 22 });

    const tl = gsap.timeline();
    tl.to(preloaderBar, {
      width: "100%",
      duration: 0.9,
      ease: "power2.inOut"
    }).to(preloader, {
      opacity: 0,
      duration: 0.28,
      ease: "power2.out",
      onComplete: () => {
        preloader.style.display = "none";
        runHeroEntrance();
      }
    });
  } else if (preloader) {
    setTimeout(() => {
      preloader.style.display = "none";
    }, 1100);
  }

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      fireLuxuryConfetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.65 }
      });
      lenis.scrollTo("#engineer-terminal", { offset: -20, duration: 1.15 });
    });
  }
}

function fireLuxuryConfetti(customOpts = {}) {
  if (typeof confetti !== "function") return;
  confetti({
    particleCount: 70,
    spread: 68,
    colors: ["#FAD2E1", "#D4AF37", "#FFF7F9", "#E89CB8", "#F4B6CF"],
    ticks: 190,
    gravity: 0.9,
    scalar: 1.0,
    ...customOpts
  });
}

/* ==========================================================================
   5. SOFTWARE ENGINEER'S INTERACTIVE LOVE TERMINAL
   ========================================================================== */

function initLoveTerminal(quest, threeScene) {
  const runBtn = document.getElementById("run-love-code-btn");
  const runLabel = document.getElementById("run-btn-label");
  const statusEl = document.getElementById("console-status");
  const logsEl = document.getElementById("console-logs");
  const cmdChips = document.querySelectorAll(".cmd-chip");

  if (!runBtn || !logsEl) return;

  let isRunning = false;
  let hasCompiled = false;
  let noteIdx = 0;

  const sweetNotes = [
    "> Remember when you joked 'See Chelsea in your dreams' before we slept? Still funny.",
    "> My Saturday 1pm sleep-ins never stand a chance when I'm waiting for your message.",
    "> Still laughing at 'Please delete our chat before them gather beat me ohhh'.",
    "> Between work stress and solar installations, you're still my favorite peace of mind."
  ];

  const appendLog = (text, cls = "") => {
    const div = document.createElement("div");
    div.className = `log-line ${cls}`.trim();
    div.textContent = text;
    logsEl.appendChild(div);
    logsEl.scrollTop = logsEl.scrollHeight;
  };

  runBtn.addEventListener("click", () => {
    if (isRunning) return;
    isRunning = true;
    logsEl.innerHTML = "";
    if (statusEl) statusEl.textContent = "Running...";
    if (runLabel) runLabel.textContent = "Working...";

    const steps = [
      { delay: 120, text: "> Starting Adaeze's 22nd birthday celebration...", cls: "muted" },
      { delay: 480, text: "> [Ready] Birthday girl verified: Nweke Adaeze (Dec 18, 2004).", cls: "success" },
      { delay: 860, text: "> [Ready] Checking Dze's Sparkles glow: 100% radiant.", cls: "success" },
      { delay: 1240, text: "> [Ready] Mood set: Good food, warm hugs, and zero stress today.", cls: "gold" },
      { delay: 1620, text: "> Done! Happy 22nd Birthday, babe!", cls: "gold" }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        appendLog(step.text, step.cls);
        if (idx === steps.length - 1) {
          isRunning = false;
          hasCompiled = true;
          if (statusEl) statusEl.textContent = "Magic Ready \u2713";
          if (runLabel) runLabel.textContent = "Run Again";
          threeScene.boostSparkle();
          fireLuxuryConfetti({ particleCount: 70, spread: 72, origin: { y: 0.65 } });
          spawnFloatingHearts(8);
          quest.complete("code", "Surprise 1/5 unlocked: Birthday magic started!");
        }
      }, step.delay);
    });
  });

  cmdChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.getAttribute("data-cmd");
      if (!hasCompiled && logsEl.querySelector(".muted")?.textContent.includes("Tap")) {
        logsEl.innerHTML = "";
      }

      if (cmd === "kiss") {
        appendLog("> Delivering 1,000,000 virtual kisses to you, babe (no refusing this time!).", "gold");
        spawnFloatingHearts(10);
      } else if (cmd === "rice") {
        appendLog("> Sundays and rice erhhh! Your official 'Mrs. Rice' pass is active all day.", "success");
        fireLuxuryConfetti({ particleCount: 40, spread: 55, origin: { y: 0.7 } });
      } else if (cmd === "note") {
        appendLog(sweetNotes[noteIdx % sweetNotes.length], "gold");
        noteIdx++;
        threeScene.boostSparkle();
      }
    });
  });
}

/* ==========================================================================
   5B. TRICKY WHATSAPP MEMORY CHECK (CLOSELY MATCHED OPTIONS)
   ========================================================================== */

function initChatReceiptsQuiz(quest) {
  const badgeEl = document.getElementById("quiz-progress-badge");
  const dateTagEl = document.getElementById("quiz-date-tag");
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const reactionEl = document.getElementById("quiz-reaction");
  const stageEl = document.getElementById("quiz-stage");
  const unlockedCardEl = document.getElementById("vault-unlocked-card");

  if (!questionEl || !optionsEl || !stageEl || !unlockedCardEl) return;

  const questions = [
    {
      date: "Aug 30, 2026",
      q: "Which of these was your EXACT first message to me?",
      options: [
        {
          label: "\"Hey, I'm Adaeze, please send the pictures you took of me\"",
          correct: false,
          reply: "Close! Almost exact, but check the greeting and wording again."
        },
        {
          label: "\"Hi, I'm Adaeze, the girl you took pictures of\"",
          correct: true,
          reply: "Spot on! That single message started everything."
        },
        {
          label: "\"Hi, this is Adaeze from church, please can you send my pictures?\"",
          correct: false,
          reply: "Tricky one! You didn't mention church in that first line."
        }
      ]
    },
    {
      date: "Oct 19, 2026",
      q: "When I teased you about leaning close in the cinema, what did you actually type?",
      options: [
        {
          label: "\"The AC was too cold, I just needed some warmth\"",
          correct: false,
          reply: "So close! Same energy, different exact wording."
        },
        {
          label: "\"Because I felt like there was cold, leaning close to you was protection\"",
          correct: true,
          reply: "Hahaha caught in 4K! 'Protection' from cinema cold."
        },
        {
          label: "\"Wait, the cinema was cold na, I was just protecting myself\"",
          correct: false,
          reply: "Almost! Look closely at the phrase 'leaning close to you'."
        }
      ]
    },
    {
      date: "Nov 13, 2026",
      q: "Before sleeping one night, what exact goodnight message did you send me?",
      options: [
        {
          label: "\"Oya na, let's go to bed. Good night, Obim, and sweet dreams\"",
          correct: true,
          reply: "Yes! Still one of my favorite texts from you."
        },
        {
          label: "\"Okay baby, let's sleep now. Good night and sweet dreams\"",
          correct: false,
          reply: "Close, babe! Remember the sweet Igbo name you called me."
        },
        {
          label: "\"Go and sleep now, Obim. Talk tomorrow morning\"",
          correct: false,
          reply: "Almost! Check the full goodnight line."
        }
      ]
    }
  ];

  let currentIdx = 0;
  let advancing = false;

  const renderQuestion = () => {
    const item = questions[currentIdx];
    if (badgeEl) badgeEl.textContent = `Receipt ${currentIdx + 1} of ${questions.length}`;
    if (dateTagEl) dateTagEl.textContent = item.date;
    questionEl.textContent = item.q;
    if (reactionEl) reactionEl.textContent = "";
    optionsEl.innerHTML = "";
    advancing = false;

    item.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vault-option-btn";
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        if (advancing) return;
        if (opt.correct) {
          advancing = true;
          btn.classList.add("is-correct");
          if (reactionEl) reactionEl.textContent = opt.reply;
          spawnFloatingHearts(5);

          setTimeout(() => {
            currentIdx++;
            if (currentIdx < questions.length) {
              renderQuestion();
            } else {
              stageEl.style.display = "none";
              if (badgeEl) badgeEl.textContent = "3/3 Verified";
              if (dateTagEl) dateTagEl.textContent = "Unlocked";
              unlockedCardEl.classList.add("is-visible");
              unlockedCardEl.setAttribute("aria-hidden", "false");
              fireLuxuryConfetti({ particleCount: 65, spread: 70, origin: { y: 0.65 } });
              quest.complete("quiz", "Surprise 2/5 unlocked: Spicy receipts verified!");
            }
          }, 750);
        } else {
          btn.classList.add("is-wrong");
          if (reactionEl) reactionEl.textContent = opt.reply;
        }
      });
      optionsEl.appendChild(btn);
    });
  };

  renderQuestion();
}

/* ==========================================================================
   6. OUR FAVORITE MOMENTS (BOOTSTRAP GRID + DESKTOP TILT + GLIGHTBOX)
   ========================================================================== */

function renderMomentsGallery(lightboxManager) {
  const grid = document.getElementById("moments-grid");
  if (!grid) return;

  grid.innerHTML = "";

  MEDIA_CONFIG.moments.forEach((item) => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4 reveal-up";

    const card = document.createElement("article");
    card.className = "moment-card";

    const mediaLink = document.createElement("a");
    mediaLink.href = item.src;
    mediaLink.className = "moment-media-link glightbox";
    mediaLink.setAttribute("data-gallery", "adaeze-moments");
    mediaLink.setAttribute(
      "data-glightbox",
      `title: ${escapeAttr(item.title)}; description: ${escapeAttr(item.caption)}`
    );
    if (item.type === "video") {
      mediaLink.setAttribute("data-type", "video");
    }

    const indexPill = document.createElement("span");
    indexPill.className = "moment-index-pill";
    indexPill.textContent = item.indexLabel;

    const badge = document.createElement("span");
    badge.className = "moment-badge";
    if (item.type === "video") {
      const dot = document.createElement("span");
      dot.className = "badge-pulse-dot";
      badge.appendChild(dot);
    }
    const badgeLabel = document.createElement("span");
    badgeLabel.textContent = item.badgeText;
    badge.appendChild(badgeLabel);

    const scrim = document.createElement("span");
    scrim.className = "moment-scrim";

    let mediaEl;
    if (item.type === "video") {
      mediaEl = document.createElement("video");
      mediaEl.className = "moment-media-el";
      mediaEl.src = item.src;
      if (item.poster) mediaEl.poster = item.poster;
      mediaEl.autoplay = true;
      mediaEl.muted = true;
      mediaEl.loop = true;
      mediaEl.playsInline = true;
      mediaEl.setAttribute("playsinline", "");
      mediaEl.setAttribute("muted", "");
    } else {
      mediaEl = document.createElement("img");
      mediaEl.className = "moment-media-el";
      mediaEl.src = item.src;
      mediaEl.alt = item.title;
      mediaEl.loading = "lazy";
    }

    mediaEl.addEventListener("error", () => {
      if (mediaLink.querySelector(".media-fallback-art")) return;
      mediaEl.style.display = "none";

      const fallback = createFallbackArt(item);
      mediaLink.insertBefore(fallback, scrim);

      const inlineId = `fallback-inline-${item.id}`;
      ensureFallbackInlineModal(inlineId, item);
      mediaLink.href = `#${inlineId}`;
      mediaLink.setAttribute("data-type", "inline");
      mediaLink.removeAttribute("data-glightbox");
      if (lightboxManager) {
        lightboxManager.scheduleRebuild();
      }
    });

    mediaLink.appendChild(mediaEl);
    mediaLink.appendChild(scrim);
    mediaLink.appendChild(indexPill);
    mediaLink.appendChild(badge);

    const body = document.createElement("div");
    body.className = "moment-body";

    const title = document.createElement("h3");
    title.className = "moment-title";
    title.textContent = item.title;

    const caption = document.createElement("p");
    caption.className = "moment-caption";
    caption.textContent = item.caption;

    body.appendChild(title);
    body.appendChild(caption);

    card.appendChild(mediaLink);
    card.appendChild(body);
    col.appendChild(card);
    grid.appendChild(col);
  });

  // Enable lightweight Vanilla-Tilt only on non-touch fine-pointer desktops (no glare repaint overhead)
  const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (typeof VanillaTilt !== "undefined" && isDesktopPointer) {
    VanillaTilt.init(document.querySelectorAll(".moment-card"), {
      max: 6,
      speed: 550,
      glare: false,
      scale: 1.01
    });
  }
}

function createFallbackArt(item) {
  const wrap = document.createElement("div");
  wrap.className = "media-fallback-art";

  const iconSvg =
    item.type === "video"
      ? `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M8 6.5V17.5L17 12L8 6.5Z" fill="#3A1824"/></svg>`
      : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="3" stroke="#3A1824" stroke-width="1.6"/><circle cx="9" cy="10" r="1.5" fill="#D4AF37"/><path d="M6 16L11 11.5L15 15L17.5 13L20 16" stroke="#3A1824" stroke-width="1.5" stroke-linecap="round"/></svg>`;

  wrap.innerHTML = `
    <div class="fallback-icon-ring">${iconSvg}</div>
    <div class="fallback-title">${escapeHtml(item.title)}</div>
    <div class="fallback-path">${escapeHtml(item.src)}</div>
  `;
  return wrap;
}

function ensureFallbackInlineModal(id, item) {
  if (document.getElementById(id)) return;
  const hiddenWrap = document.createElement("div");
  hiddenWrap.id = id;
  hiddenWrap.style.display = "none";
  hiddenWrap.innerHTML = `
    <div style="padding: 2.2rem; text-align: center; background: #FFF7F9; color: #3A1824; border-radius: 16px;">
      <p style="font-size: 0.75rem; letter-spacing: 0.18em; text-transform: uppercase; color: #D4AF37; font-weight: 700; margin-bottom: 0.5rem;">
        Ready For Your Media
      </p>
      <h3 style="font-family: 'Cormorant Garamond', serif; font-size: 2rem; margin-bottom: 0.75rem;">
        ${escapeHtml(item.title)}
      </h3>
      <p style="max-width: 440px; margin: 0 auto 1rem; color: rgba(58,24,36,0.75); line-height: 1.6;">
        ${escapeHtml(item.caption)}
      </p>
      <code style="display: inline-block; padding: 0.45rem 0.9rem; border-radius: 999px; background: #FAD2E1; color: #3A1824; font-size: 0.85rem;">
        Place file at: ${escapeHtml(item.src)}
      </code>
    </div>
  `;
  document.body.appendChild(hiddenWrap);
}

/* ==========================================================================
   7. GLIGHTBOX + AUTO-PAUSE AMBIENT MUSIC
   ========================================================================== */

function initLightbox(audioController) {
  if (typeof GLightbox === "undefined") {
    return { scheduleRebuild: () => {} };
  }

  let lightbox = null;
  let rebuildTimer = null;
  let wasPlayingBeforeLightbox = false;

  const createInstance = () => {
    if (lightbox && typeof lightbox.destroy === "function") {
      lightbox.destroy();
    }

    lightbox = GLightbox({
      selector: ".glightbox",
      touchNavigation: true,
      loop: true,
      autoplayVideos: true,
      openEffect: "fade",
      closeEffect: "fade",
      skin: "clean"
    });

    lightbox.on("open", () => {
      if (audioController.isPlaying()) {
        wasPlayingBeforeLightbox = true;
        audioController.pause(true);
      } else {
        wasPlayingBeforeLightbox = false;
      }
    });

    lightbox.on("close", () => {
      if (wasPlayingBeforeLightbox) {
        wasPlayingBeforeLightbox = false;
        audioController.play();
      }
    });

    window.__adaezeLightbox = lightbox;
  };

  createInstance();

  return {
    scheduleRebuild: () => {
      clearTimeout(rebuildTimer);
      rebuildTimer = setTimeout(createInstance, 120);
    }
  };
}

/* ==========================================================================
   8. REASONS I LOVE YOU (SWIPER 3D STACK + SECRET 7TH BONUS CARD)
   ========================================================================== */

function renderReasonsDeck(quest) {
  const wrapper = document.getElementById("reasons-wrapper");
  const counterEl = document.getElementById("deck-counter");
  const prevBtn = document.getElementById("reasons-prev");
  const nextBtn = document.getElementById("reasons-next");
  const bonusPill = document.getElementById("bonus-unlock-pill");
  const bonusPillText = document.getElementById("bonus-pill-text");
  if (!wrapper) return;

  wrapper.innerHTML = "";

  const buildSlideHTML = (reason, idx, isSecret = false) => {
    const numStr = String(idx + 1).padStart(2, "0");
    return `
      <div class="reason-card-top">
        <span class="reason-num">${numStr}</span>
        <span class="reason-tag">${escapeHtml(reason.tag)}</span>
      </div>
      <div class="my-auto py-3">
        <div class="reason-quote-mark">&ldquo;</div>
        <p class="reason-text">${escapeHtml(reason.text)}</p>
      </div>
      <div class="reason-card-bottom">
        <span>${isSecret ? "Unlocked by Adaeze" : "For Nweke Adaeze"}</span>
        <span>&#9829;</span>
      </div>
    `;
  };

  MEDIA_CONFIG.reasons.forEach((reason, idx) => {
    const slide = document.createElement("div");
    slide.className = "swiper-slide reason-card-slide";
    slide.innerHTML = buildSlideHTML(reason, idx, false);
    wrapper.appendChild(slide);
  });

  if (typeof Swiper === "undefined") return;

  let secretUnlocked = false;
  let totalSlides = MEDIA_CONFIG.reasons.length;

  const updateCounter = (activeIndex) => {
    if (!counterEl) return;
    const current = String(activeIndex + 1).padStart(2, "0");
    const totalStr = String(totalSlides).padStart(2, "0");
    counterEl.textContent = `${current} / ${totalStr}`;
  };

  const swiper = new Swiper("#reasons-swiper", {
    effect: "cards",
    grabCursor: true,
    cardsEffect: {
      perSlideOffset: 8,
      perSlideRotate: 2.5,
      rotate: true,
      slideShadows: false
    },
    on: {
      init() {
        updateCounter(this.activeIndex);
      },
      slideChange() {
        if (!secretUnlocked && this.activeIndex >= MEDIA_CONFIG.reasons.length - 1) {
          secretUnlocked = true;
          totalSlides = MEDIA_CONFIG.reasons.length + 1;

          const secretEl = document.createElement("div");
          secretEl.className = "swiper-slide reason-card-slide is-secret-card";
          secretEl.innerHTML = buildSlideHTML(
            MEDIA_CONFIG.secretReason,
            MEDIA_CONFIG.reasons.length,
            true
          );
          this.appendSlide(secretEl);

          if (bonusPill) bonusPill.classList.add("is-unlocked");
          if (bonusPillText) bonusPillText.textContent = "Secret card #07 unlocked! Swipe one more";
          fireLuxuryConfetti({ particleCount: 55, spread: 60, origin: { y: 0.65 } });
          quest.complete("deck", "Surprise 3/5 unlocked: Secret 7th card added!");
        }
        updateCounter(this.activeIndex);
      }
    }
  });

  if (prevBtn) prevBtn.addEventListener("click", () => swiper.slidePrev());
  if (nextBtn) nextBtn.addEventListener("click", () => swiper.slideNext());
}

/* ==========================================================================
   9. GSAP 3D WAX-SEALED ENVELOPE & KISS STAMP
   ========================================================================== */

function initEnvelopeReveal(quest) {
  const wrapper = document.getElementById("envelope-trigger");
  const flap = document.getElementById("envelope-flap");
  const seal = document.getElementById("wax-seal");
  const letter = document.getElementById("letter-card");
  const tuckBtn = document.getElementById("tuck-letter-btn");
  const kissBtn = document.getElementById("stamp-kiss-btn");
  const kissMark = document.getElementById("kiss-seal-mark");
  if (!wrapper || !flap || !seal || !letter) return;

  let isOpen = false;
  let isAnimating = false;

  const openEnvelope = () => {
    if (isOpen || isAnimating) return;
    isAnimating = true;
    wrapper.classList.add("is-open");
    wrapper.setAttribute("aria-expanded", "true");
    letter.setAttribute("aria-hidden", "false");

    if (typeof gsap === "undefined") {
      flap.style.transform = "rotateX(180deg)";
      letter.style.transform = "translateY(-165px)";
      letter.style.zIndex = "6";
      seal.style.opacity = "0";
      isOpen = true;
      isAnimating = false;
      quest.complete("letter", "Surprise 4/5 unlocked: Letter opened!");
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        isOpen = true;
        isAnimating = false;
        quest.complete("letter", "Surprise 4/5 unlocked: Letter opened!");
      }
    });

    tl.to(seal, {
      scale: 0.65,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in"
    })
      .to(
        flap,
        {
          rotateX: 180,
          duration: 0.65,
          ease: "power3.inOut",
          transformPerspective: 1200,
          onUpdate: function () {
            if (this.progress() > 0.45) {
              flap.style.zIndex = "1";
            }
          }
        },
        "-=0.08"
      )
      .to(
        letter,
        {
          y: window.innerWidth < 768 ? -135 : -175,
          scale: 1.03,
          duration: 0.78,
          ease: "power3.out",
          onStart: () => {
            letter.style.zIndex = "6";
          }
        },
        "-=0.22"
      );
  };

  const closeEnvelope = (e) => {
    if (e) e.stopPropagation();
    if (!isOpen || isAnimating) return;
    isAnimating = true;

    if (typeof gsap === "undefined") {
      letter.style.transform = "translateY(0)";
      letter.style.zIndex = "2";
      flap.style.transform = "rotateX(0deg)";
      flap.style.zIndex = "4";
      seal.style.opacity = "1";
      wrapper.classList.remove("is-open");
      isOpen = false;
      isAnimating = false;
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        wrapper.classList.remove("is-open");
        wrapper.setAttribute("aria-expanded", "false");
        letter.setAttribute("aria-hidden", "true");
        isOpen = false;
        isAnimating = false;
      }
    });

    tl.to(letter, {
      y: 0,
      scale: 1,
      duration: 0.58,
      ease: "power3.inOut",
      onComplete: () => {
        letter.style.zIndex = "2";
      }
    })
      .to(
        flap,
        {
          rotateX: 0,
          duration: 0.58,
          ease: "power3.inOut",
          transformPerspective: 1200,
          onUpdate: function () {
            if (this.progress() > 0.5) {
              flap.style.zIndex = "4";
            }
          }
        },
        "-=0.18"
      )
      .to(seal, {
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: "back.out(1.7)"
      });
  };

  wrapper.addEventListener("click", () => {
    if (!isOpen) openEnvelope();
  });

  wrapper.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && !isOpen) {
      e.preventDefault();
      openEnvelope();
    }
  });

  if (kissBtn) {
    kissBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (kissMark) kissMark.classList.add("is-stamped");
      spawnFloatingHearts(10);
      showMagicToast("Kiss stamped & sent straight to Ekanem!");
    });
  }

  if (tuckBtn) {
    tuckBtn.addEventListener("click", closeEnvelope);
  }
}

/* ==========================================================================
   10. WATCH DIAL RITUAL + 22ND BIRTHDAY CAKE & MYSTERY GIFT TEASE
   ========================================================================== */

function initBirthdayCakeFinale(quest, threeScene) {
  const watchBtn = document.getElementById("watch-dial-btn");
  const watchHour = document.getElementById("watch-hour");
  const watchMin = document.getElementById("watch-min");
  const watchCaption = document.getElementById("watch-caption");

  const blowBtn = document.getElementById("blow-candles-btn");
  const relightBtn = document.getElementById("relight-candles-btn");
  const wishWrap = document.getElementById("wish-cta-wrap");
  const revealWrap = document.getElementById("mystery-reveal-wrap");
  const revealCard = document.getElementById("mystery-gold-card");
  const flames = document.querySelectorAll(".flame-wrap");
  const aura = document.getElementById("cake-glow-aura");
  const smokeWisps = document.querySelectorAll(".smoke-wisp");

  let watchSet = false;

  const setWatchToBirthday = () => {
    if (watchSet) return;
    watchSet = true;
    if (watchBtn) watchBtn.setAttribute("aria-pressed", "true");
    if (watchCaption) {
      watchCaption.classList.add("is-set");
      watchCaption.innerHTML = "<strong>12:18 Set!</strong> Timeless as you &mdash; now blow out your candles.";
    }
    if (typeof gsap !== "undefined" && watchHour && watchMin) {
      gsap.to(watchHour, { rotation: 369, duration: 0.9, ease: "back.out(1.4)" });
      gsap.to(watchMin, { rotation: 108, duration: 1.0, ease: "back.out(1.4)" });
    } else if (watchHour && watchMin) {
      watchHour.style.transform = "rotate(369deg)";
      watchMin.style.transform = "rotate(108deg)";
    }
    threeScene.boostSparkle();
  };

  if (watchBtn) {
    watchBtn.addEventListener("click", () => {
      setWatchToBirthday();
      showMagicToast("Watch set to 12:18 — Make your 22nd birthday wish!");
    });
  }

  if (!blowBtn || !revealWrap || !revealCard) return;

  let blownOut = false;

  blowBtn.addEventListener("click", () => {
    if (blownOut) return;
    blownOut = true;
    setWatchToBirthday();

    if (typeof gsap !== "undefined") {
      gsap.to(flames, {
        scale: 0,
        opacity: 0,
        y: -6,
        duration: 0.42,
        stagger: 0.05,
        ease: "power2.in"
      });

      if (aura) {
        gsap.to(aura, { opacity: 0.12, scale: 0.75, duration: 0.65 });
      }

      smokeWisps.forEach((wisp, index) => {
        gsap.fromTo(
          wisp,
          { opacity: 0, y: 0, x: 0, scale: 0.7 },
          {
            opacity: 0.75,
            y: -48 - (index % 3) * 14,
            x: (index % 2 === 0 ? 1 : -1) * (8 + (index % 3) * 5),
            scale: 2.2,
            duration: 1.4,
            delay: 0.12 + (index % 3) * 0.1,
            ease: "power1.out",
            onComplete: () => {
              gsap.to(wisp, { opacity: 0, duration: 0.5 });
            }
          }
        );
      });
    } else {
      flames.forEach((f) => {
        f.style.opacity = "0";
      });
    }

    fireLuxuryConfetti({ particleCount: 105, spread: 85, origin: { x: 0.5, y: 0.6 } });
    setTimeout(() => {
      fireLuxuryConfetti({ particleCount: 65, angle: 60, spread: 60, origin: { x: 0.1, y: 0.65 } });
      fireLuxuryConfetti({ particleCount: 65, angle: 120, spread: 60, origin: { x: 0.9, y: 0.65 } });
    }, 220);

    if (wishWrap) wishWrap.style.display = "none";
    revealWrap.classList.add("is-visible");
    revealCard.setAttribute("aria-hidden", "false");

    if (typeof gsap !== "undefined") {
      gsap.fromTo(
        revealCard,
        { rotationX: -70, opacity: 0, y: 20, transformPerspective: 1000 },
        {
          rotationX: 0,
          opacity: 1,
          y: 0,
          duration: 0.85,
          delay: 0.2,
          ease: "back.out(1.4)"
        }
      );
    }

    quest.complete("wish", "Surprise 5/5 unlocked: Happy 22nd Birthday!");
  });

  if (relightBtn) {
    relightBtn.addEventListener("click", () => {
      blownOut = false;
      revealWrap.classList.remove("is-visible");
      revealCard.setAttribute("aria-hidden", "true");
      if (wishWrap) wishWrap.style.display = "block";

      if (typeof gsap !== "undefined") {
        gsap.to(flames, {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.05,
          ease: "back.out(1.8)"
        });
        if (aura) {
          gsap.to(aura, { opacity: 1, scale: 1, duration: 0.55 });
        }
      }
    });
  }
}

/* ==========================================================================
   11. FLOATING AMBIENT AUDIO CONTROLLER (MP3 + GENTLE WEB AUDIO FALLBACK)
   ========================================================================== */

function initAmbientAudio() {
  const toggleBtn = document.getElementById("audio-toggle-btn");
  const statusText = document.getElementById("audio-status-text");
  const audioEl = document.getElementById("bg-audio");

  if (!toggleBtn || !statusText || !audioEl) {
    return {
      isPlaying: () => false,
      play: () => {},
      pause: () => {}
    };
  }

  audioEl.src = MEDIA_CONFIG.ambientSong;
  audioEl.volume = 0.5;

  let playing = false;
  let useSynthFallback = false;
  let synthState = null;

  audioEl.addEventListener("error", () => {
    useSynthFallback = true;
  });

  const updateUI = (state) => {
    playing = state;
    toggleBtn.classList.toggle("is-playing", state);
    toggleBtn.setAttribute("aria-pressed", String(state));
    statusText.textContent = state ? "Music On" : "Play Vibe";
  };

  const startSynthPad = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!synthState) {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 680;

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      const freqs = [261.63, 329.63, 392.0, 493.88, 587.33];
      const oscs = freqs.map((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = 0.14 / freqs.length;
        osc.connect(g);
        g.connect(filter);
        osc.start();
        return osc;
      });

      synthState = { ctx, masterGain, oscs };
    }

    if (synthState.ctx.state === "suspended") {
      synthState.ctx.resume();
    }
    synthState.masterGain.gain.cancelScheduledValues(synthState.ctx.currentTime);
    synthState.masterGain.gain.exponentialRampToValueAtTime(
      0.22,
      synthState.ctx.currentTime + 0.8
    );
  };

  const stopSynthPad = () => {
    if (!synthState) return;
    const now = synthState.ctx.currentTime;
    synthState.masterGain.gain.cancelScheduledValues(now);
    synthState.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
  };

  const play = async () => {
    if (useSynthFallback) {
      startSynthPad();
      updateUI(true);
      return;
    }

    try {
      await audioEl.play();
      updateUI(true);
    } catch (_err) {
      useSynthFallback = true;
      startSynthPad();
      updateUI(true);
    }
  };

  const pause = (fromLightbox = false) => {
    if (!playing) return;
    if (useSynthFallback) {
      stopSynthPad();
    } else {
      audioEl.pause();
    }
    updateUI(false);
    if (fromLightbox) {
      statusText.textContent = "Paused for Video";
    }
  };

  toggleBtn.addEventListener("click", () => {
    if (playing) {
      pause(false);
    } else {
      play();
    }
  });

  return {
    isPlaying: () => playing,
    play,
    pause
  };
}

/* ==========================================================================
   12. SCROLL REVEAL ANIMATIONS & SAFE HELPERS
   ========================================================================== */

function initScrollReveals() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.fromTo(
      el,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true
        }
      }
    );
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/;/g, ",");
}
