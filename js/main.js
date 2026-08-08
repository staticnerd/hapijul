/* ==========================================================================
   HAPIJUL RAHAMAN — PERSONAL WEBSITE
   main.js — navigation, reveal animations, hero sequence, testimonial
   slider, project modal, blog filter, contact form.
   No external libraries — kept deliberately light for fast loading.

   Reliability note: every feature below is wrapped in its own try/catch
   so one broken feature can never take another down with it. The reveal
   safety net a few lines down guarantees page content is never left
   invisible, even if a script error happens or a browser lacks
   IntersectionObserver.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  function safe(fn) {
    try { fn(); } catch (err) {
      if (window.console && console.error) console.error("[site script]", err);
    }
  }

  /* ---------------- Reveal safety net — runs first, independent of ----------
     everything else below. Guarantees .reveal content is never stuck
     invisible if IntersectionObserver is unsupported, a later script
     throws, or the observer simply never fires for some element. ------- */
  var revealEls = document.querySelectorAll(".reveal");
  function showAllReveals() {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }
  if (revealEls.length) {
    if (reduceMotion || !hasIO) {
      showAllReveals();
    } else {
      setTimeout(showAllReveals, 3000); // backstop, overridden by the real observer below
    }
  }

  /* ---------------- Header: scroll state + active link ---------------- */
  safe(function () {
    var header = document.querySelector(".site-header");
    var sections = document.querySelectorAll("main [id]");
    var navLinks = document.querySelectorAll(".nav-desktop a[href*='#'], .nav-mobile a[href*='#']");

    function onScroll() {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
      safe(toggleBackToTop);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (sections.length && navLinks.length && hasIO) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              var hash = link.getAttribute("href").split("#")[1];
              link.classList.toggle("is-active", hash === id);
            });
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach(function (s) { observer.observe(s); });
    }
  });

  /* ---------------- Mobile nav ---------------- */
  safe(function () {
    var navToggle = document.querySelector(".nav-toggle");
    var navMobile = document.querySelector(".nav-mobile");
    if (navToggle && navMobile) {
      navToggle.addEventListener("click", function () {
        var isOpen = navMobile.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        document.body.style.overflow = isOpen ? "hidden" : "";
      });
      navMobile.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          navMobile.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
          document.body.style.overflow = "";
        });
      });
    }
  });

  /* ---------------- Back to top ---------------- */
  var backToTop = document.querySelector(".back-to-top");
  function toggleBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle("is-visible", window.scrollY > 700);
  }
  safe(function () {
    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      });
    }
  });

  /* ---------------- Footer year ---------------- */
  safe(function () {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  });

  /* ---------------- Scroll reveal (real observer; safety net above already
     guarantees visibility no matter what happens here) ---------------- */
  safe(function () {
    if (!revealEls.length || reduceMotion || !hasIO) return;
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  });

  /* ---------------- Hero stat count-up ---------------- */
  safe(function () {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    function countUp(el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduceMotion || isNaN(target)) { el.textContent = (isNaN(target) ? el.textContent : target) + suffix; return; }
      var duration = 1100;
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    if (!hasIO) {
      counters.forEach(countUp);
      return;
    }
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          countUp(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  });

  /* ---------------- Testimonial slider ---------------- */
  safe(function () {
    var track = document.querySelector(".testi-track");
    if (!track) return;
    var slides = track.querySelectorAll(".testi-slide");
    var dotsWrap = document.querySelector(".testi-dots");
    var prevBtn = document.querySelector(".testi-arrow.prev");
    var nextBtn = document.querySelector(".testi-arrow.next");
    var index = 0;

    function perView() {
      if (window.innerWidth >= 1080) return 3;
      if (window.innerWidth >= 760) return 2;
      return 1;
    }
    function maxIndex() { return Math.max(0, slides.length - perView()); }
    function render() {
      var slideWidth = 100 / perView();
      track.style.transform = "translateX(-" + (index * slideWidth) + "%)";
      if (dotsWrap) {
        dotsWrap.querySelectorAll(".testi-dot").forEach(function (d, i) {
          d.classList.toggle("is-active", i === index);
        });
      }
    }
    if (dotsWrap) {
      for (var i = 0; i <= maxIndex(); i++) {
        var dot = document.createElement("button");
        dot.className = "testi-dot";
        dot.setAttribute("aria-label", "Go to testimonial group " + (i + 1));
        (function (idx) {
          dot.addEventListener("click", function () { index = idx; render(); });
        })(i);
        dotsWrap.appendChild(dot);
      }
    }
    if (prevBtn) prevBtn.addEventListener("click", function () {
      index = index <= 0 ? maxIndex() : index - 1;
      render();
    });
    if (nextBtn) nextBtn.addEventListener("click", function () {
      index = index >= maxIndex() ? 0 : index + 1;
      render();
    });
    window.addEventListener("resize", function () {
      index = Math.min(index, maxIndex());
      render();
    });
    render();
  });

  /* ---------------- Project modal ---------------- */
  safe(function () {
    var modalOverlay = document.querySelector(".modal-overlay");
    if (!modalOverlay) return;
    var modalPanel = modalOverlay.querySelector(".modal-panel");
    var modalClose = modalOverlay.querySelector(".modal-close");
    var openers = document.querySelectorAll("[data-project-card]");
    var lastFocused = null;

    function fillModal(card) {
      var data = card.dataset;
      var map = {
        title: "m-title", role: "m-role", location: "m-location", client: "m-client",
        type: "m-type", value: "m-value", floors: "m-floors", duration: "m-duration"
      };
      Object.keys(map).forEach(function (key) {
        var target = modalPanel.querySelector("[data-" + map[key] + "]");
        if (target) target.textContent = data[key] || "";
      });
      var respWrap = modalPanel.querySelector("[data-m-responsibilities]");
      var achWrap = modalPanel.querySelector("[data-m-achievements]");
      if (respWrap) {
        respWrap.innerHTML = "";
        (data.responsibilities || "").split("|").filter(Boolean).forEach(function (t) {
          respWrap.insertAdjacentHTML("beforeend", '<li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10.5l3.8 3.8L16 6"/></svg><span></span></li>');
          respWrap.lastElementChild.querySelector("span").textContent = t.trim();
        });
      }
      if (achWrap) {
        achWrap.innerHTML = "";
        (data.achievements || "").split("|").filter(Boolean).forEach(function (t) {
          achWrap.insertAdjacentHTML("beforeend", '<li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 2l2.2 4.6 5 .7-3.6 3.6.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.6 5-.7z"/></svg><span></span></li>');
          achWrap.lastElementChild.querySelector("span").textContent = t.trim();
        });
      }
    }

    function onKeydown(e) { if (e.key === "Escape") closeModal(); }
    function openModal(card) {
      lastFocused = document.activeElement;
      fillModal(card);
      modalOverlay.classList.add("is-open");
      document.body.classList.add("modal-open");
      if (modalClose) modalClose.focus();
      document.addEventListener("keydown", onKeydown);
    }
    function closeModal() {
      modalOverlay.classList.remove("is-open");
      document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", onKeydown);
      if (lastFocused) lastFocused.focus();
    }
    openers.forEach(function (card) {
      card.addEventListener("click", function () { safe(function () { openModal(card); }); });
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); safe(function () { openModal(card); }); }
      });
    });
    if (modalClose) modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) closeModal();
    });
  });

  /* ---------------- Project / Blog filter ---------------- */
  safe(function () {
    var filterBar = document.querySelector(".filter-bar");
    if (!filterBar) return;
    var filterBtns = filterBar.querySelectorAll(".filter-btn");
    var items = document.querySelectorAll("[data-category]");
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var filter = btn.getAttribute("data-filter");
        items.forEach(function (item) {
          var show = filter === "all" || item.getAttribute("data-category") === filter;
          item.style.display = show ? "" : "none";
        });
      });
    });
  });

  /* ---------------- Contact form ---------------- */
  safe(function () {
    var form = document.querySelector("#contact-form");
    if (!form) return;
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#cf-name");
      var email = form.querySelector("#cf-email");
      var message = form.querySelector("#cf-message");
      var valid = true;

      [name, email, message].forEach(function (field) { field.style.borderColor = ""; });

      if (!name.value.trim()) { name.style.borderColor = "var(--danger)"; valid = false; }
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) { email.style.borderColor = "var(--danger)"; valid = false; }
      if (!message.value.trim()) { message.style.borderColor = "var(--danger)"; valid = false; }

      if (!valid) {
        status.textContent = "Please fill in your name, a valid email, and a message before sending.";
        status.className = "form-status is-error";
        return;
      }

      /*
        This form currently only validates on the client. A static site
        cannot send email by itself — connect it to a form backend
        (Formspree, Web3Forms, Netlify Forms, etc.) by pointing the
        <form action="..."> at the endpoint it gives you. See README.md
        section "Connecting the contact form" for the two-minute setup.
      */
      status.textContent = "Thanks — your message is ready to send. Finish connecting the form backend (see README.md) so messages reach your inbox.";
      status.className = "form-status is-success";
      form.reset();
    });
  });

})();
