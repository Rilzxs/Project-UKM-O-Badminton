/* =========================================================
   animasi.js — Engine Animasi Pameran "Game Changer"
   UKM-O Badminton Politeknik Negeri Jember
   ========================================================= */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  /* ---------- 1. Scroll Progress Beam & Sticky Navbar ---------- */
  function initScrollChrome() {
    if (prefersReduced) return;

    var barWrap = document.createElement("div");
    barWrap.className = "gc-progress";
    barWrap.setAttribute("aria-hidden", "true");
    var bar = document.createElement("div");
    bar.className = "gc-progress__bar";
    barWrap.appendChild(bar);
    document.body.appendChild(barWrap);

    var nav = document.querySelector(".site-nav");
    var ticking = false;

    function update() {
      ticking = false;
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";

      if (nav) {
        nav.classList.toggle("is-scrolled", scrollTop > 12);
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ---------- 2. Navigasi Internal Tracking (untuk Intro Beranda) ---------- */
  function initInternalNavTracking() {
    document.addEventListener("click", function (e) {
      var link = e.target.closest("a[href]");
      if (!link) return;
      var href = link.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:")) return;
      try {
        sessionStorage.setItem("gc_internal_nav", "1");
      } catch (_) {}
    });
  }

  /* ---------- 3. Intro Court-Break Curtain (Beranda) ---------- */
  function createIntroOverlay() {
    var overlay = document.createElement("div");
    overlay.className = "gc-intro";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Intro UKM-O Badminton");
    overlay.innerHTML =
      '<svg class="gc-intro__court" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '  <rect class="gc-intro__line" x="140" y="90" width="920" height="520" fill="none" stroke="rgba(186,230,253,0.55)" stroke-width="2.5"/>' +
      '  <line class="gc-intro__line" x1="600" y1="90" x2="600" y2="610" stroke="rgba(251,191,36,0.75)" stroke-width="3" stroke-dasharray="10 8"/>' +
      '  <line class="gc-intro__line" x1="140" y1="160" x2="1060" y2="160" stroke="rgba(186,230,253,0.4)" stroke-width="2"/>' +
      '  <line class="gc-intro__line" x1="140" y1="540" x2="1060" y2="540" stroke="rgba(186,230,253,0.4)" stroke-width="2"/>' +
      '  <line class="gc-intro__line" x1="420" y1="90" x2="420" y2="610" stroke="rgba(186,230,253,0.4)" stroke-width="2"/>' +
      '  <line class="gc-intro__line" x1="780" y1="90" x2="780" y2="610" stroke="rgba(186,230,253,0.4)" stroke-width="2"/>' +
      "</svg>" +
      '<div class="gc-intro__shuttle-wrap">' +
      '  <span class="gc-intro__ring"></span>' +
      '  <span class="gc-intro__ring gc-intro__ring--2"></span>' +
      '  <img class="gc-intro__logo" src="../assets/img/logo.png" alt="Logo UKM-O Badminton">' +
      "</div>" +
      '<div class="gc-intro__title">UKM-O BADMINTON</div>' +
      '<div class="gc-intro__sub">Politeknik Negeri Jember</div>' +
      '<div class="gc-intro__bar"><div class="gc-intro__bar-fill"></div></div>' +
      '<div class="gc-intro__skip">Klik atau tekan tombol apa saja untuk melewati</div>';
    return overlay;
  }

  function playIntro(hero) {
    if (prefersReduced) return;
    if (document.querySelector(".gc-intro")) return;

    var overlay = createIntroOverlay();
    document.body.appendChild(overlay);

    var dismissed = false;
    var autoTimer = null;

    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      if (autoTimer) clearTimeout(autoTimer);
      overlay.classList.add("is-leaving");
      if (hero) {
        hero.classList.remove("is-animated");
        void hero.offsetWidth;
        hero.classList.add("is-animated");
      }
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 760);
    }

    overlay.addEventListener("click", dismiss);
    window.addEventListener(
      "keydown",
      function onKey() {
        window.removeEventListener("keydown", onKey);
        dismiss();
      },
      { once: true }
    );

    autoTimer = setTimeout(dismiss, 1280);
  }

  function initHomeExhibition() {
    var hero = document.querySelector(".hero");
    if (!hero) return;

    hero.classList.add("is-animated");

    var isReload = false;
    try {
      var entries = performance.getEntriesByType && performance.getEntriesByType("navigation");
      if (entries && entries.length > 0 && entries[0].type === "reload") {
        isReload = true;
      }
    } catch (_) {}

    var cameInternally = false;
    try {
      cameInternally = sessionStorage.getItem("gc_internal_nav") === "1";
      sessionStorage.removeItem("gc_internal_nav");
    } catch (_) {}

    if (!prefersReduced && (isReload || !cameInternally)) {
      playIntro(hero);
    }

    initHeroCourtCanvas(hero);
  }

  /* ---------- 4. Hero Interactive Badminton Court & Shuttlecock Canvas ---------- */
  function initHeroCourtCanvas(hero) {
    if (prefersReduced) return;

    var canvas = document.createElement("canvas");
    canvas.className = "gc-hero-canvas";
    canvas.setAttribute("aria-hidden", "true");
    hero.insertBefore(canvas, hero.querySelector(".hero__content"));

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      var rect = hero.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    /* Partikel bulu/debu lapangan bercahaya */
    var motes = [];
    for (var i = 0; i < 28; i++) {
      motes.push({
        x: Math.random(),
        y: Math.random(),
        r: 1 + Math.random() * 2.2,
        vx: -0.00025 - Math.random() * 0.00045,
        vy: (Math.random() - 0.5) * 0.0003,
        alpha: 0.25 + Math.random() * 0.55,
        gold: i % 5 === 0
      });
    }

    hero.addEventListener("click", function (e) {
      if (e.target.closest("a, button")) return;
      spawnSmashSparks(e.clientX, e.clientY, 12);
    });

    function render() {
      ctx.clearRect(0, 0, width, height);

      /* Partikel debu lapangan */
      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        m.x += m.vx;
        m.y += m.vy;
        if (m.x < 0) m.x = 1;
        if (m.y < 0) m.y = 1;
        if (m.y > 1) m.y = 0;

        ctx.fillStyle = m.gold
          ? "rgba(251, 191, 36, " + m.alpha + ")"
          : "rgba(186, 230, 253, " + m.alpha + ")";
        ctx.beginPath();
        ctx.arc(m.x * width, m.y * height, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  /* ---------- 5. Scroll Reveal Engine ---------- */
  function initScrollReveal() {
    var selectors = [
      ".page-head",
      ".quick .feature-card",
      ".intro",
      ".about-hero",
      ".history",
      ".vm-card",
      ".values__heading",
      ".values__card",
      ".about-closing",
      ".section-title",
      ".award",
      ".gallery__item",
      ".contact-card",
      ".location",
      ".banner",
      ".features .feature-card",
      ".bagan",
      ".pengurus",
      ".info-item"
    ];

    var targets = Array.prototype.slice.call(document.querySelectorAll(selectors.join(", ")));
    if (targets.length === 0) return;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      return;
    }

    /* Beri stagger delay berdasarkan urutan dalam parent */
    var parentCounters = new WeakMap();
    targets.forEach(function (el) {
      if (el.hidden) return;
      var parent = el.parentElement || document.body;
      var count = parentCounters.get(parent) || 0;
      parentCounters.set(parent, count + 1);

      var delay = Math.min(count * 65, 420);
      el.style.setProperty("--gc-delay", delay + "ms");
      el.classList.add("gc-reveal");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });

    /* Pastikan item yang terlihat di layar langsung muncul tanpa menunggu */
    requestAnimationFrame(function () {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      targets.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      });
    });

    /* Saat filter chip diklik, animasikan item yang baru muncul */
    document.querySelectorAll("[data-filter-bar]").forEach(function (bar) {
      bar.addEventListener("click", function (e) {
        var chip = e.target.closest(".chip");
        if (!chip) return;
        var targetSel = bar.getAttribute("data-filter-target");
        var container = targetSel ? document.querySelector(targetSel) : null;
        if (!container) return;

        requestAnimationFrame(function () {
          var visibleItems = container.querySelectorAll("[data-category]:not([hidden])");
          Array.prototype.forEach.call(visibleItems, function (item, idx) {
            item.classList.add("is-visible");
            item.style.setProperty("--gc-delay", "0ms");
            item.classList.remove("gc-filter-pop");
            void item.offsetWidth;
            item.style.animationDelay = Math.min(idx * 45, 320) + "ms";
            item.classList.add("gc-filter-pop");
          });
        });
      });
    });
  }

  /* ---------- 6. 3D Perspective Tilt + Spotlight Glare ---------- */
  function initTiltCards() {
    if (prefersReduced || !isFinePointer) return;

    var cardSelectors = [
      ".feature-card",
      ".award",
      ".values__card",
      ".vm-card",
      ".pengurus",
      ".contact-card",
      ".gallery__item"
    ];

    var cards = document.querySelectorAll(cardSelectors.join(", "));
    Array.prototype.forEach.call(cards, function (card) {
      card.classList.add("gc-tilt");
      var maxTilt = card.classList.contains("gallery__item") || card.classList.contains("contact-card") ? 4 : 7;

      card.addEventListener("pointerenter", function () {
        card.style.transitionDelay = "0ms";
      });

      card.addEventListener("pointermove", function (e) {
        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;

        var rx = (0.5 - py) * maxTilt * 2;
        var ry = (px - 0.5) * maxTilt * 2;

        card.style.setProperty("--gc-mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--gc-my", (py * 100).toFixed(1) + "%");
        card.style.transform =
          "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-4px)";
      });

      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
  }

  /* ---------- 7. Magnetic Buttons + Smash Ripple & Spark Burst ---------- */
  function spawnSmashSparks(x, y, count) {
    if (prefersReduced) return;
    var colors = ["#38bdf8", "#fbbf24", "#138afa", "#ffffff"];

    var ripple = document.createElement("span");
    ripple.className = "gc-ripple";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    document.body.appendChild(ripple);
    setTimeout(function () {
      if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
    }, 600);

    for (var i = 0; i < count; i++) {
      var spark = document.createElement("span");
      spark.className = "gc-spark";
      var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      var dist = 28 + Math.random() * 48;
      spark.style.left = x + "px";
      spark.style.top = y + "px";
      spark.style.background = colors[i % colors.length];
      spark.style.setProperty("--tx", (Math.cos(angle) * dist).toFixed(1) + "px");
      spark.style.setProperty("--ty", (Math.sin(angle) * dist).toFixed(1) + "px");
      document.body.appendChild(spark);

      (function (el) {
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 650);
      })(spark);
    }
  }

  function initMagneticButtons() {
    if (prefersReduced) return;

    if (isFinePointer) {
      var magneticEls = document.querySelectorAll(".btn, .about-hero__button, .modal__button");
      Array.prototype.forEach.call(magneticEls, function (btn) {
        btn.addEventListener("pointermove", function (e) {
          var rect = btn.getBoundingClientRect();
          var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
          var dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
          btn.style.transform = "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0)";
        });
        btn.addEventListener("pointerleave", function () {
          btn.style.transform = "";
        });
      });
    }

    document.addEventListener("click", function (e) {
      var interactive = e.target.closest(".btn, .about-hero__button, .chip, .award, .feature-card, .modal__button");
      if (!interactive) return;
      if (!e.clientX && !e.clientY) return;

      var isAward = interactive.classList.contains("award") && !interactive.classList.contains("award--more");
      spawnSmashSparks(e.clientX, e.clientY, isAward ? 16 : 8);
    });
  }

  /* ---------- 8. Polish Khusus Halaman (Dashboard & Prestasi) ---------- */
  function initPageAccents() {
    /* Animasi tangan melambai di Dashboard */
    var heading = document.querySelector(".page-head__title");
    if (heading && heading.textContent.indexOf("👋") !== -1) {
      heading.innerHTML = heading.innerHTML.replace("👋", '<span class="gc-wave" aria-hidden="true">👋</span>');
    }

    /* Selebrasi konfeti ringan saat modal Prestasi terbuka lewat keyboard */
    var awards = document.querySelectorAll(".award:not(.award--more)");
    Array.prototype.forEach.call(awards, function (award) {
      award.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          var rect = award.getBoundingClientRect();
          spawnSmashSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
        }
      });
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initInternalNavTracking();
    initScrollChrome();
    initHomeExhibition();
    initScrollReveal();
    initTiltCards();
    initMagneticButtons();
    initPageAccents();
  });
})();
