// Custom cursor: a precise dot plus a trailing ring that grows over links and
// shows a short label over elements with data-cursor="Label".
import { finePointer, reducedMotion, lerp } from "./utils.js";

const INTERACTIVE = "a, button, [data-magnetic], [data-tilt], .principle, .chips li, .marquee__item, input";

export function initCursor() {
  if (!finePointer()) return;

  const root = document.documentElement;
  root.classList.add("has-cursor");

  const el = document.createElement("div");
  el.className = "cursor";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<div class="cursor__ring"><span class="cursor__label"></span></div><div class="cursor__dot"></div>';
  document.body.appendChild(el);
  const ring = el.querySelector(".cursor__ring");
  const dot = el.querySelector(".cursor__dot");
  const label = el.querySelector(".cursor__label");

  const pos = { x: innerWidth / 2, y: innerHeight / 2 };
  const ringPos = { ...pos };
  const smooth = reducedMotion() ? 1 : 0.2;
  let visible = false;

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    pos.x = e.clientX;
    pos.y = e.clientY;
    if (!visible) {
      visible = true;
      ringPos.x = pos.x;
      ringPos.y = pos.y;
      el.classList.add("is-visible");
    }
  }, { passive: true });

  document.addEventListener("pointerover", (e) => {
    const target = e.target.closest?.(INTERACTIVE);
    const labelled = e.target.closest?.("[data-cursor]");
    el.classList.toggle("is-hover", Boolean(target));
    el.classList.toggle("is-text", Boolean(e.target.closest?.("input, textarea")));
    // Over the portrait the ring turns into a thin outline so the colour lens
    // underneath stays visible.
    el.classList.toggle("is-lens", Boolean(e.target.closest?.("[data-cursor-lens]")));
    if (labelled) {
      label.textContent = labelled.dataset.cursor;
      el.classList.add("is-label");
    } else {
      el.classList.remove("is-label");
    }
  });

  document.addEventListener("pointerdown", () => el.classList.add("is-down"));
  document.addEventListener("pointerup", () => el.classList.remove("is-down"));
  root.addEventListener("pointerleave", () => { el.classList.remove("is-visible"); visible = false; });

  (function tick() {
    ringPos.x = lerp(ringPos.x, pos.x, smooth);
    ringPos.y = lerp(ringPos.y, pos.y, smooth);
    dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
    requestAnimationFrame(tick);
  })();
}
