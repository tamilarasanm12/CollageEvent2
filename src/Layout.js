import React from "react";
import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      backgroundColor: "#003366",
      color: "white",
    },
    navLinks: {
      display: "flex",
      gap: "20px",
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontWeight: "500",
      fontSize: "16px",
    },
  };

  return (
    <>
      <nav style={styles.navbar}>
        <div style={{ fontWeight: "bold", fontSize: "20px" }}>College Events</div>
        <div style={styles.navLinks}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/Login" style={styles.link}>Login</Link>
          {/* <Link to="/events" style={styles.link}>Events</Link> */}
          <Link to="/create" style={styles.link}>Create Event</Link>
          {/* <Link to="/Registration" style={styles.link}>Registration</Link> */}
           
        </div>
      </nav>
      <Outlet />
    </>
  );
};

export default Layout;
