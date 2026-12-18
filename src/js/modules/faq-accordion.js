export class FaqAccordion {
  constructor(sectionSelector) {
    this.section = document.querySelector(sectionSelector);
    if (!this.section) return;

    this.triggers = this.section.querySelectorAll(".faq__trigger");
    this.panels = this.section.querySelectorAll(".faq__panel");
    this.items = this.section.querySelectorAll(".faq__item");

    this.init();
  }

  init() {
    this.triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => this.toggle(trigger));
    });
  }

  toggle(trigger) {
    const panelId = trigger.getAttribute("aria-controls");
    const panel = document.getElementById(panelId);
    const item = trigger.closest(".faq__item");
    const isOpen = trigger.getAttribute("aria-expanded") === "true";

    this.closeAll();

    if (!isOpen) {
      trigger.setAttribute("aria-expanded", "true");
      panel.style.maxHeight = panel.scrollHeight + "px";
      item.classList.add("is-open");
    }
  }

  closeAll() {
    this.triggers.forEach((t) => t.setAttribute("aria-expanded", "false"));
    this.panels.forEach((p) => (p.style.maxHeight = "0"));
    this.items.forEach((i) => i.classList.remove("is-open"));
  }
}
