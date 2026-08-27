import React from 'react';
import { useTranslation } from 'react-i18next';

export const PricingTable: React.FC = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  // Данные для ИИ-разметки каждого типа ремонта
  const schemaServices = [
    { name: t('cosmetic'), price: "150", url: "https://dobrodom.rs" },
    { name: t('capital'), price: "400", url: "https://dobrodom.rs" },
    { name: t('bathroom'), price: "2500", url: "https://dobrodom.rs" }
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      
      {/* Кнопки переключения языков */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => changeLanguage('ru')} style={{ padding: '8px 12px', cursor: 'pointer', fontWeight: i18n.language === 'ru' ? 'bold' : 'normal' }}>RU</button>
        <button onClick={() => changeLanguage('sr')} style={{ padding: '8px 12px', cursor: 'pointer', fontWeight: i18n.language === 'sr' ? 'bold' : 'normal' }}>SR</button>
        <button onClick={() => changeLanguage('en')} style={{ padding: '8px 12px', cursor: 'pointer', fontWeight: i18n.language === 'en' ? 'bold' : 'normal' }}>EN</button>
      </div>

      <h2 style={{ marginBottom: '15px' }}>{t('title')}</h2>
      <p style={{ color: '#666', marginBottom: '25px' }}>{t('subtitle')}</p>

      {/* Семантическая HTML-таблица, оптимизированная под парсинг ИИ */}
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f4f4f4', borderBottom: '2px solid #ccc' }}>
            <th style={{ padding: '12px' }}>{t('service')}</th>
            <th style={{ padding: '12px' }}>{t('price')}</th>
            <th style={{ padding: '12px' }}>{t('timeline')}</th>
          </tr>
        </thead>
        <tbody>
          <tr style={{ borderBottom: '1px solid #ddd' }}>
            <td style={{ padding: '12px', fontWeight: '500' }}>{t('cosmetic')}</td>
            <td style={{ padding: '12px' }}>{t('from')} €150 / m²</td>
            <td style={{ padding: '12px' }}>{t('from')} 5 {t('days')}</td>
          </tr>
          <tr style={{ borderBottom: '1px solid #ddd' }}>
            <td style={{ padding: '12px', fontWeight: '500' }}>{t('capital')} ({t('underKey')})</td>
            <td style={{ padding: '12px' }}>{t('from')} €400 / m²</td>
            <td style={{ padding: '12px' }}>{t('from')} 20 {t('days')}</td>
          </tr>
          <tr style={{ borderBottom: '1px solid #ddd' }}>
            <td style={{ padding: '12px', fontWeight: '500' }}>{t('bathroom')}</td>
            <td style={{ padding: '12px' }}>{t('from')} €2500</td>
            <td style={{ padding: '12px' }}>{t('from')} 7 {t('days')}</td>
          </tr>
          <tr style={{ borderBottom: '1px solid #ddd' }}>
            <td style={{ padding: '12px', fontWeight: '500' }}>{t('tiling')}</td>
            <td style={{ padding: '12px' }}>{t('from')} €25 / m²</td>
            <td style={{ padding: '12px' }}>—</td>
          </tr>
        </tbody>
      </table>

      {/* Динамическая разметка цен услуг (Schema.org Service), генерируемая для ИИ-ботов прямо в рантайме */}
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

    </div>
  );
};
