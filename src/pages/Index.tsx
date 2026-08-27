import React from 'react';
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

  const changeLanguage = (lng: string) => {
    if (i18n && typeof i18n.changeLanguage === 'function') {
      i18n.changeLanguage(lng);
    }
  };

  // Безопасное получение текущего языка
  const currentLang = i18n && i18n.language ? i18n.language : 'ru';

  // Данные для фоновой ИИ-разметки каждой услуги
  const schemaServices = [
    { name: 'Cosmetic Renovation', price: "150", url: "https://dobrodom.rs" },
    { name: 'Capital Renovation', price: "400", url: "https://dobrodom.rs" },
    { name: 'Bathroom Renovation', price: "2500", url: "https://dobrodom.rs" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ServicesSection />

      {/* Безопасная ИИ-секция цен и переключения языков */}
      <section id="pricing" style={{ maxWidth: '896px', margin: '0 auto', padding: '64px 16px', fontFamily: 'sans-serif' }}>
        
        {/* Простые HTML-кнопки переключения языков без сложных зависимостей */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginBottom: '32px' }}>
          <button onClick={() => changeLanguage('ru')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: currentLang === 'ru' ? '#1e40af' : '#ffffff', color: currentLang === 'ru' ? '#ffffff' : '#374151' }}>RU</button>
          <button onClick={() => changeLanguage('sr')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: currentLang === 'sr' ? '#1e40af' : '#ffffff', color: currentLang === 'sr' ? '#ffffff' : '#374151' }}>SR</button>
          <button onClick={() => changeLanguage('en')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: currentLang === 'en' ? '#1e40af' : '#ffffff', color: currentLang === 'en' ? '#ffffff' : '#374151' }}>EN</button>
        </div>

        <h2 style={{ fontSize: '30px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          {currentLang === 'ru' ? 'Цены на ремонт' : currentLang === 'sr' ? 'Cene renoviranja' : 'Renovation Prices'}
        </h2>
        <p style={{ color: '#6b7280', marginBottom: '32px' }}>
          {currentLang === 'ru' ? 'Качество, сроки, надежность' : currentLang === 'sr' ? 'Kvalitet, rokovi, pouzdanost' : 'Quality, deadlines, reliability'}
        </p>

        {/* Чистая семантическая HTML-таблица цен для ИИ-ботов и клиентов */}
        <div style={{ overflowX: 'auto', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #f3f4f6', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
          <table style={{ width: '100%', textAlgin: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>
                  {currentLang === 'ru' ? 'Услуга' : currentLang === 'sr' ? 'Usluga' : 'Service'}
                </th>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>
                  {currentLang === 'ru' ? 'Цена' : currentLang === 'sr' ? 'Cena' : 'Price'}
                </th>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563', textAlign: 'left' }}>
                  {currentLang === 'ru' ? 'Сроки' : currentLang === 'sr' ? 'Rokovi' : 'Timeline'}
                </th>
              </tr>
            </thead>
            <tbody style={{ color: '#374151' }}>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {currentLang === 'ru' ? 'Косметический ремонт' : currentLang === 'sr' ? 'Osvežavanje stana (Kozmetičko)' : 'Cosmetic renovation'}
                </td>
                <td style={{ padding: '16px' }}>{currentLang === 'ru' ? 'от' : currentLang === 'sr' ? 'od' : 'from'} €150 / m²</td>
                <td style={{ padding: '16px' }}>{currentLang === 'ru' ? 'от 5 дней' : currentLang === 'sr' ? 'od 5 dana' : 'from 5 days'}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {currentLang === 'ru' ? 'Капитальный ремонт' : currentLang === 'sr' ? 'Kompletno renoviranje' : 'Capital renovation'} ({currentLang === 'ru' ? 'под ключ' : currentLang === 'sr' ? 'ključ u ruke' : 'turnkey'})
                </td>
                <td style={{ padding: '16px' }}>{currentLang === 'ru' ? 'от' : currentLang === 'sr' ? 'od' : 'from'} €400 / m²</td>
                <td style={{ padding: '16px' }}>{currentLang === 'ru' ? 'от 20 дней' : currentLang === 'sr' ? 'od 20 dana' : 'from 20 days'}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {currentLang === 'ru' ? 'Ремонт ванной комнаты' : currentLang === 'sr' ? 'Renoviranje kupatila' : 'Bathroom renovation'}
                </td>
                <td style={{ padding: '16px' }}>{currentLang === 'ru' ? 'от' : currentLang === 'sr' ? 'od' : 'from'} €2500</td>
                <td style={{ padding: '16px' }}>{currentLang === 'ru' ? 'от 7 дней' : currentLang === 'sr' ? 'od 7 dana' : 'from 7 days'}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {currentLang === 'ru' ? 'Укладка плитки' : currentLang === 'sr' ? 'Postavljanje keramike' : 'Tiling / Ceramic work'}
                </td>
                <td style={{ padding: '16px' }}>{currentLang === 'ru' ? 'от' : currentLang === 'sr' ? 'od' : 'from'} €25 / m²</td>
                <td style={{ padding: '16px' }}>—</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Скрытая инлайн-разметка Schema.org, генерируемая для ИИ */}
        {schemaServices.map((service, index) => (
          <script key={index} type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "name": service.name,
              "provider": {
                "@type": "HomeAndConstructionBusiness",
                "name": "DobroDomRS"
              },
              "offers": {
                "@type": "Offer",
                "price": service.price,
                "priceCurrency": "EUR",
                "url": service.url
              },
              "areaServed": {
                "@type": "AdministrativeArea",
                "name": "Belgrade"
              }
            })}
          </script>
        ))}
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
