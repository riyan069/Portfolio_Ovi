// First-visit intro: a monogram and counter while fonts and the portrait load,
// then the curtain lifts. Skipped on repeat visits in the same session and for
// reduced motion.
import { $ } from "./utils.js";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function runPreloader() {
  const root = document.documentElement;
  const el = $(".preloader");
  if (!el || root.classList.contains("no-preload")) { el?.remove(); return; }

  const count = $("[data-count]", el);
  const bar = $(".preloader__bar span", el);
  const portrait = document.querySelector(".portrait__img");
  const assets = Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    portrait && !portrait.complete ? new Promise((r) => { portrait.onload = portrait.onerror = r; }) : Promise.resolve(),
  ]);
  let loaded = false;
  assets.then(() => (loaded = true));
  const deadline = performance.now() + 2600;

  await new Promise((resolve) => {
    const start = performance.now();
    let shown = 0;
    const tick = (now) => {
      const elapsed = now - start;
      // Ease towards 90 while loading, then run to 100 once ready (or timed out).
      const cap = loaded || now > deadline ? 100 : 90;
      const goal = Math.min(cap, 100 * (1 - Math.pow(1 - Math.min(elapsed / 1300, 1), 3)));
      shown += (Math.max(goal, shown) - shown) * 0.25;
      const n = Math.round(shown);
      count.textContent = String(n).padStart(3, "0");
      bar.style.transform = `scaleX(${shown / 100})`;
      if (n >= 100) resolve();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  await wait(180);
  el.classList.add("is-done");
  try { sessionStorage.setItem("ovi-visited", "1"); } catch {}
  await wait(650);
  setTimeout(() => el.remove(), 700);
}
