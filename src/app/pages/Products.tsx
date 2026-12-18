import { whatsappLink } from '../whatsapp';
import { useLang } from '../useLang';
import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { Link } from '../components/LocalLink';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { SplitTitle } from '../components/catalogue';
import { Photo, AssetPhoto } from '../components/WorkshopPhoto';

const PRODUCTS_PER_PAGE = 12;
type SortOption = 'catalogue' | 'name-az';

const CATEGORY_IDS = new Set(CATEGORIES.map((c) => c.id));

export function Products() {
  const lang = useLang();
  const isId = lang === 'id';

  const [searchParams, setSearchParams] = useSearchParams();
  // The prerendered catalogue shows all products; URL filters apply after hydration so the markup matches.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const rawCategory = searchParams.get('category') === 'dressoir' ? 'sideboard' : searchParams.get('category');
  const activeCategory = hydrated && rawCategory && CATEGORY_IDS.has(rawCategory) ? rawCategory : 'all';
  const requestedPage = hydrated ? Number(searchParams.get('page')) || 1 : 1;
  const [sortBy, setSortBy] = useState<SortOption>('catalogue');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Determine active category label
  const activeTitle = useMemo(() => {
    if (activeCategory === 'all') return isId ? 'Semua Produk' : 'All Products';
    const found = CATEGORIES.find((c) => c.id === activeCategory);
    if (!found) return isId ? 'Semua Produk' : 'All Products';
    return isId ? found.labelId : found.labelEn;
  }, [activeCategory, isId]);

  // Filter products by category
  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') {
      return PRODUCTS;
    }
    return PRODUCTS.filter((p) => {
      if (activeCategory === 'sideboard' || activeCategory === 'dressoir') {
        return p.category === 'sideboard' || p.category === 'dressoir';
      }
      return p.category === activeCategory;
    });
  }, [activeCategory]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'name-az') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [filteredProducts, sortBy]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE));
  const currentPage = Math.min(Math.max(1, Math.floor(requestedPage)), totalPages);
  const setCurrentPage = (page: number) => {
    const next = new URLSearchParams(searchParams);
    if (page > 1) next.set('page', String(page));
    else next.delete('page');
    setSearchParams(next);
  };
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );
  const showingStart = sortedProducts.length === 0 ? 0 : (currentPage - 1) * PRODUCTS_PER_PAGE + 1;
  const showingEnd = Math.min(currentPage * PRODUCTS_PER_PAGE, sortedProducts.length);

  // Category selection handler
  const handleSelectCategory = (categoryId: string) => {
    setMobileDrawerOpen(false);
    setSearchParams(categoryId === 'all' ? {} : { category: categoryId });
  };

  // Plain text Category List
  const CategoryNavList = () => (
    <ul className="space-y-1">
      {[{ id: 'all', label: isId ? 'Semua Produk' : 'All Products' }, ...CATEGORIES.map((c) => ({ id: c.id, label: isId ? c.labelId : c.labelEn }))].map(
        (cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <li key={cat.id}>
              <button
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`text-left py-1.5 w-full transition-colors border-l-2 pl-3 ${
                  isActive
                    ? 'text-espresso font-semibold border-camel'
                    : 'text-muted border-transparent hover:text-espresso'
                }`}
              >
                {cat.label}
              </button>
            </li>
          );
        }
      )}
    </ul>
  );

  return (
    <div className="min-h-screen bg-cream">
      {/* Page header */}
      <header className="frame-inset bg-forest text-cream">
        <Photo name="process-warehouse" sizes="100vw" eager />
        <div className="absolute inset-0 overlay-forest" />
        <div className="relative max-w-7xl mx-auto px-10 pt-14 pb-12 md:pt-20 md:pb-16 text-center">
          <h1 className="text-[40px] md:text-[56px] leading-[1.05]">
            <SplitTitle text={activeTitle} />
          </h1>
          <span className="gold-rule mx-auto mt-6" aria-hidden="true" />
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-16">
        {/* MOBILE: categories drawer */}
        <div className="lg:hidden mb-10">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            aria-expanded={mobileDrawerOpen}
            className="w-full flex items-center justify-between py-3 px-4 border border-camel rounded-[4px] text-espresso"
          >
            <span className="flex items-center gap-3">
              <span className="eyebrow text-muted">{isId ? 'Kategori' : 'Categories'}</span>
              <span className="font-medium">{activeTitle}</span>
            </span>
            <ChevronDown size={16} className={`transition-transform duration-200 ${mobileDrawerOpen ? 'rotate-180' : ''}`} />
          </button>
          {mobileDrawerOpen && (
            <div className="mt-2 p-4 border border-camel/50 rounded-[4px] bg-cream">
              <CategoryNavList />
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Sidebar */}
          <aside className="hidden lg:block w-[22%] flex-shrink-0 pr-10 border-r border-camel/40">
            <div className="sticky top-32">
              <h2 className="text-[22px] mb-3"><SplitTitle text={isId ? 'Kategori' : 'Categories'} /></h2>
              <span className="gold-rule mb-6" aria-hidden="true" />
              <CategoryNavList />
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1 min-w-0 lg:pl-12">
            <div className="flex items-center justify-between pb-6 mb-10 border-b border-espresso/15 gap-4">
              <p className="text-[14px] text-muted">
                {isId
                  ? `Menampilkan ${showingStart} sampai ${showingEnd} dari ${sortedProducts.length} produk`
                  : `Showing ${showingStart} to ${showingEnd} of ${sortedProducts.length} products`}
              </p>
              <div>
                <label htmlFor="product-sort" className="sr-only">
                  {isId ? 'Urutkan produk' : 'Sort products'}
                </label>
                <select
                  id="product-sort"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as SortOption);
                    setCurrentPage(1);
                  }}
                  className="text-[13px] text-espresso bg-transparent border border-camel rounded-[4px] px-3 py-2 focus:outline-none cursor-pointer"
                >
                  <option value="catalogue">{isId ? 'Urutan katalog' : 'Catalogue order'}</option>
                  <option value="name-az">{isId ? 'Nama, A sampai Z' : 'Name, A to Z'}</option>
                </select>
              </div>
            </div>

            {paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-14 md:gap-x-10 md:gap-y-16">
                {paginatedProducts.map((product) => (
                  <Link key={product.id} to={`/products/${product.id}`} className="group block">
                    <div className="relative aspect-[4/5] w-full bg-cream border border-espresso/10 overflow-hidden mb-5 flex items-center justify-center">
                      <AssetPhoto
                        src={product.image}
                        alt={product.name}
                        sizes="(min-width: 1280px) 269px, (min-width: 1024px) calc(26vw - 64px), (min-width: 768px) calc(50vw - 44px), calc(50vw - 34px)"
                        className="w-full h-full object-contain object-center p-4 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      {product.badge && (
                        <span className="absolute top-3 left-3 eyebrow !text-[10px] bg-cream text-espresso px-2 py-1">
                          {product.badge}
                        </span>
                      )}
                    </div>
                    <h2 className="text-[17px] md:text-[20px] leading-snug text-espresso mb-3">
                      <SplitTitle text={product.name} />
                    </h2>
                    <span className="gold-rule mb-3" aria-hidden="true" />
                    <span className="text-link">
                      {isId ? 'Tanyakan' : 'Inquire'} <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-24 text-center">
                <p className="text-muted">
                  {isId ? 'Tidak ada produk dalam kategori ini.' : 'No products found in this category.'}
                </p>
              </div>
            )}

            {totalPages > 1 && (
              <nav aria-label={isId ? 'Halaman katalog' : 'Pagination'} className="flex items-center justify-center flex-wrap gap-2 mt-16 pt-8 border-t border-espresso/15">
                <button
                  type="button"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 eyebrow text-muted hover:text-espresso disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {isId ? '← Sebelumnya' : '← Previous'}
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    aria-current={currentPage === page ? 'page' : undefined}
                    className={`w-9 h-9 rounded-[4px] border transition-colors ${
                      currentPage === page
                        ? 'bg-espresso text-cream border-espresso'
                        : 'text-espresso border-camel/60 hover:bg-camel'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1.5 eyebrow text-muted hover:text-espresso disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {isId ? 'Berikutnya →' : 'Next →'}
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>

      {/* Floating WhatsApp button */}
      <a
        {...whatsappLink(lang)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-[4px] bg-espresso text-cream border border-camel flex items-center justify-center hover:bg-forest transition-colors duration-200"
        aria-label={isId ? 'Chat dengan Home Pandawa lewat WhatsApp' : 'Chat with Home Pandawa on WhatsApp'}
      >
        <MessageCircle size={24} strokeWidth={1.6} />
      </a>
    </div>
  );
}
