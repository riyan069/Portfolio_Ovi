// Builds every data-driven part of the page from content/profile.js.
import { profile as p } from "../content/profile.js";
import { $, $$, esc, safeUrl, pad } from "./utils.js";
import { icons, socialIcon } from "./icons.js";

export function render() {
  document.title = `${p.name} — ${p.role}`;
  bindText();
  renderName();
  renderAbout();
  renderSkills();
  renderProjects();
  renderEducation();
  renderContact();
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}

function bindText() {
  $$("[data-bind]").forEach((el) => {
    const v = p[el.dataset.bind];
    if (typeof v === "string") el.textContent = v;
  });
}

// Hero name: one span per letter so the letters can animate and react to the cursor.
function renderName() {
  const el = $("[data-name]");
  if (!el) return;
  el.setAttribute("aria-label", p.name);
  let i = 0;
  const lines = p.nameLines?.length ? p.nameLines : [p.name];
  el.innerHTML = lines
    .map((line, li) => {
      const words = line.split(" ");
      const html = words
        .map((word, wi) => {
          const accent = li === lines.length - 1 && wi === words.length - 1;
          const letters = [...word]
            .map((ch) => `<span class="ch" style="--i:${i++}">${esc(ch)}</span>`)
            .join("");
          return `<span class="word${accent ? " word--accent" : ""}">${letters}</span>`;
        })
        .join('<span class="sp"> </span>');
      return `<span class="line" aria-hidden="true">${html}</span>`;
    })
    .join("");
}

function renderAbout() {
  const el = $("[data-about]");
  if (!el) return;
  const paras = p.about.map((t, i) => `<p data-reveal style="--i:${i}">${esc(t)}</p>`).join("");
  const facts = p.facts
    .map(
      (f, i) => `
      <div class="fact" data-reveal style="--i:${i + 2}">
        <dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd>
      </div>`
    )
    .join("");
  el.innerHTML = `${paras}<dl class="facts">${facts}</dl>`;
}

function renderSkills() {
  const marquee = $("[data-marquee]");
  if (marquee) {
    const row = (items) =>
      items.map((s) => `<span class="marquee__item">${esc(s)}</span><span class="marquee__dot">✦</span>`).join("");
    const a = p.skills.marquee;
    const b = [...a].reverse();
    // Each track is doubled so the loop is seamless.
    marquee.innerHTML = `
      <div class="marquee__track">${row(a)}${row(a)}</div>
      <div class="marquee__track marquee__track--reverse">${row(b)}${row(b)}</div>`;
  }

  const grid = $("[data-skills]");
  if (!grid) return;
  grid.innerHTML = p.skills.groups
    .map(
      (g, i) => `
      <article class="skill-card" data-reveal data-spotlight style="--i:${i}">
        <div class="skill-card__head">
          <span class="skill-card__icon">${icons[g.icon] || icons.code}</span>
          <span class="skill-card__count mono">${pad(g.items.length)}</span>
        </div>
        <h3 class="skill-card__title">${esc(g.title)}</h3>
        <ul class="chips">${g.items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </article>`
    )
    .join("");
}

function renderProjects() {
  const el = $("[data-projects]");
  if (!el) return;
  el.innerHTML = p.projects
    .map((pr, i) => {
      const live = safeUrl(pr.live);
      const code = safeUrl(pr.code);
      const main = live || code;
      const links = [
        live && `<a class="link" href="${esc(live)}" target="_blank" rel="noopener" data-cursor="Open">Live ${icons.arrow}</a>`,
        code && `<a class="link" href="${esc(code)}" target="_blank" rel="noopener" data-cursor="Code">Code ${icons.arrow}</a>`,
      ]
        .filter(Boolean)
        .join("");
      return `
      <article class="project" data-reveal data-tilt style="--i:${i % 2};--h:${Number(pr.hue) || 82}">
        <div class="project__cover" aria-hidden="true">
          <div class="project__grid"></div>
          <div class="project__ring project__ring--outer"></div>
          <div class="project__ring"></div>
          <div class="project__orb"></div>
          <span class="project__index mono">${pad(i + 1)}</span>
          <span class="project__ghost">${esc(pr.title)}</span>
        </div>
        <div class="project__body">
          <div class="project__top">
            <h3 class="project__title">${
              main ? `<a href="${esc(main)}" target="_blank" rel="noopener">${esc(pr.title)}</a>` : esc(pr.title)
            }</h3>
            ${pr.sample ? '<span class="badge" title="Placeholder: replace with a real project">Sample</span>' : ""}
          </div>
          <p class="project__summary">${esc(pr.summary)}</p>
          <ul class="tags">${pr.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          ${links ? `<div class="project__links">${links}</div>` : ""}
        </div>
        <span class="project__arrow" aria-hidden="true">${icons.arrow}</span>
        <span class="project__glare" aria-hidden="true"></span>
      </article>`;
    })
    .join("");
}

