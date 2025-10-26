// src/App.js

import React from "react";
// Import all necessary components
import Header from "./Header";
import HeroSection from "./HeroSection";
import Services from "./Services";
import About from "./About"; // <-- ADDED MISSING IMPORT
import Testimonials from "./Testimonials";
import ConsultForm from "./ConsultForm";
import Footer from "./Footer";
import ContactButtons from "./ContactButtons";
import "./App.css"; // Import the main CSS file

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <HeroSection />
        <Services />

        {/* CORRECTED: The About component is now included here */}
        <About />

        <Testimonials />
        <ConsultForm />
      </main>
      <Footer />

      {/* The ContactButtons component should typically be placed outside <main> and <footer>
          to ensure it correctly uses the 'position: fixed' CSS property to float. */}
      <ContactButtons />
    </div>
  );
}

export default App;
