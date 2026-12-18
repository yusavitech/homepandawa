import { LANGS, absoluteUrl, localizePath, type Lang } from '../i18n/locale';
import { PRODUCTS } from './data/products';
import { articleBySlug, articleImage } from './data/articles';
import { WHATSAPP_NUMBER } from './whatsapp';
import type { PageMeta } from './metadata';

type Tag =
  | { tag: 'meta'; attrs: Record<string, string> }
  | { tag: 'link'; attrs: Record<string, string> }
  | { tag: 'script'; attrs: Record<string, string>; body: string };

const ORGANIZATION = {
  '@type': 'FurnitureStore',
  '@id': absoluteUrl('/') + '#business',
  name: 'Home Pandawa',
  url: absoluteUrl('/'),
  logo: absoluteUrl('/favicon.svg'),
  image: absoluteUrl('/photos/responsive/og-default.jpg'),
  telephone: '+' + WHATSAPP_NUMBER,
  address: { '@type': 'PostalAddress', addressLocality: 'Kudus', addressRegion: 'Jawa Tengah', addressCountry: 'ID' },
  sameAs: ['https://www.instagram.com/homepandawa/'],
};

function structuredData(path: string, lang: Lang) {
  const graph: object[] = [ORGANIZATION];
  const product = path.startsWith('/products/') && PRODUCTS.find(p => '/products/' + p.id === path);
  if (product) {
    graph.push({
      '@type': 'Product',
      name: product.name,
      description: product.description[lang],
      image: absoluteUrl(product.image),
      sku: product.id,
      material: product.material[lang],
      brand: { '@type': 'Brand', name: 'Home Pandawa' },
      manufacturer: { '@id': ORGANIZATION['@id'] },
    });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        [lang === 'id' ? 'Beranda' : 'Home', '/'],
        [lang === 'id' ? 'Produk' : 'Products', '/products'],
        [product.name, path],
      ].map(([name, url], index) => ({
        '@type': 'ListItem', position: index + 1, name, item: absoluteUrl(localizePath(url, lang)),
      })),
    });
  }
  const article = path.startsWith('/articles/') && articleBySlug(path.slice('/articles/'.length));
  if (article) {
    const copy = article.copy[lang];
    const url = absoluteUrl(localizePath(path, lang));
    graph.push({
      '@type': 'Article',
      '@id': url + '#article',
      headline: copy.title,
      description: copy.description,
      abstract: copy.summary,
      inLanguage: lang,
      datePublished: article.published,
      dateModified: article.updated ?? article.published,
      image: absoluteUrl(articleImage(article)),
      mainEntityOfPage: url,
      author: { '@id': ORGANIZATION['@id'] },
      publisher: { '@id': ORGANIZATION['@id'] },
    });
    if (copy.faq.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: copy.faq.map(item => ({
          '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      });
    }
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        [lang === 'id' ? 'Beranda' : 'Home', '/'],
        [lang === 'id' ? 'Artikel' : 'Articles', '/articles'],
        [copy.title, path],
      ].map(([name, href], index) => ({
        '@type': 'ListItem', position: index + 1, name, item: absoluteUrl(localizePath(href, lang)),
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

/** Tags for <head> beyond title and description: canonical, language alternates, sharing and structured data. */
export function headTags(meta: PageMeta, path: string, lang: Lang): Tag[] {
  const url = absoluteUrl(localizePath(path, lang));
  const tags: Tag[] = [];
  if (meta.notFound) {
    tags.push({ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } });
  } else {
    tags.push({ tag: 'link', attrs: { rel: 'canonical', href: url } });
    for (const alternate of LANGS) {
      tags.push({ tag: 'link', attrs: { rel: 'alternate', hreflang: alternate, href: absoluteUrl(localizePath(path, alternate)) } });
    }
    tags.push({ tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(path) } });
  }
  const og: Record<string, string> = {
    'og:site_name': 'Home Pandawa',
    'og:type': meta.type,
    'og:title': meta.title,
    'og:description': meta.description,
    'og:url': url,
    'og:image': absoluteUrl(meta.image),
    'og:locale': lang === 'id' ? 'id_ID' : 'en_US',
    'og:locale:alternate': lang === 'id' ? 'en_US' : 'id_ID',
  };
  for (const [property, content] of Object.entries(og)) tags.push({ tag: 'meta', attrs: { property, content } });
  tags.push({ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } });
  if (!meta.notFound) {
    tags.push({ tag: 'script', attrs: { type: 'application/ld+json' }, body: structuredData(path, lang) });
  }
  return tags;
}

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderHead(meta: PageMeta, path: string, lang: Lang): string {
  return [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    ...headTags(meta, path, lang).map(tag => {
      const attrs = Object.entries(tag.attrs).map(([key, value]) => ` ${key}="${escape(value)}"`).join('');
      return tag.tag === 'script' ? `<script data-head${attrs}>${tag.body}</script>` : `<${tag.tag} data-head${attrs} />`;
    }),
  ].join('\n    ');
}

/** Updates the document head after client-side navigation. */
export function applyHead(meta: PageMeta, path: string, lang: Lang) {
  document.title = meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  document.head.querySelectorAll('[data-head]').forEach(element => element.remove());
  for (const tag of headTags(meta, path, lang)) {
    const element = document.createElement(tag.tag);
    element.setAttribute('data-head', '');
    for (const [key, value] of Object.entries(tag.attrs)) element.setAttribute(key, value);
    if (tag.tag === 'script') element.textContent = tag.body;
    document.head.append(element);
  }
}
