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

render();
initTheme();
initNav();
initPalette();
initField();
initCursor();
initMagnetic();
initName();
initRoles();
initTerminal();
initContact();
initPortrait();
initTilt();

// Start the entrance animations once the intro (if any) has lifted.
runPreloader().finally(() => {
  document.documentElement.classList.add("is-ready");
  initReveal();
});
