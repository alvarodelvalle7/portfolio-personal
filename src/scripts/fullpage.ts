/**
 * Navegación de una sola pantalla (RF1).
 *
 * Usa Swiper en vertical con:
 *  - Rueda y trackpad (código propio, más abajo): la transición avanza al ritmo del scroll y,
 *    al soltar, se completa sola. Como mucho una sección por gesto. Si la sección tiene una fila
 *    horizontal (data-carousel-wheel), la rueda la recorre antes de pasar de sección.
 *  - Keyboard: flechas arriba/abajo y AvPág/RePág.
 *  - Touch (incluido en Swiper): swipe vertical en móvil.
 *  - HashNavigation: la URL cambia con la sección (#proyectos) y un enlace a #x lleva a esa sección.
 *    Por eso el menú es una lista de enlaces <a href="#x">.
 *  - EffectCreative: la sección actual crece y se desvanece mientras la siguiente aparece desde atrás.
 *
 * En pantallas muy bajas (STATIC_MODE_QUERY) se desactiva y la web se recorre con scroll normal.
 */
import Swiper from 'swiper';
import { EffectCreative, HashNavigation, Keyboard } from 'swiper/modules';
import { STATIC_MODE_QUERY, TRANSITION_MS } from './config';

export interface SectionChangeDetail {
  index: number;
  hash: string;
}

declare global {
  interface DocumentEventMap {
    'section:change': CustomEvent<SectionChangeDetail>;
  }
}

