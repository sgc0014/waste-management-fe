import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-xhr-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import {locizePlugin} from 'locize'
import Locize from 'i18next-locize-backend';
// not like to use this?
// have a look at the Quick start guide
// for passing in lng and translations on init

const Languages = ['he', 'en'];
const getSavedLanguage = () => {
  return localStorage.getItem('language')  // Default to 'en' if no language is saved
};
console.log('getSavedLanguage',getSavedLanguage())
i18n
  // load translation using http -> see /public/locales (i.e. https://github.com/i18next/react-i18next/tree/master/example/react/public/locales)
  // learn more: https://github.com/i18next/i18next-http-backend
  .use(Locize)
  .use(locizePlugin)
  // detect user language
  // learn more: https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  // pass the i18n instance to react-i18next.
  .use(initReactI18next)
  // init i18next
  // for all options read: https://www.i18next.com/overview/configuration-options
  .init({
    lng: getSavedLanguage(),
    whitelist: Languages,
    backend: {
      projectId:"f4e7496e-06ee-4d05-bdd5-2a1b91f8bec0",
      apiKey:"af7ee525-9e8a-49f9-99e5-a700ab261ad6",
    },
    fallbackLng: 'en',
    debug: false,
    ns: ['pre-qa'], 
    defaultNS: 'pre-qa',
    interpolation: {
      escapeValue: false // not needed for react as it escapes by default
    }
  });

export default i18n;
