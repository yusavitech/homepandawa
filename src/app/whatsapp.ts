import type { Lang } from '../i18n/locale';

export const WHATSAPP_NUMBER = '6285168628421';
export const WHATSAPP_DISPLAY = '+62 851-6862-8421';

const greeting: Record<Lang, string> = {
  en: "Hi Pandawa, I'd like to discuss a custom order",
  id: 'Halo Pandawa, saya ingin konsultasi pesanan furnitur',
};

/** Props for a WhatsApp link. Pass `message` to prefill a specific question, such as a product inquiry. */
export function whatsappLink(lang: Lang, message = greeting[lang]) {
  return {
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    target: '_blank',
    rel: 'noopener noreferrer',
    'data-cta': 'whatsapp',
  } as const;
}

export function productInquiry(lang: Lang, name: string, id: string, url: string) {
  return lang === 'id'
    ? `Halo Pandawa, saya tertarik dengan ${name} (${id}): ${url}`
    : `Hi Pandawa, I'm interested in the ${name} (${id}): ${url}`;
}
