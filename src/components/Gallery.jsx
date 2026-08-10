import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Eye, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { GALLERY_DATA } from '../data/mockData';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = [
    { id: 'all', name: 'All Gallery' },
    { id: 'cuts', name: 'Fresh Cuts' },
    { id: 'beards', name: 'Beard Art' },
    { id: 'shaves', name: 'Classic Shaves' },
    { id: 'shop', name: 'Shop Vibe' },
  ];

  const filteredData =
    filter === 'all' ? GALLERY_DATA : GALLERY_DATA.filter((item) => item.category === filter);

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredData.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-24 bg-luxury-bg border-t border-luxury-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs text-gold-400 font-sans tracking-[0.3em] uppercase font-bold">
            Visual Craftsmanship
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mt-3 font-semibold">
            Our Work &amp; Space
          </h2>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-6" />
          <p className="text-luxury-muted mt-4 font-sans tracking-wide">
            A window into precision cuts, detailed beard work, traditional shaves, and premium grooming experiences. AURELIUS &amp; Co.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 text-xs font-sans uppercase font-bold tracking-widest border transition-all duration-300 ${
                filter === cat.id
                  ? 'bg-transparent border-gold-400 text-gold-400'
                  : 'bg-transparent border-transparent text-luxury-muted hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredData.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-square bg-luxury-card border border-luxury-border/60 overflow-hidden cursor-pointer"
                onClick={() => setLightboxIndex(index)}
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />

                {/* Fallback container */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-luxury-card to-zinc-900 text-gold-400"
                  style={{ display: 'none' }}
                >
                  <ImageIcon className="w-10 h-10 mb-2 stroke-[1.5]" />
                  <span className="font-serif text-sm text-white font-bold">{item.title}</span>
                  <span className="text-[10px] uppercase text-gold-500 mt-1">{item.category}</span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full border border-gold-400 flex items-center justify-center transform translate-y-[-10px] group-hover:translate-y-0 transition-transform duration-300">
                    <Eye className="w-4 h-4 text-gold-400" />
                  </div>
                  
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] text-gold-400 font-sans uppercase tracking-[0.2em] font-extrabold">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-white mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-luxury-muted mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            >
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-2 text-white hover:text-gold-400"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Left Arrow */}
              <button
                onClick={handlePrev}
                className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/5 border border-white/10 hover:border-gold-400 hover:text-gold-400 text-white transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Main Content Card */}
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full flex flex-col bg-luxury-card border border-luxury-border"
              >
                <div className="relative aspect-video max-h-[70vh] bg-black">
                  <img
                    src={filteredData[lightboxIndex].image}
                    alt={filteredData[lightboxIndex].title}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-luxury-card to-zinc-950 text-gold-400"
                    style={{ display: 'none' }}
                  >
                    <ImageIcon className="w-16 h-16 mb-2 stroke-[1]" />
                    <span className="font-serif text-lg text-white font-bold">{filteredData[lightboxIndex].title}</span>
                  </div>
                </div>

                <div className="p-6 border-t border-luxury-border">
                  <span className="text-xs text-gold-400 font-sans uppercase tracking-[0.2em] font-extrabold">
                    {filteredData[lightboxIndex].category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-1">
                    {filteredData[lightboxIndex].title}
                  </h3>
                  <p className="text-sm text-luxury-muted mt-2 font-sans font-light leading-relaxed">
                    {filteredData[lightboxIndex].desc}
                  </p>
                </div>
              </motion.div>

              {/* Right Arrow */}
              <button
                onClick={handleNext}
                className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/5 border border-white/10 hover:border-gold-400 hover:text-gold-400 text-white transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
