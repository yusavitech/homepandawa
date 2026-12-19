import { useLocation } from 'react-router';
import { Link } from './LocalLink';
import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router';
import { localizePath, rememberLang, stripLang, type Lang } from '../../i18n/locale';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  const links = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/products', label: t('nav.products') },
    { path: '/production', label: t('nav.production') },
    { path: '/articles', label: t('nav.articles') },
  ];

  const path = stripLang(location.pathname);
  const isId = path !== location.pathname;
  const languageLink = (lang: Lang) => localizePath(path, lang) + location.search;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (linkPath: string) =>
    linkPath === '/' ? path === '/' : path.startsWith(linkPath);

  const LangToggle = () => (
    <div className="flex items-center gap-1 text-[12px] font-medium tracking-[0.16em]">
      <RouterLink
        to={languageLink('id')}
        onClick={() => rememberLang('id')}
        hrefLang="id"
        lang="id"
        aria-label="Bahasa Indonesia"
        aria-current={isId ? 'true' : undefined}
        className={`px-1.5 py-1 border-b transition-colors ${
          isId ? 'border-camel font-semibold' : 'border-transparent hover:border-camel'
        }`}
      >
        ID
      </RouterLink>
      <span aria-hidden="true">/</span>
      <RouterLink
        to={languageLink('en')}
        onClick={() => rememberLang('en')}
        hrefLang="en"
        lang="en"
        aria-label="English"
        aria-current={!isId ? 'true' : undefined}
        className={`px-1.5 py-1 border-b transition-colors ${
          !isId ? 'border-camel font-semibold' : 'border-transparent hover:border-camel'
        }`}
      >
        EN
      </RouterLink>
    </div>
  );

  return (
    <header className="site-header sticky top-0 z-50 w-full bg-cream text-espresso border-b border-camel/40">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 xl:px-10 flex items-center justify-between h-[72px] md:h-[84px]">
        {/* Wordmark */}
        <Link to="/" className="flex flex-col leading-none" aria-label={isId ? 'Home Pandawa, Beranda' : 'Home Pandawa, Home'}>
          <span className="text-[clamp(17px,5vw,22px)] md:text-[26px] tracking-[0.01em]">
            <span className="font-bold">Home</span>{' '}
            <span className="font-light">Pandawa</span>
          </span>
          <span className="eyebrow !text-[10px] mt-1.5">{t('nav.place')}</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden min-[1150px]:flex items-center gap-4 xl:gap-7" aria-label={isId ? 'Utama' : 'Main'}>
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              aria-current={isActive(link.path) ? 'page' : undefined}
              className={`eyebrow whitespace-nowrap py-1 border-b transition-colors ${
                isActive(link.path)
                  ? 'border-camel'
                  : 'border-transparent hover:border-camel'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: language + consultation */}
        <div className="hidden min-[1150px]:flex items-center gap-3 xl:gap-6">
          <LangToggle />
          <Link to="/contact" className="btn min-h-[42px] px-3 xl:px-5">
            {t('nav.consultation')}
          </Link>
        </div>

        {/* Mobile */}
        <div className="min-[1150px]:hidden flex items-center gap-1 sm:gap-3">
          <LangToggle />
          <button
            type="button"
            className="w-11 h-11 flex items-center justify-center rounded-[4px] border border-camel/60"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={isId ? 'Buka atau tutup menu' : 'Toggle navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="min-[1150px]:hidden bg-cream border-t border-camel/40 absolute w-full left-0 px-6 pt-4 pb-8 max-h-[calc(100vh-72px)] overflow-y-auto">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.path} className="border-b border-espresso/10">
                <Link
                  to={link.path}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  className={`flex items-center justify-between py-4 eyebrow  ${
                    isActive(link.path) ? 'text-espresso font-semibold' : 'text-muted'
                  }`}
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn w-full mt-6">
            {t('nav.consultation')}
          </Link>
        </div>
      )}
    </header>
  );
}
