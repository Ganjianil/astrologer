// src/components/ContactButtons.js

import React from "react";

function ContactButtons() {
  // Replace with the astrologer's actual phone number
  const PHONE_NUMBER = "+919533774441";
  // Replace with the astrologer's actual WhatsApp number
  const WHATSAPP_NUMBER = "919533774441";
  // Pre-filled message for WhatsApp
  const WHATSAPP_MESSAGE =
    "Hello Acharya, I saw your website and would like to book a consultation for a personal problem.";

  // URL format for direct call
  const callLink = `tel:${PHONE_NUMBER}`;

  // URL format for WhatsApp chat (using the Web/App link)
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <div className="floating-contact-buttons">
      {/* WhatsApp Button (Floating on the right) */}
      <a
        href={whatsappLink}
        className="whatsapp-button"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        {/* Use a simple phone icon or emoji */}
        <i className="fa fa-whatsapp"></i> 💬 WhatsApp
      </a>

      {/* Call Button (Floating on the left) */}
      <a
        href={callLink}
        className="call-button"
        aria-label="Call the Astrologer"
      >
        {/* Use a simple call icon or emoji */}
        <i className="fa fa-phone"></i> 📞 Call Now
      </a>
    </div>
  );
}

export default ContactButtons;
