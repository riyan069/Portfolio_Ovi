// Interactive dot field behind the page. Dots drift away from the pointer and
// light up in the accent colour, then ease back into the grid.
import { reducedMotion } from "./utils.js";

const GAP = 30; // px between dots
const RADIUS = 170; // pointer influence radius
const PUSH = 18; // max displacement

export function initField() {
  const canvas = document.createElement("canvas");
  canvas.className = "field";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");

  let w = 0, h = 0, dots = [];
  let dotRGB = "255,255,255", hotRGB = "198,242,78";
  const pointer = { x: -9999, y: -9999, active: false };
  const still = reducedMotion();
  let raf = 0, t = 0;

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    dotRGB = cs.getPropertyValue("--field-dot").trim() || dotRGB;
    hotRGB = cs.getPropertyValue("--field-hot").trim() || hotRGB;
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cols = Math.ceil(w / GAP) + 1;
    const rows = Math.ceil(h / GAP) + 1;
    const ox = (w - (cols - 1) * GAP) / 2;
    const oy = (h - (rows - 1) * GAP) / 2;
    dots = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = ox + c * GAP, y = oy + r * GAP;
        dots.push({ bx: x, by: y, x, y, glow: 0 });
      }
    }
    if (still) draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    t += 0.012;
    for (const d of dots) {
      let tx = d.bx, ty = d.by, target = 0;
      if (pointer.active) {
        const dx = d.bx - pointer.x, dy = d.by - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < RADIUS) {
          const f = 1 - dist / RADIUS;
          const ease = f * f;
          const k = dist || 1;
          tx += (dx / k) * PUSH * ease;
          ty += (dy / k) * PUSH * ease;
          target = ease;
        }
      }
      // Ease towards the target so motion feels springy, not snappy.
      d.x += (tx - d.x) * 0.14;
      d.y += (ty - d.y) * 0.14;
      d.glow += (target - d.glow) * 0.12;

      const wave = still ? 0 : (Math.sin(t + d.bx * 0.012 + d.by * 0.009) + 1) * 0.03;
      d.a = 0.09 + wave + d.glow * 0.75;
    }

    // Resting dots are tiny, so draw them as squares in one colour (cheap);
    // only the few dots near the pointer get round, accent-coloured shapes.
    ctx.fillStyle = `rgb(${dotRGB})`;
    for (const d of dots) {
      if (d.glow > 0.04) continue;
      ctx.globalAlpha = d.a;
      ctx.fillRect(d.x - 0.9, d.y - 0.9, 1.8, 1.8);
    }
    ctx.fillStyle = `rgb(${hotRGB})`;
    for (const d of dots) {
      if (d.glow <= 0.04) continue;
      ctx.globalAlpha = Math.min(1, d.a);
      ctx.beginPath();
      ctx.arc(d.x, d.y, 0.9 + d.glow * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function loop() {
    draw();
    raf = requestAnimationFrame(loop);
  }

  readColors();
  resize();
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("themechange", () => { readColors(); if (still) draw(); });

  if (still) return;

  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => (pointer.active = false));
  window.addEventListener("blur", () => (pointer.active = false));

  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) raf = requestAnimationFrame(loop);
  });
  raf = requestAnimationFrame(loop);
}
