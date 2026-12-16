/* Murilo Portel Advocacia — interactions */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Letter-by-letter hero reveal ---------- */
  function splitLetters(el, baseDelay, step) {
    var text = el.textContent;
    el.textContent = "";
    el.setAttribute("aria-label", text);
    var i = 0;
    text.split(" ").forEach(function (word, w, arr) {
      var wordSpan = document.createElement("span");
      wordSpan.className = "word";
      wordSpan.setAttribute("aria-hidden", "true");
      word.split("").forEach(function (ch) {
        var c = document.createElement("span");
        c.className = "char";
        c.textContent = ch;
        c.style.setProperty("--d", (baseDelay + i * step).toFixed(3) + "s");
        wordSpan.appendChild(c);
        i++;
      });
      el.appendChild(wordSpan);
      if (w < arr.length - 1) el.appendChild(document.createTextNode(" "));
    });
  }

  if (!prefersReduced) {
    document.querySelectorAll(".reveal-letters").forEach(function (el) {
      var isTitle = el.classList.contains("hero__title");
      splitLetters(el, isTitle ? 0.9 : 0.55, isTitle ? 0.018 : 0.05);
    });
  }

  /* ---------- Scroll fade-in ---------- */
  var faders = document.querySelectorAll("main .fade-in:not(.hero .fade-in), .section .fade-in");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    faders.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    faders.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Nav scrolled state ---------- */
  var nav = document.querySelector(".nav");
  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu-mobile");
  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Footer year ---------- */
  document.getElementById("ano").textContent = String(new Date().getFullYear());
})();
