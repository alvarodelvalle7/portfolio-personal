/**
 * Fila horizontal de fichas (Swiper): proyectos y tecnologías.
 * Si no caben todas, se desplaza arrastrando, con las flechas, los puntos o la rueda
 * (la rueda la gestiona fullpage.ts en las filas con `data-carousel-wheel`).
 *
 * Marcado: <div class="carousel" data-carousel data-carousel-wheel data-carousel-item="proyecto" (o "project")>
 *            <div class="swiper carousel__viewport"><ul class="swiper-wrapper">…</ul></div>
 *            <CarouselControls />
 *          </div>
 * El ancho de cada ficha lo pone el CSS de su sección.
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
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // La clase va antes de crear Swiper: así mide las tarjetas ya maquetadas como carrusel
  carousel.classList.add('is-carousel');
  new Swiper(viewport, {
    modules: [Navigation, Pagination, A11y, FreeMode],
    slidesPerView: 'auto',
    spaceBetween: 16,
    breakpoints: { 700: { spaceBetween: 20 } },
    freeMode: true,
    speed: reducedMotion.matches ? 0 : 450,
    grabCursor: true,
    watchOverflow: true, // si caben todos, se ocultan flechas y puntos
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
            prevSlideMessage: `Previous ${items}`,
            nextSlideMessage: `Next ${items}`,
            firstSlideMessage: `This is the first ${item}`,
            lastSlideMessage: `This is the last ${item}`,
            paginationBulletMessage: `Go to ${item} {{index}}`,
            slideLabelMessage: `${Item} {{index}} of {{slidesLength}}`,
            containerMessage: `${Item} carousel`,
          }
        : {
            prevSlideMessage: `${Items} anteriores`,
            nextSlideMessage: `${Items} siguientes`,
            firstSlideMessage: `Estás en el primer ${item}`,
            lastSlideMessage: `Estás en el último ${item}`,
            paginationBulletMessage: `Ir al ${item} {{index}}`,
            slideLabelMessage: `${Item} {{index}} de {{slidesLength}}`,
            containerMessage: `Carrusel de ${items}`,
          },
  });
}
