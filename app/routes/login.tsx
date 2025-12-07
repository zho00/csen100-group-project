import { Link } from "react-router";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from 'react-i18next'; // Add this import

// Simple data structure to store users
const users = [
  { username: "admin", password: "admin123" },
  { username: "user1", password: "password1" },
  { username: "user2", password: "password2" },
];

export default function Login() {
  const navigate = useNavigate();
  const { i18n } = useTranslation(); // Add this
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      setError("Invalid username or password");
      return;
    }

    // Mock login, set localStorage for persisted "login"
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("isAdmin", user.username === "admin" ? "true" : "false");

    if (user.username === "admin") {
      navigate("/admin"); // Assume admin page exists, or create mock
    } else {
      navigate("/foryou");
    }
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
      
      <h1>Login</h1>
      {error && <p className="form-error">{error}</p>}
      <input
        type="text"
        placeholder="Username"
        className="form-input"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="form-input"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="button" onClick={handleLogin}>
        Login
      </button>
      <p>
        <Link to="/signup">Don't have an account? Sign Up</Link>
      </p>
      <p>
        <Link to="/forgot">Forgot Password?</Link> {/* Mock link */}
      </p>
    </div>
  );
}