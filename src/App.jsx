import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Team from './components/Team';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingWizard from './components/BookingWizard';


export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preSelectedService, setPreSelectedService] = useState(null);
  const [preSelectedBarber, setPreSelectedBarber] = useState(null);
  

  // CTA triggers
  const handleOpenBookingGeneral = () => {
    setPreSelectedService(null);
    setPreSelectedBarber(null);
    setIsBookingOpen(true);
  };

  const handleOpenBookingForService = (service) => {
    setPreSelectedService(service);
    setPreSelectedBarber(null);
    setIsBookingOpen(true);
  };

  const handleOpenBookingForBarber = (barber) => {
    setPreSelectedBarber(barber);
    setPreSelectedService(null);
    setIsBookingOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-luxury-bg text-luxury-text selection:bg-gold-500 selection:text-black">
      
 

      {/* Main Elements */}
      <Navbar onBookClick={handleOpenBookingGeneral} />
      
      <Hero onBookClick={handleOpenBookingGeneral} />
      
      <Services onSelectService={handleOpenBookingForService} />
      
      <Team onSelectBarber={handleOpenBookingForBarber} />
      
      <Gallery />
      
      <Reviews />
      
      <Contact />
      
      <Footer onBookClick={handleOpenBookingGeneral} />

      {/* Interactive Booking Wizard Overlay Modal */}
      <BookingWizard
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialService={preSelectedService}
        initialBarber={preSelectedBarber}
      />

    </div>
  );
}