function renderEducation() {
  const cards = $("[data-education]");
  if (cards) {
    cards.innerHTML = p.education
      .map(
        (e) => `
        <article class="edu-card" data-reveal data-tilt="4">
          <span class="edu-card__mark" aria-hidden="true">DIU</span>
          <span class="edu-card__period mono">${esc(e.period)}</span>
          <h3 class="edu-card__degree">${esc(e.degree)}</h3>
          <p class="edu-card__school">${esc(e.school)}</p>
          <p class="edu-card__dept">${esc(e.dept)}</p>
          <p class="edu-card__label mono">Core coursework</p>
          <ul class="chips chips--soft">${e.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
          <span class="project__glare" aria-hidden="true"></span>
        </article>`
      )
      .join("");
  }

  const pr = $("[data-principles]");
  if (pr) {
    pr.innerHTML =
      `<p class="principles__label mono" data-reveal>How I work</p>` +
      p.principles
        .map(
          (x, i) => `
          <div class="principle" tabindex="0" data-reveal style="--i:${i}">
            <span class="principle__num mono">${pad(i + 1)}</span>
            <div class="principle__main">
              <h3 class="principle__title">${esc(x.title)}</h3>
              <div class="principle__text"><p>${esc(x.text)}</p></div>
            </div>
            <span class="principle__icon" aria-hidden="true">${icons.arrow}</span>
          </div>`
        )
        .join("");
  }
}

function renderContact() {
  const el = $("[data-contact]");
  if (!el) return;
  const mail = `mailto:${p.email}`;
  const resume = safeUrl(p.resume);
  const socials = p.socials
    .map((s) => ({ ...s, url: safeUrl(s.url) }))
    .filter((s) => s.url);

  el.innerHTML = `
    <div class="contact__main">
      <p class="contact__lead" data-reveal>Have a role, a project or a question? My inbox is open.</p>
      <a class="contact__big" href="${esc(mail)}" data-reveal data-cursor="Write">
        <span class="contact__big-line">Let's build</span>
        <span class="contact__big-line">something <em>great.</em></span>
      </a>
      <div class="contact__actions" data-reveal>
        <button class="btn btn--primary" type="button" data-copy-email data-magnetic data-cursor="Copy">
          <span class="btn__label">Copy email</span>
          <span class="btn__icon">${icons.copy}</span>
        </button>
        <a class="btn btn--ghost" href="${esc(mail)}" data-magnetic>
          <span class="btn__label">${esc(p.email)}</span>
        </a>
        ${
          resume
            ? `<a class="btn btn--ghost" href="${esc(resume)}" target="_blank" rel="noopener" data-magnetic><span class="btn__label">Résumé</span><span class="btn__icon">${icons.file}</span></a>`
            : ""
        }
      </div>
    </div>
    <aside class="contact__card" data-reveal data-tilt="6">
      <picture>
        <source srcset="${esc(p.photo.avatar)}.webp" type="image/webp">
        <img class="contact__avatar" src="${esc(p.photo.avatar)}.jpg" width="360" height="360" alt="" loading="lazy">
      </picture>
      <div>
        <p class="contact__name">${esc(p.name)}</p>
        <p class="contact__role">${esc(p.role)} · ${esc(p.location)}</p>
      </div>
      ${
        socials.length
          ? `<ul class="socials">${socials
              .map(
                (s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener" data-magnetic="0.5" aria-label="${esc(s.label)}">${socialIcon(s.label)}<span>${esc(s.label)}</span></a></li>`
              )
              .join("")}</ul>`
          : ""
      }
      <span class="project__glare" aria-hidden="true"></span>
    </aside>`;
}

export { p as profile };
