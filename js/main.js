// Entry point: render content from the data file, then switch on the effects.
import { render } from "./render.js";
import { initField } from "./field.js";
import { initCursor } from "./cursor.js";
import { initMagnetic } from "./magnetic.js";
import { initName } from "./name.js";
import { initRoles } from "./scramble.js";
import { initReveal } from "./reveal.js";
import { initTerminal } from "./terminal.js";
import { initTilt } from "./tilt.js";
import { initPortrait } from "./portrait.js";
import { initNav } from "./nav.js";
import { initTheme } from "./theme.js";
import { initContact } from "./contact.js";
import { initPalette } from "./palette.js";
import { runPreloader } from "./preloader.js";

document.documentElement.classList.add("fx-boot");

// One failing effect should never take the rest of the page down with it.
const safe = (fn) => { try { fn(); } catch (err) { console.error(err); } };

safe(render);
safe(initTheme);
safe(initNav);
safe(initPalette);
safe(initField);
safe(initCursor);
safe(initMagnetic);
safe(initName);
safe(initRoles);
safe(initTerminal);
safe(initContact);
safe(initPortrait);
safe(initTilt);

// Start the entrance animations once the intro (if any) has lifted.
runPreloader().catch(() => {}).finally(() => {
  document.documentElement.classList.add("is-ready");
  safe(initReveal);
});
