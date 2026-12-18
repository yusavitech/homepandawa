import { whatsappLink, WHATSAPP_DISPLAY } from '../whatsapp';
import { useLang } from '../useLang';
import { pageMetadata } from '../metadata';
import { useEffect, useLayoutEffect } from 'react';
import { langFromPath, stripLang } from '../../i18n/locale';
import { applyHead } from '../head';
import { trackPageView } from '../analytics';
import { LanguageSuggestion } from '../components/LanguageSuggestion';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';

function ProofBar() {
  const lang = useLang();
  const { t } = useTranslation();
  return (
    <ul className="proof-bar bg-forest text-cream grid grid-cols-[auto_auto] md:flex justify-center items-center gap-x-3 sm:gap-x-6 lg:gap-x-10 gap-y-1 px-2 py-1.5 text-center font-sans text-[11px] uppercase leading-4">
      <li>{t('home.proof.dedication')}</li>
      <li>{t('home.proof.quality')}</li>
      <li>{t('home.proof.drawing')}</li>
      <li>
        <a {...whatsappLink(lang)}
          className="whitespace-nowrap font-medium py-1 hover:underline underline-offset-4">
          WhatsApp {WHATSAPP_DISPLAY}
        </a>
      </li>
    </ul>
  );
}

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function Root() {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const lang = langFromPath(pathname);
  const path = stripLang(pathname);
  // Keep i18next on the URL's language when the visitor follows a language link.
  useIsomorphicLayoutEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
  }, [i18n, lang]);
  useEffect(() => {
    applyHead(pageMetadata(path, lang), path, lang);
    trackPageView(pathname);
  }, [path, lang, pathname]);
  // New pages start at the top; Back and Forward keep the browser's restored position.
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [pathname, navigationType]);
  return (
    <div className={`min-h-screen flex flex-col ${path === '/' ? 'homepage' : ''}`}>
      <ProofBar />
      <Navigation />
      <LanguageSuggestion />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
