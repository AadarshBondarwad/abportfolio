import React, { useState } from "react";

const Contacts = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contacts">
      <h2>Contact Me</h2>

      {/* 🔹 Social Media Icons */}
      <div className="social-links">
        <a
          href="https://www.instagram.com/ab_714k/?utm_source=qr&igsh=MTFvcWp2N2p4bmJ6aw%3D%3D#"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
        >
          <i className="fa-brands fa-instagram"></i>
        </a>

        <a
          href="https://www.facebook.com/share/1BzHCX5Zyc/"
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
        >
          <i className="fa-brands fa-facebook"></i>
        </a>

        <a
          href="mailto:aadarshbondarwad@gmail.com"
          aria-label="Email"
        >
          <i className="fa-solid fa-envelope"></i>
        </a>
      </div>

      {/* 🔹 Contact Form */}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Message"
        />

        <button type="submit">Send</button>
      </form>
    </section>
  );
};

export default Contacts;
