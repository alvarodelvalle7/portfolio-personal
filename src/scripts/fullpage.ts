/**
 * Navegación de una sola pantalla (RF1).
 *
 * Usa Swiper en vertical con:
 *  - Mousewheel: un giro de rueda = una sección; `thresholdTime` ignora giros durante la transición.
 *  - Keyboard: flechas arriba/abajo y AvPág/RePág.
 *  - Touch (incluido en Swiper): swipe vertical en móvil.
 *  - HashNavigation: la URL cambia con la sección (#proyectos) y un enlace a #x lleva a esa sección.
 *    Por eso el menú y los puntos laterales son simples enlaces <a href="#x">.
 *  - EffectCreative: la sección actual sale (sube, se reduce y se funde) y entra la siguiente.
 *
 * En pantallas muy bajas (STATIC_MODE_QUERY) se desactiva y la web se recorre con scroll normal.
 */
import Swiper from 'swiper';
import { EffectCreative, HashNavigation, Keyboard, Mousewheel } from 'swiper/modules';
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

  /** Marca la sección visible y avisa al menú y a los puntos. */
  const setCurrent = (index: number) => {
    if (index === current || index < 0) return;
    current = index;
    sections.forEach((s, i) => s.classList.toggle('is-current', i === index));
    document.dispatchEvent(
      new CustomEvent<SectionChangeDetail>('section:change', { detail: { index, hash: hashes[index] } }),
    );
  };

  const indexFromHash = () => hashes.indexOf(decodeURIComponent(location.hash.slice(1)));

  // ---------- Modo pantalla completa ----------
  const enableFullpage = () => {
    html.classList.add('fp');
    current = -1;

    swiper = new Swiper(container, {
      modules: [Mousewheel, Keyboard, HashNavigation, EffectCreative],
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
        prev: { translate: [0, '-6%', 0], scale: 0.96, opacity: 0 },
        next: { translate: [0, '12%', 0], opacity: 0 },
      },
      mousewheel: {
        forceToAxis: true,
        thresholdDelta: 4,
        thresholdTime: TRANSITION_MS,
      },
      keyboard: { enabled: true, onlyInViewport: false, pageUpDown: true },
      hashNavigation: { watchState: true },
      on: {
        slideChange: (s) => setCurrent(s.activeIndex),
      },
    });

    html.classList.add('fp-ready');
    // Doble frame: el navegador pinta el estado oculto antes de lanzar la entrada escalonada
    requestAnimationFrame(() => requestAnimationFrame(() => swiper && setCurrent(swiper.activeIndex)));
  };

  const disableFullpage = () => {
    swiper?.destroy(true, true);
    swiper = null;
    html.classList.remove('fp', 'fp-ready');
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
