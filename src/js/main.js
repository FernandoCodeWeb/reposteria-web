import { MobileMenu } from "./modules/mobile-menu.js";
import { AboutAnimation } from "./modules/about-animation.js";

document.addEventListener("DOMContentLoaded", () => {
  new MobileMenu();
  new AboutAnimation("#nosotros");
});
