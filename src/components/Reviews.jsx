import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquare, Plus, X, User } from 'lucide-react';
import { REVIEWS_DATA } from '../data/mockData';

export default function Reviews() {
  const [reviews, setReviews] = useState(REVIEWS_DATA);
  const [modalOpen, setModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    text: '',
    service: 'Classic Gentleman Cut',
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [successToast, setSuccessToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.text) return;

    const reviewObj = {
      id: `r-${Date.now()}`,
      name: newReview.name,
      rating: newReview.rating,
      date: 'Just now',
      text: newReview.text,
      avatar: '', // triggers default fallback avatar
      service: newReview.service,
    };

    setReviews([reviewObj, ...reviews]);
    setModalOpen(false);
    setSuccessToast(true);
    setNewReview({ name: '', rating: 5, text: '', service: 'Classic Gentleman Cut' });

    setTimeout(() => {
      setSuccessToast(false);
    }, 4000);
  };

  return (
    <section id="reviews" className="py-24 bg-luxury-card border-t border-luxury-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-xs text-gold-400 font-sans tracking-[0.3em] uppercase font-bold">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mt-3 font-semibold">
              Client Appreciations
            </h2>
            <div className="w-16 h-[2px] bg-gold-500 mt-6" />
            <p className="text-luxury-muted mt-4 font-sans tracking-wide">
             Read feedback from clients who trust our team for precision grooming and premium service.
            </p>
          </div>

          <div>
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 px-6 py-3 border border-gold-400 text-gold-400 text-xs font-sans font-bold uppercase tracking-widest hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300 shadow-md"
            >
              <Plus className="w-4 h-4" />
              Write A Review
            </button>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <motion.div
              layout
              key={rev.id}
              className="bg-luxury-bg border border-luxury-border/60 p-8 flex flex-col justify-between hover:border-gold-500/20 transition-all duration-300 relative group"
            >
              {/* Top Quote Icon decoration */}
              <MessageSquare className="absolute top-6 right-6 w-8 h-8 text-luxury-border opacity-30 group-hover:text-gold-500/10 group-hover:scale-110 transition-all duration-300" />
              
              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating ? 'fill-gold-400 text-gold-400' : 'text-zinc-700'
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm text-luxury-muted leading-relaxed font-sans italic mb-6">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              {/* User Identity Info */}
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-luxury-border/60">
                {rev.avatar ? (
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-11 h-11 rounded-full object-cover border border-gold-500/30"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                
                {/* Fallback avatar */}
                {(!rev.avatar) ? (
                  <div className="w-11 h-11 rounded-full bg-luxury-card border border-luxury-border flex items-center justify-center text-gold-400">
                    <User className="w-5 h-5 stroke-[1.5]" />
                  </div>
                ) : null}

                <div>
                  <h4 className="font-serif text-sm font-bold text-white">{rev.name}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-gold-400 font-sans uppercase font-medium">
                      {rev.service}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-sans">• {rev.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal: Write Review */}
        <AnimatePresence>
          {modalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-luxury-card border border-luxury-border w-full max-w-lg p-8 relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setModalOpen(false)}
                  className="absolute top-6 right-6 text-luxury-muted hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <h3 className="font-serif text-2xl font-bold text-white mb-2">
                  Share Your Experience
                </h3>
                <p className="text-xs text-luxury-muted mb-6">
                  We strive for perfection. Your honest feedback helps us elevate our standards.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  
                  {/* Interactive Star Rating */}
                  <div>
                    <label className="text-xs text-zinc-400 font-sans uppercase tracking-widest font-semibold block mb-2">
                      Your Rating
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((starValue) => {
                        const active = hoverRating ? starValue <= hoverRating : starValue <= newReview.rating;
                        return (
                          <button
                            type="button"
                            key={starValue}
                            onClick={() => setNewReview({ ...newReview, rating: starValue })}
                            onMouseEnter={() => setHoverRating(starValue)}
                            onMouseLeave={() => setHoverRating(0)}
                            className="p-1 focus:outline-none transition-transform active:scale-95"
                          >
                            <Star
                              className={`w-7 h-7 transition-colors ${
                                active ? 'fill-gold-400 text-gold-400' : 'text-zinc-700'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name Input */}
                  <div>
                    <label className="text-xs text-zinc-400 font-sans uppercase tracking-widest font-semibold block mb-2">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Liam Sterling"
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                      className="w-full bg-luxury-bg border border-luxury-border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 rounded-none placeholder-zinc-600"
                    />
                  </div>

                  {/* Service Dropdown */}
                  <div>
                    <label className="text-xs text-zinc-400 font-sans uppercase tracking-widest font-semibold block mb-2">
                      Service Received
                    </label>
                    <select
                      value={newReview.service}
                      onChange={(e) => setNewReview({ ...newReview, service: e.target.value })}
                      className="w-full bg-luxury-bg border border-luxury-border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 rounded-none"
                    >
                      <option value="Classic Gentleman Cut">Classic Gentleman Cut</option>
                      <option value="Signature Fade">Signature Fade</option>
                      <option value="Royal Hot Towel Shave">Royal Hot Towel Shave</option>
                      <option value="Beard Trim & Sculpt">Beard Trim & Sculpt</option>
                      <option value="The Royal Treatment">The Royal Treatment</option>
                      <option value="The Executive Package">The Executive Package</option>
                    </select>
                  </div>

                  {/* Review text */}
                  <div>
                    <label className="text-xs text-zinc-400 font-sans uppercase tracking-widest font-semibold block mb-2">
                      Your Message
                    </label>
                    <textarea
                      required
                      rows="4"
                      placeholder="Tell us about the atmosphere, the attention to detail, and your barber's skill..."
                      value={newReview.text}
                      onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                      className="w-full bg-luxury-bg border border-luxury-border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 rounded-none placeholder-zinc-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gold-500 text-black font-sans uppercase tracking-widest font-black text-xs hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/10 mt-2"
                  >
                    Submit Review
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Toast Message on Submission */}
        <AnimatePresence>
          {successToast && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed bottom-6 right-6 bg-gold-500 text-black px-6 py-4 shadow-2xl z-50 border border-gold-600 flex items-center gap-3"
            >
              <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-gold-400 font-bold text-sm">
                ✓
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xs uppercase tracking-wider font-sans">
                  Review Published
                </span>
                <span className="text-[10px] opacity-80">
                  Thank you! Your testimonial is now visible on our board.
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
