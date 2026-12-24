/** Checks the built site in dist/. Run `npm run build` first. */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';

const DIST = new URL('../dist/', import.meta.url).pathname;
const ORIGIN = 'https://cofun.nl';

assert.ok(existsSync(join(DIST, 'index.html')), 'dist/ ontbreekt: draai eerst `npm run build`');

const htmlFiles = readdirSync(DIST, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith('.html'));
const pages = htmlFiles.map((file) => {
  const html = readFileSync(join(DIST, file), 'utf8');
  const url = `/${relative('.', file).replace(/index\.html$/, '')}`;
  return { file, html, url };
});
const indexable = pages.filter(({ file }) => file !== '404.html');

const all = (html, regex) => [...html.matchAll(regex)].map((match) => match[1]);
const one = (html, regex) => html.match(regex)?.[1];
const decode = (text = '') =>
  text
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&quot;|&#34;/g, '"')
    .replace(/&amp;|&#38;/g, '&');
const canonical = (html) => one(html, /<link rel="canonical" href="([^"]+)"/);
const alternates = (html) =>
  Object.fromEntries(
    [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [
      m[1],
      m[2],
    ]),
  );
const targetExists = (path) =>
  existsSync(join(DIST, path.endsWith('/') ? `${path}index.html` : path));

test('every public URL of the previous site still exists', () => {
  for (const slug of ['', 'over-ons/', 'lespakket/', 'voor-scholen/', 'contact/']) {
    assert.ok(targetExists(`/${slug}`), `/${slug}`);
    assert.ok(targetExists(`/en/${slug}`), `/en/${slug}`);
  }
});

for (const { file, html, url } of pages) {
  test(`${file}: structure, metadata and links`, () => {
    assert.equal(all(html, /<h1[\s>]/g).length, 1, 'exactly one h1');
    assert.match(html, /<html lang="(nl|en)"/);

    const levels = all(html, /<h([1-6])[\s>]/g).map(Number);
    levels.reduce((previous, level) => {
      assert.ok(level <= previous + 1, `heading jumps from h${previous} to h${level}`);
      return level;
    });

    for (const img of html.match(/<img[^>]*>/g) ?? []) {
      assert.match(img, /\salt(=|\s|>)/, `img without alt: ${img}`);
      assert.match(img, /\swidth=/, `img without width: ${img}`);
    }

    const ids = new Set(all(html, /\sid="([^"]+)"/g));
    assert.equal(ids.size, all(html, /\sid="([^"]+)"/g).length, 'ids are unique');

    for (const href of all(html, /<a[^>]*\shref="([^"]+)"/g)) {
      if (href.startsWith('#')) assert.ok(ids.has(href.slice(1)), `broken anchor ${href}`);
      if (href.startsWith('/')) assert.ok(targetExists(href), `broken link ${href}`);
    }
    for (const src of all(html, /\s(?:src|poster)="(\/[^"]+)"/g)) {
      assert.ok(targetExists(src), `missing asset ${src}`);
    }
    assert.doesNotMatch(html, /fonts\.(googleapis|gstatic)\.com/, 'no third-party fonts');
    assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>/g, ''), /—|AANVULLEN|lorem ipsum/i);
    assert.ok(url);
  });
}

test('titles and descriptions are unique and fit in search results', () => {
  const titles = indexable.map(({ html }) => decode(one(html, /<title>([^<]+)<\/title>/)));
  const descriptions = indexable.map(({ html }) =>
    decode(one(html, /<meta name="description" content="([^"]+)"/)),
  );
  assert.equal(new Set(titles).size, titles.length);
  assert.equal(new Set(descriptions).size, descriptions.length);
  titles.forEach((title) => assert.ok(title.length <= 60, `${title.length}: ${title}`));
  descriptions.forEach((text) =>
    assert.ok(text.length >= 70 && text.length <= 155, `${text.length}: ${text}`),
  );
});

test('canonicals are final URLs and hreflang pairs point back at each other', () => {
  const byUrl = new Map(indexable.map((page) => [`${ORIGIN}${page.url}`, page]));
  for (const { html, url } of indexable) {
    assert.equal(canonical(html), `${ORIGIN}${url}`);
    const links = alternates(html);
    assert.deepEqual(Object.keys(links).sort(), ['en', 'nl', 'x-default']);
    for (const target of Object.values(links)) {
      assert.deepEqual(alternates(byUrl.get(target)?.html ?? ''), links, target);
    }
  }
});

test('structured data parses and its internal references resolve', () => {
  for (const { file, html } of indexable) {
    const data = JSON.parse(one(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/));
    const ids = new Set(data['@graph'].map((node) => node['@id']).filter(Boolean));
    for (const node of data['@graph']) {
      for (const key of ['publisher', 'provider', 'author', 'isPartOf', 'about']) {
        if (node[key]) assert.ok(ids.has(node[key]['@id']), `${file}: ${key}`);
      }
      if (node['@type'] !== 'FAQPage') continue;
      node.mainEntity.forEach((q) => assert.ok(decode(html).includes(`>${q.name}<`), q.name));
    }
  }
});

test('sitemap lists exactly the indexable pages', () => {
  const urls = all(
    readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8'),
    /<loc>([^<]+)<\/loc>/g,
  ).sort();
  assert.deepEqual(urls, indexable.map(({ url }) => `${ORIGIN}${url}`).sort());
  assert.match(
    readFileSync(join(DIST, 'robots.txt'), 'utf8'),
    /Sitemap: https:\/\/cofun\.nl\/sitemap-index\.xml/,
  );
});

test('404 stays out of the index', () => {
  assert.match(
    readFileSync(join(DIST, '404.html'), 'utf8'),
    /<meta name="robots" content="noindex"/,
  );
});

test('footer links to the partner organisations on every page', () => {
  for (const { file, html } of pages) {
    const footer = one(html, /<footer([\s\S]*?)<\/footer>/);
    for (const url of [
      'https://dynamic-iq.nl/',
      'https://deinteractie.nl/',
      'https://talent2empower.nl/',
    ]) {
      assert.ok(footer.includes(`href="${url}"`), `${file}: ${url}`);
    }
  }
});
