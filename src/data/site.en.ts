/**
 * Textos de la web en INGLÉS. Misma estructura que `site.ts` (español):
 * si cambias algo allí, cámbialo también aquí.
 */
import { profile as esProfile, socials as esSocials } from './site';

// Nombre, email y redes son los mismos en los dos idiomas: solo cambia el puesto.
export const profile = { ...esProfile, role: 'Software developer' };
export const socials = esSocials;

export const seo = {
  title: 'Alvaro del Valle | Software developer',
  description:
    'Software developer. I build custom web and cross-platform apps, agent skills and internal tools for companies and clubs.',
  locale: 'en_GB',
  ogImage: 'og-en.png', // dentro de /public
};

export const sections = [
  { key: 'home', hash: 'home', label: 'Home' },
  { key: 'about', hash: 'about', label: 'About' },
  { key: 'services', hash: 'services', label: 'Services' },
  { key: 'projects', hash: 'projects', label: 'Projects' },
  { key: 'technologies', hash: 'technologies', label: 'Tech' },
  { key: 'process', hash: 'process', label: 'Process' },
  { key: 'contact', hash: 'contact', label: 'Contact' },
];

export const ui = {
  homeLink: 'go to the top',
  navLabel: 'Sections',
  menu: 'Menu',
  backHome: 'Back to home',
  dotsLabel: 'Section indicator',
  newTab: '(opens in a new tab)',
  techListLabel: 'Technologies',
  contactSide: 'Contact',
  languageLabel: 'Language',
  otherLanguage: 'Leer en español',
  themeToLight: 'Switch to light mode',
  themeToDark: 'Switch to dark mode',
  carouselProject: 'project',
  carouselService: 'service',
};

export const hero = {
  tagline: 'I build custom web and cross-platform apps, from the first idea to launch.',
  cta: 'See projects',
  hintWheel: 'Scroll to continue',
  hintTouch: 'Swipe up to continue',
};

export const about = {
  title: 'About me',
  photoAlt: 'Portrait of Alvaro del Valle',
  intro: [
    'For years I was a professional athlete. I know what a club looks like from the inside: training, squad calls, travel and all the work nobody sees.',
    'Today I work in software development: I build custom web and cross-platform apps, including internal tools for companies and clubs.',
  ],
  timelineTitle: 'Background',
  timeline: [
    {
      title: 'Professional athlete',
      text: 'Years of competition and daily training. That is where my discipline and my way of working in a team come from.',
    },
    {
      title: 'Training as a developer',
      text: 'I trained in web and backend development with Angular, FastAPI, Java and databases.',
    },
    {
      title: 'Developer at Zebra Ventures',
      text: 'Where I am now: I am part of their software development team.',
    },
  ],
  valuesTitle: 'How I work',
  values: [
    { title: 'Listen first', text: 'Before proposing anything, I learn how your company or club works.' },
    { title: 'Clarity', text: 'Deadlines, prices and progress explained without jargon.' },
    { title: 'Consistency', text: 'The discipline of sport applied to every delivery.' },
  ],
};

export const services = {
  title: 'Services',
  intro: 'Custom software for companies and clubs.',
  items: [
    {
      icon: 'web',
      title: 'Web app development',
      text: 'Apps that run in the browser with nothing to install: internal tools for companies and clubs, admin panels and websites.',
    },
    {
      icon: 'multiplatform',
      title: 'Cross-platform app development',
      text: 'One app for mobile and desktop, also as an internal tool for your company or club team.',
    },
    {
      icon: 'agent',
      title: 'Agent skills',
      text: 'Instructions and tools so AI assistants can work with your company or club data and internal processes.',
    },
  ],
};

export const projectsSection = {
  title: 'Projects',
  intro: 'Some of my work. Each one opens on its own site.',
  linkLabel: 'View project',
};

export const technologies = {
  title: 'Technologies',
  intro: 'The tools I work with every day.',
  items: [
    { name: 'Angular', icon: 'angular', area: 'Frontend', text: 'Fast, easy-to-use websites and admin panels.' },
    { name: 'Python / FastAPI', icon: 'fastapi', area: 'Backend', text: 'Python APIs that connect the web to your data.' },
    { name: 'Java / Spring Boot', icon: 'springboot', area: 'Backend', text: 'Robust services for larger projects.' },
    { name: 'PostgreSQL', icon: 'postgresql', area: 'Data', text: 'A reliable database to store your information.' },
    { name: 'Claude', icon: 'claude', area: 'AI', text: 'Agent skills and AI assistants for your processes.' },
  ],
};

export const process = {
  title: 'How we work together',
  intro: 'Four steps, from the first meeting to delivery.',
  steps: [
    { title: 'Meeting', text: 'We talk about your company or club, what you need and how you work today.' },
    { title: 'Proposal', text: 'I send you a proposal with a fixed scope, timeline and budget.' },
    { title: 'Development', text: 'I build the solution and show you progress regularly.' },
    { title: 'Launch and support', text: 'I launch it, show you how to use it and stay available for changes.' },
  ],
};

export const contact = {
  title: 'Contact',
  intro: 'Got an idea or need an internal tool? Tell me about it and I will get back to you as soon as I can.',
  formEndpoint: '',
  mailSubject: 'Message from the website',
  tabForm: 'Write to me',
  tabOther: 'Email',
  otherTitle: 'You can also email me at',
  privacyNote: 'I will only use your details to reply to your message.',
  submit: 'Send message',
  sending: 'Sending…',
  success: 'Message sent. Thank you, I will get back to you as soon as I can.',
  mailtoOpened: 'Your email app has opened with the message. You just need to send it.',
  error: 'The message could not be sent. Try again or email me directly at',
  fields: {
    name: { label: 'Name', required: 'Enter your name.' },
    email: { label: 'Email', required: 'Enter your email.', invalid: 'Enter a valid email, for example name@company.com.' },
    message: { label: 'Message', required: 'Enter your message.', tooShort: 'The message must be at least 10 characters long.' },
  },
};

export const legal = {
  title: 'Legal notice and privacy',
  linkLabel: 'Legal notice',
  description: 'Legal notice and privacy policy of Alvaro del Valle’s website.',
  ownerTitle: 'Website owner',
  owner: [
    { label: 'Name', value: 'Alvaro del Valle' },
    { label: 'Tax ID (NIF)', value: '[pending]' },
    { label: 'Address', value: '[pending]' },
  ],
  emailLabel: 'Email',
  blocks: [
    {
      title: 'Use of this website',
      paragraphs: [
        'This website presents my services as a software developer and some of my projects. The texts, design and code belong to the owner unless stated otherwise. Links to external websites are provided for reference and I am not responsible for their content.',
      ],
    },
    {
      title: 'Data protection',
      paragraphs: [
        'When you write to me through the contact form or by email, I process your name, email and message for one purpose only: to answer you. The legal basis is the consent you give by sending the message. I do not share your data with third parties unless required by law, and I keep it only for as long as the conversation or the working relationship lasts.',
        'You can exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to {email}. If you believe they have not been respected, you can file a complaint with the Spanish Data Protection Agency (aepd.es).',
        '[pending: if you use an external service for the form, state here which one and where it stores the data.]',
      ],
    },
    {
      title: 'Cookies',
      paragraphs: [
        'This website does not use cookies. It only stores in your browser whether you prefer light or dark mode, and that setting never leaves your device.',
      ],
    },
  ],
};
