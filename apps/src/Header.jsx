// src/components/Header.js

import React, { useState } from "react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">
        <a href="/">Om Sree Durga Devi Astrology</a>
      </div>

      {/* Mobile Menu Button */}
      <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>

      {/* Navigation Links (Responsive) */}
      <nav className={`nav ${isOpen ? "is-open" : ""}`}>
        <ul>
          <li>
            <a href="#services" onClick={() => setIsOpen(false)}>
              Services
            </a>
          </li>
          <li>
            <a href="#about" onClick={() => setIsOpen(false)}>
              About
            </a>
          </li>
          <li>
            <a href="#testimonials" onClick={() => setIsOpen(false)}>
              Testimonials
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setIsOpen(false)}>
              Book Consultation
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
