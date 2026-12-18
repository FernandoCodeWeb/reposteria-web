import { MobileMenu } from "./modules/mobile-menu.js";
import { AboutAnimation } from "./modules/about-animation.js";
import { HeaderScroll } from "./modules/header-scroll.js";

document.addEventListener("DOMContentLoaded", () => {
  new MobileMenu();
  new AboutAnimation("#nosotros");
  new HeaderScroll(".site-header", ".hero");
});

new HeaderScroll(".site-header");
