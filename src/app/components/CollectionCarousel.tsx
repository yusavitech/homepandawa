import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { Link } from './LocalLink';
import { AssetPhoto, Photo, type PhotoName } from './WorkshopPhoto';
import { SectionHeader } from './catalogue';

const sinkPhotos: PhotoName[] = ['sink-raw', 'sink-carving', 'sink-yard', 'sink-detail'];
// Stone sinks lead, then the furniture types in the order buyers ask for them most.
const order = ['sink-stone', 'cabinet', 'chair', 'sideboard', 'table'];
const tileSizes = '(min-width: 1280px) 282px, (min-width: 1024px) calc(25vw - 38px), (min-width: 768px) calc(25vw - 30px), calc(50vw - 30px)';

/**
 * Home page collections: one slide per product type that visitors swipe (touch),
 * scroll (trackpad), or step through with the arrows and tabs.
 */
export function CollectionCarousel() {
  const { t } = useTranslation();
  const track = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const slides = order.map(id => CATEGORIES.find(category => category.id === id)!).filter(Boolean);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const onScroll = () => {
      const slides = [...element.children] as HTMLElement[];
      const left = element.scrollLeft;
      let nearest = 0;
      slides.forEach((slide, index) => {
        if (Math.abs(slide.offsetLeft - left) < Math.abs(slides[nearest].offsetLeft - left)) nearest = index;
      });
      setActive(nearest);
    };
    element.addEventListener('scroll', onScroll, { passive: true });
    return () => element.removeEventListener('scroll', onScroll);
  }, []);

  // Keep the active tab visible when the tab row is wider than the screen.
  useEffect(() => {
    const list = tabs.current;
    const tab = list?.children[active] as HTMLElement | undefined;
    if (!list || !tab) return;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  const goTo = (index: number) => {
    const element = track.current;
    if (!element) return;
    const next = (index + slides.length) % slides.length;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const slide = element.children[next] as HTMLElement;
    element.scrollTo({ left: slide.offsetLeft, behavior: smooth ? 'smooth' : 'auto' });
    setActive(next);
  };

  return (
    <section aria-label={t('home.collections.label')} aria-roledescription="carousel"
      className="bg-beige py-section-gap-mobile md:py-section-gap-desktop overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader title={t('home.collections.title')} desc={t('home.collections.desc')} tone="beige" className="mb-10" />

        <div className="flex items-center justify-between gap-4 mb-8">
          <div ref={tabs} role="tablist" aria-label={t('home.collections.tabs')}
            className="relative flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
            {slides.map((category, index) => (
              <button key={category.id} type="button" role="tab" aria-selected={active === index}
                aria-controls={`collection-${category.id}`} onClick={() => goTo(index)}
                className={`shrink-0 eyebrow px-4 py-2 rounded-full border transition-colors ${
                  active === index ? 'bg-espresso text-cream border-espresso' : 'border-espresso/30 hover:border-espresso'
                }`}>
                {t(`home.collections.items.${category.id}.name`)}
              </button>
            ))}
          </div>
          <div className="hidden sm:flex gap-2 shrink-0">
            <button type="button" onClick={() => goTo(active - 1)} aria-label={t('home.collections.prev')}
              className="w-11 h-11 rounded-full border border-espresso/40 flex items-center justify-center hover:bg-espresso hover:text-cream transition-colors">
              <ChevronLeft size={18} strokeWidth={1.6} />
            </button>
            <button type="button" onClick={() => goTo(active + 1)} aria-label={t('home.collections.next')}
              className="w-11 h-11 rounded-full border border-espresso/40 flex items-center justify-center hover:bg-espresso hover:text-cream transition-colors">
              <ChevronRight size={18} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div ref={track} className="collection-track relative flex overflow-x-auto snap-x snap-mandatory no-scrollbar">
          {slides.map((category, index) => {
            const products = PRODUCTS.filter(product => product.category === category.id).slice(0, 4);
            return (
              <div key={category.id} id={`collection-${category.id}`} role="tabpanel" aria-roledescription="slide"
                aria-label={`${index + 1} / ${slides.length}`}
                className="w-full min-w-0 basis-full shrink-0 snap-start snap-always grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-12 items-center">
                <div className="min-w-0 text-center lg:text-left">
                  <h3 className="text-[28px] md:text-[34px] leading-[1.1]">{t(`home.collections.items.${category.id}.name`)}</h3>
                  <span className="gold-rule my-5 mx-auto lg:mx-0" aria-hidden="true" />
                  <p className="mb-6">{t(`home.collections.items.${category.id}.desc`)}</p>
                  <Link to={`/products?category=${category.id}`} className="btn">
                    {t('home.collections.see', { name: t(`home.collections.items.${category.id}.name`).toLowerCase() })}
                  </Link>
                </div>
                <div className="min-w-0 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
                  {category.id === 'sink-stone'
                    ? sinkPhotos.map(name => (
                      <div key={name} className="relative aspect-[3/4] overflow-hidden rounded-[4px]">
                        <Photo name={name} sizes={tileSizes} />
                      </div>
                    ))
                    : products.map(product => (
                      <Link key={product.id} to={`/products/${product.id}`}
                        className="group relative aspect-[3/4] overflow-hidden rounded-[4px] bg-cream block">
                        <AssetPhoto src={product.image} alt={product.name} sizes={tileSizes}
                          className="object-contain p-3 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.04]" />
                        <span className="absolute left-0 right-0 bottom-0 px-3 py-2 text-[13px] bg-cream/85">{product.name}</span>
                      </Link>
                    ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center gap-2 mt-8" aria-hidden="true">
          {slides.map((category, index) => (
            <span key={category.id}
              className={`h-1.5 rounded-full transition-all ${active === index ? 'w-8 bg-espresso' : 'w-3 bg-espresso/30'}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
