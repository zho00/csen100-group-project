import { Link } from "react-router";
import { useTranslation } from 'react-i18next';

export default function LandingPage() {
  const { i18n } = useTranslation();
  
  return (
    <div className="hero">
      <div className="hero-content">
        {/* Add language switcher here */}
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          display: 'flex',
          gap: '10px',
          alignItems: 'center'
        }}>
          <button 
            onClick={() => {
              i18n.changeLanguage('en');
              localStorage.setItem('language', 'en');
            }}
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
            onClick={() => {
              i18n.changeLanguage('ar');
              localStorage.setItem('language', 'ar');
            }}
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
            onClick={() => {
              i18n.changeLanguage('gr');
              localStorage.setItem('language', 'gr');
            }}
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
        
        <h1>Discover Your<br />University Community</h1>
        <p>Join clubs, RSVP to events, and never miss free food again.</p>
        <div className="hero-buttons">
          <Link to="/login" className="btn-primary">Login</Link>
          <Link to="/signup" className="btn-secondary">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}