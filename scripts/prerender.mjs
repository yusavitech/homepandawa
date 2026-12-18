import { access, readFile, writeFile, mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { imageAssets } from './image-assets.mjs';

const server = await createServer({
  configFile: false,
  plugins: [imageAssets()],
  appType: 'custom',
  esbuild: { jsx: 'automatic' },
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { render, staticPages } = await server.ssrLoadModule('/src/prerender.tsx');
  const { SITE_URL, LANGS, localizePath } = await server.ssrLoadModule('/src/i18n/locale.ts');
  const shell = await readFile('dist/index.html', 'utf8');
  for (const { path, lang } of staticPages) {
    const html = render(path, shell);
    assert.match(html, new RegExp(`<html lang="${lang}">`), `Wrong language on ${path}`);
    if (path !== '/404') assert.match(html, /<link data-head rel="canonical"/, `No canonical on ${path}`);
    assert.equal(html.match(/<h1\b/g)?.length, 1, `Expected one H1 on ${path}`);
    assert.match(html, /<a [^>]*href="(\/id)?\/privacy"/, `No privacy link on ${path}`);
    const links = html.match(/<a [^>]*href="https:\/\/wa\.me\/[^>]+>/g) ?? [];
    assert.ok(links.length, `No WhatsApp link on ${path}`);
    for (const link of links) {
      assert.match(link, /data-cta="whatsapp"/);
      assert.match(link, /href="https:\/\/wa\.me\/6285168628421\?text=[^"]+"/);
    }
    if (path === '/' || path === '/id') {
      assert.match(html, /<h2\b/);
      assert.match(html, /fetchpriority="high"/i);
    }
    const photos = new Set(html.match(/\/photos\/responsive\/[\w-]+\.(?:avif|webp)/g));
    await Promise.all([...photos].map(photo => access('dist' + photo)));
    assert.doesNotMatch(html, /src="\/src\//);
    assert.doesNotMatch(html, /class="reveal (?!is-visible)/, `Hidden initial text on ${path}`);
    if (path.endsWith('/contact')) {
      assert.match(html, /<main\b[\s\S]*?mailto:Yusavitocompanies@gmail\.com[\s\S]*?<\/main>/);
    }
    const directory = path === '/' || path === '/404' ? 'dist' : 'dist' + path;
    await mkdir(directory, { recursive: true });
    await writeFile(directory + (path === '/404' ? '/404.html' : '/index.html'), html);
  }
  const urls = staticPages.filter(page => page.path !== '/404' && page.lang === 'en').map(({ neutral }) => {
    const alternates = [...LANGS.map(lang => [lang, localizePath(neutral, lang)]), ['x-default', neutral]]
      .map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_URL}${href}"/>`).join('\n');
    return LANGS.map(lang => `  <url>\n    <loc>${SITE_URL}${localizePath(neutral, lang)}</loc>\n${alternates}\n  </url>`).join('\n');
  });
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  console.log(`Rendered ${staticPages.length} HTML pages, sitemap.xml and robots.txt`);
} finally {
  await server.close();
}
