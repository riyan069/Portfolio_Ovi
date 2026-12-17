// Copy-to-clipboard for the email, a small toast for feedback, and the live
// local clock shown in the hero and footer.
import { $$ } from "./utils.js";
import { profile } from "../content/profile.js";

let toastEl, toastTimer;

export function toast(message) {
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.className = "toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
  }
  toastEl.innerHTML = `<span class="toast__dot" aria-hidden="true"></span>${message.replace(/</g, "&lt;")}`;
  toastEl.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2400);
}

export async function copyEmail() {
  const text = profile.email;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch {}
    ta.remove();
  }
  toast(`Copied ${text}`);
}

export function initContact() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest?.("[data-copy-email]");
    if (!btn) return;
    copyEmail();
    const label = btn.querySelector(".btn__label");
    if (label) {
      label.textContent = "Copied!";
      btn.classList.add("is-copied");
      setTimeout(() => { label.textContent = "Copy email"; btn.classList.remove("is-copied"); }, 1800);
    }
  });

  const clocks = $$("[data-clock]");
  if (!clocks.length) return;
  const fmt = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: profile.timezone || undefined,
    timeZoneName: "short",
  });
  const tick = () => {
    let text;
    try { text = fmt.format(new Date()); } catch { text = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); }
    clocks.forEach((c) => (c.textContent = text));
  };
  tick();
  setInterval(tick, 15000);
}
