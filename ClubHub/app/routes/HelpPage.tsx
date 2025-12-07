// src/pages/HelpPage.tsx
import Footer from "./footer"; 

export default function HelpPage() {
  const supportPerson = {
    name: "Olaf Machul",
    role: "Is the IT team",
    email: "olaf@clubhub.edu",
    phone: "(555) 123-4567",
    linkedin: "https://www.linkedin.com/in/olaf-machul/?originalSubdomain=cy",
    bio: "5+ years experience in student support systems. Specializes in helping students navigate campus resources and technical issues."
  };

  return (
    <>
      {/* ==================== MAIN CONTENT ==================== */}
      <div
        className="page-container"
        style={{
          paddingTop: "120px",
          maxWidth: "800px",
          margin: "0 auto",
          padding: "2rem",
          minHeight: "calc(100vh - 300px)",
        }}
      >
        <h1 style={{ color: "#840132", marginBottom: "2rem" }}>Need Help?</h1>

        <div style={{ marginBottom: "3rem" }}>
          <h3 style={{ color: "#840132", marginBottom: "1rem" }}>Contact Support</h3>
          <p style={{ fontWeight: "bold", marginBottom: "0.5rem" }}>Email: support@clubhub.edu</p>
          <p style={{ fontWeight: "bold" }}>Phone: (555) 123-4567</p>
        </div>

        <h3 style={{ color: "#840132", marginBottom: "1.5rem" }}>Your Support Contact</h3>

        <div
          style={{
            background: "white",
            border: "2px solid #FFCCCC",
            borderRadius: "12px",
            padding: "1.5rem",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 12px rgba(132, 1, 50, 0.1)"
          }}
          onClick={() => window.open(supportPerson.linkedin, '_blank')}
          onMouseEnter={e => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(132, 1, 50, 0.2)";
            e.currentTarget.style.borderColor = "#840132";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(132, 1, 50, 0.1)";
            e.currentTarget.style.borderColor = "#FFCCCC";
          }}
        >
          {/* ... all your existing card content ... */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1rem" }}>
            <div style={{
              width: "70px", height: "70px", background: "#FFF0F0", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1.8rem", fontWeight: "bold", color: "#840132", border: "3px solid #FFCCCC"
            }}>
              {supportPerson.name.charAt(0)}
            </div>
            <div>
              <h4 style={{ margin: "0 0 0.25rem 0", color: "#333" }}>{supportPerson.name}</h4>
              <p style={{ margin: 0, color: "#840132", fontWeight: "600" }}>{supportPerson.role}</p>
            </div>
          </div>
          <p style={{ marginBottom: "1rem", color: "#666", lineHeight: "1.5" }}>{supportPerson.bio}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ fontWeight: "600", color: "#333", minWidth: "60px" }}>Email:</span>
              <span style={{ color: "#666" }}>{supportPerson.email}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ fontWeight: "600", color: "#333", minWidth: "60px" }}>Phone:</span>
              <span style={{ color: "#666" }}>{supportPerson.phone}</span>
            </div>
          </div>
          <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid #FFCCCC", textAlign: "center" }}>
            <span style={{ color: "#0077B5", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#0077B5">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              Click to view LinkedIn profile
            </span>
          </div>
        </div>
      </div>

      {/* ==================== FOOTER ==================== */}
      <Footer />
    </>
  );
}