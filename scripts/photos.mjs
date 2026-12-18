import { mkdir, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import widths from '../src/photo-widths.json' with { type: 'json' };

const source = 'assets/photos';
const output = 'public/photos/responsive';

await mkdir(output, { recursive: true });

// Bound the number of concurrent encoders on small build machines.
for (const file of await readdir(source)) {
  if (!file.endsWith('.jpg')) continue;
  const input = join(source, file);
  const mtimeMs = Math.max((await stat(input)).mtimeMs, (await stat(new URL(import.meta.url))).mtimeMs);
  const hero = file === 'hero-workshop.jpg';
  const photo = sharp(input).rotate();
  await Promise.all([...widths.imageSizes, ...widths.deviceSizes].map(async width => {
    const avif = file.startsWith('hero-') || file === 'oldwood-pile.jpg' || file === 'process-warehouse.jpg';
    const dest = join(output, file.replace(/\.jpg$/, `-${width}.${avif ? 'avif' : 'webp'}`));
    if (hero && width <= 768) {
      // Remove unused roof and floor on narrow screens, preserving the 45% focal point.
      const mobile = join(output, `hero-mobile-${width}.avif`);
      if (!((await stat(mobile).catch(() => null))?.mtimeMs >= mtimeMs)) {
        const { width: w, height: h } = await photo.metadata();
        const height = Math.min(h, Math.round(w * 1.16));
        await photo.clone().extract({ left: 0, top: Math.round((h - height) * 0.45), width: w, height })
          .resize(width).avif({ quality: 43 }).toFile(mobile);
      }
    }
    if ((await stat(dest).catch(() => null))?.mtimeMs >= mtimeMs) return;
    const resized = photo.clone().resize({ width, withoutEnlargement: true });
    await (avif ? resized.avif({ quality: 43 }) : resized.webp({ quality: 76 })).toFile(dest);
  }));
}

// A 1200x630 JPEG for link previews (WhatsApp, LinkedIn, Facebook), which do not all read AVIF.
const og = join(output, 'og-default.jpg');
if (!(await stat(og).catch(() => null))) {
  await sharp(join(source, 'hero-workshop.jpg')).rotate().resize(1200, 630, { position: 'attention' }).jpeg({ quality: 80, mozjpeg: true }).toFile(og);
}
