import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Trash2, Plus, Minus, Sparkles, Clock, CalendarDays } from 'lucide-react';
import { CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  cart: CartItem[];
  onUpdateCartQty: (itemId: string, newQty: number) => void;
  onRemoveFromCart: (itemId: string) => void;
  onOpenReservation: () => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function Header({
  cart,
  onUpdateCartQty,
  onRemoveFromCart,
  onOpenReservation,
  activeSection,
  setActiveSection,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const totalItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotal = cart.reduce((acc, curr) => acc + curr.menuItem.price * curr.quantity, 0);
  const serviceCharge = subtotal * 0.10; // 10% Royal Service charge
  const localTax = subtotal * 0.0825; // 8.25% State tax
  const totalCost = subtotal + serviceCharge + localTax;

  const menuLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'Menu', id: 'menu' },
    { name: 'Events', id: 'events' },
    { name: 'Reserve', id: 'reserve' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Estimate the dining duration based on selected items
  const getEstimatedDuration = () => {
    if (cart.length === 0) return 0;
    const categories = new Set(cart.map(item => item.menuItem.category));
    let baseTime = 45; // baseline
    if (categories.has('appetizers')) baseTime += 20;
    if (categories.has('mains')) baseTime += 30;
    if (categories.has('desserts')) baseTime += 15;
    return baseTime;
  };

  return (
    <header className="sticky top-0 z-50 bg-[#fdfaf2]/95 border-b border-[#cb9e53]/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          
          {/* Brand/Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleLinkClick('hero')}>
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full border-2 border-[#cb9e53] bg-[#ebdcc4]/50 text-[#7d5408] font-display font-semibold shadow-[0_0_15px_rgba(203,158,83,0.1)]">
              S
              <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-[#7d5408] animate-pulse" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-[0.2em] text-[#2c2010] leading-none">
                SAFFRON
              </h1>
              <span className="font-serif italic text-[10px] text-[#7d5408] tracking-widest block mt-1">
                ROYAL INDIAN CUISINE
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`font-sans font-medium text-sm tracking-wider uppercase transition-all duration-300 relative py-2 ${
                  activeSection === link.id
                    ? 'text-[#7d5408]'
                    : 'text-[#2c2010]/70 hover:text-[#7d5408]'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#cb9e53]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Actions: Cart, Reservation CTA, Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            {/* Dining Feast Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 rounded-full border border-[#cb9e53]/30 bg-[#f5eed9] hover:bg-[#ebdcc4] transition-all duration-300 text-[#2c2010] hover:text-[#7d5408] group cursor-pointer"
              id="dining-feast-cart"
            >
              <ShoppingBag className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#7d5408] text-white font-mono text-[10px] font-bold">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Quick Reservation Button */}
            <button
              onClick={onOpenReservation}
              className="hidden lg:flex items-center gap-2 px-6 py-3 border border-[#cb9e53] bg-gradient-to-r from-[#7d5408] to-[#9e700a] text-white hover:opacity-90 transition-all duration-500 font-display font-medium text-xs uppercase tracking-widest rounded shadow-[0_4px_15px_rgba(203,158,83,0.15)] hover:shadow-[0_4px_25px_rgba(203,158,83,0.25)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              id="reserve-nav-btn"
            >
              <CalendarDays className="w-4 h-4" />
              Reserve Royal Table
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 md:hidden rounded border border-[#cb9e53]/30 text-[#2c2010] hover:text-[#7d5408] bg-[#f5eed9] cursor-pointer"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-[#cb9e53]/20 bg-[#fdfaf2]/98 px-4 pt-2 pb-6 space-y-3"
          >
            {menuLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`block w-full text-left font-display font-medium text-base tracking-widest uppercase py-3 border-b border-[#cb9e53]/10 ${
                  activeSection === link.id ? 'text-[#7d5408]' : 'text-[#2c2010]/70'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full mt-4 flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#7d5408] to-[#9e700a] text-white font-display font-semibold text-xs uppercase tracking-widest rounded shadow-lg cursor-pointer"
            >
              <CalendarDays className="w-4 h-4" />
              Reserve Royal Table
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-out Feast Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-50 bg-[#000]/70 backdrop-blur-sm"
              onClick={() => setIsCartOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#fdfaf2] border-l border-[#cb9e53]/30 shadow-[0_0_50px_rgba(0,0,0,0.15)] flex flex-col"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-[#cb9e53]/20 flex items-center justify-between bg-[#f5eed9]">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#7d5408]" />
                  <h3 className="font-display text-lg font-bold text-[#2c2010] tracking-wider uppercase">
                    Your Royal Feast
                  </h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-full border border-[#cb9e53]/30 text-[#2c2010] hover:text-[#7d5408] hover:bg-[#ebdcc4] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body / Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full border border-dashed border-[#cb9e53]/40 flex items-center justify-center text-[#7d5408]/50">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="font-display text-base font-semibold text-[#2c2010]">
                        The Banquet Table is Empty
                      </p>
                      <p className="font-serif italic text-xs text-[#2c2010]/60 mt-1 max-w-xs mx-auto">
                        Add items from our Imperial Menu to estimate your custom multi-course feast and plan your booking.
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Time & Flow Estimator Card */}
                    <div className="p-4 rounded border border-[#cb9e53]/30 bg-[#ebdcc4]/40 flex items-center gap-3">
                      <Clock className="w-5 h-5 text-[#7d5408]" />
                      <div className="text-xs">
                        <span className="font-display font-semibold block text-[#7d5408] uppercase tracking-wider">
                          ESTIMATED BANQUET FLOW
                        </span>
                        <span className="text-[#2c2010]/80">
                          Your selected courses will flow beautifully over approximately{' '}
                          <strong className="text-[#7d5408]">{getEstimatedDuration()} minutes</strong> of curated fine dining.
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div
                          key={item.menuItem.id}
                          className="flex gap-4 p-3 rounded bg-[#fdfbf7] border border-[#cb9e53]/20 relative group hover:border-[#cb9e53]/40 transition-all duration-300"
                        >
                          <img
                            src={item.menuItem.image}
                            alt={item.menuItem.name}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 object-cover rounded border border-[#cb9e53]/20"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                              <h4 className="font-display text-xs font-semibold text-[#2c2010] tracking-wide truncate pr-4">
                                {item.menuItem.name}
                              </h4>
                              <span className="font-mono text-xs font-bold text-[#7d5408]">
                                ${(item.menuItem.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                            <span className="font-serif italic text-[10px] text-[#7d5408]">
                              ${item.menuItem.price.toFixed(2)} each
                            </span>

                            {/* Quantity Adjusters */}
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => onUpdateCartQty(item.menuItem.id, item.quantity - 1)}
                                  className="p-1 rounded-full border border-[#cb9e53]/20 bg-[#fcf9f2] text-[#2c2010] hover:bg-[#cb9e53] hover:text-white transition-colors cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="font-mono text-xs font-semibold text-[#2c2010] px-1">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateCartQty(item.menuItem.id, item.quantity + 1)}
                                  className="p-1 rounded-full border border-[#cb9e53]/20 bg-[#fcf9f2] text-[#2c2010] hover:bg-[#cb9e53] hover:text-white transition-colors cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <button
                                onClick={() => onRemoveFromCart(item.menuItem.id)}
                                className="text-red-600 hover:text-red-500 p-1 rounded hover:bg-red-500/10 transition-colors cursor-pointer"
                                title="Remove item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-[#cb9e53]/20 bg-[#f5eed9] space-y-4">
                  <div className="space-y-1.5 font-sans text-xs">
                    <div className="flex justify-between text-[#2c2010]/70">
                      <span>Menu Subtotal</span>
                      <span className="font-mono">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[#2c2010]/70">
                      <span className="flex items-center gap-1">
                        Royal Gratuity (10%)
                        <span className="text-[10px] text-[#7d5408] border border-[#cb9e53]/30 px-1 rounded">Pre-tax</span>
                      </span>
                      <span className="font-mono">${serviceCharge.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[#2c2010]/70">
                      <span>State Dining Tax (8.25%)</span>
                      <span className="font-mono">${localTax.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-[#cb9e53]/10 my-2 pt-2 flex justify-between text-[#2c2010] font-display font-bold text-sm tracking-widest">
                      <span>TOTAL ESTIMATE</span>
                      <span className="font-mono text-[#7d5408]">${totalCost.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      onOpenReservation();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#7d5408] to-[#9e700a] text-white font-display font-bold text-xs uppercase tracking-widest rounded shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    <CalendarDays className="w-4 h-4" />
                    Book Table With This Feast
                  </button>
                  <p className="text-center font-serif italic text-[10px] text-[#2c2010]/50">
                    *This calculates your custom menu timeline. No upfront deposit required; payments are finalized at the royal banquet.
                  </p>
                </div>
              )}

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
