// Light / dark theme. The choice is remembered, and switching uses a circular
// view transition that grows from the toggle button where supported.
import { $, reducedMotion } from "./utils.js";
import { icons } from "./icons.js";

const KEY = "ovi-theme";

export function getTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === "light" ? "#f3f2ec" : "#0a0b0e";
  try { localStorage.setItem(KEY, theme); } catch {}
  document.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
}

export function toggleTheme(origin) {
  const next = getTheme() === "dark" ? "light" : "dark";
  if (!document.startViewTransition || reducedMotion()) { apply(next); return; }

  const r = origin?.getBoundingClientRect?.();
  const x = r ? r.left + r.width / 2 : window.innerWidth - 60;
  const y = r ? r.top + r.height / 2 : 40;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document.documentElement.classList.add("theme-switching");
  const vt = document.startViewTransition(() => apply(next));
  vt.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 700, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  });
  vt.finished.finally(() => document.documentElement.classList.remove("theme-switching"));
}

export function initTheme() {
  const actions = $(".nav__actions");
  if (!actions) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "icon-btn theme-btn";
  btn.setAttribute("data-magnetic", "0.4");
  btn.innerHTML = `<span class="theme-btn__icon theme-btn__sun">${icons.sun}</span><span class="theme-btn__icon theme-btn__moon">${icons.moon}</span>`;
  const label = () => btn.setAttribute("aria-label", getTheme() === "dark" ? "Switch to light theme" : "Switch to dark theme");
  label();
  btn.addEventListener("click", () => toggleTheme(btn));
  document.addEventListener("themechange", label);
  actions.prepend(btn);

  // Follow the system setting until the visitor picks a theme.
  window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    if (!saved) { document.documentElement.dataset.theme = e.matches ? "light" : "dark"; document.dispatchEvent(new CustomEvent("themechange")); label(); }
  });
}
