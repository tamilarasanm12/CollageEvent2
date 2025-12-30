import React, { useState, useEffect } from "react";
import axios from "axios";

const EventPage = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editEvent, setEditEvent] = useState(null);

  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registrationData, setRegistrationData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
  });

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = () => {
    axios
      .get("http://localhost:9090/api/registrations/all")
      .then((response) => setEvents(response.data))
      .catch((error) => console.error("Error fetching events:", error));
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this event?");
    if (!confirmDelete) return;

    axios
      .delete(`http://localhost:9090/api/registrations/delete/${id}`)
      .then(() => {
        alert("Event deleted successfully");
        loadEvents();
      })
      .catch((error) => {
        console.error("Delete error:", error);
        alert("Failed to delete event.");
      });
  };

  const handleEdit = (id) => {
    const selectedEvent = events.find((e) => e.id === id);
    setEditEvent({ ...selectedEvent });
    setEditModalOpen(true);
  };

  const handleUpdate = () => {
    axios
      .put(`http://localhost:9090/api/registrations/update/${editEvent.id}`, editEvent)
      .then(() => {
        alert("Event updated successfully");
        setEditModalOpen(false);
        loadEvents();
      })
      .catch((error) => {
        console.error("Update error:", error);
        alert("Failed to update event.");
      });
  };

  const filteredEvents = events.filter(
    (event) =>
      event.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || event.category === category)
  );

  const styles = {
    container: { padding: "20px", fontFamily: "Arial, sans-serif" },
    header: { fontSize: "28px", fontWeight: "bold", marginBottom: "20px", textAlign: "center" },
    controls: { display: "flex", gap: "10px", marginBottom: "20px", justifyContent: "center" },
    input: { padding: "10px", width: "200px", borderRadius: "5px", border: "1px solid #ccc" },
    select: { padding: "10px", borderRadius: "5px", border: "1px solid #ccc" },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
      gap: "20px",
    },
    card: {
      border: "1px solid #ddd",
      borderRadius: "10px",
      overflow: "hidden",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      cursor: "pointer",
    },
    content: { padding: "15px" },
    title: { fontSize: "20px", fontWeight: "bold", marginBottom: "5px" },
    description: { fontSize: "14px", color: "#555", marginBottom: "10px" },
    footer: { fontSize: "12px", color: "#888" },
    buttonGroup: { display: "flex", justifyContent: "space-between", marginTop: "10px" },
    editButton: {
      backgroundColor: "#4caf50",
      color: "white",
      border: "none",
      padding: "5px 10px",
      borderRadius: "5px",
      cursor: "pointer",
    },
    deleteButton: {
      backgroundColor: "#f44336",
      color: "white",
      border: "none",
      padding: "5px 10px",
      borderRadius: "5px",
      cursor: "pointer",
    },
    modalOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    modalContent: {
      backgroundColor: "#fff",
      padding: "20px",
      borderRadius: "10px",
      width: "400px",
    },
    modalInput: {
      width: "94%",
      padding: "10px",
      marginBottom: "10px",
      border: "1px solid #ccc",
      borderRadius: "5px",
    },
    modalButton: {
      padding: "10px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>🎉 Upcoming College Events</div>

      <div style={styles.controls}>
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.select}
        >
          <option value="">All Categories</option>
          <option value="Tech">Tech</option>
          <option value="Cultural">Cultural</option>
          <option value="Sports">Sports</option>
          <option value="Academic">Academic</option>
        </select>
      </div>

      <div style={styles.grid}>
        {filteredEvents.length === 0 ? (
          <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>No events found.</p>
        ) : (
          filteredEvents.map((event) => (
            <div
              key={event.id}
              style={styles.card}
              onClick={() => {
                setSelectedEvent(event);
                setRegisterModalOpen(true);
                setRegistrationData({ name: "", email: "", phone: "", college: "" }); // Reset form
              }}
            >
              {event.image && (
                <img
                  src={`http://localhost:9090/api/events/uploads/${event.image}`}
                  alt="Event"
                  style={{ width: "100%", height: "150px", objectFit: "cover" }}
                />
              )}

              <div style={styles.content}>
                <div style={styles.title}>{event.title}</div>
                <div style={styles.description}>{event.description}</div>
                <div style={styles.footer}>
                  📍 {event.venue} | 📅 {new Date(event.date).toLocaleDateString()} | 🏷 {event.category}
                </div>
                <div style={styles.buttonGroup}>
                  <button
                    style={styles.editButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit(event.id);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    style={styles.deleteButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(event.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Edit Modal */}
      {editModalOpen && editEvent && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>Edit Event</h3>
            <input
              type="text"
              placeholder="Title"
              value={editEvent.title}
              onChange={(e) => setEditEvent({ ...editEvent, title: e.target.value })}
              style={styles.modalInput}
            />
            <textarea
              placeholder="Description"
              value={editEvent.description}
              onChange={(e) => setEditEvent({ ...editEvent, description: e.target.value })}
              style={styles.modalInput}
            />
            <input
              type="text"
              placeholder="Venue"
              value={editEvent.venue}
              onChange={(e) => setEditEvent({ ...editEvent, venue: e.target.value })}
              style={styles.modalInput}
            />
            <input
              type="text"
              placeholder="Organizer"
              value={editEvent.organizer}
              onChange={(e) => setEditEvent({ ...editEvent, organizer: e.target.value })}
              style={styles.modalInput}
            />
            <input
              type="date"
              value={editEvent.date}
              onChange={(e) => setEditEvent({ ...editEvent, date: e.target.value })}
              style={styles.modalInput}
            />
            <select
              value={editEvent.category}
              onChange={(e) => setEditEvent({ ...editEvent, category: e.target.value })}
              style={styles.modalInput}
            >
              <option value="">Select Category</option>
              <option value="Tech">Tech</option>
              <option value="Cultural">Cultural</option>
              <option value="Sports">Sports</option>
              <option value="Academic">Academic</option>
            </select>

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button
                style={{ ...styles.modalButton, backgroundColor: "#4caf50", color: "white" }}
                onClick={handleUpdate}
              >
                Update
              </button>
              <button
                style={{ ...styles.modalButton, backgroundColor: "#f44336", color: "white" }}
                onClick={() => setEditModalOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {registerModalOpen && selectedEvent && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3>Register for {selectedEvent.title}</h3>
            <input
              type="text"
              placeholder="Name"
              value={registrationData.name}
              onChange={(e) => setRegistrationData({ ...registrationData, name: e.target.value })}
              style={styles.modalInput}
            />
            <input
              type="email"
              placeholder="Email"
              value={registrationData.email}
              onChange={(e) => setRegistrationData({ ...registrationData, email: e.target.value })}
              style={styles.modalInput}
            />
            <input
              type="text"
              placeholder="Phone"
              value={registrationData.phone}
              onChange={(e) => setRegistrationData({ ...registrationData, phone: e.target.value })}
              style={styles.modalInput}
            />
            <input
              type="text"
              placeholder="College"
              value={registrationData.college}
              onChange={(e) => setRegistrationData({ ...registrationData, college: e.target.value })}
              style={styles.modalInput}
            />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button
                style={{ ...styles.modalButton, backgroundColor: "#4caf50", color: "white" }}
                onClick={() => {
                  axios
                    .post(`http://localhost:9090/api/registrations/${selectedEvent.id}`, registrationData)
                    .then(() => {
                      alert("Registered successfully! A confirmation email has been sent.");
                      setRegisterModalOpen(false);
                      setRegistrationData({ name: "", email: "", phone: "", college: "" });
                    })
                    .catch((error) => {
                      console.error("Registration error:", error);
                      alert("Registration failed.");
                    });
                }}
              >
                Submit
              </button>
              <button
                style={{ ...styles.modalButton, backgroundColor: "#f44336", color: "white" }}
                onClick={() => setRegisterModalOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventPage;
