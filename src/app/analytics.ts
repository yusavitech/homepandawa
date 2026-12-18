/**
 * Optional Google Analytics 4, enabled when the build sets VITE_GA_ID (for example G-XXXXXXX).
 * Records page views on client navigation and a `generate_lead` event for every WhatsApp or
 * email click, which is the site's conversion.
 */
type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

const GA_ID = import.meta.env.VITE_GA_ID as string | undefined;

export function initAnalytics() {
  if (!GA_ID || typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.append(script);

  document.addEventListener('click', event => {
    const link = (event.target as Element | null)?.closest?.('a[data-cta]') as HTMLAnchorElement | null;
    if (!link) return;
    window.gtag?.('event', 'generate_lead', {
      method: link.dataset.cta,
      page_path: location.pathname,
      page_language: document.documentElement.lang,
      link_text: link.textContent?.trim().slice(0, 80),
    });
  });
}

export function trackPageView(path: string) {
  window.gtag?.('event', 'page_view', { page_path: path, page_location: location.href, page_title: document.title });
}
