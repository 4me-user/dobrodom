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
    { name: t('cosmetic'), price: "150", url: "https://dobrodom.rs" },
    { name: t('capital'), price: "400", url: "https://dobrodom.rs" },
    { name: t('bathroom'), price: "2500", url: "https://dobrodom.rs" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ServicesSection />

      {/* Новая ИИ-секция цен и переключения языков */}
      <section id="pricing" className="max-w-4xl mx-auto px-4 py-16 font-sans">
        {/* Кнопки переключения языков */}
        <div className="flex justify-end gap-2 mb-8">
          {['ru', 'sr', 'en'].map((lang) => (
            <button
              key={lang}
              onClick={() => changeLanguage(lang)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg border transition-all ${
                i18n.language === lang
                  ? 'bg-primary text-white border-primary shadow-md'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">{t('title')}</h2>
        <p className="text-gray-500 mb-8">{t('subtitle')}</p>

        {/* Семантическая HTML-таблица цен для ИИ-ботов и клиентов */}
        <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 text-sm font-semibold text-gray-600">{t('service')}</th>
                <th className="p-4 text-sm font-semibold text-gray-600">{t('price')}</th>
                <th className="p-4 text-sm font-semibold text-gray-600">{t('timeline')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-medium text-gray-900">{t('cosmetic')}</td>
                <td className="p-4">{t('from')} €150 / m²</td>
                <td className="p-4">{t('from')} 5 {t('days')}</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-medium text-gray-900">{t('capital')} ({t('underKey')})</td>
                <td className="p-4">{t('from')} €400 / m²</td>
                <td className="p-4">{t('from')} 20 {t('days')}</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-medium text-gray-900">{t('bathroom')}</td>
                <td className="p-4">{t('from')} €2500</td>
                <td className="p-4">{t('from')} 7 {t('days')}</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-medium text-gray-900">{t('tiling')}</td>
                <td className="p-4">{t('from')} €25 / m²</td>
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
