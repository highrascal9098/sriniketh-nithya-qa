(() => {
  "use strict";

  const doc = document;
  const body = doc.body;
  const header = doc.querySelector(".site-header");
  const menuBtn = doc.querySelector(".menu-btn");
  const mobileNav = doc.querySelector("#mobile-nav");
  const year = doc.querySelector("#year");

  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- header state ---------- */
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const focusables = () =>
    Array.from(
      mobileNav.querySelectorAll('a[href], button:not([disabled])')
    ).filter((el) => el.offsetParent !== null);

  const openMenu = () => {
    mobileNav.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close menu");
    body.classList.add("nav-open");
    const first = focusables()[0];
    if (first) first.focus({ preventScroll: true });
  };

  const closeMenu = (returnFocus = true) => {
    mobileNav.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
    body.classList.remove("nav-open");
    if (returnFocus) menuBtn.focus({ preventScroll: true });
  };

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      if (isOpen) closeMenu();
      else openMenu();
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMenu(false));
    });

    doc.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNav.hidden) {
        closeMenu();
        return;
      }

      if (event.key !== "Tab" || mobileNav.hidden) return;

      const items = focusables();
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1100 && !mobileNav.hidden) closeMenu(false);
    });
  }

  /* ---------- reveal on scroll ---------- */
  const revealItems = Array.from(doc.querySelectorAll("[data-reveal]"));

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  revealItems.forEach((el) => observer.observe(el));
})();
