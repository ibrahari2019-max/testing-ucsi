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

    const header = document.getElementById("header");
    if (header) {
      window.addEventListener("scroll", function () {
        header.classList.toggle("scrolled", window.scrollY > 30);
      });
    }

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function setMenuState(isOpen) {
      if (!menuToggle || !navLinks) return;
      navLinks.classList.toggle("active", isOpen);
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.className = isOpen ? "fas fa-xmark" : "fas fa-bars";
      } else {
        menuToggle.innerHTML = isOpen
          ? '<i class="fas fa-xmark"></i>'
          : '<i class="fas fa-bars"></i>';
      }
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    }

    if (menuToggle && navLinks) {
      menuToggle.addEventListener("click", function (e) {
        e.stopPropagation();
        const isOpen = !navLinks.classList.contains("active");
        setMenuState(isOpen);
      });

      navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setMenuState(false);
        });
      });

      document.addEventListener("click", function (e) {
        if (!navLinks.classList.contains("active")) return;
        const target = e.target;
        const clickedToggle = target === menuToggle || menuToggle.contains(target) || (target.closest && target.closest("#menuToggle"));
        if (!navLinks.contains(target) && !clickedToggle) {
          setMenuState(false);
        }
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && navLinks.classList.contains("active")) {
          setMenuState(false);
          menuToggle.focus();
        }
      });
    }

    // Scroll reveal
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (revealEls.length) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !("IntersectionObserver" in window)) {
        revealEls.forEach(function (el) {
          el.classList.add("visible");
        });
      } else {
        const observer = new IntersectionObserver(
          function (entries, obs) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        revealEls.forEach(function (el) {
          observer.observe(el);
        });
      }
    }

    const yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  });
})();
