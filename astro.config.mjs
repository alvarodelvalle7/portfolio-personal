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
});
