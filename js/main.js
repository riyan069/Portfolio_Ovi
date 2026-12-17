// Entry point: render content from the data file, then switch on the effects.
import { render } from "./render.js";
import { initField } from "./field.js";

render();
initField();

document.documentElement.classList.add("is-ready");
