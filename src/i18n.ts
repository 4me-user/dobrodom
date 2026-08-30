import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ru: {
    translation: {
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
      // Добавляем недостающие ключи для навигации:
      nav: {
        home: "Главная",
        services: "Услуги",
        about: "О нас",
        gallery: "Галерея",
        contact: "Контакты"
      }
    }
  },
  sr: {
    translation: {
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
      // Добавляем недостающие ключи для навигации:
      nav: {
        home: "Početna",
        services: "Usluge",
        about: "O nama",
        gallery: "Galerija",
        contact: "Kontakt"
      }
    }
  },
  en: {
    translation: {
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
      // Добавляем недостающие ключи для навигации:
      nav: {
        home: "Home",
        services: "Services",
        about: "About Us",
        gallery: "Gallery",
        contact: "Contact"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ru', // язык по умолчанию
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
