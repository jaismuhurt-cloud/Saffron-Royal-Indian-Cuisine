import React, { useState } from 'react';
import { Calendar, Clock, Users, ShieldAlert, Check, Copy, Printer, Utensils, Star, HelpCircle } from 'lucide-react';
import { Reservation, CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ReservationSectionProps {
  cart: CartItem[];
  onAddReservation: (res: Reservation) => void;
  reservation: Reservation | null;
  onClearReservation: () => void;
}

export default function ReservationSection({
  cart,
  onAddReservation,
  reservation,
  onClearReservation,
}: ReservationSectionProps) {
  // Local state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('7:30 PM');
  const [guests, setGuests] = useState(2);
  const [seatingPreference, setSeatingPreference] = useState<'Saffron Room (Indoor Fine Dining)' | 'Royal Lounge (Pillowed Divans)' | 'Shalimar Garden (Outdoor Courtyard)'>('Saffron Room (Indoor Fine Dining)');
  const [occasion, setOccasion] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const zones = [
    {
      name: 'Saffron Room (Indoor Fine Dining)' as const,
      description: 'Opulent indoor tables set beneath hand-painted royal arches, glimmering custom glass chandeliers, and curated oil paintings. Recommended for family celebrations and formal fine dining.',
      capacity: 'Table size: 2 to 12 guests',
      atmosphere: 'Serene, Elegant, Air-conditioned',
    },
    {
      name: 'Royal Lounge (Pillowed Divans)' as const,
      description: 'Authentic Indian lounge arrangement featuring low brass tables and pillowed silk divans. Offers a direct sightline to the live classical Sitar and Tabla musicians.',
      capacity: 'Table size: 2 to 6 guests',
      atmosphere: 'Immersive, Intimate, Musical',
    },
    {
      name: 'Shalimar Garden (Outdoor Courtyard)' as const,
      description: 'An open-air stone-paved courtyard filled with night-blooming jasmine, marigold flower garlands, and glowing copper fire pits under the evening stars.',
      capacity: 'Table size: 2 to 10 guests',
      atmosphere: 'Romantic, Alfresco, Warm firelight',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) return;

    setIsSubmitting(true);

    // Simulate booking process with a spinning golden loader
    setTimeout(() => {
      const generatedId = `SRIC-${Math.floor(100000 + Math.random() * 900000)}`;
      const tableNum = Math.floor(1 + Math.random() * 24);

      const newRes: Reservation = {
        id: generatedId,
        name,
        email,
        phone,
        date,
        time,
        guests,
        seatingPreference,
        occasion: occasion || undefined,
        specialRequests: specialRequests || undefined,
        status: 'confirmed',
        tableNumber: tableNum,
      };

      onAddReservation(newRes);
      setIsSubmitting(false);
    }, 2500);
  };

  const copyCode = () => {
    if (!reservation) return;
    navigator.clipboard.writeText(reservation.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="reserve" className="py-24 bg-[#080503] relative border-b border-[#cb9e53]/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif italic text-sm text-[#cb9e53] tracking-widest block mb-2 uppercase">
            Secure Your Banqueting Table
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#ead8b0] tracking-widest uppercase">
            Reserve
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#cb9e53] to-transparent mx-auto my-4" />
          <p className="font-sans text-sm text-[#ead8b0]/70">
            Due to our small boutique scale and slow-cooking techniques, we recommend reserving table seating 3–5 days in advance. Standard walk-ins are highly limited.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Reservation Hub */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {isSubmitting ? (
                // Golden loading state
                <motion.div
                  key="submitting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-12 rounded-xl border border-[#cb9e53]/20 bg-[#161009] flex flex-col items-center justify-center text-center min-h-[500px]"
                >
                  <div className="relative w-24 h-24 mb-6">
                    {/* Golden Mandalas rotating */}
                    <div className="absolute inset-0 border-2 border-dashed border-[#cb9e53] rounded-full animate-spin-slow" />
                    <div className="absolute inset-2 border border-dotted border-[#dcbe7f] rounded-full animate-spin" style={{ animationDirection: 'reverse' }} />
                    <div className="absolute inset-0 flex items-center justify-center text-[#cb9e53]">
                      <Star className="w-8 h-8 fill-current animate-pulse" />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#ead8b0] uppercase tracking-widest">
                    Allocating Shahi Seatings
                  </h3>
                  <p className="font-serif italic text-xs text-[#cb9e53] mt-2">
                    Finding the perfect dining space & coordinating guest kitchen preparation...
                  </p>
                  <p className="font-sans text-xs text-[#ead8b0]/50 mt-4 max-w-sm">
                    Assigning a royal steward, preparing custom cutlery settings, and loading chosen recipes to our clay oven queues.
                  </p>
                </motion.div>
              ) : reservation ? (
                // Invitation Card display
                <motion.div
                  key="invitation"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-1 border-2 border-[#cb9e53] rounded-xl bg-gradient-to-b from-[#251808] to-[#0c0905] shadow-[0_15px_50px_rgba(203,158,83,0.15)] relative overflow-hidden"
                >
                  {/* Decorative Corner Borders */}
                  <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-[#cb9e53]" />
                  <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-[#cb9e53]" />
                  <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-[#cb9e53]" />
                  <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-[#cb9e53]" />

                  <div className="m-4 border border-[#cb9e53]/30 p-6 sm:p-8 space-y-6 bg-[#0c0905]/95">
                    
                    {/* Header */}
                    <div className="text-center space-y-2 pb-6 border-b border-[#cb9e53]/20">
                      <div className="inline-flex items-center gap-1.5 text-[#cb9e53] font-display font-bold text-xs uppercase tracking-[0.25em]">
                        <Utensils className="w-4 h-4" />
                        Imperial Invitation
                      </div>
                      <h4 className="font-display text-2xl font-bold text-[#ead8b0] tracking-wider uppercase">
                        Saffron Royal Cuisine
                      </h4>
                      <p className="font-serif italic text-xs text-[#ead8b0]/50">
                        This pass grants exclusive entry to the fine culinary chambers
                      </p>
                    </div>

                    {/* Booking Details Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center py-4 border-b border-[#cb9e53]/15">
                      <div>
                        <span className="font-display text-[9px] font-bold text-[#cb9e53] uppercase tracking-wider block">
                          Diner Name
                        </span>
                        <span className="font-sans text-xs font-semibold text-[#ead8b0] truncate block max-w-[120px] mx-auto mt-1">
                          {reservation.name}
                        </span>
                      </div>
                      <div>
                        <span className="font-display text-[9px] font-bold text-[#cb9e53] uppercase tracking-wider block">
                          Table Assigned
                        </span>
                        <span className="font-sans text-xs font-bold text-white block mt-1">
                          Table #{reservation.tableNumber}
                        </span>
                      </div>
                      <div>
                        <span className="font-display text-[9px] font-bold text-[#cb9e53] uppercase tracking-wider block">
                          Party Count
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#ead8b0] block mt-1">
                          {reservation.guests} Guests
                        </span>
                      </div>
                      <div>
                        <span className="font-display text-[9px] font-bold text-[#cb9e53] uppercase tracking-wider block">
                          Dining Zone
                        </span>
                        <span className="font-serif italic text-[11px] text-[#ead8b0] truncate block max-w-[120px] mx-auto mt-1">
                          {reservation.seatingPreference.split('(')[0]}
                        </span>
                      </div>
                    </div>

                    {/* Date Time slot */}
                    <div className="flex justify-between items-center bg-[#161009] p-4 rounded border border-[#cb9e53]/10">
                      <div className="text-left">
                        <span className="font-display text-[9px] font-bold text-[#cb9e53] uppercase tracking-widest block">
                          SCHEDULED ARRIVAL
                        </span>
                        <span className="font-sans text-xs font-bold text-[#ead8b0] block mt-0.5">
                          {reservation.date}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="font-display text-[9px] font-bold text-[#cb9e53] uppercase tracking-widest block">
                          ARRIVAL HOUR
                        </span>
                        <span className="font-mono text-xs font-bold text-white block mt-0.5">
                          {reservation.time}
                        </span>
                      </div>
                    </div>

                    {/* Special requests block */}
                    {reservation.specialRequests && (
                      <div className="p-3 bg-[#0c0905] border-l-2 border-[#cb9e53] rounded text-left">
                        <span className="font-display text-[9px] text-[#cb9e53] uppercase tracking-wider block">
                          Steward Preparation Notes:
                        </span>
                        <p className="font-sans text-xs text-[#ead8b0]/70 italic mt-1 leading-relaxed">
                          "{reservation.specialRequests}"
                        </p>
                      </div>
                    )}

                    {/* Fake Barcode and Confirmation */}
                    <div className="space-y-3 pt-4 border-t border-[#cb9e53]/15 flex flex-col items-center">
                      <span className="font-display text-[9px] font-bold text-[#cb9e53] uppercase tracking-wider block">
                        CONFIRMATION CODE
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-base font-bold text-white tracking-widest bg-[#251808]/80 px-4 py-1.5 rounded border border-[#cb9e53]/30">
                          {reservation.id}
                        </span>
                        <button
                          onClick={copyCode}
                          className="p-2 rounded border border-[#cb9e53]/30 text-[#cb9e53] hover:bg-[#cb9e53] hover:text-[#0c0905] transition-colors"
                          title="Copy Confirmation Code"
                        >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Barcode effect using multiple spans */}
                      <div className="w-48 h-8 flex gap-0.5 opacity-60 bg-white p-1 rounded mt-2 select-none">
                        {Array.from({ length: 42 }).map((_, idx) => {
                          const widths = ['w-[1px]', 'w-[2px]', 'w-[3px]', 'w-[1px]'];
                          const bg = idx % 3 === 0 ? 'bg-transparent' : 'bg-black';
                          const width = widths[idx % widths.length];
                          return <div key={idx} className={`${width} h-full ${bg}`} />;
                        })}
                      </div>
                      <span className="font-mono text-[9px] text-[#ead8b0]/40">
                        *PRESENT THIS CARD ON ENTRY
                      </span>
                    </div>

                    {/* Reservation instructions info block */}
                    <div className="p-3 rounded bg-red-950/15 border border-red-900/30 flex gap-2 text-left">
                      <ShieldAlert className="w-4 h-4 text-[#cb9e53] shrink-0 mt-0.5" />
                      <div className="text-[10px] text-[#ead8b0]/75 space-y-1">
                        <span className="font-display font-bold text-[#cb9e53] uppercase">
                          Banqueting Guidelines
                        </span>
                        <p>We honor a grace period of 15 minutes. Dress code is **Smart Casual** or traditional attire. Dress shorts and athletic shoes are discouraged.</p>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-4 pt-2">
                      <button
                        onClick={onClearReservation}
                        className="flex-1 py-3 border border-[#cb9e53]/30 text-[#cb9e53] hover:border-[#cb9e53] rounded font-display font-semibold text-xs uppercase tracking-widest transition-colors"
                      >
                        Book Another Table
                      </button>
                      <button
                        onClick={handlePrint}
                        className="flex-1 py-3 bg-gradient-to-r from-[#cb9e53] to-[#dcbe7f] text-[#0c0905] rounded font-display font-semibold text-xs uppercase tracking-widest shadow-md hover:opacity-90 flex items-center justify-center gap-1.5 transition-opacity"
                      >
                        <Printer className="w-4 h-4" />
                        Print Invitation Pass
                      </button>
                    </div>

                  </div>
                </motion.div>
              ) : (
                // Booking Form
                <motion.div
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 sm:p-8 rounded-xl border border-[#cb9e53]/20 bg-[#161009] shadow-lg text-left"
                >
                  <h3 className="font-display text-lg font-bold text-[#ead8b0] uppercase tracking-wider mb-6 pb-2 border-b border-[#cb9e53]/15 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#cb9e53]" />
                    Book Royal Banquet Table
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Grid Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="relative">
                        <input
                          type="text"
                          required
                          id="reserve_name"
                          placeholder="Full Name *"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="peer w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white placeholder-transparent focus:outline-none transition-all duration-300"
                        />
                        <label
                          htmlFor="reserve_name"
                          className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider transition-all duration-300 pointer-events-none origin-[0] transform
                                     peer-placeholder-shown:text-xs peer-placeholder-shown:text-[#ead8b0]/50 peer-placeholder-shown:top-3.5
                                     peer-focus:text-[9px] peer-focus:text-[#cb9e53] peer-focus:top-1.5"
                        >
                          Full Name *
                        </label>
                      </div>

                      {/* Phone */}
                      <div className="relative">
                        <input
                          type="tel"
                          required
                          id="reserve_phone"
                          placeholder="Phone Number *"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="peer w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white placeholder-transparent focus:outline-none transition-all duration-300"
                        />
                        <label
                          htmlFor="reserve_phone"
                          className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider transition-all duration-300 pointer-events-none origin-[0] transform
                                     peer-placeholder-shown:text-xs peer-placeholder-shown:text-[#ead8b0]/50 peer-placeholder-shown:top-3.5
                                     peer-focus:text-[9px] peer-focus:text-[#cb9e53] peer-focus:top-1.5"
                        >
                          Phone Number *
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email */}
                      <div className="relative">
                        <input
                          type="email"
                          required
                          id="reserve_email"
                          placeholder="Email Address *"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="peer w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white placeholder-transparent focus:outline-none transition-all duration-300"
                        />
                        <label
                          htmlFor="reserve_email"
                          className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider transition-all duration-300 pointer-events-none origin-[0] transform
                                     peer-placeholder-shown:text-xs peer-placeholder-shown:text-[#ead8b0]/50 peer-placeholder-shown:top-3.5
                                     peer-focus:text-[9px] peer-focus:text-[#cb9e53] peer-focus:top-1.5"
                        >
                          Email Address *
                        </label>
                      </div>

                      {/* Guests selection */}
                      <div className="relative pt-4.5 pb-2">
                        <span className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider pointer-events-none">
                          Number of Diners *
                        </span>
                        <div className="flex items-center bg-[#0c0905] border border-[#cb9e53]/20 rounded overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setGuests(Math.max(1, guests - 1))}
                            className="p-2 text-[#cb9e53] hover:bg-[#251808] transition-colors font-mono font-bold text-sm w-12"
                          >
                            -
                          </button>
                          <span className="flex-1 text-center font-mono text-xs font-semibold text-white">
                            {guests} {guests === 1 ? 'Guest' : 'Guests'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setGuests(Math.min(16, guests + 1))}
                            className="p-2 text-[#cb9e53] hover:bg-[#251808] transition-colors font-mono font-bold text-sm w-12"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Booking Date */}
                      <div className="relative">
                        <input
                          type="date"
                          required
                          id="reserve_date"
                          min={new Date().toISOString().split('T')[0]}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white focus:outline-none"
                        />
                        <label
                          htmlFor="reserve_date"
                          className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider pointer-events-none"
                        >
                          Preferred Date *
                        </label>
                      </div>

                      {/* Dining Slot */}
                      <div className="relative">
                        <select
                          id="reserve_time"
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="peer w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white focus:outline-none cursor-pointer appearance-none"
                        >
                          <option value="5:30 PM">5:30 PM (Sunset Dining)</option>
                          <option value="6:30 PM">6:30 PM (Mellow Twilight)</option>
                          <option value="7:30 PM">7:30 PM (Prime Sitar Hour)</option>
                          <option value="8:30 PM">8:30 PM (Late Night Jazz)</option>
                          <option value="9:30 PM">9:30 PM (Midnight Feasting)</option>
                        </select>
                        <label
                          htmlFor="reserve_time"
                          className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider pointer-events-none"
                        >
                          Dining Hour Slot *
                        </label>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 pt-4 text-[#cb9e53]">
                          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Occasion Option */}
                    <div className="relative">
                      <select
                        id="reserve_occasion"
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="peer w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white focus:outline-none cursor-pointer appearance-none"
                      >
                        <option value="">Casual Imperial Feast</option>
                        <option value="Anniversary">Wedding Anniversary</option>
                        <option value="Birthday">Birthday Milestone</option>
                        <option value="Romantic Date">Romantic Couple Date</option>
                        <option value="Business Gala">Corporate Board Meeting</option>
                      </select>
                      <label
                        htmlFor="reserve_occasion"
                        className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider pointer-events-none"
                      >
                        Dining Occasion
                      </label>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 pt-4 text-[#cb9e53]">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                        </svg>
                      </div>
                    </div>

                    {/* Seating preference hidden selection */}
                    <div>
                      <label className="text-[10px] font-display font-bold text-[#cb9e53] uppercase tracking-wider block mb-1">
                        Seating Dining Chambers Preference *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {zones.map((zone) => {
                          const isSelected = seatingPreference === zone.name;
                          return (
                            <button
                              key={zone.name}
                              type="button"
                              onClick={() => setSeatingPreference(zone.name)}
                              className={`p-3 rounded border text-left flex flex-col justify-between transition-all duration-300 ${
                                isSelected
                                  ? 'bg-[#251808] border-[#cb9e53] text-[#ead8b0]'
                                  : 'bg-[#0c0905] border-[#cb9e53]/15 text-[#ead8b0]/60 hover:border-[#cb9e53]/40'
                              }`}
                            >
                              <span className="font-display font-bold text-[10px] tracking-wide uppercase leading-tight">
                                {zone.name.split(' (')[0]}
                              </span>
                              <span className="text-[8px] italic text-[#cb9e53] block mt-1">
                                {zone.atmosphere.split(', ')[0]} Atmos
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Special requests comments */}
                    <div className="relative">
                      <textarea
                        required={false}
                        id="reserve_requests"
                        rows={2}
                        placeholder="Special Requests or Food Allergies"
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        className="peer w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white placeholder-transparent focus:outline-none resize-none transition-all duration-300"
                      />
                      <label
                        htmlFor="reserve_requests"
                        className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider transition-all duration-300 pointer-events-none origin-[0] transform
                                   peer-placeholder-shown:text-xs peer-placeholder-shown:text-[#ead8b0]/50 peer-placeholder-shown:top-3.5
                                   peer-focus:text-[9px] peer-focus:text-[#cb9e53] peer-focus:top-1.5"
                      >
                        Special Requests or Food Allergies
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-4 flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#cb9e53] to-[#dcbe7f] hover:from-[#dcbe7f] hover:to-[#cb9e53] text-[#0c0905] font-display font-bold text-xs uppercase tracking-widest rounded shadow-lg transition-all duration-300 cursor-pointer"
                    >
                      <Clock className="w-4 h-4 animate-pulse" />
                      Dispatch Table Request
                    </button>
                    
                    <p className="text-center font-serif italic text-[10px] text-[#ead8b0]/40">
                      *By submitting, you agree to our 15-minute table grace policy. Cancel freely via invitation links.
                    </p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Chamber visualizer */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display text-xs font-bold tracking-widest text-[#cb9e53] uppercase flex items-center gap-2">
              <Users className="w-4 h-4" />
              Chamber Atmosphere Guide
            </h3>

            {/* Selected chamber display */}
            <div className="p-6 rounded-xl border border-[#cb9e53]/20 bg-[#161009] space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-display text-base font-bold text-white tracking-wide">
                  {seatingPreference}
                </h4>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              </div>

              <p className="font-sans text-xs text-[#ead8b0]/80 leading-relaxed">
                {zones.find((z) => z.name === seatingPreference)?.description}
              </p>

              <hr className="border-[#cb9e53]/10" />

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded bg-[#0c0905] border border-[#cb9e53]/10">
                  <span className="font-display text-[9px] text-[#cb9e53] font-bold uppercase block">
                    Capacity Profile
                  </span>
                  <span className="text-[#ead8b0]/80 block mt-1 font-medium">
                    {zones.find((z) => z.name === seatingPreference)?.capacity}
                  </span>
                </div>
                <div className="p-3 rounded bg-[#0c0905] border border-[#cb9e53]/10">
                  <span className="font-display text-[9px] text-[#cb9e53] font-bold uppercase block">
                    Environment Match
                  </span>
                  <span className="text-[#ead8b0]/80 block mt-1 font-medium">
                    {zones.find((z) => z.name === seatingPreference)?.atmosphere}
                  </span>
                </div>
              </div>
            </div>



          </div>

        </div>
      </div>
    </section>
  );
}
