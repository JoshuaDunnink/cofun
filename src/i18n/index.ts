import { nl, type Content } from './nl';
import { en } from './en';

export type { Content };
export type Locale = 'nl' | 'en';
export type PageKey = 'home' | 'about' | 'curriculum' | 'schools' | 'contact' | 'article';

const content: Record<Locale, Content> = { nl, en };

/** Slugs are shared by both languages; English lives under /en/. */
export const slugs: Record<PageKey, string> = {
  home: '',
  about: 'over-ons',
  curriculum: 'lespakket',
  schools: 'voor-scholen',
  contact: 'contact',
  article: 'cognitieve-en-executieve-functies',
};

export const navOrder: PageKey[] = ['home', 'about', 'curriculum', 'schools', 'contact'];

export const getContent = (locale: Locale): Content => content[locale];

/** Site-relative URL, always with a trailing slash so Apache never has to redirect. */
export function pagePath(locale: Locale, page: PageKey): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const parts = [locale === 'en' ? 'en' : '', slugs[page]].filter(Boolean);
  return `${base}/${parts.map((part) => `${part}/`).join('')}`;
}
