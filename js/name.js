// Hero name: letters near the pointer get heavier and lift slightly, so moving
// across the name feels like running a finger over type. Uses the variable
// weight axis of Space Grotesk.
import { $, $$, finePointer, reducedMotion } from "./utils.js";

const BASE = 500, MAX = 700, LIFT = 7, RANGE = 190;

export function initName() {
  const name = $("[data-name]");
  if (!name || !finePointer() || reducedMotion()) return;
  const hero = name.closest("section") || document.body;
  const letters = $$(".ch", name).map((el) => ({ el, w: BASE, lift: 0, tw: BASE, tl: 0 }));
  let pointer = null, running = false;

  const settle = () => {
    let moving = false;
    for (const l of letters) {
      if (pointer) {
        const r = l.el.getBoundingClientRect();
        const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
        const f = Math.max(0, 1 - d / RANGE);
        const e = f * f * (3 - 2 * f); // smoothstep
        l.tw = BASE + (MAX - BASE) * e;
        l.tl = LIFT * e;
      } else {
        l.tw = BASE;
        l.tl = 0;
      }
      l.w += (l.tw - l.w) * 0.16;
      l.lift += (l.tl - l.lift) * 0.16;
      if (Math.abs(l.tw - l.w) > 0.5 || Math.abs(l.tl - l.lift) > 0.05) moving = true;
      l.el.style.setProperty("--w", l.w.toFixed(1));
      l.el.style.translate = `0 ${(-l.lift).toFixed(2)}px`;
    }
    if (moving || pointer) requestAnimationFrame(settle);
    else running = false;
  };

  const kick = () => { if (!running) { running = true; requestAnimationFrame(settle); } };

  hero.addEventListener("pointermove", (e) => { pointer = { x: e.clientX, y: e.clientY }; kick(); }, { passive: true });
  hero.addEventListener("pointerleave", () => { pointer = null; kick(); });
}
