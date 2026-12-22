# Portfolio de Alvaro del Valle

Web personal de una sola pantalla: cada giro de la rueda del ratón cambia de sección con una animación.
Hecha con [Astro](https://astro.build) y [Swiper](https://swiperjs.com). El funcional está en
[docs/funcional-portfolio-personal.md](docs/funcional-portfolio-personal.md).

Web publicada: https://alvarodelvalle7.github.io/portfolio-personal/

## Arrancar en local

Requiere Node 22.23 o superior.

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:4321/portfolio-personal/
npm run build     # comprueba tipos (astro check) y genera la web en dist/
npm run preview   # sirve dist/ para revisarla antes de publicar
```

## Cambiar el contenido

No hace falta tocar componentes:

| Qué | Dónde |
|---|---|
| Textos de todas las secciones, email, redes, SEO | [src/data/site.ts](src/data/site.ts) |
| Proyectos (tarjetas del carrusel) | [src/data/projects.ts](src/data/projects.ts) + imagen en `src/assets/projects/` |
| Foto del inicio | [src/assets/perfil.png](src/assets/perfil.png): recorte con fondo transparente, vertical |
| Logos de tecnologías | [src/components/TechIcon.astro](src/components/TechIcon.astro) (trazados de [Simple Icons](https://simpleicons.org)); cada tecnología elige el suyo con `icon` en site.ts |
| Imagen al compartir el enlace (Open Graph) | [public/og.png](public/og.png) (1200 × 630) |
| Aviso legal y privacidad | [src/pages/aviso-legal.astro](src/pages/aviso-legal.astro) |

Las imágenes se optimizan solas al compilar (WebP, varios tamaños y carga diferida).

### Formulario de contacto

En `contact.formEndpoint` (src/data/site.ts) va la URL a la que se envía el formulario como JSON
(`name`, `email`, `message`). Sirve un servicio externo (por ejemplo Formspree) o una API propia con FastAPI.
Mientras esté vacío, el formulario abre el programa de correo del visitante con el mensaje ya escrito.

## Cómo funciona la navegación

- [src/scripts/fullpage.ts](src/scripts/fullpage.ts): Swiper vertical con rueda, teclado (flechas, AvPág/RePág),
  swipe, puntos laterales y menú. La URL cambia con la sección (`#proyectos`) y los giros de rueda
  durante la transición (0,8 s) se ignoran. Con "reducir movimiento" el cambio es instantáneo.
- En pantallas de menos de 500 px de alto (móvil en horizontal, zoom alto), de menos de 540 px en
  móvil o de menos de 580 px con ancho de tablet, la web pasa a ser una página normal con scroll, porque ahí el contenido no
  cabe en una sola pantalla. El valor está en [src/scripts/config.ts](src/scripts/config.ts).
- Cuando algo no cabe en la pantalla se usan pestañas ([src/scripts/tabs.ts](src/scripts/tabs.ts)) o
  carrusel ([src/scripts/carousel.ts](src/scripts/carousel.ts)), nunca scroll.
- Dentro de `.fullpage__track` (src/pages/index.astro) solo puede haber secciones: los componentes de
  sección no llevan `<script>`, que Astro insertaría ahí.

## Estructura

```
src/
├── data/          # contenido: textos y proyectos
├── assets/        # imágenes que Astro optimiza y la fuente del texto en contorno (fonts/)
├── components/    # cabecera, puntos, footer, logo… y sections/ con las 7 secciones
├── layouts/       # <head> con SEO, Open Graph y fuentes (Orbitron y Exo 2)
├── pages/         # index (portada) y aviso-legal
├── scripts/       # navegación, pestañas, carrusel y formulario
└── styles/        # tokens de color y tipografía, estilos comunes
```

## Despliegue

Cada push a `main` publica la web en GitHub Pages con
[.github/workflows/deploy.yml](.github/workflows/deploy.yml). Si usas un dominio propio, cambia `site`
y quita `base` en [astro.config.mjs](astro.config.mjs).
