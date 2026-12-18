import { whatsappLink } from '../whatsapp';
import { useLang } from '../useLang';
import './Home.css';
import { useTranslation } from 'react-i18next';
import sinkVanity from '../assets/2874e70677e9347f1c498bc483444526782683b2.png';
import { AssetPhoto, Photo, type PhotoName } from '../components/WorkshopPhoto';
import { VisualShowcase } from '../components/VisualShowcase';
import { SectionHeader, SplitTitle } from '../components/catalogue';

function WorkshopHero() {
  const lang = useLang();
  const { t } = useTranslation();
  return (
    <section className="workshop-hero frame-inset bg-forest text-cream" aria-labelledby="hero-title">
      <Photo name="hero-workshop" sizes="100vw" />
      <div className="absolute inset-0 overlay-forest" />
      <div className="hero-layout relative mx-auto max-w-7xl grid items-center">
        <div className="hero-copy min-w-0">
          <h1 id="hero-title" className="leading-[1.06] tracking-[-0.025em] text-balance">
            <SplitTitle text={t('home.hero.title')} />
          </h1>
          <span className="gold-rule my-4 md:my-6" aria-hidden="true" />
          <p className="max-w-lg text-[15px] md:text-[17px] leading-snug mb-5 md:mb-7">{t('home.hero.desc')}</p>
          <a {...whatsappLink(lang)} className="btn btn-light max-sm:w-full max-sm:px-2">{t('home.hero.chat')}</a>
          <dl className="mt-6 pt-5 md:mt-8 md:pt-6 border-t border-camel/45 flex gap-8 lg:gap-16">
            <div className="flex flex-col-reverse justify-end">
              <dt>{t('home.hero.dedicated')}</dt>
              <dd>{t('home.hero.years')}</dd>
            </div>
            <div className="flex flex-col-reverse justify-end">
              <dt>{t('home.hero.countries')}</dt>
              <dd>8+</dd>
            </div>
          </dl>
        </div>
        <div className="hero-timber relative">
          <div className="arch absolute inset-0">
            <Photo name="hero-terrace" sizes="(min-width: 1280px) 466px, (orientation: landscape) and (max-height: 540px) and (min-width: 560px) 25vw, (min-width: 768px) 36vw, (orientation: landscape) and (min-width: 560px) 35vw, (min-width: 514px) 360px, calc(83vw - 66px)" />
          </div>
          <div className="absolute bottom-[-4%] left-[-19%] w-[45%] aspect-[4/5] border-8 border-cream shadow-xl">
            <AssetPhoto src={sinkVanity} alt="Round stone sink on a wooden vanity with slatted doors." eager sizes="(min-width: 1280px) 194px, (orientation: landscape) and (max-height: 540px) and (min-width: 560px) 10vw, (min-width: 768px) calc(16vw - 16px), (orientation: landscape) and (min-width: 560px) 14vw, (min-width: 514px) 146px, calc(37vw - 46px)" />
          </div>
        </div>
      </div>
    </section>
  );
}

const sinkPhotos: PhotoName[] = ['sink-raw', 'sink-carving', 'sink-yard', 'sink-detail'];

function StoneSinks() {
  const { t } = useTranslation();
  return (
    <section className="bg-beige py-section-gap-mobile md:py-section-gap-desktop">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader title={t('home.sinks.title')} className="mb-12" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
          {sinkPhotos.map(name => (
            <div key={name} className="relative aspect-[3/4]">
              <Photo name={name} sizes="(min-width: 1280px) 282px, (min-width: 1024px) calc(25vw - 38px), (min-width: 768px) calc(25vw - 30px), calc(50vw - 30px)" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const stripPhotos = [
  'oldwood-pile', 'process-joinery', 'process-sanding', 'process-unfinished', 'arrival',
] as const;

function PhotoStrip() {
  return (
    <div id="how-we-work" className="grid grid-cols-6 auto-rows-[clamp(160px,48vw,300px)] md:grid-cols-5 md:auto-rows-[380px] scroll-mt-[85px]">
      {stripPhotos.map((name, index) => (
        <div key={name} className={index < 3 ? 'relative col-span-2 md:col-span-1' : 'relative col-span-3 md:col-span-1'}>
          <Photo name={name} sizes={index < 3 ? '(min-width: 768px) 20vw, 33.33vw' : '(min-width: 768px) 20vw, 50vw'} />
        </div>
      ))}
    </div>
  );
}

// Different offsets keep each column unique and the server and browser in sync.
const flags = ['us', 'gb', 'es', 'nl', 'be', 'tw', 'mu', 'in'];
const flagRows = [0, 3, 7, 2, 5];

function ShippingDestinations() {
  const { t } = useTranslation();
  const destinations = t('home.shipping.destinations', { returnObjects: true }) as string[];
  return (
    <section aria-labelledby="shipping-heading" className="shipping-band relative isolate overflow-hidden bg-cream text-center px-6 py-24 md:py-32">
      <div className="shipping-flags" aria-hidden="true">
        {flagRows.map(offset => flags.map((_, column) => {
          const code = flags[(column + offset) % flags.length];
          return <img key={offset + code} src={`/flags/${code}.svg`} loading="lazy" alt="" width="160" height="120" />;
        }))}
      </div>
      <h2 id="shipping-heading" className="text-balance text-[32px] md:text-[44px] leading-[1.1]">
        <SplitTitle text={t('home.shipping.title')} />
      </h2>
      <span className="gold-rule mx-auto my-6" aria-hidden="true" />
      <ul className="flex flex-wrap justify-center gap-x-5 xl:gap-x-8 gap-y-2 text-[13px] tracking-[0.16em] uppercase">
        {destinations.map(label => <li key={label}>{label}</li>)}
      </ul>
    </section>
  );
}

function Closing() {
  const lang = useLang();
  const { t } = useTranslation();
  return (
    <section aria-labelledby="closing-heading" className="frame-inset bg-espresso text-cream">
      <Photo name="oldwood-pile" sizes="100vw" />
      <div className="absolute inset-0 overlay-espresso" />
      <div className="relative mx-auto max-w-7xl grid md:grid-cols-2 items-center gap-10 lg:gap-20 px-10 lg:px-14 py-16 lg:py-24">
        <div className="arch relative aspect-[4/5] w-full max-w-lg mx-auto">
          <Photo name="process-warehouse" sizes="(min-width: 1216px) 512px, (min-width: 1024px) calc(50vw - 96px), (min-width: 768px) calc(50vw - 60px), (min-width: 592px) 512px, calc(100vw - 80px)" />
        </div>
        <div className="max-w-lg mx-auto md:mx-0">
          <h2 id="closing-heading" className="text-[32px] md:text-[44px] leading-[1.1] text-balance">
            <SplitTitle text={t('home.cta.title')} />
          </h2>
          <span className="gold-rule mt-6 mb-8" aria-hidden="true" />
          <p className="mb-8">{t('home.cta.description')}</p>
          <div className="flex flex-wrap gap-4 max-sm:flex-col">
            <a {...whatsappLink(lang)} className="btn btn-light">{t('home.cta.button')}</a>
            <a href="mailto:Yusavitocompanies@gmail.com" data-cta="email" className="btn btn-outline-light">{t('home.cta.email')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <WorkshopHero />
      <VisualShowcase />
      <PhotoStrip />
      <ShippingDestinations />
      <StoneSinks />
      <Closing />
    </>
  );
}
