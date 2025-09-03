import React, { useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import TrakingSection from "./components/TrackingSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

// Главный компонент приложения
const App: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="bg-gray-900 text-gray-100 antialiased font-sans">
      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      <main>
        <HeroSection />
        <ServicesSection />
        <TrakingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
