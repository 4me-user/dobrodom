import React, { useState } from 'react';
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
  // Чистый стейт без сторонних плагинов
  const [lang, setLang] = useState<'ru' | 'sr' | 'en'>('ru');

  // Локальный словарь, который 100% скомпилируется на хостинге
  const translations = {
    title: { ru: 'Цены на ремонт в Белграде', sr: 'Cene renoviranja stanova Beograd', en: 'Renovation Prices in Belgrade' },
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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ServicesSection />

      {/* Секция цен, полностью оптимизированная под людей и ИИ-поисковики */}
      <section id="pricing" style={{ maxWidth: '896px', margin: '0 auto', padding: '64px 16px', fontFamily: 'sans-serif' }}>
        
        {/* Кнопки переключения языков */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginBottom: '32px' }}>
          <button onClick={() => setLang('ru')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: lang === 'ru' ? '#1e40af' : '#ffffff', color: lang === 'ru' ? '#ffffff' : '#374151', transition: 'all 0.2s' }}>RU</button>
          <button onClick={() => setLang('sr')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: lang === 'sr' ? '#1e40af' : '#ffffff', color: lang === 'sr' ? '#ffffff' : '#374151', transition: 'all 0.2s' }}>SR</button>
          <button onClick={() => setLang('en')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: lang === 'en' ? '#1e40af' : '#ffffff', color: lang === 'en' ? '#ffffff' : '#374151', transition: 'all 0.2s' }}>EN</button>
        </div>

        <h2 style={{ fontSize: '30px', fontStrike: 'bold', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          {translations.title[lang]}
        </h2>
        <p style={{ color: '#6b7280', marginBottom: '32px', fontSize: '16px' }}>
          {translations.subtitle[lang]}
        </p>

        {/* Семантическая HTML-таблица цен для ИИ-ботов и клиентов */}
        <div style={{ overflowX: 'auto', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #f3f4f6', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>
                  {translations.service[lang]}
                </th>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>
                  {translations.price[lang]}
                </th>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>
                  {translations.timeline[lang]}
                </th>
              </tr>
            </thead>
            <tbody style={{ color: '#374151', fontSize: '15px' }}>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {translations.cosmetic[lang]}
                </td>
                <td style={{ padding: '16px' }}>{translations.from[lang]} €150 / m²</td>
                <td style={{ padding: '16px' }}>{translations.days5[lang]}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {translations.capital[lang]}
                </td>
                <td style={{ padding: '16px' }}>{translations.from[lang]} €400 / m²</td>
                <td style={{ padding: '16px' }}>{translations.days20[lang]}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {translations.bathroom[lang]}
                </td>
                <td style={{ padding: '16px' }}>{translations.from[lang]} €2500</td>
                <td style={{ padding: '16px' }}>{translations.days7[lang]}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {translations.tiling[lang]}
                </td>
                <td style={{ padding: '16px' }}>{translations.from[lang]} €25 / m²</td>
                <td style={{ padding: '16px' }}>—</td>
              </tr>
            </tbody>
          </table>
        </div>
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
