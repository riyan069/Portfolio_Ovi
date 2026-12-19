# Ashraful Islam Mollik Ovi — Portfolio

Personal portfolio of **Ashraful Islam Mollik Ovi**, Software Engineer and CSE student at
Daffodil International University.

Live at **https://ovi.gmriyan.me**

A fast, dependency-free static site: plain HTML, CSS and JavaScript modules. No build step.

## Features

- **Interactive dot field** behind the page that parts around the pointer and glows in the accent colour
- **Custom cursor** with a trailing ring, plus magnetic buttons and links
- **Variable-weight name**: letters of the hero name thicken as the pointer gets close
- **Text scramble** for the rotating role line
- **Portrait colour lens**: the photo is monochrome, and colour follows the pointer (press to flood it)
- **3D tilt with glare** on project cards and the portrait, and a shared spotlight across the skill cards
- **Scroll reveals**: headings rise word by word, section rules draw in
- **Typing terminal** in the About section
- **Smart navigation**: glass bar that hides on scroll down, sliding active indicator, reading progress bar,
  full-screen mobile menu
- **Command palette**: press `Ctrl K` / `⌘ K` or `/` to jump anywhere, copy the email or switch theme
- **Dark and light themes** with a circular transition (dark by default, choice is remembered)
- **Copy email** with a toast, and a **live local clock**
- **First-visit intro** that plays once per session
- Respects **reduced motion**, works with keyboard only, and still shows all content without JavaScript

## Editing the content

Everything personal lives in one file: [`content/profile.js`](content/profile.js).
Change the values there and the page updates. Lines marked `TODO` still need Ovi's real details:

| What | Where in `profile.js` |
| --- | --- |
| Real email address | `email` |
| GitHub, LinkedIn and other profile links (empty links are hidden) | `socials` |
| Résumé PDF (put the file in `assets/`, empty hides the button) | `resume` |
| Real projects (the four included are samples and show a "Sample" badge) | `projects`: set `sample: false`, add `live` and `code` links |
| Years of study | `education[0].period` |
| Location and availability status | `location`, `status`, `facts` |
| Skills list | `skills` |

Photos are in `assets/img/` (`ovi-portrait` for the hero, `ovi-avatar` for the contact card),
each as `.webp` with a `.jpg` fallback.

## Run locally

The scripts are ES modules, so open the site through a small local server rather than by double-clicking
`index.html`:

```bash
npx serve .
```

or

```bash
python3 -m http.server 5173
```

Then open the address it prints (for example http://localhost:5173).

## Deploy on GitHub Pages

1. On GitHub, open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
3. After a minute the site is live at `https://<username>.github.io/Portfolio_Ovi/`.

The site uses the custom domain `ovi.gmriyan.me` (set in the `CNAME` file and in Settings → Pages), with a
Cloudflare DNS record `CNAME ovi → riyan069.github.io` (DNS only, not proxied) and HTTPS enforced.

All paths are relative, so it also works on Netlify, Vercel or any static host as is.

## Project structure

```
index.html          Page structure
content/profile.js  All text, links, skills, projects and education
css/base.css        Colour tokens (dark and light), typography, reset
css/layout.css      Page sections and responsive layout
css/components.css  Buttons, cards, terminal, marquee, contact
css/effects.css     Cursor, reveals, tilt, portrait lens, menu, palette, intro
js/main.js          Entry point
js/render.js        Builds the sections from profile.js
js/*.js             One file per effect (field, cursor, magnetic, name, scramble, reveal,
                    terminal, tilt, portrait, nav, theme, contact, palette, preloader)
```
