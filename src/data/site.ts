/**
 * Textos de la web en ESPAÑOL (los proyectos están en `projects.ts`).
 * La versión en inglés está en `site.en.ts`, con la misma estructura: si cambias algo aquí,
 * cámbialo también allí. Los componentes leen el idioma de la página con `getContent()` (src/i18n.ts).
 * Los valores entre [corchetes] o marcados como "pendiente" son provisionales.
 */

export const profile = {
  name: 'Alvaro del Valle',
  initials: 'AV',
  role: 'Desarrollador de software',
  // Email público de contacto (pendiente: sustituir por el real).
  email: 'hola@ejemplo.com',
};

export const seo = {
  title: 'Alvaro del Valle | Desarrollador de software',
  description:
    'Desarrollador de software. Hago aplicaciones web y multiplataforma a medida, agent skills y herramientas internas para empresas y clubes.',
  locale: 'es_ES',
  ogImage: 'og.png', // dentro de /public
};

/**
 * Orden de las secciones. `key` es fijo en todos los idiomas; `hash` es lo que aparece
 * en la URL (#proyectos) y cambia con el idioma.
 */
export const sections = [
  { key: 'home', hash: 'inicio', label: 'Inicio' },
  { key: 'about', hash: 'sobre-mi', label: 'Sobre mí' },
  { key: 'services', hash: 'servicios', label: 'Servicios' },
  { key: 'projects', hash: 'proyectos', label: 'Proyectos' },
  { key: 'technologies', hash: 'tecnologias', label: 'Tecnologías' },
  { key: 'process', hash: 'proceso', label: 'Proceso' },
  { key: 'contact', hash: 'contacto', label: 'Contacto' },
];

/** Textos sueltos de la interfaz (cabecera, accesibilidad, carruseles…). */
export const ui = {
  homeLink: 'ir al inicio',
  navLabel: 'Secciones',
  menu: 'Menú',
  backHome: 'Volver al inicio',
  dotsLabel: 'Indicador de secciones',
  newTab: '(se abre en una pestaña nueva)',
  techListLabel: 'Tecnologías',
  contactSide: 'Contacto',
  languageLabel: 'Idioma',
  otherLanguage: 'Read in English',
  themeToLight: 'Cambiar a modo claro',
  themeToDark: 'Cambiar a modo oscuro',
  // Nombre de cada elemento en los carruseles, para los lectores de pantalla
  carouselProject: 'proyecto',
  carouselService: 'servicio',
};

/** Redes sociales (pendiente: poner las URL de tus perfiles). */
export const socials = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
  { label: 'GitHub', url: 'https://github.com/alvarodelvalle7' },
  { label: 'Instagram', url: 'https://www.instagram.com/' },
];

export const hero = {
  // Debajo del nombre: a qué me dedico (el puesto sale de `profile.role`)
  tagline: 'Creo aplicaciones web y multiplataforma a medida, de la idea a la puesta en marcha.',
  cta: 'Ver proyectos',
  hintWheel: 'Gira la rueda para avanzar',
  hintTouch: 'Desliza hacia arriba para avanzar',
};

export const about = {
  title: 'Sobre mí',
  photoAlt: 'Retrato de Alvaro del Valle',
  intro: [
    'Durante años fui deportista profesional. Conozco por dentro el día a día de un club: entrenamientos, convocatorias, viajes y todo el trabajo que no se ve.',
    'Hoy me dedico al desarrollo de software: hago aplicaciones web y multiplataforma a medida, también herramientas internas para empresas y clubes.',
  ],
  timelineTitle: 'Trayectoria',
  timeline: [
    {
      title: 'Deportista profesional',
      text: 'Años de competición y entrenamiento diario. De ahí vienen mi disciplina y mi forma de trabajar en equipo.',
    },
    {
      title: 'Formación en desarrollo',
      text: 'Me formé en desarrollo web y backend con Angular, FastAPI, Java y bases de datos.',
    },
    {
      title: 'Desarrollador en Zebra Ventures',
      text: 'Mi etapa actual: formo parte de su equipo de desarrollo de software.',
    },
  ],
  valuesTitle: 'Cómo trabajo',
  values: [
    { title: 'Escuchar primero', text: 'Antes de proponer nada, entiendo cómo funciona tu empresa o club.' },
    { title: 'Claridad', text: 'Plazos, precios y avances explicados sin tecnicismos.' },
    { title: 'Constancia', text: 'La disciplina del deporte aplicada a cada entrega.' },
  ],
};

export const services = {
  title: 'Servicios',
  intro: 'Software a medida para empresas y clubes.',
  // `icon`: dibujo que aparece sobre el título (ver src/components/sections/Services.astro)
  items: [
    {
      icon: 'web',
      title: 'Desarrollo de aplicaciones web',
      text: 'Aplicaciones que se usan desde el navegador, sin instalar nada: herramientas internas para empresas y clubes, paneles de gestión y webs.',
    },
    {
      icon: 'multiplatform',
      title: 'Desarrollo de aplicaciones multiplataforma',
      text: 'Una sola aplicación para móvil y escritorio, también como herramienta interna para el equipo de tu empresa o club.',
    },
    {
      icon: 'agent',
      title: 'Agent skills',
      text: 'Instrucciones y herramientas para que asistentes de IA trabajen con los datos y procesos internos de tu empresa o club.',
    },
  ],
};

