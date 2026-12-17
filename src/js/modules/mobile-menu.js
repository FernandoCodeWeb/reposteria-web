export class MobileMenu {
  constructor() {
    this.toggleButton = document.querySelector(".main-nav__toggle");
    this.navList = document.querySelector(".main-nav__list");
    this.overlay = document.querySelector(".nav-overlay"); // ✅ nuevo
    this.navLinks = document.querySelectorAll(".main-nav__list a");

    if (!this.toggleButton) return;

    this._bindEvents();
  }

  _bindEvents() {
    this.toggleButton.addEventListener("click", () => this.toggle());

    this.navLinks.forEach((link) => {
      link.addEventListener("click", () => this.close());
    });

    // ✅ Cerrar al hacer clic en el overlay
    if (this.overlay) {
      this.overlay.addEventListener("click", () => this.close());
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && this.isOpen()) {
        this.close();
      }
    });
  }

  toggle() {
    const isOpen = this.isOpen();
    isOpen ? this.close() : this.open();
  }

  open() {
    this.navList.classList.add("is-open");
    if (this.overlay) this.overlay.classList.add("is-visible"); // ✅
    this.toggleButton.setAttribute("aria-expanded", "true");
    this.toggleButton.setAttribute("aria-label", "Cerrar menú de navegación");
    document.body.style.overflow = "hidden"; // ✅ evita scroll del body
  }

  close() {
    this.navList.classList.remove("is-open");
    if (this.overlay) this.overlay.classList.remove("is-visible"); // ✅
    this.toggleButton.setAttribute("aria-expanded", "false");
    this.toggleButton.setAttribute("aria-label", "Abrir menú de navegación");
    document.body.style.overflow = ""; // ✅ restaura el scroll
  }

  isOpen() {
    return this.toggleButton.getAttribute("aria-expanded") === "true";
  }
}
