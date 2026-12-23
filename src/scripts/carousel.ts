/**
 * Carrusel horizontal (Swiper): proyectos y tecnologías siempre, servicios solo en móvil.
 * Cuando hay más contenido del que cabe, se pasa con flechas, puntos o arrastrando,
 * en lugar de hacer scroll (requisito del funcional).
 *
 * Marcado: <div class="carousel" data-carousel data-carousel-item="proyecto" (o "project")
 *               data-carousel-media="(max-width: 699px)"   ← media opcional
 *               data-carousel-single                       ← opcional: un elemento por pantalla
 *               data-carousel-auto                         ← opcional: fila de desplazamiento libre; el ancho lo pone el CSS
 *               data-carousel-wheel>                       ← opcional: la rueda recorre la fila (ver fullpage.ts)
 *            <div class="swiper carousel__viewport"><ul class="swiper-wrapper">…</ul></div>
 *            <CarouselControls />
 *          </div>
 * Con `data-carousel-media`, el carrusel solo existe mientras se cumple esa media query;
 * el resto del tiempo el contenido se muestra con su maquetación normal.
 */
import Swiper from 'swiper';
import { A11y, FreeMode, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';

export function initCarousel(carousel: HTMLElement): void {
  const viewport = carousel.querySelector<HTMLElement>('.carousel__viewport');
  if (!viewport) return;
  const item = carousel.dataset.carouselItem ?? 'elemento';
  const items = `${item}s`;
  const Item = item.charAt(0).toUpperCase() + item.slice(1);
  const Items = items.charAt(0).toUpperCase() + items.slice(1);
  const single = 'carouselSingle' in carousel.dataset;
  const auto = 'carouselAuto' in carousel.dataset;
  const media = carousel.dataset.carouselMedia;
  const mq = media ? matchMedia(media) : null;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let swiper: Swiper | null = null;

  const create = () => {
    // La clase va antes de crear Swiper: así mide las tarjetas ya maquetadas como carrusel
    carousel.classList.add('is-carousel');
    swiper = new Swiper(viewport, {
      modules: [Navigation, Pagination, A11y, FreeMode],
      slidesPerView: auto ? 'auto' : single ? 1 : 1.08,
      spaceBetween: single ? 48 : 16,
      freeMode: auto,
      speed: reducedMotion.matches ? 0 : 450,
      grabCursor: true,
      watchOverflow: true, // si caben todos, se ocultan flechas y puntos
      breakpoints: single
        ? undefined
        : auto
          ? { 700: { spaceBetween: 20 } }
          : {
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          },
      navigation: {
        prevEl: carousel.querySelector<HTMLElement>('[data-carousel-prev]'),
        nextEl: carousel.querySelector<HTMLElement>('[data-carousel-next]'),
      },
      pagination: {
        el: carousel.querySelector<HTMLElement>('[data-carousel-pagination]'),
        clickable: true,
      },
      // Textos para lectores de pantalla, en el idioma de la página
      a11y:
        document.documentElement.lang === 'en'
          ? {
              prevSlideMessage: single ? `Previous ${item}` : `Previous ${items}`,
              nextSlideMessage: single ? `Next ${item}` : `Next ${items}`,
              firstSlideMessage: `This is the first ${item}`,
              lastSlideMessage: `This is the last ${item}`,
              paginationBulletMessage: `Go to ${item} {{index}}`,
              slideLabelMessage: `${Item} {{index}} of {{slidesLength}}`,
              containerMessage: `${Item} carousel`,
            }
          : {
              prevSlideMessage: single ? `${Item} anterior` : `${Items} anteriores`,
              nextSlideMessage: single ? `${Item} siguiente` : `${Items} siguientes`,
              firstSlideMessage: `Estás en el primer ${item}`,
              lastSlideMessage: `Estás en el último ${item}`,
              paginationBulletMessage: `Ir al ${item} {{index}}`,
              slideLabelMessage: `${Item} {{index}} de {{slidesLength}}`,
              containerMessage: `Carrusel de ${items}`,
            },
    });
  };

  const destroy = () => {
    swiper?.destroy(true, true);
    swiper = null;
    carousel.classList.remove('is-carousel');
  };

  const apply = () => {
    const wanted = !mq || mq.matches;
    if (wanted && !swiper) create();
    if (!wanted && swiper) destroy();
  };

  mq?.addEventListener('change', apply);
  apply();
}
