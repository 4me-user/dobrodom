import React, { useState } from 'react';
import { useTranslation } from 'react-i18next'; // Именованный импорт со скобками
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ProcessSection from "@/components/ProcessSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  const { t, i18n } = useTranslation();
  
  // Защищаем состояние выбранного языка на уровне локального React State
  const [activeLang, setActiveLang] = useState('ru');

  const changeLanguage = (lng: string) => {
    setActiveLang(lng);
    if (i18n && typeof i18n.changeLanguage === 'function') {
      i18n.changeLanguage(lng);
    }
  };

  // Жесткие текстовые данные, которые НИКОГДА не вызовут ошибку компиляции или падение React
  const content = {
    title: { ru: 'Цены на ремонт', sr: 'Cene renoviranja', en: 'Renovation Prices' },
    subtitle: { ru: 'Качество, сроки, надежность', sr: 'Kvalitet, rokovi, pouzdanost', en: 'Quality, deadlines, reliability' },
    service: { ru: 'Услуга', sr: 'Usluga', en: 'Service' },
    price: { ru: 'Цена', sr: 'Cena', en: 'Price' },
    timeline: { ru: 'Сроки', sr: 'Rokovi', en: 'Timeline' },
    cosmetic: { ru: 'Косметический ремонт', sr: 'Osvežavanje stana (Kozmetičko)', en: 'Cosmetic renovation' },
    capital: { ru: 'Капитальный ремонт (под ключ)', sr: 'Kompletno renoviranje (ključ u ruke)', en: 'Capital renovation (turnkey)' },
    bathroom: { ru: 'Ремонт ванной комнаты', sr: 'Renoviranje kupatila', en: 'Bathroom renovation' },
    tiling: { ru: 'Укладка плитки', sr: 'Postavljanje keramike', en: 'Tiling / Ceramic work' },
    from: { ru: 'от', sr: 'od', en: 'from' },
    days5: { ru: 'от 5 дней', sr: 'od 5 dana', en: 'from 5 days' },
    days20: { ru: 'от 20 дней', sr: 'od 20 dana', en: 'from 20 days' },
    days7: { ru: 'от 7 дней', sr: 'od 7 dana', en: 'from 7 days' }
  };

  // Безопасный выбор языка для текстов (страховка)
  const langKey = (activeLang === 'ru' || activeLang === 'sr' || activeLang === 'en') ? activeLang : 'ru';

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ServicesSection />

      {/* Гарантированная ИИ-секция цен и переключения языков */}
      <section id="pricing" style={{ maxWidth: '896px', margin: '0 auto', padding: '64px 16px', fontFamily: 'sans-serif' }}>
        
        {/* Кнопки переключения языков на изолированном стейте */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginBottom: '32px' }}>
          <button onClick={() => changeLanguage('ru')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: langKey === 'ru' ? '#1e40af' : '#ffffff', color: langKey === 'ru' ? '#ffffff' : '#374151' }}>RU</button>
          <button onClick={() => changeLanguage('sr')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: langKey === 'sr' ? '#1e40af' : '#ffffff', color: langKey === 'sr' ? '#ffffff' : '#374151' }}>SR</button>
          <button onClick={() => changeLanguage('en')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: langKey === 'en' ? '#1e40af' : '#ffffff', color: langKey === 'en' ? '#ffffff' : '#374151' }}>EN</button>
        </div>

        <h2 style={{ fontSize: '30px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          {content.title[langKey]}
        </h2>
        <p style={{ color: '#6b7280', marginBottom: '32px' }}>
          {content.subtitle[langKey]}
        </p>

        {/* Чистая семантическая HTML-таблица цен для ИИ-ботов и клиентов */}
        <div style={{ overflowX: 'auto', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #f3f4f6', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>
                  {content.service[langKey]}
                </th>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>
                  {content.price[langKey]}
                </th>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>
                  {content.timeline[langKey]}
                </th>
              </tr>
            </thead>
            <tbody style={{ color: '#374151' }}>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827', textAlign: 'left' }}>
                  {content.cosmetic[langKey]}
                </td>
                <td style={{ padding: '16px', textAlign: 'left' }}>{content.from[langKey]} €150 / m²</td>
                <td style={{ padding: '16px', textAlign: 'left' }}>{content.days5[langKey]}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827', textAlign: 'left' }}>
                  {content.capital[langKey]}
                </td>
                <td style={{ padding: '16px', textAlign: 'left' }}>{content.from[langKey]} €400 / m²</td>
                <td style={{ padding: '16px', textAlign: 'left' }}>{content.days20[langKey]}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827', textAlign: 'left' }}>
                  {content.bathroom[langKey]}
                </td>
                <td style={{ padding: '16px', textAlign: 'left' }}>{content.from[langKey]} €2500</td>
                <td style={{ padding: '16px', textAlign: 'left' }}>{content.days7[langKey]}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827', textAlign: 'left' }}>
                  {content.tiling[langKey]}
                </td>
                <td style={{ padding: '16px', textAlign: 'left' }}>{content.from[langKey]} €25 / m²</td>
                <td style={{ padding: '16px', textAlign: 'left' }}>—</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Скрытая инлайн-разметка Schema.org, генерируемая для ИИ */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": content.cosmetic[langKey],
            "provider": { "@type": "HomeAndConstructionBusiness", "name": "DobroDomRS" },
            "offers": { "@type": "Offer", "price": "150", "priceCurrency": "EUR", "url": "https://dobrodom.rs" },
            "areaServed": { "@type": "AdministrativeArea", "name": "Belgrade" }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": content.capital[langKey],
            "provider": { "@type": "HomeAndConstructionBusiness", "name": "DobroDomRS" },
            "offers": { "@type": "Offer", "price": "400", "priceCurrency": "EUR", "url": "https://dobrodom.rs" },
            "areaServed": { "@type": "AdministrativeArea", "name": "Belgrade" }
          })}
        </script>
      </section>

      <AboutSection />
      <ProcessSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
