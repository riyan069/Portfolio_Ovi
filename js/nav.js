// Navigation: glass bar after scrolling, hides on the way down and returns on
// the way up, a sliding indicator under the active section, a reading
// progress bar, and a full-screen menu on small screens.
import { $, $$, esc } from "./utils.js";
import { icons } from "./icons.js";
import { profile } from "../content/profile.js";

export function initNav() {
  const nav = $("[data-nav]");
  if (!nav) return;
  const links = $$(".nav__links a", nav);
  const indicator = $(".nav__indicator", nav);

  // Progress bar
  const bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  // Scroll state
  let lastY = window.scrollY, ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    nav.classList.toggle("is-scrolled", y > 24);
    const goingDown = y > lastY + 4;
    const goingUp = y < lastY - 4;
    if (goingDown && y > window.innerHeight * 0.7 && !document.body.classList.contains("menu-open")) nav.classList.add("is-hidden");
    if (goingUp || y < 80) nav.classList.remove("is-hidden");
    if (goingDown || goingUp) lastY = y;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Show the bar again when keyboard focus lands in it
  nav.addEventListener("focusin", () => nav.classList.remove("is-hidden"));

  // Sliding indicator
  let current = null;
  const moveTo = (a) => {
    if (!indicator) return;
    if (!a) { indicator.style.opacity = "0"; return; }
    indicator.style.opacity = "1";
    indicator.style.width = `${a.offsetWidth}px`;
    indicator.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  links.forEach((a) => {
    a.addEventListener("pointerenter", () => moveTo(a));
    a.addEventListener("pointerleave", () => moveTo(current));
  });
  window.addEventListener("resize", () => moveTo(current));

  // Active section
  const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const a = links.find((l) => l.getAttribute("href") === `#${e.target.id}`);
          links.forEach((l) => { l.classList.toggle("is-active", l === a); l.toggleAttribute("aria-current", l === a); });
          current = a || null;
          moveTo(current);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    const hero = $("#top");
    if (hero) {
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { current = null; links.forEach((l) => { l.classList.remove("is-active"); l.removeAttribute("aria-current"); }); moveTo(null); }
      }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);
    }
  }

  initMenu(nav, links);
}

function initMenu(nav, links) {
  const actions = $(".nav__actions", nav);
  const btn = document.createElement("button");
  btn.className = "icon-btn nav__menu-btn";
  btn.type = "button";
  btn.setAttribute("aria-label", "Open menu");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "mobile-menu");
  btn.innerHTML = '<span class="burger" aria-hidden="true"><span></span><span></span></span>';
  actions.appendChild(btn);

  const menu = document.createElement("div");
  menu.className = "menu";
  menu.id = "mobile-menu";
  menu.setAttribute("aria-hidden", "true");
  menu.innerHTML = `
    <nav class="menu__links" aria-label="Mobile">
      ${links
        .map((a, i) => `<a href="${esc(a.getAttribute("href"))}" style="--i:${i}" tabindex="-1"><span class="mono">0${i + 1}</span>${esc(a.textContent)}<span class="menu__arrow">${icons.arrow}</span></a>`)
        .join("")}
    </nav>
    <p class="menu__foot mono">${esc(profile.name)} · ${esc(profile.role)}</p>`;
  document.body.appendChild(menu);
  const menuLinks = $$("a", menu);

  const setOpen = (open) => {
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", String(!open));
    menuLinks.forEach((a) => (a.tabIndex = open ? 0 : -1));
    if (open) setTimeout(() => menuLinks[0]?.focus(), 250);
  };
  btn.addEventListener("click", () => setOpen(!document.body.classList.contains("menu-open")));
  menuLinks.forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setOpen(false); btn.focus(); }
  });
  window.matchMedia("(min-width: 901px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}
