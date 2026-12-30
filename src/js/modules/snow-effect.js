export class SnowEffect {
  constructor(canvasSelector, options = {}) {
    this.canvas = document.querySelector(canvasSelector);
    if (!this.canvas) return;

    // Solo activo del 1 de diciembre al 6 de enero
    const now = new Date();
    const month = now.getMonth(); // 0-11 (11 = diciembre)
    const day = now.getDate();
    const esTemporadaNavidad =
      (month === 11 && day >= 1) || (month === 0 && day <= 6);

    // Si no es temporada y no se fuerza, eliminar canvas
    if (!esTemporadaNavidad && !options.force) {
      this.canvas.remove();
      console.log("❄️ Nieve desactivada (fuera de temporada navideña)");
      return;
    }

    // Respeta prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.canvas.remove();
      console.log("❄️ Nieve desactivada (prefers-reduced-motion)");
      return;
    }

    this.ctx = this.canvas.getContext("2d");
    this.flakes = [];
    this.flakeCount = options.flakeCount || 60; // Menos copos que antes (solo hero)
    this.animationId = null;

    this.resize();
    this.createFlakes();
    this.animate();

    window.addEventListener("resize", () => this.resize());
    console.log("❄️ Nieve navideña activada en el hero");
  }

  resize() {
    // El canvas toma el tamaño del hero, no de toda la ventana
    const hero = this.canvas.closest(".hero");
    if (hero) {
      this.canvas.width = hero.offsetWidth;
      this.canvas.height = hero.offsetHeight;
    } else {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
  }

  createFlakes() {
    this.flakes = [];
    for (let i = 0; i < this.flakeCount; i++) {
      this.flakes.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        radius: Math.random() * 2.5 + 0.5, // Copos más pequeños (0.5-3px)
        speed: Math.random() * 0.8 + 0.3, // Caída lenta (0.3-1.1px/frame)
        wind: Math.random() * 0.4 - 0.2, // Oscilación suave
        opacity: Math.random() * 0.5 + 0.5, // 0.5-1.0
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.flakes.forEach((flake) => {
      // Movimiento
      flake.y += flake.speed;
      flake.x += flake.wind + Math.sin(flake.y * 0.01) * 0.2;

      // Reset cuando sale de pantalla
      if (flake.y > this.canvas.height) {
        flake.y = -10;
        flake.x = Math.random() * this.canvas.width;
      }
      if (flake.x > this.canvas.width) flake.x = 0;
      if (flake.x < 0) flake.x = this.canvas.width;

      // Dibujar copo
      this.ctx.beginPath();
      this.ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
      this.ctx.fill();
    });

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationId) cancelAnimationFrame(this.animationId);
  }
}
