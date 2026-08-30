import React from 'react';
import { useTranslation } from 'react-i18next';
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

  const handleLanguageChange = (langCode: 'ru' | 'sr' | 'en') => {
    i18n.changeLanguage(langCode);
  };

  const currentLang = i18n.language || 'ru';

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ServicesSection />

      {/* Секция цен, полностью синхронизированная с глобальным i18n */}
      <section id="pricing" style={{ maxWidth: '896px', margin: '0 auto', padding: '64px 16px', fontFamily: 'sans-serif' }}>
        
        {/* Кнопки переключения языков для всего сайта */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginBottom: '32px' }}>
          <button onClick={() => handleLanguageChange('ru')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: currentLang.startsWith('ru') ? '#1e40af' : '#ffffff', color: currentLang.startsWith('ru') ? '#ffffff' : '#374151', transition: 'all 0.2s' }}>RU</button>
          <button onClick={() => handleLanguageChange('sr')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: currentLang.startsWith('sr') ? '#1e40af' : '#ffffff', color: currentLang.startsWith('sr') ? '#ffffff' : '#374151', transition: 'all 0.2s' }}>SR</button>
          <button onClick={() => handleLanguageChange('en')} style={{ padding: '8px 16px', fontSize: '14px', fontWeight: '600', borderRadius: '8px', border: '1px solid #e5e7eb', cursor: 'pointer', backgroundColor: currentLang.startsWith('en') ? '#1e40af' : '#ffffff', color: currentLang.startsWith('en') ? '#ffffff' : '#374151', transition: 'all 0.2s' }}>EN</button>
        </div>

        <h2 style={{ fontSize: '30px', fontStyle: 'normal', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>
          {t('title')}
        </h2>
        <p style={{ color: '#6b7280', marginBottom: '32px', fontSize: '16px' }}>
          {t('subtitle')}
        </p>

        {/* Семантическая HTML-таблица цен */}
        <div style={{ overflowX: 'auto', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #f3f4f6', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>
                  {t('service')}
                </th>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>
                  {t('price')}
                </th>
                <th style={{ padding: '16px', fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>
                  {t('timeline')}
                </th>
              </tr>
            </thead>
            <tbody style={{ color: '#374151', fontSize: '15px' }}>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {t('cosmetic')}
                </td>
                <td style={{ padding: '16px' }}>{t('from')} €150 / m²</td>
                <td style={{ padding: '16px' }}>{t('from')} 5 {t('days')}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {t('capital')}
                </td>
                <td style={{ padding: '16px' }}>{t('from')} €400 / m²</td>
                <td style={{ padding: '16px' }}>{t('from')} 20 {t('days')}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {t('bathroom')}
                </td>
                <td style={{ padding: '16px' }}>{t('from')} €2500</td>
                <td style={{ padding: '16px' }}>{t('from')} 7 {t('days')}</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '16px', fontWeight: '500', color: '#111827' }}>
                  {t('tiling')}
                </td>
                <td style={{ padding: '16px' }}>{t('from')} €25 / m²</td>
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
