import { header } from "./layout/header/index.js";
import { home } from "./pages/home/index.js";
import { GsapAnimations } from "./animations/gsapAnimations.js";

document.addEventListener("DOMContentLoaded", () => {
    header();
    home();
    GsapAnimations();
});