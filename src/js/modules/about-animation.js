export class AboutAnimation {
  constructor(sectionSelector) {
    this.section = document.querySelector(sectionSelector);
    if (!this.section) return;

    this.elements = this.section.querySelectorAll(
      ".about__title, .about__subtitle, .about__quote, .about__media, .about__divider",
    );
    this.observer = null;
    this.init();
  }

  init() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.elements.forEach((el) => el.classList.add("about__visible"));
      return;
    }

    this.elements.forEach((el) => el.classList.add("about__hidden"));

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animate();
            this.observer.disconnect();
          }
        });
      },
      { threshold: 0.2 },
    );

    this.observer.observe(this.section);
  }

  animate() {
    this.elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.remove("about__hidden");
        el.classList.add("about__visible");
      }, index * 155);
    });
  }

  destroy() {
    if (this.observer) this.observer.disconnect();
  }
}
