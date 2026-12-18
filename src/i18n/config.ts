import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './locales/en/translation.json';
import idTranslations from './locales/id/translation.json';
import { langFromPath } from './locale';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslations },
      id: { translation: idTranslations },
    },
    // The URL decides the language, so prerendered HTML and the first client render agree.
    lng: typeof location === 'undefined' ? 'en' : langFromPath(location.pathname),
    fallbackLng: 'en',
    initAsync: false,
    interpolation: {
      escapeValue: false, // React already escapes output.
    },
  });

export default i18n;
