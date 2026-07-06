import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Clock, Compass, Heart, Award, ShieldCheck, Utensils, ChevronRight, MapPin, Phone } from 'lucide-react';

// Components
import Header from './components/Header';
import MenuSection from './components/MenuSection';
import ReservationSection from './components/ReservationSection';
import EventsSection from './components/EventsSection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

// Types and Data
import { MenuItem, CartItem, Reservation, DiningEvent, Review } from './types';
import { HERO_IMAGE, UPCOMING_EVENTS, INITIAL_REVIEWS } from './data';

export default function App() {
  // Application State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [events, setEvents] = useState<DiningEvent[]>(UPCOMING_EVENTS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Load cart from local storage on initial mount if available
  useEffect(() => {
    const savedCart = localStorage.getItem('saffron_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error loading cart state', e);
      }
    }

    const savedReservation = localStorage.getItem('saffron_reservation');
    if (savedReservation) {
      try {
        setReservation(JSON.parse(savedReservation));
      } catch (e) {
        console.error('Error loading reservation state', e);
      }
    }

    const savedEvents = localStorage.getItem('saffron_events');
    if (savedEvents) {
      try {
        setEvents(JSON.parse(savedEvents));
      } catch (e) {
        console.error('Error loading events state', e);
      }
    }

    const savedReviews = localStorage.getItem('saffron_reviews');
    if (savedReviews) {
      try {
        setReviews(JSON.parse(savedReviews));
      } catch (e) {
        console.error('Error loading reviews state', e);
      }
    }
  }, []);

  // Scroll spy to highlight active section in Navbar
  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ['hero', 'menu', 'events', 'reserve', 'contact'];
      
      // If we are at the very top, highlight hero
      if (window.scrollY < 50) {
        setActiveSection('hero');
        return;
      }

      // If we are at the very bottom, highlight contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        setActiveSection('contact');
        return;
      }

      let currentSection = 'hero';
      let maxVisibleHeight = 0;
      const headerHeight = 96; // Height of sticky header

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Calculate the height of the section visible in the viewport beneath the sticky header
          const visibleTop = Math.max(headerHeight, rect.top);
          const visibleBottom = Math.min(window.innerHeight, rect.bottom);
          const visibleHeight = Math.max(0, visibleBottom - visibleTop);

          if (visibleHeight > maxVisibleHeight) {
            maxVisibleHeight = visibleHeight;
            currentSection = id;
          }
        }
      }
      
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger initially
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Sync state helpers
  const updateCartAndSave = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('saffron_cart', JSON.stringify(newCart));
  };

  // Cart operations
  const handleAddToCart = (menuItem: MenuItem) => {
    const existingIndex = cart.findIndex((item) => item.menuItem.id === menuItem.id);
    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      updateCartAndSave(updated);
    } else {
      updateCartAndSave([...cart, { menuItem, quantity: 1 }]);
    }
  };

  const handleUpdateCartQty = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(itemId);
      return;
    }
    const updated = cart.map((item) => {
      if (item.menuItem.id === itemId) {
        return { ...item, quantity: newQty };
      }
      return item;
    });
    updateCartAndSave(updated);
  };

  const handleRemoveFromCart = (itemId: string) => {
    const updated = cart.filter((item) => item.menuItem.id !== itemId);
    updateCartAndSave(updated);
  };

  const handleClearCart = () => {
    updateCartAndSave([]);
  };

  // Reservation operations
  const handleAddReservation = (res: Reservation) => {
    setReservation(res);
    localStorage.setItem('saffron_reservation', JSON.stringify(res));
  };

  const handleClearReservation = () => {
    setReservation(null);
    localStorage.removeItem('saffron_reservation');
  };

  // RSVP / Booking operations on Events
  const handleEventRSVP = (eventId: string, ticketCount: number) => {
    const updatedEvents = events.map((event) => {
      if (event.id === eventId) {
        return {
          ...event,
          seatsBooked: Math.min(event.maxSeats, event.seatsBooked + ticketCount),
        };
      }
      return event;
    });
    setEvents(updatedEvents);
    localStorage.setItem('saffron_events', JSON.stringify(updatedEvents));
  };

  // Add guest review
  const handleAddReview = (newReview: Review) => {
    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('saffron_reviews', JSON.stringify(updatedReviews));
  };

  const scrollSectionIntoView = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf2] text-[#2c2010] selection:bg-[#cb9e53]/30 selection:text-[#2c2010]">
      {/* Premium Navigation Header */}
      <Header
        cart={cart}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveFromCart={handleRemoveFromCart}
        onOpenReservation={() => scrollSectionIntoView('reserve')}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Sections */}
      <main>
        
        {/* 1. Dramatic Parallax Welcome Hero */}
        <section
          id="hero"
          className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-[#cb9e53]/20"
        >
          {/* Background image underlay with warm light ivory radial gradient overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src={HERO_IMAGE}
              alt="Saffron Dining Room Interior"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-105 filter brightness-[0.8] contrast-[0.95] opacity-40"
            />
            {/* Ambient gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#fdfaf2] via-transparent to-[#fdfaf2]/40" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#fdfaf2]/40 to-[#fdfaf2]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8 py-16">
            
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#cb9e53]/30 bg-[#f5eed9]/80 backdrop-blur-sm text-[#7d5408]"
              >
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span className="font-display text-[10px] font-bold tracking-[0.25em] uppercase">
                  Michelin-caliber Royal Indian Gastronomy
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[0.2em] text-[#2c2010] leading-tight uppercase max-w-4xl mx-auto"
              >
                SAFFRON
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-serif italic text-lg sm:text-2xl text-[#9e700a] tracking-widest max-w-2xl mx-auto"
              >
                "Where the culinary legends of ancient maharajas meet the stars"
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="font-sans text-xs sm:text-sm text-[#2c2010]/80 max-w-xl mx-auto leading-relaxed"
            >
              Every platter served in our chambers is an heritage scroll. Experience slow-cooked black Bukhara lentils simmered for 18 hours, saffron-marinated organic paneer, and prime cuts baked over direct clay fires.
            </motion.p>

            {/* Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
            >
              <button
                onClick={() => scrollSectionIntoView('reserve')}
                className="w-full sm:w-auto px-8 py-4.5 bg-gradient-to-r from-[#7d5408] to-[#9e700a] text-white font-display font-extrabold text-xs uppercase tracking-widest rounded shadow-xl hover:shadow-[0_10px_30px_rgba(203,158,83,0.2)] transition-all duration-300 cursor-pointer"
              >
                Request Royal Table
              </button>
              <button
                onClick={() => scrollSectionIntoView('menu')}
                className="w-full sm:w-auto px-8 py-4.5 border border-[#cb9e53] bg-transparent text-[#7d5408] hover:bg-[#cb9e53]/10 rounded font-display font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                Explore Imperial Menu
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Quick trust / features panel */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-16 max-w-4xl mx-auto border-t border-[#cb9e53]/20 text-left">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#9e700a]">
                  <Clock className="w-4 h-4" />
                  <span className="font-display font-bold text-[10px] tracking-widest uppercase text-[#2c2010]">18-Hour Bukhara</span>
                </div>
                <p className="font-sans text-[11px] text-[#2c2010]/60 leading-normal">Slow charcoal simmered black lentils.</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#9e700a]">
                  <Compass className="w-4 h-4" />
                  <span className="font-display font-bold text-[10px] tracking-widest uppercase text-[#2c2010]">Direct Sourcing</span>
                </div>
                <p className="font-sans text-[11px] text-[#2c2010]/60 leading-normal">Kashmiri saffron threads hand plucked.</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#9e700a]">
                  <Heart className="w-4 h-4" />
                  <span className="font-display font-bold text-[10px] tracking-widest uppercase text-[#2c2010]">Sattvik Integrity</span>
                </div>
                <p className="font-sans text-[11px] text-[#2c2010]/60 leading-normal">Highly dedicated vegetarian kitchen lines.</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#9e700a]">
                  <Award className="w-4 h-4" />
                  <span className="font-display font-bold text-[10px] tracking-widest uppercase text-[#2c2010]">Royal Sitar Recital</span>
                </div>
                <p className="font-sans text-[11px] text-[#2c2010]/60 leading-normal">Classical ragas live every weekend night.</p>
              </div>
            </div>

          </div>
        </section>



        {/* 4. Menu Section (with integrated Cart) */}
        <MenuSection
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateCartQty={handleUpdateCartQty}
        />

        {/* 5. Cultural Events Section */}
        <EventsSection
          events={events}
          onRSVP={handleEventRSVP}
        />

        {/* 6. Reservation floor layout booking */}
        <ReservationSection
          cart={cart}
          onAddReservation={handleAddReservation}
          reservation={reservation}
          onClearReservation={handleClearReservation}
        />

        {/* 7. Reviews and Guestbook additions */}
        <ReviewsSection
          reviews={reviews}
          onAddReview={handleAddReview}
        />

        {/* 8. Royal Concierge / Contact Section */}
        <ContactSection />

      </main>

      {/* 8. Footer */}
      <Footer />
    </div>
  );
}
