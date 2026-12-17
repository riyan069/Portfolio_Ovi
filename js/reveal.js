// Scroll reveals: [data-reveal] fades and rises into place, [data-split]
// headings slide up word by word, and section rules draw themselves in.
import { $$, esc } from "./utils.js";

function splitWords(el) {
  if (el.dataset.splitDone) return;
  el.dataset.splitDone = "1";
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute("aria-label", el.textContent.trim());
  el.innerHTML = words
    .map((w, i) => `<span class="split-word" aria-hidden="true"><span class="split-inner" style="--i:${i}">${esc(w)}</span></span>`)
    .join(" ");
}

export function initReveal() {
  $$("[data-split]").forEach(splitWords);

  const targets = [...$$("[data-reveal]"), ...$$(".section__head")];

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );
  targets.forEach((el) => {
    // Anything already on screen when the page opens (like the hero's info
    // row at the very bottom) shows straight away instead of waiting.
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-in");
    else io.observe(el);
  });
}
