import i18n from 'i18next';
import Backend from 'i18next-http-backend';
import { initReactI18next } from 'react-i18next';

export const createI18next = () =>
  i18n
    .use(Backend)
    .use(initReactI18next)
    .init({
      //debug: true,
      defaultNS: 'common',
      ns: ['common', 'page', 'auth'],
      returnEmptyString: false,
      fallbackLng: 'sk',
      compatibilityJSON: 'v4',
      backend: {
        loadPath: `/streakup/locales/{{lng}}/{{ns}}.json`,
        requestOptions: {
          cache: 'reload',
        },
      },
      interpolation: { escapeValue: false },
    });

export default i18n;
