export class HeaderScroll {
  constructor(headerSelector) {
    this.header = document.querySelector(headerSelector);
    if (!this.header) return;

    this.threshold = 100;
    this.init();
  }

  init() {
    this.handleScroll = () => {
      this.header.classList.toggle(
        "site-header--scrolled",
        window.scrollY > this.threshold,
      );
    };
    window.addEventListener("scroll", this.handleScroll, { passive: true });
    this.handleScroll();
  }

  destroy() {
    window.removeEventListener("scroll", this.handleScroll);
  }
}
