import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scissors, Flame, Sparkles, Smile, Clock } from 'lucide-react';
import { SERVICES_CATEGORIES, SERVICES_DATA } from '../data/mockData';

export default function Services({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState('haircuts');

  // Helper to map icon names to actual Lucide components
  const renderIcon = (iconName, className) => {
    switch (iconName) {
      case 'Scissors':
        return <Scissors className={className} />;
      case 'Flame':
        return <Flame className={className} />;
      case 'Sparkles':
        return <Sparkles className={className} />;
      case 'Smile':
        return <Smile className={className} />;
      default:
        return <Scissors className={className} />;
    }
  };

  return (
    <section id="services" className="py-24 bg-luxury-bg border-t border-luxury-border relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-900/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs text-gold-400 font-sans tracking-[0.3em] uppercase font-bold">
            Fine Grooming Options
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mt-3 font-semibold">
            Services &amp; Pricing
          </h2>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-6" />
          <p className="text-luxury-muted mt-4 font-sans tracking-wide">
            Select a grooming category below to explore our full menu of artisanal treatments, premium cuts, and classic grooming rituals.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {SERVICES_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-6 py-3 border font-sans uppercase tracking-widest text-xs font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-gold-500 border-gold-500 text-black shadow-lg shadow-gold-500/10'
                    : 'bg-luxury-card border-luxury-border text-luxury-muted hover:text-white hover:border-gold-400/50'
                }`}
              >
                {renderIcon(cat.icon, `w-4 h-4 ${isActive ? 'text-black' : 'text-gold-400'}`)}
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Active Category Services Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {SERVICES_DATA[activeCategory].map((service) => (
              <div
                key={service.id}
                className="p-6 bg-luxury-card border border-luxury-border/80 relative flex flex-col justify-between hover:border-gold-500/30 transition-all duration-300 group"
              >
                {/* Decorative border highlight */}
                <div className="absolute top-0 left-0 w-0.5 h-0 bg-gold-500 group-hover:h-full transition-all duration-500" />
                
                <div>
                  {/* Title and Price */}
                  <div className="flex justify-between items-baseline gap-4 border-b border-dashed border-luxury-border pb-4 mb-4">
                    <h3 className="font-serif text-xl font-bold text-white group-hover:text-gold-300 transition-colors">
                      {service.name}
                    </h3>
                    <span className="text-xl font-serif font-black text-gold-400">
                      ${service.price}
                    </span>
                  </div>

                  {/* Duration Badge */}
                  <div className="flex items-center gap-1.5 text-xs text-luxury-muted mb-4 uppercase tracking-widest font-semibold">
                    <Clock className="w-3.5 h-3.5 text-gold-400" />
                    <span>Duration: {service.duration}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-luxury-muted leading-relaxed font-sans font-normal">
                    {service.desc}
                  </p>
                </div>

                {/* Book this service CTA */}
                <div className="mt-6 pt-4 flex justify-end">
                  <button
                    onClick={() => onSelectService(service)}
                    className="flex items-center gap-1 text-xs text-gold-400 uppercase tracking-widest font-bold group-hover:text-white transition-colors"
                  >
                    Add &amp; Book
                    <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Promo Note */}
        <div className="mt-16 text-center bg-luxury-card/30 border border-luxury-border p-6 rounded-none max-w-4xl mx-auto">
          <p className="text-xs text-luxury-muted font-sans uppercase tracking-[0.2em]">
            💈 All services include complimentary hair washing, styling guidance, and your choice of cold brew coffee, craft beer, or fine single malt whiskey.
          </p>
        </div>

      </div>
    </section>
  );
}
