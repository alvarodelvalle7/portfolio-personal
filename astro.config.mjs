// @ts-check
import { defineConfig } from 'astro/config';

// Se publica en GitHub Pages como "sitio de proyecto":
// https://alvarodelvalle7.github.io/portfolio-personal/
// Si algún día usas un dominio propio, cambia `site` por él y quita `base`.
export default defineConfig({
  site: 'https://alvarodelvalle7.github.io',
  base: '/portfolio-personal',
  // Todo el contenido es estático: Astro genera HTML y no envía JS salvo los <script> que escribimos.
  output: 'static',
  // El aviso legal pasó a ser la página de privacidad: los enlaces antiguos siguen funcionando
  redirects: {
    '/aviso-legal': '/portfolio-personal/privacidad/',
    '/en/legal-notice': '/portfolio-personal/en/privacy/',
  },
  // Español en / e inglés en /en/ (Astro.currentLocale dice el idioma de cada página)
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
