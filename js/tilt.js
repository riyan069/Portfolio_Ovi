// 3D tilt for [data-tilt] cards (value = max degrees, default 7) with a glare
// that follows the pointer, plus a shared spotlight for [data-spotlight] cards
// whose borders light up as the pointer moves across the whole grid.
import { $$, finePointer, reducedMotion } from "./utils.js";

export function initTilt() {
  if (!finePointer() || reducedMotion()) return;

  for (const card of $$("[data-tilt]")) {
    const max = parseFloat(card.dataset.tilt) || 7;
    let raf = 0, cur = { x: 0, y: 0 }, target = { x: 0, y: 0 }, hovering = false;

    const step = () => {
      cur.x += (target.x - cur.x) * 0.12;
      cur.y += (target.y - cur.y) * 0.12;
      card.style.transform = `perspective(1000px) rotateX(${cur.x.toFixed(2)}deg) rotateY(${cur.y.toFixed(2)}deg) translateZ(0)`;
      if (hovering || Math.abs(cur.x - target.x) > 0.01 || Math.abs(cur.y - target.y) > 0.01) {
        raf = requestAnimationFrame(step);
      } else {
        card.style.transform = "";
        raf = 0;
      }
    };

    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      target.x = (0.5 - py) * max;
      target.y = (px - 0.5) * max;
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      card.style.setProperty("--px", px.toFixed(3));
      card.style.setProperty("--py", py.toFixed(3));
      hovering = true;
      if (!raf) raf = requestAnimationFrame(step);
    });
    card.addEventListener("pointerleave", () => {
      hovering = false;
      card.style.setProperty("--px", "0.5");
      card.style.setProperty("--py", "0.5");
      target.x = target.y = 0;
      if (!raf) raf = requestAnimationFrame(step);
    });
  }

  for (const group of $$("[data-spotlight-group]")) {
    const cards = $$("[data-spotlight]", group);
    group.addEventListener("pointermove", (e) => {
      for (const c of cards) {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--sx", `${e.clientX - r.left}px`);
        c.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }
    });
  }
}
