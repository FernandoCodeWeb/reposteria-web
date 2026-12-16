# 🥐 Repostería y Churros [Angies Bakery]

> Sitio web oficial de la churrería y repostería familiar **[Angies Bakery]**.  
> Un proyecto desarrollado con enfoque en **Clean Code**, arquitectura modular y buenas prácticas de la industria.

![Estado del Proyecto](https://img.shields.io/badge/Estado-En%20Desarrollo-yellow)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-CC6699?style=flat&logo=sass&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 📖 Descripción del Proyecto

Este sitio web fue creado para digitalizar el catálogo de productos de mi negocio familiar de churros y repostería. El objetivo es ofrecer a los clientes una experiencia visual atractiva donde puedan conocer nuestros productos, sus ingredientes y precios.

**🎯 Propósito del proyecto:**  
Aplicar en un caso real los conceptos de **Clean Code**, **Programación Orientada a Objetos (POO)**, **metodología BEM en Sass**, construyendo un portafolio profesional que demuestre habilidades de desarrollo frontend modernas.

---

## 📸 Capturas de Pantalla

> ⚠️ *Próximamente: se agregarán capturas del sitio en diferentes dispositivos.*

| Versión Desktop | Versión Móvil |
|:---:|:---:|
| ![Desktop](./docs/screenshots/desktop.png) | ![Mobile](./docs/screenshots/mobile.png) |

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Uso | Versión |
|------------|-----|---------|
| **HTML5** | Estructura semántica y accesible | 5 |
| **Sass (SCSS)** | Estilos modulares con metodología BEM | 1.69+ |
| **JavaScript (ES6+)** | Lógica de negocio con POO y módulos | ES2022 |
| **Git & GitHub** | Control de versiones y despliegue | 2.43+ |

---

## 📂 Estructura del Proyecto

```
churreria-reposteria-web/
├── src/
│   ├── index.html
│   ├── scss/          # Estilos modulares en Sass
│   ├── js/            # Lógica JS con POO y módulos
│   └── assets/        # Imágenes, fuentes e íconos
├── tests/             # Pruebas unitarias con Jest
├── dist/              # Código compilado (no versionado)
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Instalación y Uso

### 1. Clonar el repositorio
```bash
git clone https://github.com/[TU-USUARIO]/churreria-reposteria-web.git
cd churreria-reposteria-web
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Compilar Sass en modo desarrollo
```bash
npm run sass:watch
```

### 4. Abrir en el navegador
Abre el archivo `src/index.html` en tu navegador o usa la extensión **Live Server** de VS Code.

---

## 📐 Metodología y Buenas Prácticas

Este proyecto aplica los siguientes principios de **Clean Code**:

- **HTML semántico:** Uso de etiquetas como `<header>`, `<main>`, `<article>` y `<section>`.
- **Metodología BEM en Sass:** Clases nombradas como `.card-producto__precio--destacado`.
- **POO en JavaScript:** Clases `Producto`, `CarritoDeCompras` y `UI` con responsabilidades únicas.
- **Módulos ES6:** Separación de la lógica de negocio y la manipulación del DOM.
- **Nombres descriptivos:** Variables y funciones que explican su propósito sin comentarios.
- **Pruebas unitarias:** Cada función crítica tiene su test correspondiente.

---

## 🗺️ Roadmap

- [x] Estructura inicial del proyecto y configuración de Git.
- [x] Definición de variables Sass (paleta de colores y tipografía).
- [ ] Maquetación del header y navegación responsive.
- [ ] Sección de catálogo de productos con tarjetas.
- [ ] Implementación del carrito de compras con POO.
- [ ] Pruebas unitarias del módulo de carrito.
- [ ] Despliegue en GitHub Pages.

---

## 👨‍💻 Autor

Estudiante de Ingeniería en Sistemas Computacionales  
📧 [barriosespinosavscode@gmail.com]  
🔗 [LinkedIn](https://linkedin.com/in/[TU-USUARIO])  
🐙 [GitHub](https://github.com/FernandoCodeWeb)

---

## 📄 Licencia

Este proyecto fue desarrollado con fines educativos y comerciales para el negocio familiar.  
© 2026 [Angies Bakery]. Todos los derechos reservados.
