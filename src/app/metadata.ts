import { PRODUCTS, CATEGORIES } from './data/products';
import { articleBySlug, articleImage } from './data/articles';
import type { Lang } from '../i18n/locale';

export interface PageMeta {
  title: string;
  description: string;
  /** Absolute path of the share image. */
  image: string;
  type: 'website' | 'product' | 'article';
  notFound?: boolean;
}

export const DEFAULT_IMAGE = '/photos/responsive/og-default.jpg';

const pages: Record<string, Record<Lang, { title: string; description: string }>> = {
  '/': {
    en: {
      title: 'Home Pandawa | Reclaimed teak furniture made to order in Kudus, Indonesia',
      description: 'Family workshop in Kudus, Central Java, making reclaimed teak sideboards, cabinets, tables and stone sinks to your drawings. Export packing and container loading in-house.',
    },
    id: {
      title: 'Home Pandawa | Furnitur jati custom dari workshop Kudus',
      description: 'Workshop keluarga di Kudus, Jawa Tengah, membuat bufet, lemari, meja jati daur ulang dan wastafel batu sesuai desain Anda. Melayani pesanan dalam negeri dan ekspor.',
    },
  },
  '/about': {
    en: {
      title: 'About us | Home Pandawa teak workshop in Kudus',
      description: 'The family and craftsmen behind Home Pandawa: around 20 years of making reclaimed teak furniture in Kudus, Central Java.',
    },
    id: {
      title: 'Tentang kami | Workshop jati Home Pandawa di Kudus',
      description: 'Keluarga dan pengrajin di balik Home Pandawa: sekitar 20 tahun membuat furnitur jati daur ulang di Kudus, Jawa Tengah.',
    },
  },
  '/products': {
    en: {
      title: 'Teak furniture and stone sink catalogue | Home Pandawa',
      description: 'Browse solid teak chairs, tables, sideboards, cabinets and hand-carved river stone sinks. Every piece can be made to your size.',
    },
    id: {
      title: 'Katalog furnitur jati dan wastafel batu | Home Pandawa',
      description: 'Lihat kursi, meja, bufet, lemari jati solid dan wastafel batu kali pahat tangan. Setiap produk bisa dibuat sesuai ukuran Anda.',
    },
  },
  '/production': {
    en: {
      title: 'Production and export shipping | Home Pandawa',
      description: 'How we select reclaimed teak, build with mortise and tenon joinery, finish, pack and load containers for export from Kudus.',
    },
    id: {
      title: 'Proses produksi dan pengiriman ekspor | Home Pandawa',
      description: 'Cara kami memilih kayu jati daur ulang, merakit dengan sambungan purus, finishing, mengemas dan memuat kontainer ekspor dari Kudus.',
    },
  },
  '/contact': {
    en: {
      title: 'Contact and custom orders | Home Pandawa',
      description: 'Send your drawings or ask about a piece on WhatsApp or email. We answer buyers in Indonesia and abroad.',
    },
    id: {
      title: 'Kontak dan pesanan custom | Home Pandawa',
      description: 'Kirim gambar desain atau tanyakan produk lewat WhatsApp atau email. Kami melayani pembeli di Indonesia dan luar negeri.',
    },
  },
  '/articles': {
    en: {
      title: 'Blog: teak furniture, stone sinks and sustainable wood | Home Pandawa',
      description: 'Guides from our Kudus workshop on reclaimed teak, river stone sinks and bathroom ideas, and how to choose furniture that lasts.',
    },
    id: {
      title: 'Blog seputar furnitur jati, wastafel batu dan kayu ramah lingkungan | Home Pandawa',
      description: 'Panduan dari workshop kami di Kudus seputar jati daur ulang, wastafel batu kali, inspirasi kamar mandi dan cara memilih furnitur yang awet.',
    },
  },
  '/privacy': {
    en: {
      title: 'Privacy policy | Home Pandawa',
      description: 'How Home Pandawa uses your information when you browse the site or contact our workshop.',
    },
    id: {
      title: 'Kebijakan privasi | Home Pandawa',
      description: 'Bagaimana Home Pandawa menggunakan informasi Anda saat menjelajahi situs atau menghubungi workshop kami.',
    },
  },
};

const notFound: Record<Lang, { title: string; description: string }> = {
  en: { title: 'Page not found | Home Pandawa', description: 'This page does not exist. Browse the Home Pandawa catalogue or contact the workshop.' },
  id: { title: 'Halaman tidak ditemukan | Home Pandawa', description: 'Halaman ini tidak ada. Lihat katalog Home Pandawa atau hubungi workshop kami.' },
};

/** Metadata for a language-neutral path such as "/products/cab-01". */
export function pageMetadata(path: string, lang: Lang): PageMeta {
  const clean = path.replace(/\/$/, '') || '/';
  const page = pages[clean];
  if (page) return { ...page[lang], image: DEFAULT_IMAGE, type: 'website' };
  const product = clean.startsWith('/products/') && PRODUCTS.find(p => '/products/' + p.id === clean);
  if (product) {
    const category = CATEGORIES.find(c => c.id === product.category);
    const label = category ? (lang === 'id' ? category.labelId : category.labelEn) : '';
    const suffix = lang === 'id' ? 'jati custom dari Kudus' : 'made to order in Kudus';
    return {
      title: `${product.name}${label ? ` (${label.toLowerCase()})` : ''}, ${suffix} | Home Pandawa`,
      description: `${product.description[lang]} ${product.dimensions}. ${lang === 'id' ? 'Ukuran bisa disesuaikan.' : 'Custom sizes available.'}`,
      image: product.image,
      type: 'product',
    };
  }
  const article = clean.startsWith('/articles/') && articleBySlug(clean.slice('/articles/'.length));
  if (article) {
    const copy = article.copy[lang];
    return { title: `${copy.title} | Home Pandawa`, description: copy.description, image: articleImage(article), type: 'article' };
  }
  return { ...notFound[lang], image: DEFAULT_IMAGE, type: 'website', notFound: true };
}
