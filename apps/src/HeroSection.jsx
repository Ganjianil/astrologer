// src/components/HeroSection.js

import React from "react";
// 1. IMPORT: The 'hero' variable now holds the correct public path string
import hero from "/hero.jpeg";

// 2. SIMPLIFY: Remove the unnecessary constant definition and object wrapper.
// The imported 'hero' variable IS the background URL.

function HeroSection() {
  return (
    <section
      className="hero-section"
      // 3. FIX: Use the 'hero' variable directly inside the template literal.
      // This correctly passes the processed image path as a string to the CSS background-image property.
      style={{ backgroundImage: `url("${hero}")` }}
    >
      <div className="hero-content">
        <h1>Your Guiding Light in Life's Journey</h1>
        <p>
          Expert Astrological Counselling for Love, Depression, Health, and
          Business Challenges.
        </p>
        <a href="#contact" className="cta-button">
          Book a Personal Reading Today
        </a>
      </div>
    </section>
  );
}

export default HeroSection;
