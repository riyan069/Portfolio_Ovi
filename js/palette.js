// Command palette (Ctrl/⌘ + K, or "/"): jump to sections, copy the email,
// open profiles or switch theme without touching the mouse.
import { $, $$, esc, safeUrl } from "./utils.js";
import { icons, socialIcon } from "./icons.js";
import { profile } from "../content/profile.js";
import { copyEmail } from "./contact.js";
import { toggleTheme } from "./theme.js";

const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

function buildActions() {
  const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const actions = [
    { group: "Navigate", label: "Home", hint: "Top of the page", icon: icons.hash, run: go("top") },
    { group: "Navigate", label: "About", icon: icons.hash, run: go("about") },
    { group: "Navigate", label: "Skills & Toolkit", icon: icons.hash, run: go("skills") },
    { group: "Navigate", label: "Selected Work", icon: icons.hash, run: go("work") },
    { group: "Navigate", label: "Education & Approach", icon: icons.hash, run: go("education") },
    { group: "Navigate", label: "Contact", icon: icons.hash, run: go("contact") },
    { group: "Actions", label: "Copy email address", hint: profile.email, icon: icons.copy, run: copyEmail },
    { group: "Actions", label: "Send an email", hint: profile.email, icon: icons.mail, run: () => (location.href = `mailto:${profile.email}`) },
    { group: "Actions", label: "Toggle light / dark theme", icon: icons.sun, run: () => toggleTheme($(".theme-btn")) },
  ];
  const resume = safeUrl(profile.resume);
  if (resume) actions.push({ group: "Actions", label: "Open résumé", icon: icons.file, run: () => window.open(resume, "_blank", "noopener") });
  for (const s of profile.socials) {
    const url = safeUrl(s.url);
    if (url) actions.push({ group: "Profiles", label: `Open ${s.label}`, hint: url.replace(/^https?:\/\/(www\.)?/, ""), icon: socialIcon(s.label), run: () => window.open(url, "_blank", "noopener") });
  }
  return actions;
}

export function initPalette() {
  const actions = buildActions();

  // Trigger in the nav
  const navActions = $(".nav__actions");
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "kbd-btn palette-trigger";
  trigger.setAttribute("aria-label", "Open command menu");
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.innerHTML = `${icons.search}<span>Search</span><kbd>${isMac ? "⌘" : "Ctrl"} K</kbd>`;
  navActions?.prepend(trigger);

  const wrap = document.createElement("div");
  wrap.className = "palette";
  wrap.hidden = true;
  wrap.innerHTML = `
    <div class="palette__backdrop" data-close></div>
    <div class="palette__panel" role="dialog" aria-modal="true" aria-label="Command menu">
      <div class="palette__search">
        ${icons.search}
        <input type="text" placeholder="Type a command or search…" autocomplete="off" spellcheck="false"
          role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list">
        <kbd>Esc</kbd>
      </div>
      <ul class="palette__list" id="palette-list" role="listbox" aria-label="Commands"></ul>
      <div class="palette__foot mono"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>↵</kbd> to run</span></div>
    </div>`;
  document.body.appendChild(wrap);

  const input = $("input", wrap);
  const list = $(".palette__list", wrap);
  let filtered = actions, index = 0, lastFocus = null;

  const draw = () => {
    const q = input.value.trim().toLowerCase();
    // Rank: label starts with the query, then a word in the label does, then
    // any other match (group or hint included).
    const rank = (a) => {
      const label = a.label.toLowerCase();
      if (!q) return 0;
      if (label.startsWith(q)) return 0;
      if (label.split(/[^a-z0-9+#.]+/).some((w) => w.startsWith(q))) return 1;
      if (label.includes(q)) return 2;
      return `${a.group} ${a.hint || ""}`.toLowerCase().includes(q) ? 3 : -1;
    };
    filtered = actions
      .map((a, i) => ({ a, i, r: rank(a) }))
      .filter((x) => x.r >= 0)
      .sort((x, y) => x.r - y.r || x.i - y.i)
      .map((x) => x.a);
    index = Math.min(index, Math.max(0, filtered.length - 1));
    if (!filtered.length) {
      list.innerHTML = `<li class="palette__empty">No results for “${esc(input.value)}”</li>`;
      input.removeAttribute("aria-activedescendant");
      return;
    }
    // While searching, results are ranked, so show them under one heading.
    const searching = Boolean(input.value.trim());
    let group = "";
    list.innerHTML = filtered
      .map((a, i) => {
        const name = searching ? "Results" : a.group;
        const head = name !== group ? `<li class="palette__group" role="presentation">${esc((group = name))}</li>` : "";
        return `${head}<li class="palette__item${i === index ? " is-active" : ""}" id="pal-${i}" role="option" aria-selected="${i === index}" data-i="${i}">
          <span class="palette__icon">${a.icon}</span>
          <span class="palette__label">${esc(a.label)}</span>
          ${a.hint ? `<span class="palette__hint">${esc(a.hint)}</span>` : ""}
          <span class="palette__enter" aria-hidden="true">↵</span>
        </li>`;
      })
      .join("");
    input.setAttribute("aria-activedescendant", `pal-${index}`);
    $(".is-active", list)?.scrollIntoView({ block: "nearest" });
  };

  const open = () => {
    if (!wrap.hidden) return;
    lastFocus = document.activeElement;
    wrap.hidden = false;
    input.value = "";
    index = 0;
    draw();
    requestAnimationFrame(() => { wrap.classList.add("is-open"); input.focus(); });
    document.body.classList.add("palette-open");
  };
  const close = () => {
    if (wrap.hidden) return;
    wrap.classList.remove("is-open");
    document.body.classList.remove("palette-open");
    setTimeout(() => { wrap.hidden = true; }, 220);
    lastFocus?.focus?.();
  };
  const run = (i) => {
    const a = filtered[i];
    if (!a) return;
    close();
    setTimeout(a.run, 120);
  };

  trigger.addEventListener("click", open);
  input.addEventListener("input", () => { index = 0; draw(); });
  wrap.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) return close();
    const item = e.target.closest(".palette__item");
    if (item) run(Number(item.dataset.i));
  });
  list.addEventListener("pointermove", (e) => {
    const item = e.target.closest(".palette__item");
    if (!item || Number(item.dataset.i) === index) return;
    index = Number(item.dataset.i);
    $$(".palette__item", list).forEach((el) => {
      const on = Number(el.dataset.i) === index;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-selected", String(on));
    });
    input.setAttribute("aria-activedescendant", `pal-${index}`);
  });

  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) && document.activeElement !== input;
    if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      wrap.hidden ? open() : close();
      return;
    }
    if (e.key === "/" && wrap.hidden && !typing) { e.preventDefault(); open(); return; }
    if (wrap.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); index = (index + 1) % Math.max(1, filtered.length); draw(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); index = (index - 1 + filtered.length) % Math.max(1, filtered.length); draw(); }
    else if (e.key === "Enter") { e.preventDefault(); run(index); }
    else if (e.key === "Tab") { e.preventDefault(); input.focus(); }
  });
}
