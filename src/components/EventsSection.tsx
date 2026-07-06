import React, { useState } from 'react';
import { Calendar, Users, Sparkles, Star, DollarSign, Clock, CheckCircle, Ticket } from 'lucide-react';
import { DiningEvent } from '../types';
import { UPCOMING_EVENTS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface EventsSectionProps {
  events: DiningEvent[];
  onRSVP: (eventId: string, ticketCount: number) => void;
}

export default function EventsSection({ events, onRSVP }: EventsSectionProps) {
  const [selectedEvent, setSelectedEvent] = useState<DiningEvent | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [tickets, setTickets] = useState(2);
  const [successTicketId, setSuccessTicketId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenRsvp = (event: DiningEvent) => {
    setSelectedEvent(event);
    setSuccessTicketId(null);
    setRsvpName('');
    setRsvpEmail('');
    setTickets(2);
  };

  const handleSubmitRSVP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent || !rsvpName || !rsvpEmail) return;

    setIsSubmitting(true);

    setTimeout(() => {
      // Complete reservation
      onRSVP(selectedEvent.id, tickets);
      
      const ticketId = `TKT-${Math.floor(10000 + Math.random() * 90000)}`;
      setSuccessTicketId(ticketId);
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="events" className="py-24 bg-[#0c0905] relative border-b border-[#cb9e53]/10">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#cb9e53] via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif italic text-sm text-[#cb9e53] tracking-widest block mb-2 uppercase">
            Imperial Banqueting & Arts
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#ead8b0] tracking-widest uppercase">
            Events
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#cb9e53] to-transparent mx-auto my-4" />
          <p className="font-sans text-sm text-[#ead8b0]/70">
            Immerse yourself in authentic Indian classical arts and specialized culinary events curated to transform simple dinners into profound memories.
          </p>
        </div>

        {/* Events List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {events.map((event) => {
            const seatsRemaining = event.maxSeats - event.seatsBooked;
            const isSoldOut = seatsRemaining <= 0;

            return (
              <div
                key={event.id}
                className="bg-[#161009]/50 rounded-xl border border-[#cb9e53]/15 overflow-hidden flex flex-col justify-between hover:border-[#cb9e53]/45 transition-all duration-300 group"
              >
                <div>
                  {/* Event Banner Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0905] via-transparent to-transparent" />
                    
                    {/* Event Date tag */}
                    <div className="absolute bottom-4 left-4 bg-[#cb9e53] text-[#0c0905] px-3 py-1 rounded font-display font-bold text-[10px] tracking-widest uppercase shadow-md">
                      {event.date}
                    </div>
                  </div>

                  {/* Event Content */}
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start gap-2">
                      <span className="font-mono text-[9px] text-[#cb9e53] uppercase tracking-widest block">
                        Featuring: {event.artist || 'Specialist Curator'}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#cb9e53] flex items-center gap-0.5">
                        <DollarSign className="w-3 h-3" />
                        {event.pricePerPerson}/person
                      </span>
                    </div>

                    <h4 className="font-display text-lg font-bold text-white tracking-wide leading-snug">
                      {event.title}
                    </h4>

                    <p className="font-sans text-xs text-[#ead8b0]/75 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Footer Area */}
                <div className="p-6 border-t border-[#cb9e53]/10 bg-[#161009]/80 space-y-4">
                  <div className="flex justify-between items-center text-xs font-sans text-[#ead8b0]/60">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#cb9e53]" />
                      {event.time}
                    </span>

                    {/* Seat status indicator */}
                    {isSoldOut ? (
                      <span className="text-red-400 font-bold uppercase tracking-wider text-[10px]">
                        ● SOLD OUT
                      </span>
                    ) : (
                      <span className={`font-semibold tracking-wider text-[10px] ${
                        seatsRemaining < 15 ? 'text-orange-400' : 'text-emerald-400'
                      }`}>
                        ● {seatsRemaining} SEATS LEFT
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleOpenRsvp(event)}
                    disabled={isSoldOut}
                    className={`w-full py-3 rounded font-display font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                      isSoldOut
                        ? 'bg-gray-850 border border-gray-700 text-gray-500 cursor-not-allowed'
                        : 'bg-[#251808]/80 border border-[#cb9e53]/60 text-[#ead8b0] hover:bg-[#cb9e53] hover:text-[#0c0905]'
                    }`}
                  >
                    <Ticket className="w-4 h-4" />
                    {isSoldOut ? 'Sold Out' : 'Reserve Event Seat'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* RSVP Pop-up Modal */}
        <AnimatePresence>
          {selectedEvent && (
            <>
              {/* Modal Backdrop */}
              <div
                className="fixed inset-0 z-50 bg-[#000]/80 backdrop-blur-sm"
                onClick={() => setSelectedEvent(null)}
              />

              {/* Modal Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="fixed inset-x-4 top-10 md:top-24 max-w-md mx-auto z-50 bg-[#161009] border border-[#cb9e53] rounded-xl overflow-hidden shadow-2xl p-6 text-left"
              >
                {/* Close handle */}
                <div className="flex justify-between items-center border-b border-[#cb9e53]/15 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Ticket className="w-5 h-5 text-[#cb9e53]" />
                    <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                      Event Ticket RSVP
                    </h4>
                  </div>
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="p-1 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    ✕
                  </button>
                </div>

                {successTicketId ? (
                  // RSVP Success Pass Card
                  <div className="text-center space-y-5 py-6">
                    <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center text-emerald-400 mx-auto">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    
                    <div className="space-y-1">
                      <h5 className="font-display text-lg font-bold text-white uppercase tracking-wide">
                        RSVP Confirmed!
                      </h5>
                      <p className="font-serif italic text-xs text-[#cb9e53]">
                        We have prepared your seats in the classical hall
                      </p>
                    </div>

                    <div className="p-4 bg-[#0c0905] rounded border border-[#cb9e53]/10 text-left space-y-2">
                      <div className="flex justify-between text-xs border-b border-[#cb9e53]/10 pb-2">
                        <span className="text-[#ead8b0]/60">Event Title:</span>
                        <span className="text-white font-semibold">{selectedEvent.title}</span>
                      </div>
                      <div className="flex justify-between text-xs border-b border-[#cb9e53]/10 pb-2">
                        <span className="text-[#ead8b0]/60">Tickets Secured:</span>
                        <span className="text-white font-semibold font-mono">{tickets} Passes</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-[#ead8b0]/60">Guest Email:</span>
                        <span className="text-white font-mono truncate max-w-[180px]">{rsvpEmail}</span>
                      </div>
                    </div>

                    <div className="font-mono text-sm tracking-wider font-bold text-[#cb9e53] bg-[#251808] py-2 rounded border border-[#cb9e53]/30">
                      {successTicketId}
                    </div>

                    <p className="font-serif italic text-[10px] text-[#ead8b0]/40">
                      *Please arrive 15 minutes before the starting time. Event tickets will be collected at the grand foyer.
                    </p>

                    <button
                      onClick={() => setSelectedEvent(null)}
                      className="w-full py-3 bg-[#cb9e53] text-[#0c0905] rounded font-display font-semibold text-xs uppercase tracking-widest shadow-md hover:bg-white transition-colors"
                    >
                      Close Window
                    </button>
                  </div>
                ) : (
                  // RSVP Entry Form
                  <form onSubmit={handleSubmitRSVP} className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-[#cb9e53] uppercase block">
                        Selected Curation
                      </span>
                      <h5 className="font-display font-bold text-white text-base">
                        {selectedEvent.title}
                      </h5>
                      <span className="font-serif italic text-xs text-[#cb9e53] block">
                        Cost: ${selectedEvent.pricePerPerson}/person (Pay on event entry)
                      </span>
                    </div>

                    <hr className="border-[#cb9e53]/10" />

                    {/* Name */}
                    <div className="relative">
                      <input
                        type="text"
                        required
                        id="rsvp_name"
                        placeholder="Full Name *"
                        value={rsvpName}
                        onChange={(e) => setRsvpName(e.target.value)}
                        className="peer w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white placeholder-transparent focus:outline-none transition-all duration-300"
                      />
                      <label
                        htmlFor="rsvp_name"
                        className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider transition-all duration-300 pointer-events-none origin-[0] transform
                                   peer-placeholder-shown:text-xs peer-placeholder-shown:text-[#ead8b0]/50 peer-placeholder-shown:top-3.5
                                   peer-focus:text-[9px] peer-focus:text-[#cb9e53] peer-focus:top-1.5"
                      >
                        Full Name *
                      </label>
                    </div>

                    {/* Email */}
                    <div className="relative">
                      <input
                        type="email"
                        required
                        id="rsvp_email"
                        placeholder="Email Address *"
                        value={rsvpEmail}
                        onChange={(e) => setRsvpEmail(e.target.value)}
                        className="peer w-full bg-[#0c0905] border border-[#cb9e53]/20 focus:border-[#cb9e53] rounded pt-6 pb-2 px-3.5 text-xs text-white placeholder-transparent focus:outline-none transition-all duration-300"
                      />
                      <label
                        htmlFor="rsvp_email"
                        className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider transition-all duration-300 pointer-events-none origin-[0] transform
                                   peer-placeholder-shown:text-xs peer-placeholder-shown:text-[#ead8b0]/50 peer-placeholder-shown:top-3.5
                                   peer-focus:text-[9px] peer-focus:text-[#cb9e53] peer-focus:top-1.5"
                      >
                        Email Address *
                      </label>
                    </div>

                    {/* Quantity selectors */}
                    <div className="relative pt-4.5 pb-2">
                      <span className="absolute left-3.5 top-1.5 text-[9px] font-display font-bold text-[#cb9e53] uppercase tracking-wider pointer-events-none">
                        Quantity of Seats *
                      </span>
                      <div className="flex items-center bg-[#0c0905] border border-[#cb9e53]/20 rounded overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setTickets(Math.max(1, tickets - 1))}
                          className="p-2.5 text-[#cb9e53] hover:bg-[#251808] font-mono text-sm w-12"
                        >
                          -
                        </button>
                        <span className="flex-1 text-center font-mono text-xs font-semibold text-white">
                          {tickets} {tickets === 1 ? 'Seat' : 'Seats'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setTickets(Math.min(selectedEvent.maxSeats - selectedEvent.seatsBooked, tickets + 1))}
                          className="p-2.5 text-[#cb9e53] hover:bg-[#251808] font-mono text-sm w-12"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Total cost estimate */}
                    <div className="flex justify-between items-center p-3 bg-[#0c0905] rounded border border-[#cb9e53]/10">
                      <span className="font-display text-[9px] text-[#cb9e53] font-bold uppercase">
                        Estimated Entry Cost:
                      </span>
                      <span className="font-mono text-xs font-bold text-white">
                        ${(selectedEvent.pricePerPerson * tickets).toFixed(2)} USD
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-gradient-to-r from-[#cb9e53] to-[#dcbe7f] hover:from-[#dcbe7f] hover:to-[#cb9e53] text-[#0c0905] font-display font-bold text-xs uppercase tracking-widest rounded shadow-lg transition-all cursor-pointer"
                    >
                      {isSubmitting ? 'Securing Seat Pass...' : 'Secure Event Seat'}
                    </button>
                  </form>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
