import { header } from "./layout/header/index.js";
import { home } from "./pages/home/index.js";
import { gsapAnimations } from "./animations/gsapAnimations.js";

document.addEventListener("DOMContentLoaded", () => {
    header();
    home();
    gsapAnimations();
});