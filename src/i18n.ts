import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ruTranslation from './locales/ru/translation.json';
import srTranslation from './locales/sr/translation.json';
import enTranslation from './locales/en/translation.json';

const resources = {
  ru: {
    translation: {
      ...ruTranslation,
      title: "Ремонт квартир в Белграде",
      subtitle: "Качество, сроки, надежность",
      service: "Услуга",
      price: "Цена",
      timeline: "Сроки",
      cosmetic: "Косметический ремонт",
      capital: "Капитальный ремонт",
      bathroom: "Ремонт ванной комнаты",
      tiling: "Укладка плитки",
      from: "от",
      days: "дней",
      underKey: "под ключ",
    }
  },
  sr: {
    translation: {
      ...srTranslation,
      title: "Renoviranje stanova Beograd",
      subtitle: "Kvalitet, rokovi, pouzdanost",
      service: "Usluga",
      price: "Cena",
      timeline: "Rokovi",
      cosmetic: "Osvežavanje stana (Kozmetičko)",
      capital: "Kompletno renoviranje",
      bathroom: "Renoviranje kupatila",
      tiling: "Postavljanje keramike",
      from: "od",
      days: "dana",
      underKey: "ključ u ruke",
    }
  },
  en: {
    translation: {
      ...enTranslation,
      title: "Apartment Renovation Belgrade",
      subtitle: "Quality, deadlines, reliability",
      service: "Service",
      price: "Price",
      timeline: "Timeline",
      cosmetic: "Cosmetic renovation",
      capital: "Capital renovation",
      bathroom: "Bathroom renovation",
      tiling: "Tiling / Ceramic work",
      from: "from",
      days: "days",
      underKey: "turnkey",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ru',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
