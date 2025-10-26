// src/components/Footer.js

import React from "react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-tagline">
          Seek Clarity. Find Peace. Discover Your Destiny.
        </p>

        <div className="footer-links">
          <a href="#services">Services</a> |<a href="#about">About</a> |
          <a href="mailto:info@astrodivine.com">Email Us</a> |
          <a href="tel:+919533774441">Call: +91 9533774441</a>
        </div>

        <div className="social-links">
          {/* Use actual icons like FontAwesome in a real app */}
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook
          </a>{" "}
          |
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>{" "}
          |
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Twitter/X
          </a>
        </div>

        <p className="footer-copyright">
          &copy; {currentYear} Astrologer. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
