import React from 'react';
import { motion } from 'framer-motion';
import { Star, Shield, Award, Calendar } from 'lucide-react';
import { BARBERS_DATA } from '../data/mockData';

export default function Team({ onSelectBarber }) {
  return (
    <section id="team" className="py-24 bg-luxury-card border-t border-luxury-border relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-900/5 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs text-gold-400 font-sans tracking-[0.3em] uppercase font-bold">
            The Craft Artisans
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mt-3 font-semibold">
            Meet Our Master Barbers
          </h2>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-6" />
          <p className="text-luxury-muted mt-4 font-sans tracking-wide">
            Our grooming specialists combine meticulous technical skill with exceptional customer care to create a refined experience tailored to your unique identity.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BARBERS_DATA.map((barber) => (
            <motion.div
              key={barber.id}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-luxury-bg border border-luxury-border flex flex-col h-full group overflow-hidden relative"
            >
              {/* Photo Area */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-900">
                {/* Image or fallback container */}
                <img
                  src={barber.avatar}
                  alt={barber.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to high-end gradient block if internet is offline or block fails
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                
                {/* Fallback avatar */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-luxury-card to-zinc-900 text-gold-400"
                  style={{ display: 'none' }}
                >
                  <Award className="w-12 h-12 mb-2 stroke-[1]" />
                  <span className="font-serif text-lg text-white font-bold">{barber.name}</span>
                  <span className="text-xs text-gold-500">{barber.role}</span>
                </div>

                {/* Info badge overlays */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                  <span className="bg-black/80 backdrop-blur-md text-gold-400 text-[10px] font-sans font-extrabold uppercase px-2.5 py-1 tracking-widest border border-gold-500/20">
                    {barber.experience} EXP
                  </span>
                </div>

                {/* Rating overlay bottom */}
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 to-transparent p-4 pt-10">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
                    <span className="text-xs font-bold text-white font-sans">{barber.rating}</span>
                    <span className="text-[10px] text-zinc-400">({barber.reviewsCount} reviews)</span>
                  </div>
                </div>
              </div>

              {/* Text Area */}
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-gold-400 font-sans uppercase tracking-widest text-[10px] font-bold">
                  {barber.role}
                </span>
                <h3 className="font-serif text-xl font-bold text-white mt-1 mb-2">
                  {barber.name}
                </h3>
                
                <p className="text-xs text-luxury-muted font-sans leading-relaxed mb-4 line-clamp-3">
                  {barber.bio}
                </p>

                <div className="mt-auto border-t border-luxury-border/60 pt-4">
                  <div className="flex flex-col gap-1 mb-4">
                    <span className="text-[10px] text-zinc-400 font-sans uppercase tracking-wider">
                      Signature Skill
                    </span>
                    <span className="text-xs font-sans font-bold text-white uppercase tracking-wide">
                      {barber.specialty}
                    </span>
                  </div>

                  {/* Direct Book CTA */}
                  <button
                    onClick={() => onSelectBarber(barber)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 border border-luxury-border text-xs text-white uppercase font-sans tracking-widest font-bold hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Book with {barber.name.split(' ')[0]}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
