import { getContent, pagePath, type Locale, type PageKey } from '../i18n';
import { site } from './site';

type Node = Record<string, unknown>;

/** JSON-LD graph for one page. Only describes what is visible on that page. */
export function buildSchema(locale: Locale, page: PageKey, origin: URL): Node {
  const t = getContent(locale);
  const abs = (path: string) => new URL(path, origin).href;
  const home = abs(pagePath(locale, 'home'));
  const url = abs(pagePath(locale, page));
  const orgId = `${abs(pagePath('nl', 'home'))}#organization`;
  const siteId = `${abs(pagePath('nl', 'home'))}#website`;

  const graph: Node[] = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: site.name,
      url: abs(pagePath('nl', 'home')),
      logo: abs(`${import.meta.env.BASE_URL}images/logo-cofun-primary.png`),
      email: site.email,
      description: t.footer.text,
      knowsAbout: [
        'Executieve functies',
        'Cognitieve functies',
        'Spelend leren',
        'Hoogbegaafdheid',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': siteId,
      name: site.name,
      url: abs(pagePath('nl', 'home')),
      inLanguage: ['nl', 'en'],
      publisher: { '@id': orgId },
    },
    {
      '@type': page === 'about' ? 'AboutPage' : page === 'contact' ? 'ContactPage' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: t.meta[page].title,
      description: t.meta[page].description,
      inLanguage: locale,
      isPartOf: { '@id': siteId },
      about: { '@id': orgId },
    },
  ];

  if (page !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.nav.home, item: home },
        { '@type': 'ListItem', position: 2, name: t.nav[page], item: url },
      ],
    });
  }

  if (page === 'curriculum') {
    graph.push({
      '@type': 'LearningResource',
      name: `${site.name}: ${t.nav.curriculum}`,
      description: t.meta.curriculum.description,
      url,
      learningResourceType: t.curriculum.contents.items.map((item) => item.title),
      educationalLevel: t.groups.items.map((group) => group.title),
      typicalAgeRange: '4-12',
      teaches: t.pyramid.rows.flat().map((block) => block.name),
      audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
      provider: { '@id': orgId },
      inLanguage: 'nl',
    });
  }

  if (page === 'article') {
    graph.push({
      '@type': 'Article',
      headline: t.article.title,
      description: t.meta.article.description,
      mainEntityOfPage: { '@id': `${url}#webpage` },
      author: { '@id': orgId },
      publisher: { '@id': orgId },
      image: abs(`${import.meta.env.BASE_URL}og/cofun-${locale}.jpg`),
      citation: t.article.sources,
      inLanguage: locale,
    });
  }

  if (page === 'home' || page === 'schools') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: t.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
