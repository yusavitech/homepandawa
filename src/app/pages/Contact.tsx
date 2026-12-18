import { AssetPhoto } from '../components/WorkshopPhoto';
import { whatsappLink } from '../whatsapp';
import { useLang } from '../useLang';
import { useTranslation } from 'react-i18next';
import { MessageCircle, Mail } from 'lucide-react';
import contactHeroImg from '../assets/contact-hero.jpeg';
import { Reveal, SectionHeader, SplitTitle } from '../components/catalogue';
import { InstagramLink } from '../components/InstagramLink';

export function Contact() {
  const lang = useLang();
  const { t } = useTranslation();

  return (
    <div>
      {/* Hero */}
      <section className="frame-inset relative w-full min-h-[min(72vh,700px)] flex items-center justify-center overflow-hidden text-cream">
        <AssetPhoto src={contactHeroImg} alt="" sizes="100vw" eager />
        <div className="absolute inset-0 overlay-forest" />
        <Reveal className="relative z-10 text-center px-10 py-24 max-w-4xl mx-auto">
          <h1 className="text-[clamp(44px,6vw,80px)] leading-[1.04] tracking-[-0.02em]">
            <SplitTitle text={t('contact.hero.title')} />
          </h1>
          <span className="gold-rule mx-auto my-8" aria-hidden="true" />
          <p className="text-[17px] text-cream/90 max-w-2xl mx-auto">{t('contact.hero.desc')}</p>
        </Reveal>
      </section>

      {/* Primary contact methods */}
      <section className="bg-cream py-section-gap-mobile md:py-section-gap-desktop">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-0">
          {/* WhatsApp */}
          <Reveal className="md:pr-14 lg:pr-20 md:border-r border-camel/50 flex flex-col">
            <h2 className="text-[28px] md:text-[34px] leading-[1.15] text-espresso">
              <SplitTitle text={t('contact.methods.wa.title')} />
            </h2>
            <span className="gold-rule mt-6 mb-6" aria-hidden="true" />
            <p className="text-muted mb-8 flex-grow">{t('contact.methods.wa.desc')}</p>

            <dl className="mb-10 border-t border-espresso/15">
              <div className="flex items-center justify-between py-3 border-b border-espresso/15">
                <dt className="font-semibold text-espresso">Zidane</dt>
                <dd>
                  <a
                    {...whatsappLink(lang)}
                    className="text-espresso border-b border-camel hover:border-espresso transition-colors"
                  >
                    +62 851-6862-8421
                  </a>
                </dd>
              </div>
            </dl>

            <div>
              <a {...whatsappLink(lang)} className="btn">
                <MessageCircle size={16} strokeWidth={1.6} />
                {t('contact.methods.wa.button')}
              </a>
            </div>
          </Reveal>

          {/* Email */}
          <Reveal delay={120} className="md:pl-14 lg:pl-20 flex flex-col">
            <h2 className="text-[28px] md:text-[34px] leading-[1.15] text-espresso">
              <SplitTitle text={t('contact.methods.email.title')} />
            </h2>
            <span className="gold-rule mt-6 mb-6" aria-hidden="true" />
            <p className="text-muted mb-8 flex-grow">{t('contact.methods.email.desc')}</p>

            <div className="mb-10 border-t border-b border-espresso/15 py-3">
              <a
                href="mailto:Yusavitocompanies@gmail.com" data-cta="email"
                className="text-espresso border-b border-camel hover:border-espresso transition-colors break-all"
              >
                Yusavitocompanies@gmail.com
              </a>
            </div>

            <div>
              <a href="mailto:Yusavitocompanies@gmail.com" data-cta="email" className="btn">
                <Mail size={16} strokeWidth={1.6} />
                {t('contact.methods.email.button')}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact summary */}
      <section className="bg-beige py-section-gap-mobile md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12 text-center">
          <Reveal>
            <h3 className="text-[22px] mb-4"><SplitTitle text={t('contact.info.location')} /></h3>
            <span className="gold-rule mx-auto mb-5" aria-hidden="true" />
            <address className="not-italic text-espresso">
              Jln. Lingkar Selatan Kudus-Jepara Km 3,
              <br />
              Desa Pasuruhan Kidul, Kudus
            </address>
          </Reveal>
          <Reveal delay={100}>
            <h3 className="text-[22px] mb-4"><SplitTitle text={t('contact.info.phone')} /></h3>
            <span className="gold-rule mx-auto mb-5" aria-hidden="true" />
            <p className="text-espresso">
              <span className="font-semibold">Zidane</span>{' '}
              <a {...whatsappLink(lang)} className="hover:underline">
                +62 851-6862-8421
              </a>
            </p>
          </Reveal>
          <Reveal delay={200}>
            <h3 className="text-[22px] mb-4"><SplitTitle text={t('contact.info.email')} /></h3>
            <span className="gold-rule mx-auto mb-5" aria-hidden="true" />
            <a href="mailto:Yusavitocompanies@gmail.com" data-cta="email" className="text-espresso hover:underline break-all">
              Yusavitocompanies@gmail.com
            </a>
          </Reveal>
          <Reveal delay={300} className="text-espresso">
            <h3 className="text-[22px] mb-4"><SplitTitle text="Instagram" /></h3>
            <span className="gold-rule mx-auto mb-5" aria-hidden="true" />
            <InstagramLink />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="frame-inset bg-forest text-cream py-section-gap-mobile md:py-section-gap-desktop px-10">
        <SectionHeader tone="dark" title={t('contact.cta.title')} desc={t('contact.cta.desc')} />
        <Reveal className="mt-10 text-center">
          <a {...whatsappLink(lang)} className="btn btn-light">
            {t('contact.cta.button')} <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </section>
    </div>
  );
}
