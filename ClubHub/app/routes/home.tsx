
import { Link } from "react-router";

export default function Welcome() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to ClubHub</h1>

      <div style={styles.buttonContainer}>
        <Link to="/login" style={{ ...styles.button, ...styles.loginButton }}>
          Login
        </Link>

        <Link to="/signup" style={{ ...styles.button, ...styles.signupButton }}>
          Sign Up
        </Link>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    background: "#f7f7f7",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "30px",
    color: "#333",
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "200px",
  },
  button: {
    textAlign: "center",
    padding: "12px",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "1.1rem",
    fontWeight: 600,
    cursor: "pointer",
  },
  loginButton: {
    backgroundColor: "#007bff",
    color: "white",
  },
  signupButton: {
    backgroundColor: "#28a745",
    color: "white",
  },
};
