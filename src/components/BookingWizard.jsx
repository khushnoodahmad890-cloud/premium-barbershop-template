import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  User,
  Check,
  ChevronRight,
  ChevronLeft,
  Ticket
} from 'lucide-react';
import { SERVICES_CATEGORIES, SERVICES_DATA, BARBERS_DATA } from '../data/mockData';

export default function BookingWizard({ isOpen, onClose, initialService, initialBarber }) {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  // Auto pre-select service/barber when the wizard is opened from a specific CTA
  useEffect(() => {
    if (!isOpen) return;

    const preSelectedServices = initialService ? [initialService] : [];
    setSelectedServices(preSelectedServices);
    setSelectedBarber(initialBarber || null);

    if (initialBarber && preSelectedServices.length > 0) {
      setStep(3); // Both pre-chosen: jump to date/time
    } else if (initialService) {
      setStep(2); // Service pre-chosen: jump to barber selection
    } else {
      setStep(1); // Nothing pre-chosen (or only a barber): start from services
    }
  }, [isOpen, initialService, initialBarber]);

  // Generate next 14 days dynamically
  const getCalendarDays = () => {
    const days = [];
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Start from today (2026-08-08)
    const today = new Date(2026, 7, 8); // August 8, 2026
    
    for (let i = 0; i < 14; i++) {
      const futureDate = new Date(today);
      futureDate.setDate(today.getDate() + i);
      days.push({
        dayName: weekdays[futureDate.getDay()],
        dayNum: futureDate.getDate(),
        month: months[futureDate.getMonth()],
        dateStr: futureDate.toISOString().split('T')[0],
        dayOfWeek: futureDate.getDay(),
        rawDate: futureDate
      });
    }
    return days;
  };

  const calendarDays = getCalendarDays();

  // Generate realistic time slots
  const timeSlots = [
    '09:00 AM', '09:45 AM', '10:30 AM', '11:15 AM', '12:00 PM',
    '01:30 PM', '02:15 PM', '03:00 PM', '03:45 PM', '04:30 PM',
    '05:15 PM', '06:00 PM', '06:45 PM', '07:30 PM'
  ];

  // Calculations
  const totalPrice = selectedServices.reduce((acc, curr) => acc + curr.price, 0);
  const totalDuration = selectedServices.reduce((acc, curr) => {
    const minutes = parseInt(curr.duration.split(' ')[0]);
    return acc + minutes;
  }, 0);

  const handleToggleService = (service) => {
    const exists = selectedServices.some((s) => s.id === service.id);
    if (exists) {
      setSelectedServices(selectedServices.filter((s) => s.id !== service.id));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    // Simulate API reservation
    const randomTicket = 'GC-' + Math.floor(100000 + Math.random() * 900000);
    setTicketNumber(randomTicket);
    setIsConfirmed(true);
  };

  const handleClose = () => {
    // Reset state on close
    setStep(1);
    setSelectedServices([]);
    setSelectedBarber(null);
    setSelectedDate(null);
    setSelectedTimeSlot(null);
    setCustomerDetails({ name: '', email: '', phone: '', notes: '' });
    setIsConfirmed(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Wizard Panel (Slides in from the right) */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          className="relative w-full max-w-2xl h-full bg-luxury-bg border-l border-luxury-border shadow-2xl flex flex-col z-10"
        >
          {/* Header */}
          <div className="p-6 border-b border-luxury-border bg-luxury-card flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Ticket className="w-5 h-5 text-gold-400" />
              <div>
                <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                  Grooming Reservation
                </h3>
                <p className="text-[10px] text-luxury-muted font-sans uppercase tracking-widest mt-0.5">
                  Secure Your Elite Session
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-1.5 rounded-full border border-luxury-border text-luxury-muted hover:text-white hover:border-gold-400/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper Progress bar (Hidden on confirmation) */}
          {!isConfirmed && (
            <div className="bg-luxury-card/50 border-b border-luxury-border px-6 py-4 flex justify-between items-center gap-2 text-xs">
              {[
                { s: 1, label: 'Services' },
                { s: 2, label: 'Barber' },
                { s: 3, label: 'Time' },
                { s: 4, label: 'Confirm' }
              ].map((item) => (
                <div key={item.s} className="flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center font-sans font-extrabold text-[10px] transition-colors ${
                      step >= item.s
                        ? 'bg-gold-500 text-black'
                        : 'bg-zinc-800 text-zinc-500 border border-zinc-700'
                    }`}
                  >
                    {step > item.s ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : item.s}
                  </div>
                  <span
                    className={`hidden sm:inline font-sans uppercase tracking-widest font-bold text-[10px] ${
                      step === item.s ? 'text-gold-400' : 'text-zinc-500'
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.s < 4 && <ChevronRight className="w-3 h-3 text-zinc-700 hidden sm:inline" />}
                </div>
              ))}
            </div>
          )}

          {/* Content Area */}
          <div className="flex-grow overflow-y-auto p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {isConfirmed ? (
                /* STEP: SUCCESS STATE (Golden Ticket Receipt) */
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-6 h-full"
                >
                  {/* Luxury Gold Ticket */}
                  <div className="w-full max-w-md bg-gradient-to-b from-[#1c1d22] to-[#121215] border border-gold-500/30 p-6 relative shadow-2xl rounded-none">
                    
                    {/* Decorative cutouts for ticket style */}
                    <div className="absolute top-1/2 left-[-10px] w-5 h-10 bg-luxury-bg rounded-r-full border-r border-gold-500/20 transform -translate-y-1/2" />
                    <div className="absolute top-1/2 right-[-10px] w-5 h-10 bg-luxury-bg rounded-l-full border-l border-gold-500/20 transform -translate-y-1/2" />

                    <div className="text-center pb-6 border-b border-dashed border-luxury-border">
                      <div className="inline-flex p-3 rounded-full bg-gold-950/50 border border-gold-500/30 text-gold-400 mb-3">
                        <Check className="w-6 h-6 stroke-[2]" />
                      </div>
                      <h4 className="font-serif text-2xl font-bold text-white">RESERVATION SECURED</h4>
                      <p className="text-[10px] text-gold-400 font-sans tracking-[0.25em] uppercase font-bold mt-1">
                       Aurelius Grooming
                      </p>
                    </div>

                    {/* Receipt Details */}
                    <div className="py-6 flex flex-col gap-4 text-xs font-sans border-b border-dashed border-luxury-border">
                      <div className="flex justify-between">
                        <span className="text-luxury-muted">CONFIRMATION #</span>
                        <span className="text-gold-400 font-black tracking-widest">{ticketNumber}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-luxury-muted">CLIENT</span>
                        <span className="text-white font-bold">{customerDetails.name}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-luxury-muted">BARBER / ARTISAN</span>
                        <span className="text-white font-bold">{selectedBarber?.name || 'Any Available Artist'}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-luxury-muted">APPOINTMENT TIME</span>
                        <div className="text-right">
                          <p className="text-white font-bold">{selectedDate?.month} {selectedDate?.dayNum}, 2026</p>
                          <p className="text-gold-400 font-bold mt-0.5">{selectedTimeSlot}</p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 mt-2">
                        <span className="text-luxury-muted">SERVICES BOOKED</span>
                        <div className="bg-black/30 border border-luxury-border p-3 flex flex-col gap-2">
                          {selectedServices.map((s) => (
                            <div key={s.id} className="flex justify-between text-[11px]">
                              <span className="text-zinc-300">{s.name}</span>
                              <span className="text-white font-semibold">${s.price}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Pricing total bar inside ticket */}
                    <div className="pt-6 pb-2 text-center flex flex-col items-center">
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest">
                        ESTIMATED TOTAL (DUE AT SHOP)
                      </span>
                      <span className="text-3xl font-serif font-black text-gold-400 mt-1">
                        ${totalPrice}
                      </span>
                      <span className="text-[10px] text-zinc-500 mt-1">
                        Duration: ~{totalDuration} mins
                      </span>
                    </div>

                    {/* Barcode representation for luxurious checkout feel */}
                    <div className="mt-6 flex flex-col items-center gap-1.5 opacity-60">
                      <div className="h-10 w-full bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,#fff_2px,#fff_4px,transparent_4px,transparent_8px,#fff_8px,#fff_9px)]" />
                      <span className="text-[9px] font-sans tracking-[0.5em] text-zinc-400">
                        *PRESENT AT RECEPTION*
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-luxury-muted text-center mt-6 max-w-sm">
                    A confirmation email and SMS ticket have been sent to you. We look forward to providing your premium grooming experience.
                  </p>

                  <button
                    onClick={handleClose}
                    className="mt-8 px-8 py-3 bg-gold-500 text-black font-sans uppercase tracking-widest font-black text-xs hover:bg-gold-400 transition-all"
                  >
                    Done &amp; Exit
                  </button>
                </motion.div>
              ) : (
                /* STANDARD WIZARD STEPS */
                <div>
                  {step === 1 && (
                    /* STEP 1: SERVICES SELECTION */
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <h4 className="font-serif text-xl font-bold text-white mb-2">
                        Select Styling &amp; Treatment Services
                      </h4>
                      <p className="text-xs text-luxury-muted mb-6">
                        You can select multiple treatments to complete your session.
                      </p>

                      <div className="flex flex-col gap-8">
                        {SERVICES_CATEGORIES.map((category) => (
                          <div key={category.id}>
                            <h5 className="text-xs text-gold-400 font-sans uppercase tracking-[0.2em] font-extrabold border-b border-luxury-border pb-2 mb-4">
                              {category.name}
                            </h5>
                            
                            <div className="flex flex-col gap-3">
                              {SERVICES_DATA[category.id].map((service) => {
                                const isSelected = selectedServices.some((s) => s.id === service.id);
                                return (
                                  <div
                                    key={service.id}
                                    onClick={() => handleToggleService(service)}
                                    className={`p-4 border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                                      isSelected
                                        ? 'bg-gold-950/20 border-gold-500/60'
                                        : 'bg-luxury-card/50 border-luxury-border/60 hover:border-gold-500/20'
                                    }`}
                                  >
                                    <div className="flex-grow pr-4">
                                      <div className="flex items-center gap-2">
                                        <h6 className="font-serif text-base font-bold text-white">
                                          {service.name}
                                        </h6>
                                        <span className="text-xs text-zinc-500">• {service.duration}</span>
                                      </div>
                                      <p className="text-xs text-luxury-muted mt-1 leading-relaxed line-clamp-2">
                                        {service.desc}
                                      </p>
                                    </div>
                                    <div className="flex items-center gap-4 flex-shrink-0">
                                      <span className="font-serif text-base text-gold-400 font-black">
                                        ${service.price}
                                      </span>
                                      <div
                                        className={`w-5 h-5 rounded-none border flex items-center justify-center transition-colors ${
                                          isSelected
                                            ? 'bg-gold-500 border-gold-500 text-black'
                                            : 'border-zinc-700 bg-transparent'
                                        }`}
                                      >
                                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    /* STEP 2: BARBER SELECTION */
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <h4 className="font-serif text-xl font-bold text-white mb-2">
                        Select Your Grooming Artist
                      </h4>
                      <p className="text-xs text-luxury-muted mb-6">
                        Choose a master barber or let us pick the first available professional.
                      </p>

                      <div className="flex flex-col gap-4">
                        {/* Any Available Barber option */}
                        <div
                          onClick={() => setSelectedBarber(null)}
                          className={`p-4 border cursor-pointer transition-all flex items-center justify-between ${
                            selectedBarber === null
                              ? 'bg-gold-950/20 border-gold-500/60 shadow-lg'
                              : 'bg-luxury-card/50 border-luxury-border/60 hover:border-gold-500/20'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full border border-dashed border-gold-500/40 flex items-center justify-center bg-luxury-bg text-gold-400">
                              <User className="w-5 h-5" />
                            </div>
                            <div>
                              <h5 className="font-serif text-base font-bold text-white">
                                First Available Master Barber
                              </h5>
                              <p className="text-xs text-luxury-muted mt-0.5">
                                Speeds up queue times, guarantees a certified professional.
                              </p>
                            </div>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-none border flex items-center justify-center transition-colors ${
                              selectedBarber === null
                                ? 'bg-gold-500 border-gold-500 text-black'
                                : 'border-zinc-700 bg-transparent'
                            }`}
                          >
                            {selectedBarber === null && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>

                        {/* Listed Barbers */}
                        {BARBERS_DATA.map((barber) => {
                          const isSelected = selectedBarber?.id === barber.id;
                          return (
                            <div
                              key={barber.id}
                              onClick={() => setSelectedBarber(barber)}
                              className={`p-4 border cursor-pointer transition-all flex items-center justify-between ${
                                isSelected
                                  ? 'bg-gold-950/20 border-gold-500/60 shadow-lg'
                                  : 'bg-luxury-card/50 border-luxury-border/60 hover:border-gold-500/20'
                              }`}
                            >
                              <div className="flex items-center gap-4">
                                <img
                                  src={barber.avatar}
                                  alt={barber.name}
                                  className="w-12 h-12 rounded-full object-cover border border-luxury-border"
                                  onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                  }}
                                />
                                <div
                                  className="w-12 h-12 rounded-full bg-luxury-card border border-luxury-border flex items-center justify-center text-gold-400"
                                  style={{ display: 'none' }}
                                >
                                  <User className="w-5 h-5" />
                                </div>

                                <div>
                                  <h5 className="font-serif text-base font-bold text-white">
                                    {barber.name}
                                  </h5>
                                  <p className="text-[10px] text-gold-400 font-sans uppercase tracking-widest font-semibold mt-0.5">
                                    {barber.role}
                                  </p>
                                  <p className="text-xs text-luxury-muted mt-1 leading-relaxed">
                                    Specialty: {barber.specialty}
                                  </p>
                                </div>
                              </div>

                              <div
                                className={`w-5 h-5 rounded-none border flex items-center justify-center transition-colors ${
                                  isSelected
                                    ? 'bg-gold-500 border-gold-500 text-black'
                                    : 'border-zinc-700 bg-transparent'
                                }`}
                              >
                                {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    /* STEP 3: DATE & TIME SELECTION */
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <h4 className="font-serif text-xl font-bold text-white mb-2">
                        Select Appointment Schedule
                      </h4>
                      <p className="text-xs text-luxury-muted mb-6">
                        {selectedBarber ? `Showing upcoming openings for ${selectedBarber.name}.` : 'Showing general open booking slots.'}
                      </p>

                      {/* Horizontal Date Calendar Picker */}
                      <span className="text-xs text-zinc-400 font-sans uppercase tracking-widest font-semibold block mb-3">
                        Choose Date
                      </span>
                      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin">
                        {calendarDays.map((day) => {
                          const isSelected = selectedDate?.dateStr === day.dateStr;
                          // Disable Sunday if barber is not working (e.g. Marcus working Mon-Fri)
                          const isBarberOff = selectedBarber && !selectedBarber.availableDays.includes(day.dayOfWeek);

                          return (
                            <button
                              key={day.dateStr}
                              disabled={isBarberOff}
                              onClick={() => {
                                setSelectedDate(day);
                                setSelectedTimeSlot(null); // Reset time if date changes
                              }}
                              className={`flex flex-col items-center justify-center min-w-[70px] py-4 border font-sans uppercase tracking-wider transition-all duration-200 ${
                                isBarberOff
                                  ? 'opacity-25 cursor-not-allowed bg-zinc-950/20 border-zinc-900 text-zinc-700'
                                  : isSelected
                                  ? 'bg-gold-500 border-gold-500 text-black'
                                  : 'bg-luxury-card/50 border-luxury-border text-luxury-muted hover:border-gold-400/50 hover:text-white'
                              }`}
                            >
                              <span className="text-[10px] tracking-widest font-bold">{day.dayName}</span>
                              <span className="text-lg font-serif font-black my-1">{day.dayNum}</span>
                              <span className="text-[9px] opacity-80">{day.month}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Time Slots Area */}
                      {selectedDate && (
                        <div className="mt-6">
                          <span className="text-xs text-zinc-400 font-sans uppercase tracking-widest font-semibold block mb-3">
                            Available Hours for {selectedDate.month} {selectedDate.dayNum}
                          </span>
                          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                            {timeSlots.map((time) => {
                              const isSelected = selectedTimeSlot === time;
                              return (
                                <button
                                  key={time}
                                  onClick={() => setSelectedTimeSlot(time)}
                                  className={`py-3 text-xs font-sans font-bold border tracking-wider transition-all duration-200 ${
                                    isSelected
                                      ? 'bg-transparent border-gold-400 text-gold-400 shadow-md'
                                      : 'bg-luxury-card border-luxury-border/60 text-luxury-muted hover:border-zinc-700 hover:text-white'
                                  }`}
                                >
                                  {time}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {step === 4 && (
                    /* STEP 4: CUSTOMER DETAILS */
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <h4 className="font-serif text-xl font-bold text-white mb-2">
                        Client Details &amp; Special Demands
                      </h4>
                      <p className="text-xs text-luxury-muted mb-6">
                        Provide your details to complete your 5-star barber reservation.
                      </p>

                      <form id="booking-details-form" onSubmit={handleConfirmBooking} className="flex flex-col gap-4">
                        <div>
                          <label className="text-xs text-zinc-400 font-sans uppercase tracking-widest block mb-1.5 font-bold">
                            Full Name *
                          </label>
                          <input
                            required
                            type="text"
                            placeholder="Your name"
                            value={customerDetails.name}
                            onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}
                            className="w-full bg-luxury-card border border-luxury-border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs text-zinc-400 font-sans uppercase tracking-widest block mb-1.5 font-bold">
                              Email Address *
                            </label>
                            <input
                              required
                              type="email"
                              placeholder="you@example.com"
                              value={customerDetails.email}
                              onChange={(e) => setCustomerDetails({ ...customerDetails, email: e.target.value })}
                              className="w-full bg-luxury-card border border-luxury-border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-zinc-400 font-sans uppercase tracking-widest block mb-1.5 font-bold">
                              Phone Number *
                            </label>
                            <input
                              required
                              type="tel"
                              placeholder="+1 (555) 000-0000"
                              value={customerDetails.phone}
                              onChange={(e) => setCustomerDetails({ ...customerDetails, phone: e.target.value })}
                              className="w-full bg-luxury-card border border-luxury-border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-xs text-zinc-400 font-sans uppercase tracking-widest block mb-1.5 font-bold">
                            Special Instructions or Barber Demands
                          </label>
                          <textarea
                            rows="4"
                            placeholder="Do you have any hair conditions, styling preferences, or need a specific beverage prepared? Let us know here."
                            value={customerDetails.notes}
                            onChange={(e) => setCustomerDetails({ ...customerDetails, notes: e.target.value })}
                            className="w-full bg-luxury-card border border-luxury-border px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400"
                          />
                        </div>

                        {/* Booking Summary Card */}
                        <div className="bg-luxury-card border border-luxury-border p-4 mt-2 flex items-center justify-between text-xs">
                          <div>
                            <p className="text-luxury-muted uppercase font-sans font-bold text-[10px] tracking-wider">
                              Summary: {selectedServices.length} Selected Services
                            </p>
                            <p className="text-white font-bold mt-0.5 text-sm font-serif">
                              with {selectedBarber?.name || 'Any Available Barber'}
                            </p>
                            <p className="text-gold-400 font-semibold mt-0.5">
                              {selectedDate?.month} {selectedDate?.dayNum} at {selectedTimeSlot}
                            </p>
                          </div>
                          <div className="text-right border-l border-luxury-border pl-6">
                            <p className="text-zinc-500 text-[10px]">TOTAL RATE</p>
                            <p className="text-2xl font-serif font-black text-gold-400">${totalPrice}</p>
                          </div>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Navigation Bar (Hidden on confirmation) */}
          {!isConfirmed && (
            <div className="p-6 border-t border-luxury-border bg-luxury-card flex items-center justify-between">
              {/* Previous button */}
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-1 text-xs text-luxury-muted font-sans font-bold uppercase tracking-widest hover:text-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <div />
              )}

              {/* Next/Confirm button */}
              {step < 4 ? (
                <button
                  disabled={
                    (step === 1 && selectedServices.length === 0) ||
                    (step === 3 && (!selectedDate || !selectedTimeSlot))
                  }
                  onClick={() => setStep(step + 1)}
                  className={`flex items-center gap-1.5 px-6 py-3 font-sans font-extrabold uppercase tracking-widest text-xs transition-all duration-300 ${
                    (step === 1 && selectedServices.length === 0) ||
                    (step === 3 && (!selectedDate || !selectedTimeSlot))
                      ? 'bg-zinc-800 text-zinc-600 border border-zinc-800 cursor-not-allowed'
                      : 'bg-gold-500 text-black hover:bg-gold-400'
                  }`}
                >
                  Next Step
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  form="booking-details-form"
                  className="px-8 py-3.5 bg-gold-500 text-black font-sans uppercase tracking-widest font-black text-xs hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/10"
                >
                  Confirm &amp; Book
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
