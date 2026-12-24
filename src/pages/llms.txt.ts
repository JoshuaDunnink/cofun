import type { APIRoute } from 'astro';
import { getContent, navOrder, pagePath, type PageKey } from '../i18n';
import { site } from '../lib/site';

/** Plain-text summary for AI tools that read llms.txt. Google Search ignores this file. */
export const GET: APIRoute = ({ site: origin }) => {
  const t = getContent('nl');
  const pages: PageKey[] = [...navOrder, 'article'];
  const link = (locale: 'nl' | 'en', page: PageKey) => {
    const c = getContent(locale);
    return `- [${c.nav[page]}](${new URL(pagePath(locale, page), origin).href}): ${c.meta[page].description}`;
  };
  const lines = [
    `# ${site.name}`,
    '',
    `> ${t.footer.text}`,
    '',
    t.schools.basis.text,
    '',
    '## Pagina’s',
    ...pages.map((page) => link('nl', page)),
    '',
    '## Veelgestelde vragen',
    ...t.faq.items.flatMap((item) => [`### ${item.q}`, item.a, '']),
    '## English',
    ...pages.map((page) => link('en', page)),
    '',
    '## Contact',
    site.email,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
