// Hero portrait: a monochrome photo with a colour "lens" that follows the
// pointer, plus gentle scroll parallax. Touch devices see the photo in colour.
import { $, finePointer, reducedMotion } from "./utils.js";

export function initPortrait() {
  const fig = $("[data-portrait]");
  const frame = fig && $(".portrait__frame", fig);
  const picture = frame && $("picture", frame);
  if (!picture) return;

  // Wrap the photo so both layers move together for the parallax.
  const media = document.createElement("div");
  media.className = "portrait__media";
  picture.replaceWith(media);
  media.appendChild(picture);
  picture.querySelector("img").classList.add("portrait__img--base");

  const glare = document.createElement("span");
  glare.className = "project__glare";
  glare.setAttribute("aria-hidden", "true");
  frame.appendChild(glare);

  const motion = !reducedMotion();

  if (finePointer()) {
    const color = document.createElement("div");
    color.className = "portrait__color";
    color.setAttribute("aria-hidden", "true");
    const clone = picture.cloneNode(true);
    const img = clone.querySelector("img");
    img.alt = "";
    img.classList.remove("portrait__img--base");
    color.appendChild(clone);
    media.appendChild(color);
    fig.classList.add("has-lens");

    const lens = { x: 50, y: 30, r: 0, tx: 50, ty: 30, tr: 0 };
    let raf = 0;
    const step = () => {
      const k = motion ? 0.16 : 1;
      lens.x += (lens.tx - lens.x) * k;
      lens.y += (lens.ty - lens.y) * k;
      lens.r += (lens.tr - lens.r) * (motion ? 0.12 : 1);
      color.style.setProperty("--lx", `${lens.x}%`);
      color.style.setProperty("--ly", `${lens.y}%`);
      color.style.setProperty("--lr", `${lens.r}px`);
      if (Math.abs(lens.tr - lens.r) > 0.3 || Math.abs(lens.tx - lens.x) > 0.05 || Math.abs(lens.ty - lens.y) > 0.05) {
        raf = requestAnimationFrame(step);
      } else raf = 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };

    frame.addEventListener("pointermove", (e) => {
      const r = frame.getBoundingClientRect();
      lens.tx = ((e.clientX - r.left) / r.width) * 100;
      lens.ty = ((e.clientY - r.top) / r.height) * 100;
      lens.tr = Math.max(r.width, r.height) * 0.32;
      kick();
    });
    frame.addEventListener("pointerleave", () => { lens.tr = 0; kick(); });
    // A long press / click floods the whole photo with colour.
    frame.addEventListener("pointerdown", () => { lens.tr = 900; kick(); });
    frame.addEventListener("pointerup", () => { lens.tr = frame.offsetWidth * 0.32; kick(); });
  }

  if (!motion) return;
  let ticking = false;
  const parallax = () => {
    ticking = false;
    const r = frame.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < 0 || r.top > vh) return;
    const p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1 around the centre
    media.style.transform = `translate3d(0, ${(p * -28).toFixed(1)}px, 0) scale(1.08)`;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
  parallax();
}
