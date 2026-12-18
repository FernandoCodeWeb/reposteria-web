export class ScrollReveal {
  constructor(sectionSelector, itemSelector) {
    this.section = document.querySelector(sectionSelector);
    if (!this.section) return;

    this.items = this.section.querySelectorAll(itemSelector);
    if (!this.items.length) return;

    this.observer = null;
    this.init();
  }

  init() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.items.forEach((el) =>
        el.classList.add("empresas__visible", "about__visible", "faq__visible"),
      );
      return;
    }

    this.items.forEach((el) => {
      el.classList.add("empresas__hidden", "about__hidden", "faq__hidden");
    });

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animate();
            this.observer.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );

    this.observer.observe(this.section);
  }

  animate() {
    this.items.forEach((el, index) => {
      setTimeout(() => {
        el.classList.remove("empresas__hidden", "about__hidden", "faq__hidden");
        el.classList.add("empresas__visible", "about__visible", "faq__visible");
      }, index * 120);
    });
  }

  destroy() {
    if (this.observer) this.observer.disconnect();
  }
}
