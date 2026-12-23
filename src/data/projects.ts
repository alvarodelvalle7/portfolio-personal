import type { ImageMetadata } from 'astro';
import { toLang } from '../i18n';
import gestionClub from '../assets/projects/gestion-club.png';
import estadisticasVideo from '../assets/projects/estadisticas-video.png';
import convocatorias from '../assets/projects/convocatorias.png';
import agentSkill from '../assets/projects/agent-skill.png';

/**
 * Proyectos que aparecen en el carrusel.
 * Cada tarjeta se abre solo con su enlace externo (no hay página de detalle).
 * Para añadir uno: copia su imagen en src/assets/projects/ e impórtala arriba.
 * Los textos van en español (`es`) e inglés (`en`).
 * Los proyectos actuales son de EJEMPLO: sustitúyelos por los reales.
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
  /** Nombres tal como aparecen en la sección Tecnologías, para mostrar su logo. */
  technologies: string[];
  url: string;
}

export type Project = ProjectText & Omit<ProjectData, 'es' | 'en'>;

const projects: ProjectData[] = [
  {
    es: {
      title: 'Gestión de club (ejemplo)',
      description: 'Panel para organizar plantillas, cuotas y calendario de un club amateur.',
      imageAlt: 'Captura del panel de gestión de un club',
    },
    en: {
      title: 'Club management (example)',
      description: 'Panel to organise squads, fees and the calendar of an amateur club.',
      imageAlt: 'Screenshot of a club management panel',
    },
    image: gestionClub,
    technologies: ['Angular', 'Python / FastAPI', 'PostgreSQL'],
    url: 'https://github.com/alvarodelvalle7',
  },
  {
    es: {
      title: 'Estadísticas de partido (ejemplo)',
      description: 'Extracción de acciones a partir del vídeo de un partido y resumen por jugador.',
      imageAlt: 'Gráficas de estadísticas de un partido',
    },
    en: {
      title: 'Match statistics (example)',
      description: 'Extracts actions from match video and summarises them per player.',
      imageAlt: 'Charts with match statistics',
    },
    image: estadisticasVideo,
    technologies: ['Python / FastAPI'],
    url: 'https://github.com/alvarodelvalle7',
  },
  {
    es: {
      title: 'Convocatorias (ejemplo)',
      description: 'Avisos de convocatoria con confirmación de asistencia para jugadores y familias.',
      imageAlt: 'Lista de convocatoria en un móvil',
    },
    en: {
      title: 'Squad calls (example)',
      description: 'Squad call notifications with attendance confirmation for players and families.',
      imageAlt: 'Squad call list on a phone',
    },
    image: convocatorias,
    technologies: ['Angular', 'Java / Spring Boot'],
    url: 'https://github.com/alvarodelvalle7',
  },
  {
    es: {
      title: 'Agent skill para entrenadores (ejemplo)',
      description: 'Instrucciones para que un asistente de IA prepare sesiones a partir de los datos del equipo.',
      imageAlt: 'Esquema de una sesión de entrenamiento generada',
    },
    en: {
      title: 'Agent skill for coaches (example)',
      description: 'Instructions so an AI assistant can plan sessions from the team data.',
      imageAlt: 'Diagram of a generated training session',
    },
    image: agentSkill,
    technologies: ['Claude'],
    url: 'https://github.com/alvarodelvalle7',
  },
];

/** Proyectos con los textos en el idioma de la página. */
export function getProjects(locale: string | undefined): Project[] {
  const lang = toLang(locale);
  return projects.map(({ es, en, ...rest }) => ({ ...(lang === 'en' ? en : es), ...rest }));
}
