import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng); // Optional: save preference
  };

  return (
    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
      <button 
        onClick={() => changeLanguage('en')}
        style={{
          padding: '5px 10px',
          background: i18n.language === 'en' ? '#840132' : 'transparent',
          color: i18n.language === 'en' ? 'white' : '#840132',
          border: '1px solid #840132',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        EN
      </button>
      <button 
        onClick={() => changeLanguage('ar')}
        style={{
          padding: '5px 10px',
          background: i18n.language === 'ar' ? '#840132' : 'transparent',
          color: i18n.language === 'ar' ? 'white' : '#840132',
          border: '1px solid #840132',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        عربي
      </button>
      <button 
        onClick={() => changeLanguage('gr')}
        style={{
          padding: '5px 10px',
          background: i18n.language === 'gr' ? '#840132' : 'transparent',
          color: i18n.language === 'gr' ? 'white' : '#840132',
          border: '1px solid #840132',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        ΕΛ
      </button>
    </div>
  );
}