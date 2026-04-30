"use client";

import { useState } from "react";
import { FaUser, FaPhone, FaEnvelope, FaComment } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Message Sent Successfully 🚗");
  };

  return (
    <div
      className="contactPage"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80')",
      }}
    >
      <div className="contactOverlay">
        <div className="contactContainer">
          {/* LEFT INFO */}
          <div className="contactInfo">
            <h1>Contact Us</h1>
            <p>📞 0300-1234567</p>
            <p>📍 Ali’s Motor Workshop</p>
            <p>📧 support@alimotors.com</p>
            <p>
              We are available 24/7 for emergency car repair and roadside help.
            </p>
          </div>

          {/* FORM */}
          <form className="contactForm" onSubmit={handleSubmit}>
            <div className="inputBox">
              <FaUser />
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                onChange={handleChange}
                required
              />
            </div>

            <div className="inputBox">
              <FaPhone />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                onChange={handleChange}
                required
              />
            </div>

            <div className="inputBox">
              <FaEnvelope />
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                required
              />
            </div>

            <div className="inputBox">
              <FaComment />
              <textarea
                name="message"
                placeholder="Your Message"
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}