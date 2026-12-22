/**
 * Valores compartidos entre el script del <head> y el de la navegación.
 */

/** Duración del cambio de sección en ms (igual que --speed en global.css). */
export const TRANSITION_MS = 800;

/**
 * En pantallas muy bajas (móvil en horizontal, zoom alto) el contenido no cabe
 * en una sola pantalla: ahí la web pasa a ser una página normal con scroll.
 */
export const STATIC_MODE_QUERY = '(max-height: 499px)';
