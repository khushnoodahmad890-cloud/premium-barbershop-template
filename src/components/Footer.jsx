import React, { useState } from 'react';
import { Scissors, Send, Shield, Sparkles } from 'lucide-react';

export default function Footer({ onBookClick }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-[#070709] border-t border-luxury-border py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-luxury-border/60">
          
          {/* Logo & Vision Block */}
          <div className="flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-full border border-gold-400 flex items-center justify-center bg-luxury-bg transition-transform duration-500 group-hover:rotate-180">
                <Scissors className="w-4.5 h-4.5 text-gold-400" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base tracking-[0.2em] text-white font-extrabold leading-none">
                  AURELIUS
                </span>
                <span className="text-[9px] tracking-[0.35em] text-gold-400 uppercase font-sans font-medium">
                  GROOMING STUDIO
                </span>
              </div>
            </a>
            <p className="text-xs text-luxury-muted leading-relaxed font-sans mt-2">
              A refined approach to modern grooming, combining traditional barbering techniques with contemporary style and premium hospitality.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Quick Navigation
            </h4>
            <div className="flex flex-col gap-2.5 text-xs font-sans text-luxury-muted">
              <a href="#services" className="hover:text-gold-400 transition-colors uppercase tracking-widest font-medium">
                Services &amp; Prices
              </a>
              <a href="#team" className="hover:text-gold-400 transition-colors uppercase tracking-widest font-medium">
                Our Master Barbers
              </a>
              <a href="#gallery" className="hover:text-gold-400 transition-colors uppercase tracking-widest font-medium">
                Styles Gallery
              </a>
              <a href="#reviews" className="hover:text-gold-400 transition-colors uppercase tracking-widest font-medium">
                Verified Reviews
              </a>
            </div>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Concierge Desk
            </h4>
            <div className="flex flex-col gap-2 text-xs font-sans text-luxury-muted">
              <p>123 Main Street, Downtown</p>
              <p className="font-bold text-white mt-1">Direct Dial: +1 (000) 000-0000</p>
              <p className="mt-1">hello@example.com</p>
              <button
                onClick={onBookClick}
                className="text-left text-gold-400 font-bold uppercase tracking-widest mt-2 hover:text-white transition-colors"
              >
                Book An Appointment →
              </button>
              <div className="flex items-center gap-1.5 text-[10px] text-luxury-muted mt-2 uppercase tracking-widest font-sans font-semibold">
                <Shield className="w-3.5 h-3.5 text-gold-400" />
                <span>Licensed &amp; Insured Master Barbers</span>
              </div>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="flex flex-col gap-4 relative">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Join The Grooming Club
            </h4>
            <p className="text-xs text-luxury-muted leading-relaxed font-sans">
              Subscribe to receive style updates, grooming tips, and notifications regarding upcoming exclusive whiskey tastings.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex gap-2 mt-2">
              <input
                required
                type="email"
                placeholder="Gentleman's Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-luxury-card border border-luxury-border px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-400 placeholder-zinc-700 w-full rounded-none"
              />
              <button
                type="submit"
                className="bg-gold-500 hover:bg-gold-400 text-black px-4 py-2 flex items-center justify-center transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {subscribed && (
              <p className="text-[10px] text-gold-400 font-sans uppercase font-bold tracking-wider mt-1.5 animate-pulse">
                ✓ Joined! Watch your inbox.
              </p>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-zinc-500 font-sans">
          
          <div className="flex items-center gap-2">
            <span>&copy; {new Date().getFullYear()} Aurelius Grooming. All Rights Reserved.</span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="p-2.5 border border-luxury-border/60 hover:border-gold-400 text-luxury-muted hover:text-gold-400 transition-all rounded-full bg-luxury-card/30" aria-label="Instagram">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 2.191 4.919 5.404.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 5.271-4.919 5.404-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-2.199-4.919-5.404-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.21 1.664-5.271 4.919-5.404 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            <a href="#" className="p-2.5 border border-luxury-border/60 hover:border-gold-400 text-luxury-muted hover:text-gold-400 transition-all rounded-full bg-luxury-card/30" aria-label="Facebook">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-3.54V12h3.54V9.145c0-3.492 2.073-5.419 5.257-5.419 1.525 0 3.12.272 3.12.272v3.43h-1.758c-1.733 0-2.276 1.076-2.276 2.179V12h3.86l-.617 3.891h-3.243v6.987C18.343 21.128 22 16.991 22 12z"/>
              </svg>
            </a>
            <a href="#" className="p-2.5 border border-luxury-border/60 hover:border-gold-400 text-luxury-muted hover:text-gold-400 transition-all rounded-full bg-luxury-card/30" aria-label="Shop Website">
              <Scissors className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex items-center gap-1.5 font-bold uppercase tracking-widest text-[9px] text-gold-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>High-End Commercial Template</span>
          </div>

        </div>

      </div>
    </footer>
  );
}
