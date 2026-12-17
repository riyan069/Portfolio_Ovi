// Magnetic elements: [data-magnetic] (optional strength, default 0.35) lean
// towards the pointer and spring back when it leaves. Buttons also get their
// hover fill started from the point where the pointer entered.
import { finePointer, reducedMotion } from "./utils.js";

export function initMagnetic() {
  // Fill origin for .btn works for every pointer type.
  const setOrigin = (btn, e) => {
    const r = btn.getBoundingClientRect();
    btn.style.setProperty("--bx", `${e.clientX - r.left}px`);
    btn.style.setProperty("--by", `${e.clientY - r.top}px`);
  };
  document.addEventListener("pointerover", (e) => {
    const btn = e.target.closest?.(".btn");
    if (btn && !btn.contains(e.relatedTarget)) setOrigin(btn, e);
  });
  document.addEventListener("pointerout", (e) => {
    const btn = e.target.closest?.(".btn");
    if (btn && !btn.contains(e.relatedTarget)) setOrigin(btn, e);
  });

  if (!finePointer() || reducedMotion()) return;

  let active = null;

  const release = (el) => {
    el.classList.remove("is-magnetized");
    el.style.transform = "";
    const inner = el.querySelector(".btn__label, .nav__logo-mark");
    if (inner) inner.style.transform = "";
  };

  window.addEventListener("pointermove", (e) => {
    const el = e.target.closest?.("[data-magnetic]");
    if (active && active !== el) { release(active); active = null; }
    if (!el) return;
    active = el;
    const strength = parseFloat(el.dataset.magnetic) || 0.35;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.classList.add("is-magnetized");
    el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
    const inner = el.querySelector(".btn__label, .nav__logo-mark");
    if (inner) inner.style.transform = `translate(${dx * strength * 0.35}px, ${dy * strength * 0.35}px)`;
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", () => { if (active) release(active); active = null; });
}
