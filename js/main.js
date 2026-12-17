// Entry point: render content from the data file, then switch on the effects.
import { render } from "./render.js";

render();

document.documentElement.classList.add("is-ready");
