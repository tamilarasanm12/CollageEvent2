import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const RegistrationForm = () => {
  const [eventId, setEventId] = useState(
    localStorage.getItem("eventId") || ""
  );

  const navigate = useNavigate();

  useEffect(() => {
    console.log("Event ID:", eventId);
  }, [eventId]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(`http://localhost:9090/api/registrations/` + eventId, form)
      .then((response) => {
        console.log(response);
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const styles = {
    container: {
      padding: "30px",
      maxWidth: "500px",
      margin: "40px auto",
      border: "1px solid #ccc",
      borderRadius: "10px",
      fontFamily: "Arial, sans-serif",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    },
    heading: {
      textAlign: "center",
      fontSize: "24px",
      marginBottom: "20px",
    },
    label: {
      display: "block",
      marginBottom: "5px",
      fontWeight: "bold",
    },
    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "18px",
      borderRadius: "8px",
      border: "1.8px solid #b5b5b5",
      fontSize: "15px",
      outline: "none",
      boxSizing: "border-box",
      transition: "0.3s",
    },
    button: {
      width: "50%",
      padding: "12px",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "16px",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Register for Event</h2>
      <form onSubmit={handleSubmit}>
        
        <label style={styles.label}>Full Name:</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <label style={styles.label}>Email Address:</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <label style={styles.label}>Phone Number:</label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <label style={styles.label}>College Name:</label>
        <input
          type="text"
          name="college"
          value={form.college}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Submit Registration
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
