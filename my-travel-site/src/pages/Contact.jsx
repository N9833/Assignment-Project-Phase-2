import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((old) => ({ ...old, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("Sending...");

    try {
      // Example backend API call (replace with your own backend)
      const res = await fetch("https://example.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        throw new Error("Network error");
      }

      setStatus("Message sent successfully!");
      setFormData({ fullName: "", email: "", message: "" });
    } catch (err) {
      setStatus("Error sending message. Please try again.");
    }
  }

  return (
    <section>
      <h2>Contact Us</h2>
      <p>
        If you have any questions about our trips or services, please send us a
        message.
      </p>

      <form onSubmit={handleSubmit} className="form">
        <label className="label">
          Full Name
          <input
            className="input"
            type="text"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
          />
        </label>

        <label className="label">
          Email
          <input
            className="input"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
          />
        </label>

        <label className="label">
          Message
          <textarea
            className="input"
            name="message"
            rows="4"
            required
            value={formData.message}
            onChange={handleChange}
          />
        </label>

        <button className="btn" type="submit">
          Send Message
        </button>
      </form>

      {status && <p className="status">{status}</p>}
    </section>
  );
}

export default Contact;
