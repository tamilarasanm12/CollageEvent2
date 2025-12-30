import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateEvent = () => {
  const [event, setEvent] = useState({
    title: "",
    description: "",
    category: "",
    date: "",
    venue: "",
    organizer: "",
    image: null,
  });

  // Input change handler
  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });
  };

  // File upload handler
  const handleImageChange = (e) => {
    setEvent({ ...event, image: e.target.files[0] });
  };

  const navigate = useNavigate();

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", event.title);
    formData.append("description", event.description);
    formData.append("category", event.category);
    formData.append("date", event.date);
    formData.append("venue", event.venue);
    formData.append("organizer", event.organizer);

    // Only when image is selected
    if (event.image) {
      formData.append("image", event.image);
    }

    try {
      await axios.post(
        "http://localhost:9090/api/registrations/create-with-image",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      alert("Event created successfully!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Failed to create event.");
    }
  };

  // Styling
  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(to bottom right, #f0f4ff, #ffffff)",
      display: "flex",
      justifyContent: "center",
      padding: "30px 15px",
    },
    formWrapper: {
      backgroundColor: "#fff",
      padding: "35px",
      borderRadius: "20px",
      width: "100%",
      maxWidth: "600px",
      boxShadow: "0 12px 30px rgba(0, 0, 0, 0.1)",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },
    title: {
      fontSize: "30px",
      fontWeight: "700",
      color: "#2c3e50",
      textAlign: "center",
    },
    label: {
      fontWeight: "600",
      display: "block",
      color: "#555",
      marginBottom: "6px",
    },
    input: {
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "1px solid #ccc",
      fontSize: "16px",
    },
    textarea: {
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "1px solid #ccc",
      fontSize: "16px",
      resize: "vertical",
      minHeight: "100px",
      fontFamily: "inherit",
    },
    select: {
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "1px solid #ccc",
      fontSize: "16px",
    },
    button: {
      marginTop: "20px",
      padding: "14px",
      borderRadius: "10px",
      border: "none",
      backgroundColor: "#0066ff",
      color: "#fff",
      fontSize: "18px",
      fontWeight: "bold",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.formWrapper}>
        <h2 style={styles.title}>📅 Create Event</h2>

        <div>
          <label style={styles.label}>Title</label>
          <input
            type="text"
            name="title"
            value={event.title}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div>
          <label style={styles.label}>Organizer</label>
          <input
            type="text"
            name="organizer"
            value={event.organizer}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div>
          <label style={styles.label}>Date</label>
          <input
            type="date"
            name="date"
            value={event.date}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div>
          <label style={styles.label}>Venue</label>
          <input
            type="text"
            name="venue"
            value={event.venue}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <div>
          <label style={styles.label}>Category</label>
          <select
            name="category"
            value={event.category}
            onChange={handleChange}
            required
            style={styles.select}
          >
            <option value="">Select Category</option>
            <option value="Cultural">🎭 Cultural</option>
            <option value="Sports">⚽ Sports</option>
            <option value="Tech">💻 Tech</option>
            <option value="Academic">📚 Academic</option>
          </select>
        </div>

        <div>
          <label style={styles.label}>Description</label>
          <textarea
            name="description"
            value={event.description}
            onChange={handleChange}
            required
            style={styles.textarea}
          />
        </div>

        <div>
          <label style={styles.label}>Event Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleImageChange}
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>
          🚀 Launch Event
        </button>
      </form>
    </div>
  );
};

export default CreateEvent;

