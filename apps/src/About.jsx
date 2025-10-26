// src/components/About.js

import React from "react";
// 1. IMPORT: The 'owner' variable now holds the processed public path string
import owner from "/owner.jpeg";

// 2. FIX: Assign the 'owner' variable directly.
const ASTROLOGER_PHOTO_URL = owner;

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-content">
        {/* Updated the H2 to use the name you provided */}
        <h2>Meet Acharya DattaSai Guruji</h2>

        <div className="profile-image-container">
          <img
            // 3. USE: Use the ASTROLOGER_PHOTO_URL constant, which is now a clean string
            src={ASTROLOGER_PHOTO_URL}
            alt="Acharya DattaSaiGuruji - Expert Astrologer"
            className="astrologer-photo"
          />
        </div>

        <p className="about-intro">
          With over **15 years of experience** in Vedic Astrology, Vastu
          Shastra, and spiritual counseling, Acharya DattaSai Guruji has guided
          thousands of clients globally through life's most challenging phases.
          Our philosophy is rooted in providing **practical, ethical, and
          compassionate remedies** tailored to your unique birth chart.
        </p>

        <div className="expertise-list">
          <h3>Areas of Expertise:</h3>
          <ul>
            <li>✨ Planetary Transit Analysis & Future Forecasting</li>
            <li>❤️ Marital & Love Life Compatibility</li>
            <li>📈 Career and Financial Growth Solutions</li>
            <li>🏡 Vastu Corrections for Home & Office</li>
            <li>⚕️ Health and Wellness through Astro-Remedies</li>
            <li>🕉️ Black Magic and Negative Energy Removal</li>
          </ul>
        </div>

        <p className="about-callout">
          "My mission is to illuminate your path, offering not just predictions,
          but solutions for a happier and more balanced life."
        </p>

        <a href="#contact" className="cta-button">
          Start Your Journey to Clarity
        </a>
      </div>
    </section>
  );
}

export default About;