export function initFullpage(container: HTMLElement): void {
  const html = document.documentElement;
  const sections = Array.from(container.querySelectorAll<HTMLElement>('.fullpage__track > .section'));
  const hashes = sections.map((s) => s.dataset.hash ?? '');
  const staticMode = matchMedia(STATIC_MODE_QUERY);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  let swiper: Swiper | null = null;
  let observer: IntersectionObserver | null = null;
  let current = -1;

  /** Marca la sección visible y avisa al menú. */
  const setCurrent = (index: number) => {
    if (index === current || index < 0) return;
    current = index;
    sections.forEach((s, i) => s.classList.toggle('is-current', i === index));
    document.dispatchEvent(
      new CustomEvent<SectionChangeDetail>('section:change', { detail: { index, hash: hashes[index] } }),
    );
  };

  const indexFromHash = () => hashes.indexOf(decodeURIComponent(location.hash.slice(1)));

  // ---------- Rueda y trackpad ----------
  const WHEEL_DISTANCE = 0.6; // fracción de la altura de pantalla que hay que girar para un cambio entero
  const SNAP_AFTER_MS = 140; // sin giros durante este tiempo, la transición se completa sola
  const QUIET_MS = 180; // tras cambiar, hay que dejar de girar (la inercia del trackpad no salta otra)
  const MIN_GESTURE_PX = 30; // por debajo es un roce del trackpad: no cambia de sección
  let progress = 0; // avance del gesto: de -1 (sección anterior) a 1 (siguiente)
  let notch = false; // el gesto incluye un "clic" de rueda de ratón (en algunos equipos son muy pocos píxeles)
  let locked = false;
  let snapTimer = 0;
  let quietTimer = 0;
  let onRow = false; // el gesto actual está recorriendo una fila horizontal
  const ROW_SPEED = 2; // píxeles de fila por cada píxel de rueda

  /** Devuelve la sección actual a su sitio si se había quedado a medias. */
  const settle = () => {
    if (!swiper) return;
    swiper.setTransition(reducedMotion.matches ? 0 : 200);
    swiper.setTranslate(-swiper.snapGrid[swiper.activeIndex]);
  };

  const isClearGesture = () => notch || Math.abs(progress) * (swiper?.height ?? 0) * WHEEL_DISTANCE >= MIN_GESTURE_PX;

  /** Completa el cambio hacia donde se estaba girando, o vuelve atrás si apenas se ha movido. */
  const finishGesture = () => {
    clearTimeout(snapTimer);
    const direction = Math.sign(progress);
    const clear = isClearGesture();
    progress = 0;
    notch = false;
    if (!swiper || !direction) return;
    if (!clear) return settle();
    locked = true;
    swiper.slideTo(swiper.activeIndex + direction);
  };

  /** Desplaza la fila. Devuelve false si cabe entera o ya está en el extremo. */
  const moveRow = (row: Swiper, delta: number) => {
    if (row.isLocked || (delta > 0 ? row.isEnd : row.isBeginning)) return false;
    const target = Math.max(row.maxTranslate(), Math.min(row.minTranslate(), row.translate - delta));
    row.translateTo(target, reducedMotion.matches ? 0 : 250);
    row.updateActiveIndex(); // mantiene al día los puntos
    row.updateSlidesClasses();
    return true;
  };

  const onWheel = (e: WheelEvent) => {
    if (!swiper || e.ctrlKey) return; // Ctrl + rueda es el zoom del navegador
    const row = sections[swiper.activeIndex].querySelector<HTMLElement & { swiper?: Swiper }>(
      '[data-carousel-wheel] .carousel__viewport',
    )?.swiper;
    const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (sideways && !row) return;
    // Un cuadro de texto con scroll propio se desplaza normal hasta llegar a su borde
    const box = (e.target as Element).closest('textarea');
    if (box && (e.deltaY > 0 ? box.scrollTop + box.clientHeight < box.scrollHeight - 1 : box.scrollTop > 0)) return;
    e.preventDefault();

    clearTimeout(quietTimer);
    quietTimer = window.setTimeout(() => (locked = onRow = false), QUIET_MS);
    if (locked || swiper.animating) return;

    const raw = sideways ? e.deltaX : e.deltaY;
    const delta = e.deltaMode === 1 ? raw * 40 : raw; // Firefox puede dar líneas en vez de píxeles
    if (row && !progress) {
      if (moveRow(row, sideways ? delta : delta * ROW_SPEED)) {
        onRow = true;
        return;
      }
      if (onRow) return; // el gesto que llega al final de la fila no cambia de sección
    }
    if (sideways) return;
    notch ||= Math.abs(delta) >= 4 && Math.abs((e as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY ?? 0) >= 120;
    progress = Math.max(-1, Math.min(1, progress + delta / (swiper.height * WHEEL_DISTANCE)));
    const index = swiper.activeIndex;
    const target = index + Math.sign(progress);
    clearTimeout(snapTimer);
    if (target < 0 || target >= sections.length) {
      // No hay sección en ese sentido: si venía a medias del contrario, vuelve a su sitio
      progress = 0;
      notch = false;
      settle();
      return;
    }
    // Giro de golpe: la transición se hace entera desde donde esté
    if (Math.abs(progress) >= 1) return finishGesture();
    if (reducedMotion.matches) {
      // Sin animación intermedia: cambia en cuanto el gesto es claro
      if (isClearGesture()) return finishGesture();
    } else {
      // La transición se ve en el punto exacto al que se ha girado
      const from = -swiper.snapGrid[index];
      swiper.setTransition(0);
      swiper.setTranslate(from + (-swiper.snapGrid[target] - from) * Math.abs(progress));
    }
    snapTimer = window.setTimeout(finishGesture, SNAP_AFTER_MS);
  };

  // ---------- Modo pantalla completa ----------
  const enableFullpage = () => {
    html.classList.add('fp');
    current = -1;

    swiper = new Swiper(container, {
      modules: [Keyboard, HashNavigation, EffectCreative],
      direction: 'vertical',
      wrapperClass: 'fullpage__track',
      slideClass: 'section',
      speed: reducedMotion.matches ? 0 : TRANSITION_MS,
      // Bloqueo: mientras dura la animación no se aceptan más cambios
      preventInteractionOnTransition: true,
      // Swipe en móvil: un arrastre lento cambia de sección al recorrer 1/4 de pantalla
      // (por defecto Swiper pide la mitad); un gesto rápido basta con cualquier distancia.
      longSwipesRatio: 0.25,
      effect: 'creative',
      creativeEffect: {
        limitProgress: 1,
        prev: { translate: [0, 0, 0], scale: 1.3, opacity: 0 },
        next: { translate: [0, 0, 0], scale: 0.82, opacity: 0 },
      },
      keyboard: { enabled: true, onlyInViewport: false, pageUpDown: true },
      hashNavigation: { watchState: true },
      on: {
        slideChange: (s) => setCurrent(s.activeIndex),
        // Fundido algo más rápido que el zoom, para que los dos textos no se mezclen a medio camino
        setTranslate: (s) => {
          s.slides.forEach((slide) => {
            const distance = Math.min(Math.abs((slide as HTMLElement & { progress: number }).progress), 1);
            slide.style.opacity = String(Math.max(0, 1 - distance * 1.35));
          });
        },
      },
    });

    container.addEventListener('wheel', onWheel, { passive: false });
    setCurrent(swiper.activeIndex);
  };

  const disableFullpage = () => {
    container.removeEventListener('wheel', onWheel);
    swiper?.destroy(true, true);
    swiper = null;
    html.classList.remove('fp');
  };

  // ---------- Modo página con scroll (pantallas muy bajas) ----------
  const scrollToHash = (smooth = true) => {
    const i = indexFromHash();
    if (i >= 0) sections[i].scrollIntoView({ behavior: smooth && !reducedMotion.matches ? 'smooth' : 'auto' });
  };
  const onHashChange = () => scrollToHash();

  const enableStatic = () => {
    current = -1;
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(sections.indexOf(entry.target as HTMLElement));
        });
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    sections.forEach((s) => observer?.observe(s));
    window.addEventListener('hashchange', onHashChange);
    // Al cargar con #seccion, salto directo; se repite al terminar de cargar fuentes e imágenes
    scrollToHash(false);
    if (document.readyState !== 'complete') {
      window.addEventListener('load', () => scrollToHash(false), { once: true });
    }
  };

  const disableStatic = () => {
    observer?.disconnect();
    observer = null;
    window.removeEventListener('hashchange', onHashChange);
  };

  const applyMode = () => {
    if (staticMode.matches) {
      disableFullpage();
      enableStatic();
    } else {
      disableStatic();
      enableFullpage();
    }
  };

  // ---------- Detalles de accesibilidad ----------
  // Si el foco del teclado (Tab) entra en otra sección, se muestra esa sección.
  container.addEventListener('focusin', (e) => {
    if (!swiper) return;
    container.scrollTop = 0;
    container.scrollLeft = 0;
    const i = sections.findIndex((s) => s.contains(e.target as Node));
    if (i >= 0 && i !== swiper.activeIndex) swiper.slideTo(i);
  });

  // "Reducir movimiento" puede cambiar con la página abierta
  reducedMotion.addEventListener('change', () => {
    if (swiper) swiper.params.speed = reducedMotion.matches ? 0 : TRANSITION_MS;
  });

  staticMode.addEventListener('change', applyMode);
  applyMode();
}
