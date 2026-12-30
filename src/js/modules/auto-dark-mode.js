export class AutoDarkMode {
  constructor(options = {}) {
    this.body = document.body;
    this.indicator = null;
    this.intervalId = null;
    this.checkInterval = options.checkInterval || 60000; // 1 minuto
    this.darkStart = options.darkStart || 19; // 7 PM
    this.darkEnd = options.darkEnd || 7; // 7 AM

    this.init();
  }

  init() {
    this.applyTheme();
    this.addIndicator();
    this.startWatching();
    this.listenVisibility();
  }

  isNightTime() {
    const hour = new Date().getHours();
    if (this.darkStart > this.darkEnd) {
      return hour >= this.darkStart || hour < this.darkEnd;
    }
    return hour >= this.darkStart && hour < this.darkEnd;
  }

  applyTheme() {
    const isNight = this.isNightTime();
    const wasNight = this.body.classList.contains("modo-oscuro");

    if (isNight && !wasNight) {
      this.body.classList.add("modo-oscuro");
      this.updateIndicator(true);
      console.log(
        `🌙 Modo oscuro activado (${new Date().getHours()}:00 hora local)`,
      );
    } else if (!isNight && wasNight) {
      this.body.classList.remove("modo-oscuro");
      this.updateIndicator(false);
      console.log(
        `☀️ Modo claro activado (${new Date().getHours()}:00 hora local)`,
      );
    }
  }

  addIndicator() {
    this.indicator = document.createElement("div");
    this.indicator.className = "theme-indicator";
    this.indicator.setAttribute("aria-hidden", "true");
    this.body.appendChild(this.indicator);
    this.updateIndicator(this.isNightTime());
  }

  updateIndicator(isNight) {
    if (!this.indicator) return;
    this.indicator.textContent = isNight ? "🌙" : "☀️";
  }

  startWatching() {
    this.intervalId = setInterval(() => this.applyTheme(), this.checkInterval);
  }

  listenVisibility() {
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) this.applyTheme();
    });
  }

  destroy() {
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.indicator) this.indicator.remove();
  }
}
