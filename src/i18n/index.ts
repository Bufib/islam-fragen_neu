import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ar from "../../locales/ar";
import de from "../../locales/de";

void i18n.use(initReactI18next).init({
  resources: {
    de: {
      translation: de,
    },
    ar: {
      translation: ar,
    },
  },

  // Is changed after loading
  lng: "de",
  fallbackLng: "de",
  supportedLngs: ["de", "ar"],

  interpolation: {
    escapeValue: false,
  },

  returnNull: false,
});

export default i18n;
