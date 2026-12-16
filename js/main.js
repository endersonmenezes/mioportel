(function () {
  "use strict";

  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu-mobile");
  var mobileContact = document.querySelector(".mobile-contact");
  var hero = document.querySelector(".hero");
  var contact = document.getElementById("contato");
  var supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");
  var mobileQuery = window.matchMedia("(max-width: 720px)");

  function syncExpanded(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }

  function closeFallback(returnFocus) {
    menu.classList.remove("is-open");
    syncExpanded(false);
    if (returnFocus) toggle.focus();
  }

  function closeMenu() {
    if (supportsPopover) {
      if (menu.matches(":popover-open")) menu.hidePopover();
    } else {
      closeFallback(false);
    }
  }

  syncExpanded(false);

  if (supportsPopover) {
    menu.addEventListener("toggle", function (event) {
      syncExpanded(event.newState === "open");
    });
  } else {
    nav.classList.add("has-fallback");
    menu.removeAttribute("popover");
    toggle.removeAttribute("popovertarget");
    toggle.removeAttribute("popovertargetaction");

    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      syncExpanded(open);
    });

    document.addEventListener("click", function (event) {
      if (menu.classList.contains("is-open") && !nav.contains(event.target)) {
        closeFallback(true);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        closeFallback(true);
      }
    });
  }

  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });

  mobileQuery.addEventListener("change", function (event) {
    if (!event.matches) closeMenu();
  });

  var sectionLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));

  function setCurrent(id) {
    sectionLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  sectionLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var id = link.getAttribute("href").slice(1);
      setCurrent(id);
      var target = document.getElementById(id);
      if (target && target.hasAttribute("tabindex")) {
        target.focus({ preventScroll: true });
      }
    });
  });

  if ("IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    }, { rootMargin: "-22% 0px -62% 0px", threshold: 0 });

    document.querySelectorAll("main section[id]").forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  var ticking = false;

  function updateScrollState() {
    var scrollPosition = window.scrollY;
    nav.classList.toggle("is-scrolled", scrollPosition > 24);

    if (hero && contact && mobileContact) {
      var showAfter = hero.offsetHeight * 0.65;
      var hideBefore = contact.offsetTop + contact.offsetHeight * 0.35;
      var showContact = scrollPosition > showAfter && scrollPosition + window.innerHeight < hideBefore;
      mobileContact.classList.toggle("is-visible", showContact);
    }
    ticking = false;
  }

  function requestScrollUpdate() {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  updateScrollState();

  document.getElementById("ano").textContent = String(new Date().getFullYear());
})();
