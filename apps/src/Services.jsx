// src/components/Services.js

import React from "react";

const serviceData = [
  {
    title: "Love & Relationship",
    icon: "❤️",
    description:
      "Solutions for marital discord, love problems, and compatibility issues.",
  },
  {
    title: "Depression Counselling",
    icon: "🧘",
    description:
      "Astrological remedies combined with counseling for mental and emotional wellness.",
  },
  {
    title: "Health Problems",
    icon: "⚕️",
    description:
      "Identifying planetary influences on health and recommending traditional remedies.",
  },
  {
    title: "Vastu Shastra",
    icon: "🏡",
    description:
      "Guidance on property and home layout to bring peace and prosperity.",
  },
  {
    title: "Business Problems",
    icon: "📈",
    description:
      "Astrological advice for financial growth, career decisions, and business ventures.",
  },
  {
    title: "Black Magic Remedies",
    icon: "✨",
    description:
      "Protection and counter-measures against negative energies and black magic.",
  },
  {
    title: "Matrimonial Problems",
    icon: "💍",
    description:
      "Match-making, finding a suitable partner, and resolving delays in marriage.",
  },
  {
    title: "Family Problems",
    icon: "👨‍👩‍👧‍👦",
    description: "Restoring harmony and communication within the family unit.",
  },
];

function Services() {
  return (
    <section id="services" className="services-section">
      <h2>Our Specialized Astrological Services</h2>
      <div className="services-grid">
        {serviceData.map((service, index) => (
          <div key={index} className="service-card">
            {/* Replace the emoji with a theme-specific spiritual icon image (e.g., icon-love.png) */}
            <div className="service-icon">
              {service.icon}
              {/* <img src="path/to/icon-placeholder.png" alt={service.title} /> */}
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
