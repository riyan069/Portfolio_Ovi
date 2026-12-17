// The About terminal types its commands once it scrolls into view.
import { $, esc, reducedMotion } from "./utils.js";
import { profile } from "../content/profile.js";

const PROMPT = '<span class="t-prompt">ovi@diu:~$</span> ';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function initTerminal() {
  const box = $("[data-terminal]");
  const body = $("[data-terminal-body]");
  if (!box || !body) return;
  const lines = profile.terminal || [];

  const full = () =>
    lines.map((l) => `${PROMPT}<span class="t-cmd">${esc(l.cmd)}</span>\n<span class="t-out">${esc(l.out)}</span>`).join("") +
    `${PROMPT}<span class="caret caret--sm"></span>`;

  if (reducedMotion() || !("IntersectionObserver" in window)) {
    body.innerHTML = full();
    return;
  }

  // Reserve the final height so the layout doesn't jump while typing.
  body.innerHTML = full();
  body.style.minHeight = `${body.offsetHeight}px`;
  body.innerHTML = `${PROMPT}<span class="caret caret--sm"></span>`;

  const io = new IntersectionObserver(async (entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    await wait(500);
    let html = "";
    for (const l of lines) {
      let typed = "";
      for (const ch of l.cmd) {
        typed += ch;
        body.innerHTML = `${html}${PROMPT}<span class="t-cmd">${esc(typed)}</span><span class="caret caret--sm"></span>`;
        await wait(38 + Math.random() * 50);
      }
      await wait(260);
      html += `${PROMPT}<span class="t-cmd">${esc(l.cmd)}</span>\n<span class="t-out">${esc(l.out)}</span>`;
      body.innerHTML = `${html}${PROMPT}<span class="caret caret--sm"></span>`;
      await wait(420);
    }
  }, { threshold: 0.4 });
  io.observe(box);
}
