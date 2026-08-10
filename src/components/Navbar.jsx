import React, { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';

export default function Navbar({ onBookClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Our Team', href: '#team' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-luxury-bg/90 backdrop-blur-md border-b border-luxury-border py-4 shadow-lg'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full border border-gold-400 flex items-center justify-center bg-luxury-bg transition-transform duration-500 group-hover:rotate-180">
              <Scissors className="w-5 h-5 text-gold-400 group-hover:text-gold-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-[0.25em] text-white font-bold leading-none">
                AURELIUS
              </span>
              <span className="text-[10px] tracking-[0.4em] text-gold-400 uppercase font-sans font-medium">
                GROOMING STUDIO
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-sans tracking-widest text-luxury-muted hover:text-gold-400 transition-colors uppercase font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Book Now Button */}
          <div className="hidden md:block">
            <button
              onClick={onBookClick}
              className="px-6 py-2.5 rounded-none border border-gold-400 bg-transparent text-gold-400 hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300 font-sans tracking-widest uppercase text-xs font-bold shadow-md hover:shadow-gold-500/10"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-luxury-text hover:text-gold-400 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-80 bg-luxury-card border-l border-luxury-border shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center justify-between pb-6 border-b border-luxury-border">
            <span className="font-serif text-lg tracking-[0.15em] text-white font-bold">
              AURELIUS &amp; CO.
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1 text-luxury-muted hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col gap-6 py-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base tracking-widest text-luxury-muted hover:text-gold-400 transition-colors uppercase font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="mt-auto pt-6 border-t border-luxury-border">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full text-center py-3 bg-gold-500 text-black hover:bg-gold-400 transition-all font-sans tracking-widest uppercase text-xs font-bold"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
