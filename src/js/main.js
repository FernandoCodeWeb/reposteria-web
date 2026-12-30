import { MobileMenu } from "./modules/mobile-menu.js";
import { ScrollReveal } from "./modules/scroll-reveal.js";
import { HeaderScroll } from "./modules/header-scroll.js";
import { MenuLightbox } from "./modules/menu-lightbox.js";
import { FaqAccordion } from "./modules/faq-accordion.js";
import { AutoDarkMode } from "./modules/auto-dark-mode.js";
import { SnowEffect } from "./modules/snow-effect.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Modo oscuro automático
  new AutoDarkMode({
    darkStart: 19,
    darkEnd: 7,
    checkInterval: 60000,
  });

  // 2. Nieve navideña en el hero (solo diciembre-enero)
  new SnowEffect("#hero-snow");

  // 3. Navegación y header
  new MobileMenu();
  new HeaderScroll(".site-header");

  // 4. Menú con lightbox (debe ir antes de ScrollReveal para que las cards existan)
  new MenuLightbox("menu-grid", "lightbox");

  // 5. Animaciones al scroll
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
  new ScrollReveal(
    ".menu",
    ".menu__title, .menu__divider, .menu__subtitle, .menu__card",
  );

  // 6. Acordeón FAQ
  new FaqAccordion(".faq");

  // 7. Año dinámico en el footer
  const footerYear = document.getElementById("footer-year");
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }
});
