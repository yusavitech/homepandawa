import { renderToString } from 'react-dom/server';
import { StaticRouter, useRoutes } from 'react-router';
import i18n from './i18n/config';
import { LANGS, localizePath, type Lang } from './i18n/locale';
import { routes, pagePaths } from './app/routes';
import { PRODUCTS } from './app/data/products';
import { ARTICLES } from './app/data/articles';
import { mobileHero } from './app/mobileHero';
import { pageMetadata } from './app/metadata';
import { renderHead } from './app/head';

/** Every page in every language, plus the 404 page (English). */
export const staticPages: { path: string; neutral: string; lang: Lang }[] = [
  ...LANGS.flatMap(lang =>
    [...pagePaths, ...PRODUCTS.map(product => '/products/' + product.id), ...ARTICLES.map(article => '/articles/' + article.slug)].map(neutral => ({
      path: localizePath(neutral, lang), neutral, lang,
    }))),
  { path: '/404', neutral: '/404', lang: 'en' },
];

export const staticPaths = staticPages.map(page => page.path);

function Pages() {
  return useRoutes(routes);
}

export function render(path: string, template: string) {
  const page = staticPages.find(candidate => candidate.path === path) ?? staticPages[staticPages.length - 1];
  i18n.changeLanguage(page.lang);
  const content = renderToString(<StaticRouter location={page.path}><Pages /></StaticRouter>);
  const meta = pageMetadata(page.neutral, page.lang);
  let html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${page.lang}">`)
    .replace(/<title>[\s\S]*?<meta name="description"[^>]*>/, () => renderHead(meta, page.neutral, page.lang))
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${page.path}">${content}</div>`);
  if (page.neutral !== '/') return html;
  // Use exactly the candidates rendered for the hero image to avoid duplicate downloads.
  const hero = content.match(/<img\b[^>]*fetchpriority="high"[^>]*>/i)?.[0];
  const sizes = hero?.match(/ sizes="([^"]+)"/i)?.[1];
  const srcSet = hero?.match(/ srcset="([^"]+)"/i)?.[1];
  if (!sizes || !srcSet) throw new Error('Missing responsive hero image');
  html = html.replace('<title>', `<link rel="preload" as="image" type="image/avif" fetchpriority="high" media="${mobileHero.media}" imagesizes="${mobileHero.sizes}" imagesrcset="${mobileHero.srcSet}" />
    <link rel="preload" as="image" type="image/avif" fetchpriority="high" media="(min-width: 640px)" imagesizes="${sizes}" imagesrcset="${srcSet}" />
    <title>`);
  return html;
}
