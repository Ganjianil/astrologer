// src/components/Testimonials.js

import React from "react";

const clientTestimonials = [
  {
    name: "Priya S.",
    service: "Love & Relationship",
    quote:
      "The counseling brought me and my husband back together. The remedies were simple yet incredibly effective. Highly recommend for marital issues. 🙏",
  },
  {
    name: "Rohit V.",
    service: "Business Problems",
    quote:
      "After facing continuous losses, I consulted for business Vastu. The changes suggested immediately improved the energy and revenue flow. Truly grateful!",
  },
  {
    name: "Aisha M.",
    service: "Health Problems",
    quote:
      "I was struggling with chronic low energy and depression. The astrological guidance and gemstone recommendation made a tangible difference in my well-being.",
  },
  {
    name: "Gaurav K.",
    service: "Vastu Shastra",
    quote:
      "The Vastu guidance for my new home was spot-on. The house now feels peaceful and positive. The consultation was very professional.",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-section">
      <h2>What Our Clients Say</h2>
      <div className="testimonials-container">
        {clientTestimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-card">
            <p className="quote">"{testimonial.quote}"</p>
            <p className="client-name">**{testimonial.name}**</p>
            <p className="service-type">
              Consulted for: *{testimonial.service}*
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
