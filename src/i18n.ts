/**
 * Idiomas de la web: español (por defecto, en /) e inglés (en /en/).
 * Los componentes piden sus textos con `getContent(Astro.currentLocale)`.
 */
import * as es from './data/site';
import * as en from './data/site.en';
import { url } from './utils/url';

export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];

export function toLang(locale: string | undefined): Lang {
  return locale === 'en' ? 'en' : 'es';
}

export function getContent(locale: string | undefined) {
  return toLang(locale) === 'en' ? en : es;
}

export type Content = ReturnType<typeof getContent>;
export type SectionKey = 'home' | 'about' | 'services' | 'projects' | 'technologies' | 'process' | 'contact';

/** Hash de una sección en el idioma de `content` (p. ej. 'about' → 'sobre-mi'). */
export function sectionHash(content: Content, key: SectionKey): string {
  return content.sections.find((s) => s.key === key)!.hash;
}

/** Páginas de la web y su ruta en cada idioma. */
const routes = {
  home: { es: '', en: 'en/' },
  legal: { es: 'aviso-legal/', en: 'en/legal-notice/' },
} as const;
export type Page = keyof typeof routes;

export function pageUrl(page: Page, lang: Lang): string {
  return url(routes[page][lang]);
}

export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');
