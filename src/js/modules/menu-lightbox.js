const PRODUCTOS = [
  {
    id: 1,
    nombre: "Brownie de Nuez",
    categoria: "brownies",
    precio: 30,
    descripcion:
      "Chocolate belga 70%, nuez de Castilla y un toque de flor de sal. Textura húmeda por dentro, costra crujiente por fuera.",
    imagen: "src/assets/images/menu/brownie.avif",
  },
  {
    id: 2,
    nombre: "Brownie Clásico",
    categoria: "brownies",
    precio: 30,
    descripcion:
      "Nuestro brownie tradicional con chocolate semiamargo y cacao puro. Intenso y reconfortante.",
    imagen: "src/assets/images/menu/brownie.avif",
  },
  {
    id: 3,
    nombre: "Churros con Chocolate",
    categoria: "churros",
    precio: 17,
    descripcion:
      "Churro crujientes por fuera, suaves por dentro. Cubiertos de chocolate.",
    imagen: "src/assets/images/menu/churros.avif",
  },
  {
    id: 4,
    nombre: "Rol de Canela",
    categoria: "pasteles",
    precio: 30,
    descripcion:
      "Masa suave y esponjosa con relleno de canela y azúcar morena, cubierta con glaseado de queso crema. Horneado fresco cada mañana.",
    imagen: "src/assets/images/menu/rol-canela.avif",
  },
  {
    id: 5,
    nombre: "Galletas con Chispas",
    categoria: "galletas",
    precio: 35,
    descripcion:
      "Galleta con chispas de chocolate y mantequilla. Crujientes por fuera, suaves por dentro.",
    imagen: "src/assets/images/menu/galletas.avif",
  },
];

export class MenuLightbox {
  constructor(gridId, lightboxId) {
    this.grid = document.getElementById(gridId);
    this.lightbox = document.getElementById(lightboxId);
    if (!this.grid || !this.lightbox) return;

    this.currentFilter = "all";
    this.lastFocused = null;

    this.init();
  }

  init() {
    this.renderProducts(PRODUCTOS);
    this.bindFilters();
    this.bindLightboxEvents();
  }

  renderProducts(products) {
    this.grid.innerHTML = products
      .map(
        (p) => `
      <li class="menu__card" tabindex="0" role="button" aria-label="Ver detalles de ${p.nombre}" data-id="${p.id}">
        <div class="menu__image-wrapper">
          <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" class="menu__image" />
          ${p.badge ? `<span class="menu__badge">${p.badge}</span>` : ""}
        </div>
        <div class="menu__info">
          <h3 class="menu__name">${p.nombre}</h3>
          <span class="menu__price">
            $${p.precio}
            <span class="menu__price-unit">por pieza</span>
          </span>
        </div>
      </li>
    `,
      )
      .join("");

    // Bind click/enter en cada card
    this.grid.querySelectorAll(".menu__card").forEach((card) => {
      const open = () => this.open(Number(card.dataset.id));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  bindFilters() {
    document.querySelectorAll(".menu__filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".menu__filter-btn")
          .forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        this.currentFilter = btn.dataset.filter;
        const filtered =
          this.currentFilter === "all"
            ? PRODUCTOS
            : PRODUCTOS.filter((p) => p.categoria === this.currentFilter);

        this.renderProducts(filtered);
      });
    });
  }

  open(id) {
    const product = PRODUCTOS.find((p) => p.id === id);
    if (!product) return;

    this.lastFocused = document.activeElement;

    document.getElementById("lightbox-img").src = product.imagen;
    document.getElementById("lightbox-img").alt = product.nombre;
    document.getElementById("lightbox-category").textContent =
      product.categoria;
    document.getElementById("lightbox-title").textContent = product.nombre;
    document.getElementById("lightbox-desc").textContent = product.descripcion;

    // ✅ Cambio: innerHTML en lugar de textContent para mostrar "por pieza"
    document.getElementById("lightbox-price").innerHTML =
      `$${product.precio}<span class="lightbox__price-unit">por pieza</span>`;

    document.getElementById("lightbox-cta").href =
      `https://wa.me/525622110124?text=Hola,%20quiero%20pedir%20${encodeURIComponent(product.nombre)}`;

    this.lightbox.hidden = false;
    void this.lightbox.offsetWidth;
    this.lightbox.dataset.open = "true";
    this.lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
    this.lightbox.querySelector(".lightbox__close").focus();
  }

  close() {
    this.lightbox.dataset.open = "false";
    this.lightbox.setAttribute("aria-hidden", "true");

    setTimeout(() => {
      this.lightbox.hidden = true;
      document.body.style.overflow = "";
      if (this.lastFocused) this.lastFocused.focus();
    }, 300);
  }

  bindLightboxEvents() {
    this.lightbox
      .querySelector(".lightbox__close")
      .addEventListener("click", () => this.close());

    this.lightbox.addEventListener("click", (e) => {
      if (e.target === this.lightbox) this.close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.lightbox.dataset.open === "true") {
        this.close();
      }
    });
  }
}
