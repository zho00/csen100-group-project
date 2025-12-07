import { Link } from "react-router";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from 'react-i18next'; // Add this import

export default function Signup() {
  const navigate = useNavigate();
  const { i18n } = useTranslation(); // Add this
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSignup = () => {
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    // Mock signup
    navigate("/login"); // Redirect to login after mock signup
  };

  return (
    <div className="form-container">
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
      
      <h1>Create Account</h1>
      {error && <p className="form-error">{error}</p>}
      <input
        type="email"
        placeholder="Email"
        className="form-input"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="form-input"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="password"
        placeholder="Confirm Password"
        className="form-input"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />
      <button className="button" onClick={handleSignup}>
        Sign Up
      </button>
      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}