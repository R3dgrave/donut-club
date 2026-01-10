# 🍩 Donut Club - E-commerce de Donas Artesanales

![Performance 100](https://img.shields.io/badge/Lighthouse-100-brightgreen?style=for-the-badge&logo=googlechrome)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

**Donut Club** es una aplicación web de alto rendimiento diseñada para la venta de donas artesanales en Santiago. El proyecto se enfoca en una experiencia de usuario fluida, visualmente atractiva y optimizada técnica mente para obtener los mejores puntajes en Core Web Vitals.

## 🚀 Características Principales

* **⚡ Rendimiento Extremo:** Optimizado para cargar en menos de 2 segundos (FCP) en dispositivos móviles.
* **🛒 Carrito de Compras Dinámico:** Gestión de pedidos en tiempo real mediante Context API.
* **📱 Diseño Full Responsive:** Experiencia adaptada para móviles, tablets y escritorio.
* **🎨 UI/UX Dulce:** Estética "Pastel & Coffee" con animaciones suaves y tipografía Fredoka One.
* **📦 Carga Inteligente:** Implementación de `React.lazy` y `Suspense` para dividir el código y cargar solo lo necesario.

## 🛠️ Stack Tecnológico

* **Frontend:** React 18
* **Estilos:** React-Bootstrap & CSS3 personalizado.
* **Fuentes:** Fontsource (Poppins & Fredoka One).
* **Build Tool:** Vite (Optimizado con compresión de imágenes).
* **Optimización:** `vite-plugin-imagemin` para compresión automática de WebP.

## 📈 Resultados Lighthouse (Mobile)

Gracias a las optimizaciones de renderizado, el proyecto alcanza métricas sobresalientes:

* **Performance:** 95-100
* **Accesibilidad:** 100
* **Best Practices:** 100
* **SEO:** 100

### Optimizaciones aplicadas:
1.  **LCP (Largest Contentful Paint):** Uso de `fetchpriority="high"` y precarga de imagen Hero.
2.  **CLS (Cumulative Layout Shift):** Dimensiones explícitas en todas las imágenes de donas.
3.  **FCP (First Contentful Paint):** Reducción de CSS bloqueante y `font-display: swap`.



## 📥 Instalación y Desarrollo

1.  Clona el repositorio:
    ```bash
    git clone [https://github.com/tu-usuario/donut-club.git](https://github.com/tu-usuario/donut-club.git)
    ```
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Inicia el servidor de desarrollo:
    ```bash
    npm run dev
    ```
4.  Para generar la versión de producción optimizada:
    ```bash
    npm run build
    ```

## 🍰 Estructura del Proyecto

```text
src/
├── assets/         # Recursos estáticos y estilos globales
├── components/     # Componentes reutilizables (DonutCard, Navbar, etc.)
│   └── sections/   # Secciones de la página (Hero, PromoPacks, etc.)
├── context/        # CartContext para manejo de estado global
├── data/           # Archivos de datos (DONUTS, PROMOS)
└── App.jsx         # Componente principal con Lazy Loading