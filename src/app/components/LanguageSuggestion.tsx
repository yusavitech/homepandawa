import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { localizePath, rememberLang, rememberedLang, stripLang, type Lang } from '../../i18n/locale';
import { useLang } from '../useLang';

const copy: Record<Lang, { text: string; go: string; stay: string }> = {
  id: {
    text: 'Anda berkunjung dari Indonesia? Situs ini tersedia dalam Bahasa Indonesia.',
    go: 'Ganti ke Bahasa Indonesia',
    stay: 'Stay in English',
  },
  en: {
    text: 'Visiting from outside Indonesia? This site is also available in English.',
    go: 'Switch to English',
    stay: 'Tetap Bahasa Indonesia',
  },
};

/** Country of the visitor from Cloudflare's trace endpoint, or undefined off Cloudflare. */
async function visitorCountry(): Promise<string | undefined> {
  // Only Cloudflare serves the trace endpoint; skip the request on local and Vercel previews.
  if (/^(localhost|127\.|.*\.vercel\.app$)/.test(location.hostname)) return undefined;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const response = await fetch('/cdn-cgi/trace', { signal: controller.signal });
    if (!response.ok) return undefined;
    return (await response.text()).match(/^loc=([A-Z]{2})$/m)?.[1];
  } catch {
    return undefined;
  } finally {
    clearTimeout(timer);
  }
}

async function suggestedLang(): Promise<Lang> {
  const country = await visitorCountry();
  if (country) return country === 'ID' ? 'id' : 'en';
  // Off Cloudflare (local preview), fall back to the browser's preferred languages.
  return navigator.languages.some(language => language.toLowerCase().startsWith('id')) ? 'id' : 'en';
}

/**
 * Offers the other language when the visitor's location suggests it. It never redirects,
 * so search engines and shared links always get the page in the language of its URL.
 */
export function LanguageSuggestion() {
  const lang = useLang();
  const location = useLocation();
  const [suggestion, setSuggestion] = useState<Lang>();

  useEffect(() => {
    if (rememberedLang()) return;
    let active = true;
    suggestedLang().then(suggested => {
      if (active && suggested !== lang) setSuggestion(suggested);
    });
    return () => {
      active = false;
    };
  }, [lang]);

  if (!suggestion || suggestion === lang) return null;
  const text = copy[suggestion];
  const target = localizePath(stripLang(location.pathname), suggestion) + location.search;
  return (
    <div role="region" aria-label={text.go} lang={suggestion} className="bg-espresso text-cream border-b border-camel/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-2 text-[14px] text-center">
        <p>{text.text}</p>
        <div className="flex items-center gap-4">
          <Link to={target} hrefLang={suggestion} onClick={() => rememberLang(suggestion)}
            className="font-semibold underline underline-offset-4">
            {text.go}
          </Link>
          <button type="button" lang={lang} className="text-cream/80 hover:text-cream underline underline-offset-4"
            onClick={() => { rememberLang(lang); setSuggestion(undefined); }}>
            {text.stay}
          </button>
        </div>
      </div>
    </div>
  );
}
