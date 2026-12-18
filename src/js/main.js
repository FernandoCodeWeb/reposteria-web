import { MobileMenu } from "./modules/mobile-menu.js";
import { ScrollReveal } from "./modules/scroll-reveal.js";
import { HeaderScroll } from "./modules/header-scroll.js";
import { FaqAccordion } from "./modules/faq-accordion.js";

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
  new ScrollReveal(
    ".faq",
    ".faq__title, .faq__divider, .faq__subtitle, .faq__item",
  );
  new FaqAccordion(".faq");
});

document.getElementById("footer-year").textContent = new Date().getFullYear();
