# Portfolio de Alvaro del Valle

Web personal de una sola pantalla: cada giro de la rueda del ratón cambia de sección con una animación.
Hecha con [Astro](https://astro.build) y [Swiper](https://swiperjs.com). El funcional está en
[docs/funcional-portfolio-personal.md](docs/funcional-portfolio-personal.md).

Web publicada: https://alvarodelvalle7.github.io/portfolio-personal/ (en inglés en `/en/`)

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
| Textos en español: secciones, email, redes, SEO, privacidad | [src/data/site.ts](src/data/site.ts) |
| Los mismos textos en inglés | [src/data/site.en.ts](src/data/site.en.ts) (misma estructura: cambia los dos) |
| Proyectos (tarjetas del carrusel), con su texto `es` y `en` | [src/data/projects.ts](src/data/projects.ts) + imagen en `src/assets/projects/` |
| Foto del inicio | [src/assets/perfil.png](src/assets/perfil.png): recorte con fondo transparente, vertical |
| Logos de tecnologías | [src/components/TechIcon.astro](src/components/TechIcon.astro) (trazados de [Simple Icons](https://simpleicons.org)); cada tecnología elige el suyo con `icon` en site.ts |
| Imagen al compartir el enlace (Open Graph) | [public/og.png](public/og.png) y [public/og-en.png](public/og-en.png) (1200 × 630) |
| Colores del modo oscuro y del claro | [src/styles/global.css](src/styles/global.css) (`:root` y `:root[data-theme='light']`) |

Las imágenes se optimizan solas al compilar (WebP, varios tamaños y carga diferida).

### Formulario de contacto

En `contact.formEndpoint` (src/data/site.ts) va la URL a la que se envía el formulario como JSON
(`name`, `email`, `message`). Sirve un servicio externo (por ejemplo Formspree) o una API propia con FastAPI.
Ahora va a Formspree, que reenvía cada mensaje al email público. Si se deja vacío, el formulario abre el
programa de correo del visitante con el mensaje ya escrito. Si cambias de servicio, actualiza la privacidad.

## Cómo funciona la navegación

- [src/scripts/fullpage.ts](src/scripts/fullpage.ts): Swiper vertical. La sección actual crece y se desvanece
  mientras aparece la siguiente; con rueda o trackpad la transición avanza al ritmo del scroll y se completa
  sola, como mucho una sección por gesto. También teclado (flechas, AvPág/RePág), swipe y menú. La URL cambia
  con la sección (`#proyectos`). Con "reducir movimiento" el cambio es instantáneo.
- En pantallas de menos de 500 px de alto (móvil en horizontal, zoom alto), de menos de 540 px en
  móvil o de menos de 580 px con ancho de tablet, la web pasa a ser una página normal con scroll, porque ahí el contenido no
  cabe en una sola pantalla. El valor está en [src/scripts/config.ts](src/scripts/config.ts).
- Cuando algo no cabe en la pantalla se usan pestañas ([src/scripts/tabs.ts](src/scripts/tabs.ts)) o
  carrusel ([src/scripts/carousel.ts](src/scripts/carousel.ts)), nunca scroll vertical.
- Proyectos y tecnologías van en una fila de fichas: si no caben, se desplaza en horizontal. La rueda recorre la fila
  y, al llegar al final, el siguiente giro cambia de sección (`data-carousel-wheel`).
- Dentro de `.fullpage__track` (src/components/pages/HomePage.astro) solo puede haber secciones: los componentes de
  sección no llevan `<script>`, que Astro insertaría ahí.

## Idiomas, modo claro y carga

- **Idiomas**: español en `/` e inglés en `/en/` (i18n de Astro en astro.config.mjs). Los componentes piden
  sus textos con `getContent(Astro.currentLocale)` de [src/i18n.ts](src/i18n.ts). Las banderas de la
  cabecera llevan a la misma sección en el otro idioma.
- **Modo claro / oscuro**: botón de sol y luna en la cabecera. Por defecto, oscuro; la elección se guarda
  en el navegador (`localStorage`) y se aplica antes de pintar la página, sin parpadeo.
- **Skeleton de carga**: mientras se descargan la foto y las imágenes de proyectos se ve un bloque con
  onda de luz ([skeleton-elements](https://github.com/nolimits4web/skeleton-elements), MIT), ver
  [src/scripts/skeleton.ts](src/scripts/skeleton.ts).

## Estructura

```
src/
├── data/          # contenido: textos y proyectos
├── assets/        # imágenes que Astro optimiza y la fuente del texto en contorno (fonts/)
├── components/    # cabecera, footer, logo…, sections/ (las 5 secciones) y pages/ (portada y privacidad)
├── layouts/       # <head> con SEO, Open Graph y fuentes (Orbitron y Exo 2)
├── pages/         # rutas: index y privacidad en español, en/ en inglés
├── scripts/       # navegación, pestañas, carrusel y formulario
└── styles/        # tokens de color y tipografía, estilos comunes
```

## Despliegue

Cada push a `main` publica la web en GitHub Pages con
[.github/workflows/deploy.yml](.github/workflows/deploy.yml). Si usas un dominio propio, cambia `site`
y quita `base` en [astro.config.mjs](astro.config.mjs).
