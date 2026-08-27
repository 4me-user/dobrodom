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
  // Используем чистый, встроенный React State без сторонних библиотек
  const [activeLang, setActiveLang] = useState('ru');

  // Изолированная база текстов — гарантирует успешную сборку проекта в Cloudflare
  const content = {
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
          <button onClick={() => setActiveLang('ru')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: activeLang === 'ru' ? '#1e40af' : '#ffffff', color: activeLang === 'ru' ? '#ffffff' : '#374151', transition: 'all 0.2s' }}>RU</button>
          <button onClick={() => setActiveLang('sr')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: activeLang === 'sr' ? '#1e40af' : '#ffffff', color: activeLang === 'sr' ? '#ffffff' : '#374151', transition: 'all 0.2s' }}>SR</button>
          <button onClick={() => setActiveLang('en')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: activeLang === 'en' ? '#1e40af' : '#ffffff', color: activeLang === 'en' ? '#ffffff' : '#374151', transition: 'all 0.2s' }}>EN</button>
        </div>

        <h2 style={{ fontSize: '30px', fontWeight: '700', color: '#111827', marginBottom: '8px', trackingTight: '-0.025em' }}>
          {content.title[activeLang]}
        </h2>
        <p style={{ color: '#6b7280', marginBottom: '32px', fontSize: '16px' }}>
          {content.subtitle[activeLang]}
        </p>

        {/* Семантическая HTML-таблица цен для ИИ-ботов и клиентов */}
        <div style={{ overflowX: 'auto', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #f3f4f6', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>
                  {content.service[activeLang]}
                </th>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>
                  {content.price[activeLang]}
                </th>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>
                  {content.timeline[activeLang]}
                </th>
              </tr>
            </thead>
            <tbody style={{ color: '#374151', fontSize: '15px' }}>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {content.cosmetic[activeLang]}
                </td>
                <td style={{ padding: '16px' }}>{content.from[activeLang]} €150 / m²</td>
                <td style={{ padding: '16px' }}>{content.days5[activeLang]}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {content.capital[activeLang]}
                </td>
                <td style={{ padding: '16px' }}>{content.from[activeLang]} €400 / m²</td>
                <td style={{ padding: '16px' }}>{content.days20[activeLang]}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {content.bathroom[activeLang]}
                </td>
                <td style={{ padding: '16px' }}>{content.from[activeLang]} €2500</td>
                <td style={{ padding: '16px' }}>{content.days7[activeLang]}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {content.tiling[activeLang]}
                </td>
                <td style={{ padding: '16px' }}>{content.from[activeLang]} €25 / m²</td>
                <td style={{ padding: '16px' }}>—</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Скрытая инлайн-разметка Schema.org, генерируемая для ИИ на лету */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": content.cosmetic[activeLang],
            "provider": { "@type": "HomeAndConstructionBusiness", "name": "DobroDomRS" },
            "offers": { "@type": "Offer", "price": "150", "priceCurrency": "EUR", "url": "https://dobrodom.rs" },
            "areaServed": { "@type": "AdministrativeArea", "name": "Belgrade" }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": content.capital[activeLang],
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
