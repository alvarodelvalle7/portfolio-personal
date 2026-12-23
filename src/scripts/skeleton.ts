/**
 * Skeleton de carga (librería skeleton-elements): mientras una imagen se descarga,
 * en su hueco se ve un bloque gris con una onda de luz. Cuando la imagen llega, el bloque se desvanece.
 *
 * Marcado: <div data-skeleton>
 *            <span class="media-skeleton skeleton-block skeleton-effect-wave" aria-hidden="true"></span>
 *            <img …>
 *          </div>
 * Estilos en global.css, sección "Skeleton de carga".
 */
export function initSkeleton(box: HTMLElement): void {
  const img = box.querySelector('img');
  const done = () => box.classList.add('is-loaded');
  // Ya terminó (cargada desde caché o fallida) o no hay imagen: fuera el skeleton sin esperar
  if (!img || img.complete) return done();
  img.addEventListener('load', done, { once: true });
  img.addEventListener('error', done, { once: true });
}