export const projectsSection = {
  title: 'Proyectos',
  intro: 'Algunos trabajos. Cada uno se abre en su propia web.',
  linkLabel: 'Ver proyecto',
};

export const technologies = {
  title: 'Tecnologías',
  intro: 'Las herramientas con las que trabajo a diario.',
  items: [
    // `icon`: nombre del logo en src/components/TechIcon.astro
    { name: 'Angular', icon: 'angular', area: 'Frontend', text: 'Webs y paneles de gestión rápidos y fáciles de usar.' },
    { name: 'Python / FastAPI', icon: 'fastapi', area: 'Backend', text: 'APIs en Python para conectar la web con los datos.' },
    { name: 'Java / Spring Boot', icon: 'springboot', area: 'Backend', text: 'Servicios robustos para proyectos de mayor tamaño.' },
    { name: 'PostgreSQL', icon: 'postgresql', area: 'Datos', text: 'Base de datos fiable para guardar tu información.' },
    { name: 'Claude', icon: 'claude', area: 'IA', text: 'Agent skills y asistentes de IA para tus procesos.' },
  ],
};

export const process = {
  title: 'Proceso de trabajo',
  intro: 'Cuatro pasos, de la primera reunión a la entrega.',
  steps: [
    { title: 'Reunión', text: 'Hablamos de tu empresa o club, de lo que necesitas y de cómo trabajáis hoy.' },
    { title: 'Propuesta', text: 'Te envío una propuesta con alcance, plazos y presupuesto cerrados.' },
    { title: 'Desarrollo', text: 'Construyo la solución y te enseño avances cada poco tiempo.' },
    { title: 'Entrega y soporte', text: 'La pongo en marcha, te explico cómo usarla y sigo disponible para ajustes.' },
  ],
};

export const contact = {
  title: 'Contacto',
  intro: '¿Tienes una idea o necesitas una herramienta interna? Cuéntamela y te responderé lo antes posible.',
  /**
   * Dirección a la que se envía el formulario (POST con JSON).
   * Sirve un servicio externo (p. ej. Formspree) o tu propia API (FastAPI).
   * Si está vacía, el formulario abre el programa de correo con el mensaje ya escrito.
   */
  formEndpoint: '',
  mailSubject: 'Contacto desde la web',
  tabForm: 'Escríbeme',
  tabOther: 'Otras vías',
  otherTitle: 'También puedes escribirme a',
  privacyNote: 'Solo usaré tus datos para responder a tu mensaje.',
  submit: 'Enviar mensaje',
  sending: 'Enviando…',
  success: 'Mensaje enviado. Gracias, te responderé lo antes posible.',
  mailtoOpened: 'Se ha abierto tu programa de correo con el mensaje. Solo falta enviarlo.',
  error: 'No se ha podido enviar el mensaje. Inténtalo de nuevo o escríbeme directamente a',
  fields: {
    name: { label: 'Nombre', required: 'Escribe tu nombre.' },
    email: { label: 'Email', required: 'Escribe tu email.', invalid: 'Escribe un email válido, por ejemplo nombre@empresa.com.' },
    message: { label: 'Mensaje', required: 'Escribe tu mensaje.', tooShort: 'El mensaje debe tener al menos 10 caracteres.' },
  },
};

/**
 * Aviso legal y privacidad (plantilla orientativa basada en la LSSI y el RGPD).
 * Completa los datos [pendientes] y revísalo antes de publicar la web de forma definitiva.
 * En los párrafos, {email} se sustituye por el enlace a tu email.
 */
export const legal = {
  title: 'Aviso legal y privacidad',
  linkLabel: 'Aviso legal',
  description: 'Aviso legal y privacidad de la web de Alvaro del Valle.',
  ownerTitle: 'Titular de la web',
  owner: [
    { label: 'Nombre', value: 'Alvaro del Valle' },
    { label: 'NIF', value: '[pendiente]' },
    { label: 'Domicilio', value: '[pendiente]' },
  ],
  emailLabel: 'Email',
  blocks: [
    {
      title: 'Uso de la web',
      paragraphs: [
        'Esta web presenta mis servicios como desarrollador de software y algunos de mis proyectos. Los textos, el diseño y el código son propiedad de su titular, salvo que se indique lo contrario. Los enlaces a webs externas se ofrecen como referencia y no me hago responsable de su contenido.',
      ],
    },
    {
      title: 'Protección de datos',
      paragraphs: [
        'Cuando me escribes desde el formulario de contacto o por email, trato tu nombre, tu email y tu mensaje con una única finalidad: responder a tu consulta. La base legal es tu consentimiento al enviarme el mensaje. No cedo tus datos a terceros salvo obligación legal y los conservo solo mientras dure la conversación o la relación profesional.',
        'Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a {email}. Si crees que no se han respetado, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).',
        '[pendiente: si usas un servicio externo para el formulario, indica aquí cuál y dónde guarda los datos.]',
      ],
    },
    {
      title: 'Cookies',
      paragraphs: [
        'Esta web no usa cookies. Solo guarda en tu navegador si prefieres el modo claro u oscuro, y ese dato no sale de tu dispositivo.',
      ],
    },
  ],
};
