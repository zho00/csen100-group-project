import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translationEN from './en/translation.json';
import translationAR from './ar/translation.json';
import translationGR from './gr/translation.json';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: { translation: translationEN },
  ar: { translation: translationAR },
  gr: { translation: translationGR }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: true,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n; 