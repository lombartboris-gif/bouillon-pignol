// Mobile navigation
const burger = document.querySelector(".burger");
const nav = document.getElementById("nav");
const backdrop = document.querySelector(".nav-backdrop");
const mobileQuery = window.matchMedia("(max-width: 960px)");
if (burger && nav && backdrop) {
  const isOpen = () => nav.classList.contains("is-open");
  const toggleNav = (open, { restoreFocus = false } = {}) => {
    nav.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-visible", open);
    document.body.classList.toggle("nav-open", open);
    const mobileCta = document.querySelector(".mobile-cta");
    if (mobileCta) mobileCta.setAttribute("aria-hidden", open ? "true" : "false");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    if (open) nav.querySelector("a").focus({ preventScroll: true });
    else if (restoreFocus) burger.focus({ preventScroll: true });
  };
  burger.addEventListener("click", () => toggleNav(!isOpen()));
  backdrop.addEventListener("click", () => toggleNav(false));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { if (isOpen()) toggleNav(false); }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) toggleNav(false, { restoreFocus: true });
  });
  mobileQuery.addEventListener("change", (e) => { if (!e.matches && isOpen()) toggleNav(false); });
}

// Menu tabs
const tabs = [...document.querySelectorAll('[role="tab"]')];
const selectTab = (tab) => {
  tabs.forEach((t) => {
    const selected = t === tab;
    t.setAttribute("aria-selected", String(selected));
    t.tabIndex = selected ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
  });
};
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    const next = tabs[(i + dir + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

// Reveal on scroll
const revealTargets = document.querySelectorAll(
  ".intro, .booking__card, .menu__board, .reviews__inner, .hours__body, .value, .g, .private__body, .infos__body"
);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
