import { MobileMenu } from "./modules/mobile-menu.js";
import { ScrollReveal } from "./modules/scroll-reveal.js";
import { HeaderScroll } from "./modules/header-scroll.js";

document.addEventListener("DOMContentLoaded", () => {
  new MobileMenu();
  new HeaderScroll(".site-header");
  new ScrollReveal(
    ".about",
    ".about__title, .about__divider, .about__subtitle, .about__quote, .about__media",
  );
  new ScrollReveal(
    ".empresas",
    ".empresas__title, .empresas__divider, .empresas__subtitle, .empresas__card",
  );
});
