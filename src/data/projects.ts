import type { ImageMetadata } from 'astro';
import gestionClub from '../assets/projects/gestion-club.png';
import estadisticasVideo from '../assets/projects/estadisticas-video.png';
import convocatorias from '../assets/projects/convocatorias.png';
import agentSkill from '../assets/projects/agent-skill.png';

/**
 * Proyectos que aparecen en el carrusel.
 * Cada tarjeta se abre solo con su enlace externo (no hay página de detalle).
 * Para añadir uno: copia su imagen en src/assets/projects/ e impórtala arriba.
 * Los proyectos actuales son de EJEMPLO: sustitúyelos por los reales.
 */
export interface Project {
  title: string;
  description: string;
  image: ImageMetadata;
  imageAlt: string;
  technologies: string[];
  url: string;
}

export const projects: Project[] = [
  {
    title: 'Gestión de club (ejemplo)',
    description: 'Panel para organizar plantillas, cuotas y calendario de un club amateur.',
    image: gestionClub,
    imageAlt: 'Captura del panel de gestión de un club',
    technologies: ['Angular', 'Python / FastAPI', 'PostgreSQL'],
    url: 'https://github.com/alvarodelvalle7',
  },
  {
    title: 'Estadísticas de partido (ejemplo)',
    description: 'Extracción de acciones a partir del vídeo de un partido y resumen por jugador.',
    image: estadisticasVideo,
    imageAlt: 'Gráficas de estadísticas de un partido',
    technologies: ['Python / FastAPI'],
    url: 'https://github.com/alvarodelvalle7',
  },
  {
    title: 'Convocatorias (ejemplo)',
    description: 'Avisos de convocatoria con confirmación de asistencia para jugadores y familias.',
    image: convocatorias,
    imageAlt: 'Lista de convocatoria en un móvil',
    technologies: ['Angular', 'Java / Spring Boot'],
    url: 'https://github.com/alvarodelvalle7',
  },
  {
    title: 'Agent skill para entrenadores (ejemplo)',
    description: 'Instrucciones para que un asistente de IA prepare sesiones a partir de los datos del equipo.',
    image: agentSkill,
    imageAlt: 'Esquema de una sesión de entrenamiento generada',
    technologies: ['Claude'],
    url: 'https://github.com/alvarodelvalle7',
  },
];
