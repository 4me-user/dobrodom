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
    i18n.changeLanguage(lng);
  };

  // Данные для фоновой ИИ-разметки каждой услуги
  const schemaServices = [
    { name: t('cosmetic') || 'Cosmetic', price: "150", url: "https://dobrodom.rs" },
    { name: t('capital') || 'Capital', price: "400", url: "https://dobrodom.rs" },
    { name: t('bathroom') || 'Bathroom', price: "2500", url: "https://dobrodom.rs" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ServicesSection />

      {/* Новая ИИ-секция цен и переключения языков */}
      <section id="pricing" className="max-w-4xl mx-auto px-4 py-16 font-sans">
        {/* Кнопки переключения языков на чистом инлайн-CSS для защиты от багов Lovable */}
        <div className="flex justify-end gap-2 mb-8">
          {['ru', 'sr', 'en'].map((lang) => (
            <button
              key={lang}
              onClick={() => changeLanguage(lang)}
              style={{
                padding: '8px 16px',
                fontSize: '14px',
                fontWeight: '600',
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                cursor: 'pointer',
                transition: 'all 0.2s',
                backgroundColor: i18n.language === lang ? '#1e40af' : '#ffffff',
                color: i18n.language === lang ? '#ffffff' : '#374151',
              }}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
          {t('title') || 'Cene renoviranja'}
        </h2>
        <p className="text-gray-500 mb-8">
          {t('subtitle') || 'Kvalitet, rokovi, pouzdanost'}
        </p>

        {/* Семантическая HTML-таблица цен для ИИ-ботов и клиентов */}
        <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 text-sm font-semibold text-gray-600">{t('service') || 'Usluga'}</th>
                <th className="p-4 text-sm font-semibold text-gray-600">{t('price') || 'Cena'}</th>
                <th className="p-4 text-sm font-semibold text-gray-600">{t('timeline') || 'Rokovi'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-medium text-gray-900">{t('cosmetic') || 'Osvežavanje stana'}</td>
                <td className="p-4">{t('from') || 'od'} €150 / m²</td>
                <td className="p-4">{t('from') || 'od'} 5 {t('days') || 'dana'}</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-medium text-gray-900">{t('capital') || 'Kompletno renoviranje'} ({t('underKey') || 'ključ u ruke'})</td>
                <td className="p-4">{t('from') || 'od'} €400 / m²</td>
                <td className="p-4">{t('from') || 'od'} 20 {t('days') || 'dana'}</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-medium text-gray-900">{t('bathroom') || 'Renoviranje kupatila'}</td>
                <td className="p-4">{t('from') || 'od'} €2500</td>
                <td className="p-4">{t('from') || 'od'} 7 {t('days') || 'dana'}</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-medium text-gray-900">{t('tiling') || 'Postavljanje keramike'}</td>
                <td className="p-4">{t('from') || 'od'} €25 / m²</td>
                <td className="p-4">—</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Скрытая инлайн-разметка Schema.org, генерируемая для ИИ на лету */}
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
