import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:5000/api/contacts"; // Your backend API

  // Fetch all contacts when app loads
  const fetchContacts = async () => {
    try {
      const res = await axios.get(API_URL);
      setContacts(res.data);
    } catch (err) {
      console.error("Error fetching contacts:", err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) {
      alert("Please fill in all required fields (Name, Phone, Email).");
      return;
    }

    setLoading(true);
    try {
      await axios.post(API_URL, form);
      setForm({ name: "", phone: "", email: "", notes: "" });
      fetchContacts(); // Refresh list after adding contact
    } catch (err) {
      console.error("Error adding contact:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1>📇 Contact Manager</h1>

      {/* Add Contact Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          name="notes"
          placeholder="Notes (optional)"
          value={form.notes}
          onChange={handleChange}
          style={styles.input}
        />
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Saving..." : "Add Contact"}
        </button>
      </form>

      {/* Display Contacts */}
      <h2>Saved Contacts</h2>
      <div style={styles.list}>
        {contacts.length === 0 ? (
          <p>No contacts found.</p>
        ) : (
          contacts.map((c) => (
            <div key={c._id} style={styles.card}>
              <strong>{c.name}</strong>
              <p>📞 {c.phone}</p>
              <p>✉️ {c.email}</p>
              {c.notes && <p>📝 {c.notes}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Inline styling for simplicity
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    padding: "20px",
  },
  form: {
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    margin: "5px",
    width: "250px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#007BFF",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#f2f2f2",
    padding: "10px",
    margin: "5px",
    borderRadius: "8px",
    width: "300px",
    textAlign: "left",
  },
};

export default App;
