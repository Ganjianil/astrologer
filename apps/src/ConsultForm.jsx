// src/components/ConsultForm.js

import React, { useState } from "react";

function ConsultForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your inquiry! We will contact you shortly.");
    // In a real app, you would send formData to a backend API here.
    console.log("Form Submitted:", formData);
    setFormData({ name: "", email: "", service: "", message: "" }); // Clear form
  };

  return (
    <section id="contact" className="consult-form-section">
      <h2>Book Your Personalized Consultation</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="service">I need help with:</label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
          >
            <option value="">-- Select a Service --</option>
            <option value="Love & Relationship">Love & Relationship</option>
            <option value="Depression Counselling">
              Depression Counselling
            </option>
            <option value="Health Problems">Health Problems</option>
            <option value="Vastu Shastra">Vastu Shastra</option>
            <option value="Business Problems">Business Problems</option>
            <option value="Black Magic Remedies">Black Magic Remedies</option>
            <option value="Matrimonial Problems">Matrimonial Problems</option>
            <option value="Family Problems">Family Problems</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="message">Your Concern (Briefly)</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <button type="submit" className="cta-button submit-button">
          Submit & Get Consultation
        </button>
      </form>
    </section>
  );
}

export default ConsultForm;
