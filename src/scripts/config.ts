/**
 * Valores compartidos entre el script del <head> y el de la navegación.
 */

/** Duración del cambio de sección en ms (igual que --speed en global.css). */
export const TRANSITION_MS = 800;

/**
 * En pantallas muy bajas el contenido no cabe en una sola pantalla: ahí la web pasa a ser
 * una página normal con scroll. Menos de 500 px de alto (móvil en horizontal, zoom alto),
 * menos de 540 px en móvil o menos de 580 px con ancho de tablet.
 */
export const STATIC_MODE_QUERY =
  '(max-height: 499px), (max-width: 699px) and (max-height: 539px), (max-width: 1099px) and (max-height: 579px) and (min-width: 700px)';
