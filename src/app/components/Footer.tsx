import { whatsappLink, WHATSAPP_DISPLAY } from '../whatsapp';
import { useLang } from '../useLang';
import { useTranslation } from 'react-i18next';
import { Link } from './LocalLink';
import { InstagramLink } from './InstagramLink';

export function Footer() {
  const lang = useLang();
  const { t } = useTranslation();

  return (
    <footer className="bg-forest text-cream border-t border-camel/45">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-14 text-center lg:text-left">
          <div>
            <Link to="/" className="text-[26px] leading-none">
              <span className="font-bold">Home</span> <span className="font-light">Pandawa</span>
            </Link>
            <span className="gold-rule my-5 mx-auto lg:mx-0" aria-hidden="true" />
            <p>{t('footer.desc')}</p>
          </div>
          <ul className="space-y-2 lg:justify-self-center">
            <li><a {...whatsappLink(lang)}>WhatsApp {WHATSAPP_DISPLAY}</a></li>
            <li><a className="break-words" href="mailto:Yusavitocompanies@gmail.com" data-cta="email">Yusavitocompanies@gmail.com</a></li>
            <li><InstagramLink /></li>
          </ul>
          <p>{t('footer.shipping')}</p>
        </div>
        <div className="mt-10 pt-6 border-t border-camel/45 flex flex-col sm:flex-row-reverse justify-between items-center gap-3 text-sm text-center">
          <Link className="underline underline-offset-4" to="/privacy">{t('privacy.title')}</Link>
          <p>{t('footer.bottom')}</p>
        </div>
      </div>
    </footer>
  );
}
