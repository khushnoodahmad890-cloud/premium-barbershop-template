import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck, HelpCircle, ChevronDown, Check } from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormDetails] = useState({ name: '', email: '', message: '' });
  const [faqOpen, setFaqOpen] = useState({});

  const faqs = [
    {
      q: 'Do I need an appointment or do you accept walk-ins?',
      a: 'We highly recommend booking an appointment online in advance to secure your preferred barber and avoid wait times. However, we do accept walk-ins based on daily availability, with a comfortable lounge where you can wait.'
    },
    {
      q: 'What is your cancellation policy?',
      a: 'We understand plans change. You can cancel or reschedule your appointment free of charge up to 4 hours before your session. No-shows or late cancellations within 4 hours may be subject to a 50% reservation fee.'
    },
    {
      q: 'Which products do you use for shaving and hair?',
      a: 'We utilize exclusively organic, premium apothecary supplies including Reuzel, Suavecito, Layrite, and bespoke beard balms crafted with tea tree oil, sandalwood, and natural cedar wood oils.'
    }
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setFormDetails({ name: '', email: '', message: '' });
    setTimeout(() => {
      setFormSubmitted(false);
    }, 4000);
  };

  const toggleFaq = (idx) => {
    setFaqOpen((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Automated Open/Closed status calculator!
  const getShopStatus = () => {
    // Current date is 2026-08-08 (August 8, 2026) which is a Saturday.
    // In our mock data, Saturday hours are: 09:00 AM - 06:00 PM
    const now = new Date(); // Gets current browser/sandbox time
    const day = now.getDay(); // 0 is Sun, 1 is Mon, ..., 6 is Sat
    const hour = now.getHours();

    let openHour = 9;
    let closeHour = 20; // Default Mon-Fri: 8:00 PM

    if (day === 6) {
      // Saturday
      closeHour = 18; // 6:00 PM
    } else if (day === 0) {
      // Sunday
      openHour = 10;
      closeHour = 16; // 4:00 PM
    }

    if (hour >= openHour && hour < closeHour) {
      return { status: 'OPEN NOW', color: 'bg-emerald-500', text: `We are open until ${closeHour > 12 ? closeHour - 12 + ' PM' : closeHour + ' AM'}. Come on in!` };
    } else {
      return { status: 'CLOSED NOW', color: 'bg-rose-500', text: `We open at ${openHour === 10 ? '10:00 AM' : '09:00 AM'} tomorrow. Book online anytime!` };
    }
  };

  const shopStatus = getShopStatus();

  return (
    <section id="contact" className="py-24 bg-luxury-bg border-t border-luxury-border relative">
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold-900/5 rounded-full blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs text-gold-400 font-sans tracking-[0.3em] uppercase font-bold">
            Establishment Details
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mt-3 font-semibold">
            Contact &amp; Hours
          </h2>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Info & Opening Hours (Left Side) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Live Status Board */}
            <div className="bg-luxury-card border border-luxury-border p-6 flex items-start gap-4">
              <div className={`w-3 h-3 rounded-full mt-1.5 shrink-0 ${shopStatus.color} animate-pulse`} />
              <div>
                <h4 className="font-sans font-bold text-xs tracking-widest text-white uppercase">
                  CURRENT SHOP STATUS: <span className="text-gold-400 font-extrabold">{shopStatus.status}</span>
                </h4>
                <p className="text-xs text-luxury-muted mt-1 leading-relaxed">
                  {shopStatus.text}
                </p>
              </div>
            </div>

            {/* Hours and Details */}
            <div className="bg-luxury-card border border-luxury-border/60 p-8">
              <h3 className="font-serif text-2xl font-bold text-white mb-6">
                Our Location &amp; Hours
              </h3>
              
              <div className="flex flex-col gap-6">
                
                {/* Address */}
                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-zinc-500 font-sans uppercase tracking-widest block font-bold">
                      THE PARLOUR ADDRESS
                    </span>
                    <p className="text-sm text-white mt-1 leading-relaxed font-sans">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Hours list */}
                <div className="flex gap-4">
                  <Clock className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div className="w-full">
                    <span className="text-[10px] text-zinc-500 font-sans uppercase tracking-widest block font-bold mb-2">
                      OPERATING HOURS
                    </span>
                    <div className="flex flex-col gap-2">
                      {CONTACT_INFO.workingHours.map((schedule) => (
                        <div key={schedule.day} className="flex justify-between text-xs font-sans border-b border-luxury-border/40 pb-1">
                          <span className="text-luxury-muted">{schedule.day}</span>
                          <span className="text-white font-bold">{schedule.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Direct Contacts */}
                <div className="flex gap-4 border-t border-luxury-border/60 pt-6 mt-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Phone className="w-4 h-4 text-gold-400" />
                    <a href={`tel:${CONTACT_INFO.phone}`} className="text-white hover:text-gold-400 transition-colors font-bold font-sans">
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                  <span className="text-zinc-700">•</span>
                  <div className="flex items-center gap-2 text-xs">
                    <Mail className="w-4 h-4 text-gold-400" />
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-white hover:text-gold-400 transition-colors font-sans font-bold">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Premium styled visual Map Placeholder */}
            <div className="relative aspect-video w-full bg-luxury-card border border-luxury-border flex flex-col items-center justify-center p-6 text-center overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(#1f2026_1px,transparent_1px)] [background-size:12px_16px] opacity-40" />
              {/* Fake road layout in CSS */}
              <div className="absolute top-1/3 left-0 w-full h-[2px] bg-zinc-800" />
              <div className="absolute left-1/2 top-0 w-[2px] h-full bg-zinc-800" />
              <div className="absolute w-12 h-12 rounded-full bg-gold-950/40 border border-gold-500/50 flex items-center justify-center text-gold-400 animate-bounce shadow-xl shadow-gold-500/10">
                <MapPin className="w-6 h-6 fill-gold-500/10" />
              </div>
              
              <div className="relative z-10 mt-16 bg-black/90 px-4 py-2 border border-luxury-border">
                <span className="text-[10px] text-gold-400 uppercase font-sans tracking-widest font-black">
                  Interactive Luxury Map
                </span>
                <p className="text-[9px] text-zinc-500 uppercase mt-0.5 font-bold">
                  Valet parking complimentary for clients
                </p>
              </div>
            </div>

          </div>

          {/* Column 2: FAQs & Send Message Form (Right Side) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* FAQs */}
            <div className="bg-luxury-card border border-luxury-border/60 p-8">
              <h3 className="font-serif text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-gold-400 stroke-[1.5]" />
                Frequently Asked Questions
              </h3>

              <div className="flex flex-col gap-4">
                {faqs.map((faq, index) => {
                  const isOpen = faqOpen[index];
                  return (
                    <div key={index} className="border border-luxury-border bg-luxury-bg/30">
                      <button
                        onClick={() => toggleFaq(index)}
                        className="w-full flex items-center justify-between p-4 text-left focus:outline-none"
                      >
                        <span className="font-serif text-base font-bold text-white hover:text-gold-300 transition-colors">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-gold-400 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <p className="px-4 pb-4 text-sm text-luxury-muted leading-relaxed font-sans font-light">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="bg-luxury-card border border-luxury-border p-8 relative">
              <h3 className="font-serif text-2xl font-bold text-white mb-2">
                Inquire &amp; Feedback
              </h3>
              <p className="text-xs text-luxury-muted mb-6">
                Looking to host a private wedding grooming party or have business questions? Send us a quick letter.
              </p>
              <div className="flex items-center gap-1.5 text-[10px] text-luxury-muted uppercase tracking-widest font-sans font-semibold mb-6 -mt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>Your details are kept private and never shared</span>
              </div>

              <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormDetails({ ...formData, name: e.target.value })}
                    className="bg-luxury-bg border border-luxury-border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 placeholder-zinc-600"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Your Email Address"
                    value={formData.email}
                    onChange={(e) => setFormDetails({ ...formData, email: e.target.value })}
                    className="bg-luxury-bg border border-luxury-border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 placeholder-zinc-600"
                  />
                </div>

                <textarea
                  required
                  rows="4"
                  placeholder="Your Inquiry Details..."
                  value={formData.message}
                  onChange={(e) => setFormDetails({ ...formData, message: e.target.value })}
                  className="bg-luxury-bg border border-luxury-border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 placeholder-zinc-600"
                />

                <button
                  type="submit"
                  className="py-3.5 bg-transparent border border-gold-400 text-gold-400 font-sans uppercase tracking-widest font-black text-xs hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Inquiry Letter
                </button>
              </form>

              {/* Submission toast overlay inside card */}
              <AnimatePresence>
                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-luxury-card/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center"
                  >
                    <div className="w-12 h-12 rounded-full border border-gold-400 flex items-center justify-center text-gold-400 mb-3 bg-luxury-bg">
                      <Check className="w-6 h-6 stroke-[2]" />
                    </div>
                    <h4 className="font-serif text-xl font-bold text-white">Inquiry Letter Sent</h4>
                    <p className="text-xs text-luxury-muted mt-2 max-w-xs leading-relaxed font-sans">
                     Thank you for contacting Aurelius Grooming. Our concierge desk will review your message and reply via email within 24 hours.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
