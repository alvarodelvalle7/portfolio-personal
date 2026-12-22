/**
 * Construye una ruta interna respetando el `base` de astro.config.mjs
 * (en GitHub Pages la web vive en /portfolio-personal/).
 */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}
