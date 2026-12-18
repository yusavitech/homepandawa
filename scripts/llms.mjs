// Writes dist/llms.txt: a plain index that AI assistants and answer engines can read (https://llmstxt.org).
import { writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { imageAssets } from './image-assets.mjs';

const server = await createServer({
  configFile: false,
  plugins: [imageAssets()],
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { ARTICLES } = await server.ssrLoadModule('/src/app/data/articles.ts');
  const { pageMetadata } = await server.ssrLoadModule('/src/app/metadata.ts');
  const { SITE_URL } = await server.ssrLoadModule('/src/i18n/locale.ts');
  const line = path => {
    const meta = pageMetadata(path, 'en');
    return `- [${meta.title}](${SITE_URL}${path}): ${meta.description}`;
  };
  await writeFile('dist/llms.txt', `# Home Pandawa

> Family furniture workshop in Kudus, Central Java, Indonesia. Makes reclaimed and selected teak furniture (cabinets, sideboards, chairs, tables) and hand-carved natural river stone sinks to buyers' drawings, for homes and businesses in Indonesia and abroad. Packs and loads export containers in Kudus. Every page also exists in Indonesian under ${SITE_URL}/id/.

## Pages
${['/', '/about', '/products', '/production', '/contact', '/articles'].map(line).join('\n')}

## Articles
${ARTICLES.map(article => line('/articles/' + article.slug)).join('\n')}
`);
  console.log('Wrote llms.txt');
} finally {
  await server.close();
}
