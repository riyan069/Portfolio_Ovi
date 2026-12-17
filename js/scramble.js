// Cycles through the roles in the hero with a "decoding" text scramble.
import { $, reducedMotion } from "./utils.js";
import { profile } from "../content/profile.js";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

class Scramble {
  constructor(el) {
    this.el = el;
    this.frame = 0;
    this.queue = [];
    this.raf = 0;
  }

  set(text) {
    const from = this.el.textContent;
    const len = Math.max(from.length, text.length);
    this.queue = [];
    for (let i = 0; i < len; i++) {
      const start = Math.floor(Math.random() * 14);
      const end = start + 10 + Math.floor(Math.random() * 16);
      this.queue.push({ from: from[i] || "", to: text[i] || "", start, end, ch: "" });
    }
    cancelAnimationFrame(this.raf);
    this.frame = 0;
    return new Promise((resolve) => {
      this.resolve = resolve;
      this.update();
    });
  }

  update = () => {
    let out = "", done = 0;
    for (const q of this.queue) {
      if (this.frame >= q.end) {
        done++;
        out += q.to;
      } else if (this.frame >= q.start) {
        if (!q.ch || Math.random() < 0.3) q.ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        out += `<span class="glyph">${q.ch === "<" ? "&lt;" : q.ch === ">" ? "&gt;" : q.ch}</span>`;
      } else {
        out += q.from;
      }
    }
    this.el.innerHTML = out;
    if (done === this.queue.length) this.resolve();
    else {
      this.frame++;
      this.raf = requestAnimationFrame(this.update);
    }
  };
}

export function initRoles() {
  const el = $("[data-roles]");
  if (!el) return;
  const roles = profile.roles?.length ? profile.roles : [profile.role];

  // Screen readers get the main role once instead of the animation.
  el.setAttribute("aria-hidden", "true");
  const sr = document.createElement("span");
  sr.className = "visually-hidden";
  sr.textContent = profile.role;
  el.after(sr);

  el.textContent = roles[0];
  if (roles.length < 2) return;

  let i = 0;
  if (reducedMotion()) {
    setInterval(() => { i = (i + 1) % roles.length; el.textContent = roles[i]; }, 3200);
    return;
  }
  const fx = new Scramble(el);
  const next = () => {
    i = (i + 1) % roles.length;
    fx.set(roles[i]).then(() => setTimeout(next, 2400));
  };
  setTimeout(next, 2600);
}
