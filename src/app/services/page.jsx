"use client";

import { useState } from "react";
import {
  FaTools,
  FaOilCan,
  FaCar,
  FaPaintBrush,
  FaPhone,
  FaUser,
} from "react-icons/fa";

export default function Services() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    car: "",
    service: "Engine Repair",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Booking Data:", form);
    alert("Appointment Booked Successfully 🚗");
  };

  return (
    <div className="servicesPage">
      {/* HERO */}
      <div className="servicesHero">
        <h1>Our Premium Services</h1>
        <p>Professional car care with trusted mechanics</p>
      </div>

    

      {/* FORM */}
      <div className="formBox">
        <h2>Book Your Appointment</h2>

        <form className="form" onSubmit={handleSubmit}>
          <div className="inputBox">
            <FaUser />
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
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
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="inputBox">
            <FaCar />
            <input
              type="text"
              name="car"
              placeholder="Car Model"
              value={form.car}
              onChange={handleChange}
              required
            />
          </div>

          <select
            name="service"
            value={form.service}
            onChange={handleChange}
          >
            <option>Engine Repair</option>
            <option>Oil Change</option>
            <option>Car Painting</option>
            <option>Full Service</option>
          </select>

          <button type="submit">Book Appointment</button>
        </form>
      </div>
    </div>
  );
}