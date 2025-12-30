import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const styles = {
    hero: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "60px 40px",
      background: "linear-gradient(to right, #eef2f3, #ffffff)",
      minHeight: "calc(100vh - 80px)",
      animation: "fadeIn 1.3s ease-in-out",
    },
    heroText: {
      maxWidth: "50%",
    },
    heading: {
      fontSize: "40px",
      fontWeight: "bold",
      marginBottom: "20px",
      color: "#002b5c",
      textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
    },
    subText: {
      fontSize: "19px",
      lineHeight: "1.7",
      color: "#444",
    },
    heroImage: {
      maxWidth: "45%",
      height: "auto",
      borderRadius: "12px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
      transition: "0.4s ease-in-out",
    },
    heroImageHover: {
      transform: "scale(1.03)",
    },
    button: {
      marginTop: "30px",
      padding: "14px 26px",
      backgroundColor: "#0066cc",
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontSize: "17px",
      cursor: "pointer",
      transition: "0.3s ease",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    },
    footer: {
      backgroundColor: "#002b5c",
      color: "white",
      padding: "20px",
      textAlign: "center",
      fontSize: "15px",
      marginTop: "20px",
    },
  };

  return (
    <div>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroText}>
          <h1 style={styles.heading}>Welcome to College Event Management</h1>

          <p style={styles.subText}>
            Easily manage cultural, technical, academic and sports events at your campus.
            From creation to participation, streamline your event workflow with our system.
          </p>

          <button
            style={styles.button}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#004a99";
              e.target.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#0066cc";
              e.target.style.transform = "translateY(0)";
            }}
            onClick={() => navigate("/login")}
          >
            Explore Events
          </button>
        </div>

        <img
          src="https://img.freepik.com/free-vector/top-view-meeting-illustration_1284-21863.jpg?q=80&semt=ais_hybrid&w=740"
          alt="College Event"
          style={styles.heroImage}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.03)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        />
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        © 2025 College Event Management System. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;
