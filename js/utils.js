// Small shared helpers.

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const mq = (q) => window.matchMedia(q);
export const reducedMotion = () => mq("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () => mq("(hover: hover) and (pointer: fine)").matches;

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

// Only allow http(s), mailto and relative links from the data file.
export function safeUrl(url) {
  if (!url) return "";
  try {
    const u = new URL(url, location.href);
    return ["http:", "https:", "mailto:"].includes(u.protocol) ? url : "";
  } catch {
    return "";
  }
}

export const pad = (n) => String(n).padStart(2, "0");
