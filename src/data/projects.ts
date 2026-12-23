import type { ImageMetadata } from 'astro';
import { toLang } from '../i18n';
import eplay from '../assets/projects/eplay.jpg';
import bote from '../assets/projects/bote.jpg';
import zebra from '../assets/projects/zebra.jpg';
import seke from '../assets/projects/seke.jpg';
import pdr from '../assets/projects/pdr.jpg';

/**
 * Proyectos que aparecen en el carrusel.
 * Cada tarjeta se abre solo con su enlace externo (no hay página de detalle).
 * Sin `url` (repositorio privado, en desarrollo) se muestra la etiqueta "En desarrollo" en vez del botón.
 * Para añadir uno: copia su imagen en src/assets/projects/ e impórtala arriba.
 * Los textos van en español (`es`) e inglés (`en`).
 */
interface ProjectText {
  title: string;
  description: string;
  imageAlt: string;
}

interface ProjectData {
  es: ProjectText;
  en: ProjectText;
  image: ImageMetadata;
  /** Nombres de las tecnologías; su logo se elige en Projects.astro. */
  technologies: string[];
  url?: string;
}

export type Project = ProjectText & Omit<ProjectData, 'es' | 'en'>;

const projects: ProjectData[] = [
  {
    es: {
      title: 'EPLAY',
      description: 'App móvil para entrenadores de balonmano: se sube el vídeo de un partido y genera un PDF con sus estadísticas.',
      imageAlt: 'Portada de EPLAY',
    },
    en: {
      title: 'EPLAY',
      description: 'Mobile app for handball coaches: upload a match video and get a PDF with its statistics.',
      imageAlt: 'EPLAY cover',
    },
    image: eplay,
    technologies: ['Kotlin Multiplatform', 'Python / FastAPI', 'PostgreSQL', 'Docker'],
  },
  {
    es: {
      title: 'Bote',
      description: 'Aplicación web para gestionar las multas internas de equipos de balonmano y el bote que se junta con ellas.',
      imageAlt: 'Portada de Bote',
    },
    en: {
      title: 'Bote',
      description: 'Web app to manage the internal fines of handball teams and the pot they add up to.',
      imageAlt: 'Bote cover',
    },
    image: bote,
    technologies: ['Angular', 'Rust', 'PostgreSQL', 'Docker'],
  },
  {
    es: {
      title: 'Prueba técnica Zebra',
      description: 'Extrae los datos de facturas en PDF (emisor, líneas e importes) y guarda un historial para consultarlos.',
      imageAlt: 'Detalle de una factura procesada, con datos de prueba',
    },
    en: {
      title: 'Zebra technical test',
      description: 'Extracts the data from PDF invoices (issuer, lines and amounts) and keeps a searchable history.',
      imageAlt: 'Detail of a processed invoice, with test data',
    },
    image: zebra,
    technologies: ['Angular', 'Python / FastAPI', 'SQLite'],
    url: 'https://github.com/alvarodelvalle7/prueba_tecnica_zebra',
  },
  {
    es: {
      title: 'Landing page de Seke',
      description: 'Web de Black Panther Fitness, un servicio de entrenamiento personal online.',
      imageAlt: 'Portada de la web de Black Panther Fitness',
    },
    en: {
      title: 'Seke landing page',
      description: 'Website for Black Panther Fitness, an online personal training service.',
      imageAlt: 'Home page of the Black Panther Fitness website',
    },
    image: seke,
    technologies: ['Astro', 'Tailwind CSS'],
    url: 'https://blackpantherfitness.vercel.app',
  },
  {
    es: {
      title: 'Portfolio de Pablo del Rincón',
      description: 'Web para un cineasta y director creativo, con sus vídeos, una ficha por proyecto y galería de fotos.',
      imageAlt: 'Portada del portfolio de Pablo del Rincón',
    },
    en: {
      title: 'Pablo del Rincón portfolio',
      description: 'Website for a filmmaker and creative director, with videos, a page per project and a photo gallery.',
      imageAlt: 'Home page of Pablo del Rincón’s portfolio',
    },
    image: pdr,
    technologies: ['Astro', 'Tailwind CSS', 'TypeScript'],
    url: 'https://portfolio-pdr.vercel.app',
  },
];

/** Proyectos con los textos en el idioma de la página. */
export function getProjects(locale: string | undefined): Project[] {
  const lang = toLang(locale);
  return projects.map(({ es, en, ...rest }) => ({ ...(lang === 'en' ? en : es), ...rest }));
}
