(function () {
  "use strict";

  function initPreloader() {
    const preloader = document.getElementById("ucsi-preloader");
    const progressBar = document.getElementById("preloader-progress-bar");
    if (!preloader) return;

    let preloaderDone = false;
    function dismissPreloader() {
      if (preloaderDone) return;
      preloaderDone = true;
      if (progressBar) progressBar.style.width = "100%";
      setTimeout(function () {
        preloader.classList.add("is-hidden");
        document.body.classList.remove("preloader-active");
      }, 180);
    }

    const params = new URLSearchParams(window.location.search);
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (params.get("autostart") === "1" || reduced || document.readyState === "complete") {
      dismissPreloader();
    } else {
      window.addEventListener("load", function () {
        setTimeout(dismissPreloader, 240);
      });
      setTimeout(dismissPreloader, 1500);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPreloader();
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    // Mobile drawer close on link click
    document.querySelectorAll("[data-mobile-nav-close]").forEach(function (el) {
      el.addEventListener("click", function () {
        const drawer = document.getElementById("mobileNavDrawer");
        if (drawer && window.bootstrap) {
          const instance = window.bootstrap.Offcanvas.getInstance(drawer);
          if (instance) instance.hide();
        }
      });
    });

    // Mobile accordion toggle
    document.querySelectorAll("[data-mobile-accordion]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetId = btn.getAttribute("data-mobile-accordion");
        const target = targetId ? document.getElementById(targetId) : null;
        if (target) {
          const isOpen = target.classList.toggle("is-open");
          btn.setAttribute("aria-expanded", String(isOpen));
        }
      });
    });

    // Desktop dropdown toggle support for keyboard/touch
    document.querySelectorAll(".nav-item-ucsi.has-dropdown > .nav-link-ucsi").forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (window.innerWidth >= 992) {
          const parent = link.closest(".has-dropdown");
          if (parent) {
            event.preventDefault();
            const isOpen = parent.classList.toggle("is-open");
            link.setAttribute("aria-expanded", String(isOpen));
          }
        }
      });
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".nav-item-ucsi.has-dropdown")) {
        document.querySelectorAll(".nav-item-ucsi.has-dropdown").forEach(function (item) {
          item.classList.remove("is-open");
          const link = item.querySelector(".nav-link-ucsi");
          if (link) link.setAttribute("aria-expanded", "false");
        });
      }
    });

    // Scroll reveal animations
    const revealItems = Array.from(document.querySelectorAll(".ucsi-reveal"));
    if (revealItems.length) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !("IntersectionObserver" in window)) {
        revealItems.forEach(function (el) {
          el.classList.add("is-visible");
        });
      } else {
        const observer = new IntersectionObserver(
          function (entries, obs) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
        );
        revealItems.forEach(function (el) {
          observer.observe(el);
        });
      }
    }
  });
})();
