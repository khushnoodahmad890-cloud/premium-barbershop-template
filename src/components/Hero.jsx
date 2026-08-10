import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Star, ShieldCheck, Award, MapPin } from 'lucide-react';

export default function Hero({ onBookClick }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#070709] pt-24 pb-16">
      {/* Background Lighting Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gold-900/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-gold-900/10 rounded-full blur-[120px]" />

      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#1f2026_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />

      {/* Hero Visual Block (Luxury dark barber setup background) */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-10 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg via-luxury-bg/85 to-[#070709]/90" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 flex flex-col items-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-950/40 backdrop-blur-sm mb-6"
        >
          <Scissors className="w-4 h-4 text-gold-400 animate-pulse" />
          <span className="text-xs tracking-[0.2em] text-gold-300 font-sans uppercase font-semibold">
            ESTABLISHED 2018 • EXCELLENCE IN GROOMING
          </span>
        </motion.div>

        {/* Majestic Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl font-serif text-white max-w-5xl leading-[1.1] mb-6"
        >
          Redefine Your Style, <br />
          <span className="gold-text-gradient font-bold italic">Elevate Your Confidence</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-luxury-muted max-w-2xl font-sans tracking-wide leading-relaxed mb-10"
        >
          Experience premier barber services blending classic Italian methods with contemporary styling techniques. Enjoy artisanal coffee or single-malt whiskey with every premium treatment.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto px-8 py-4 bg-gold-500 text-black font-sans tracking-widest uppercase text-xs font-black hover:bg-gold-400 transition-all duration-300 shadow-[0_0_30px_rgba(184,134,11,0.2)] hover:shadow-[0_0_40px_rgba(184,134,11,0.4)]"
          >
            Reserve Your Session
          </button>
          <a
            href="#services"
            className="w-full sm:w-auto px-8 py-4 border border-luxury-border bg-luxury-card/30 hover:bg-luxury-card hover:border-gold-400 text-white font-sans tracking-widest uppercase text-xs font-bold transition-all duration-300 backdrop-blur-sm"
          >
            Explore Services &amp; Rates
          </a>
        </motion.div>

        {/* Trust & Accolades Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-5xl border-t border-luxury-border/60 pt-10"
        >
          <div className="flex flex-col items-center">
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
              ))}
            </div>
            <span className="text-white font-serif text-lg font-bold">5.0 Star Rating</span>
            <span className="text-xs text-luxury-muted mt-1 uppercase tracking-widest">
              From 600+ Verified Clients
            </span>
          </div>

          <div className="flex flex-col items-center">
            <Award className="w-6 h-6 text-gold-400 mb-2" />
            <span className="text-white font-serif text-lg font-bold">4 Master Barbers</span>
            <span className="text-xs text-luxury-muted mt-1 uppercase tracking-widest">
              With 30+ Years Combined Expertise
            </span>
          </div>

          <div className="flex flex-col items-center">
            <ShieldCheck className="w-6 h-6 text-gold-400 mb-2" />
            <span className="text-white font-serif text-lg font-bold">Premium Products</span>
            <span className="text-xs text-luxury-muted mt-1 uppercase tracking-widest">
              Using Only Top-Shelf Apothecary
            </span>
          </div>

          <div className="flex flex-col items-center">
            <MapPin className="w-6 h-6 text-gold-400 mb-2" />
            <span className="text-white font-serif text-lg font-bold">Downtown Studio</span>
            <span className="text-xs text-luxury-muted mt-1 uppercase tracking-widest">
              Easy Access, Complimentary Valet
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
