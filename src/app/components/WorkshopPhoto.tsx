import type { CSSProperties } from 'react';
import widths from '../../photo-widths.json';
import { mobileHero } from '../mobileHero';

type Loader = (src: string, width: number) => string;

const allWidths = [...widths.imageSizes, ...widths.deviceSizes].sort((a, b) => a - b);
const tileWidths = [200, 384, 640];
const fillStyle: CSSProperties = {
  position: 'absolute', height: '100%', width: '100%', left: 0, top: 0, right: 0, bottom: 0, color: 'transparent',
};

// Offer only candidates a browser could pick for the given `sizes`, as next/image did.
function candidateWidths(sizes: string, available: number[], smallestDevice: number) {
  const viewport = [...sizes.matchAll(/(^|\s)(\d+(?:\.\d+)?)vw/g)].map(match => Number(match[2]));
  if (!viewport.length) return available;
  const minimum = smallestDevice * Math.min(...viewport) / 100;
  return available.filter(width => width >= minimum);
}

function ResponsiveImage({ src, alt, sizes, loader, available = allWidths, eager, priority, className, style }: {
  src: string;
  alt: string;
  sizes: string;
  loader: Loader;
  available?: number[];
  eager: boolean;
  priority: 'high' | 'low' | 'auto';
  className?: string;
  style?: CSSProperties;
}) {
  const candidates = candidateWidths(sizes, available, available === tileWidths ? 200 : widths.deviceSizes[0]);
  const srcSet = candidates.map(width => `${loader(src, width)} ${width}w`).join(', ');
  return (
    <img
      alt={alt}
      // React 18 only passes the lowercase attribute through without a warning.
      {...{ fetchpriority: priority }}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      className={className}
      style={{ ...fillStyle, ...style }}
      sizes={sizes}
      srcSet={srcSet}
      src={loader(src, candidates[candidates.length - 1])}
    />
  );
}

const assetLoader: Loader = (src, width) => src.replace(/-\d+(?=\.(webp|avif)$)/, `-${width}`);

export function AssetPhoto({ src, alt, sizes, eager = false, className = 'object-cover' }: {
  src: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <ResponsiveImage src={src} alt={alt} sizes={sizes} loader={assetLoader}
      available={sizes === '200px' ? tileWidths : allWidths}
      eager={eager} priority={eager ? 'high' : 'low'} className={className} />
  );
}

const photoLoader: Loader = (src, width) => {
  const format = /\/(hero-|oldwood-pile|process-warehouse)/.test(src) ? 'avif' : 'webp';
  return src.replace('/photos/', '/photos/responsive/').replace(/\.jpg$/, `-${width}.${format}`);
};

// The second value is the focal point for object-fit: cover.
const photos = {
  'hero-workshop': ['A man stands among reclaimed teak boards inside an old Javanese house being dismantled.', '0% 45%'],
  'hero-terrace': ['Two wooden armchairs with woven seats and backs beside a round table on a garden terrace.', '50% 50%'],
  'oldwood-pile': ['Old teak boards, some still painted green, lean against a brick wall.', '70% 65%'],
  'process-joinery': ['A mortise joint above a slatted panel on an unfinished teak cabinet.', '45% 50%'],
  'process-sanding': ['Tools on a workbench and sawdust on the floor in the sanding corner.', '50% 48%'],
  'process-unfinished': ['A one-door teak cabinet before finishing.', '50% 50%'],
  'process-warehouse': ['A long aisle between rows of furniture awaiting packing in the Kudus warehouse.', '50% 62%'],
  arrival: ['A shipping container being unloaded beside a road under a blue sky abroad.', '50% 64%'],
  'sink-raw': ['A pile of raw river stones before carving.', '50% 52%'],
  'sink-carving': ['A stone craftsman shapes a rectangular sink by hand.', '48% 54%'],
  'sink-yard': ['Rows of finished natural stone sinks in the stone yard.', '50% 60%'],
  'sink-detail': ['A round cream stone sink with a polished rim and a rough, gold-veined exterior.', '50% 65%'],
} as const;

export type PhotoName = keyof typeof photos;

export function Photo({ name, sizes, eager = false }: { name: PhotoName; sizes: string; eager?: boolean }) {
  const [alt, objectPosition] = photos[name];
  const background = name === 'hero-workshop';
  const immediate = eager || name.startsWith('hero-');
  const image = (
    <ResponsiveImage
      src={`/photos/${name}.jpg`}
      alt={alt}
      loader={photoLoader}
      sizes={sizes}
      eager={immediate}
      priority={background || eager ? 'high' : immediate ? 'auto' : 'low'}
      style={{ objectFit: 'cover', objectPosition }}
    />
  );
  if (!background) return image;
  return (
    <picture>
      <source type="image/avif" {...mobileHero} />
      {image}
    </picture>
  );
}
