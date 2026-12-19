import { AssetPhoto } from '../components/WorkshopPhoto';
import { whatsappLink, productInquiry } from '../whatsapp';
import { orderSpecs } from '../business';
import { useLang } from '../useLang';
import { useParams } from 'react-router';
import { Link } from '../components/LocalLink';
import { absoluteUrl, localizePath } from '../../i18n/locale';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { MessageCircle, ArrowLeft } from 'lucide-react';
import { SplitTitle } from '../components/catalogue';

export function ProductDetail() {
  const lang = useLang();
  const { id } = useParams<{ id: string }>();
  const isId = lang === 'id';
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="pt-24 pb-24 min-h-[60vh] flex flex-col items-center justify-center bg-cream text-center px-6">
        <h1 className="text-[36px] md:text-[44px] text-espresso mb-4">
          <SplitTitle text={isId ? 'Produk Tidak Ditemukan' : 'Product Not Found'} />
        </h1>
        <span className="gold-rule mx-auto mb-6" aria-hidden="true" />
        <p className="text-muted mb-8">
          {isId ? 'Karya mebel yang Anda cari tidak tersedia.' : 'The requested furniture piece could not be located.'}
        </p>
        <Link
          to="/products"
          className="btn"
        >
          <ArrowLeft size={16} />
          <span>{isId ? 'Kembali ke Katalog' : 'Return to Catalog'}</span>
        </Link>
      </div>
    );
  }

  const categoryObj = CATEGORIES.find(
    (c) => c.id === product.category || (product.category === 'dressoir' && c.id === 'sideboard')
  );
  const categoryLabel = categoryObj
    ? isId
      ? categoryObj.labelId
      : categoryObj.labelEn
    : isId
    ? 'Produk'
    : 'Products';

  const isSink = product.category === 'sink-stone' && product.material.en.includes('stone');
  const inquiry = whatsappLink(lang, productInquiry(lang, product.name, product.id, absoluteUrl(localizePath(`/products/${product.id}`, lang))));

  const bullets = (isSink ? SINK_BULLETS : WOOD_BULLETS).map(([id, en]) => (isId ? id : en));

  const specs = [
    {
      label: isId ? 'Bahan' : 'Material',
      value: product.material[lang],
    },
    {
      label: isId ? 'Dimensi (P×L×T)' : 'Dimensions (W×D×H)',
      value: product.dimensions,
    },
    ...orderSpecs(lang),
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Breadcrumb */}
      <div className="border-b border-camel/40">
        <nav
          aria-label={isId ? 'Navigasi jejak' : 'Breadcrumb'}
          className="max-w-7xl mx-auto px-6 lg:px-10 py-4 eyebrow text-muted flex flex-wrap items-center justify-center gap-2"
        >
          <Link to="/" className="hover:text-espresso transition-colors">
            {isId ? 'Beranda' : 'Home'}
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/products" className="hover:text-espresso transition-colors">
            {isId ? 'Produk' : 'Products'}
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-espresso transition-colors">
            {categoryLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-espresso truncate max-w-[200px] sm:max-w-none">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-12 lg:py-20">
        <Link to="/products" className="inline-flex items-center gap-2 eyebrow text-muted hover:text-espresso transition-colors mb-10">
          <ArrowLeft size={14} />
          <span>{isId ? 'Kembali ke Katalog' : 'Back to Catalog'}</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Image */}
          <div className="relative aspect-[4/5] bg-cream flex items-center justify-center p-8 border border-camel/40">
            <AssetPhoto src={product.image} alt={product.name} eager sizes="(min-width: 1152px) 496px, (min-width: 1024px) calc(50vw - 80px), (min-width: 768px) calc(50vw - 48px), calc(100vw - 48px)" className="object-contain p-8 mix-blend-multiply" />
            {product.badge && (
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 eyebrow !text-[10px] bg-cream text-espresso px-2 py-1">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <h1 className="text-[36px] md:text-[48px] leading-[1.08] text-espresso">
              <SplitTitle text={product.name} />
            </h1>
            <span className="gold-rule mt-6 mb-8" aria-hidden="true" />

            <dl className="mb-8 border-t border-espresso/15">
              {specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3 border-b border-espresso/15">
                  <dt className="eyebrow text-muted pt-1">{spec.label}</dt>
                  <dd className="text-espresso">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <p className="text-espresso/90 mb-10">
              {product.description[lang]}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a {...inquiry} className="btn">
                <MessageCircle size={16} strokeWidth={1.6} />
                <span>{isId ? 'Konsultasi via WhatsApp' : 'Inquire on WhatsApp'}</span>
              </a>
              <Link to="/contact" className="btn">
                {isId ? 'Pemesanan Khusus' : 'Custom Order Inquiries'}
              </Link>
            </div>

            <ul className="mt-10 pt-8 border-t border-espresso/15 space-y-3 text-[15px] text-espresso/90">
              {bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-[0.8em] w-4 h-px bg-camel flex-shrink-0" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp button */}
      <a
        {...inquiry}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-[4px] bg-espresso text-cream border border-camel flex items-center justify-center hover:bg-forest transition-colors duration-200"
        aria-label={isId ? 'Chat lewat WhatsApp' : 'Chat on WhatsApp'}
      >
        <MessageCircle size={24} strokeWidth={1.6} />
      </a>
    </div>
  );
}

const SINK_BULLETS: [string, string][] = [
  ["Batu sungai alami asli, dipahat langsung dengan tangan", "Natural river stone, hand-carved from solid boulder"],
  ["Tekstur organik alami yang unik di setiap karya", "Unique organic texture and natural stone variation"],
  ["Dimensi kustom dan pesanan khusus tersedia sesuai permintaan", "Custom sizes & bespoke dimensions available upon request"],
  ["Pengemasan peti kayu standar ekspor & pengiriman internasional", "Safe export-grade crating & international shipping"],
];

const WOOD_BULLETS: [string, string][] = [
  ["Kayu jati reklamasi atau pilihan premium dari Kudus", "Reclaimed or premium selected teak from Kudus"],
  ["Dirakit dengan sambungan purus & pasak tradisional", "Handcrafted with traditional mortise & tenon joinery"],
  ["Dimensi kustom dan pesanan khusus tersedia sesuai permintaan", "Custom sizes & bespoke dimensions available upon request"],
  ["Pengemasan standar ekspor aman & pengiriman ke seluruh dunia", "Safe export-grade packaging & worldwide shipping"],
];
