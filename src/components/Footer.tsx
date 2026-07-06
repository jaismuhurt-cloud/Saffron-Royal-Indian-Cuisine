import React from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Sparkles, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  // Determine if open based on system hours (5:00 PM to 11:30 PM)
  const isRestaurantOpen = () => {
    const hours = new Date().getHours();
    const minutes = new Date().getMinutes();
    const decimalTime = hours + minutes / 60;
    return decimalTime >= 17 && decimalTime < 23.5;
  };

  return (
    <footer className="bg-[#050302] text-[#ead8b0]/70 py-16 border-t border-[#cb9e53]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left mb-12">
          
          {/* Column 1: Brand & Legacy info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full border border-[#cb9e53] bg-[#161009] flex items-center justify-center font-display font-semibold text-[#cb9e53] text-sm">
                S
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-white tracking-widest leading-none">
                  SAFFRON
                </h4>
                <span className="font-serif italic text-[9px] text-[#cb9e53] tracking-wider block mt-0.5">
                  ROYAL INDIAN CUISINE
                </span>
              </div>
            </div>
            
            <p className="font-sans text-xs text-[#ead8b0]/60 leading-relaxed">
              Resurrecting the ancient recipes of Awadhi, Kashmiri, and Mughal courts with modern, Michelin-grade culinary precision. Saffron is our gold, hospitality is our sacred duty.
            </p>

            <div className="flex gap-3 pt-2">
              <a href="#instagram" className="p-2 rounded border border-[#cb9e53]/15 hover:border-[#cb9e53] hover:text-[#cb9e53] transition-colors bg-[#0c0905]">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="p-2 rounded border border-[#cb9e53]/15 hover:border-[#cb9e53] hover:text-[#cb9e53] transition-colors bg-[#0c0905]">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#twitter" className="p-2 rounded border border-[#cb9e53]/15 hover:border-[#cb9e53] hover:text-[#cb9e53] transition-colors bg-[#0c0905]">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Dining Hours */}
          <div className="space-y-4">
            <h5 className="font-display text-xs font-bold tracking-widest text-white uppercase flex items-center gap-1.5 border-b border-[#cb9e53]/10 pb-2">
              <Clock className="w-4 h-4 text-[#cb9e53]" />
              Banqueting Hours
            </h5>
            
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span>Monday - Thursday:</span>
                <span className="text-white font-mono">5:00 PM - 11:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Friday - Saturday:</span>
                <span className="text-white font-mono">5:00 PM - 11:30 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday Feast:</span>
                <span className="text-white font-mono">4:30 PM - 10:30 PM</span>
              </div>
            </div>

            {/* Live active status */}
            <div className="pt-2">
              {isRestaurantOpen() ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/20 rounded">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  KITCHENS ARE LIVE NOW
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-950/40 text-[#cb9e53] font-mono text-[10px] font-bold border border-[#cb9e53]/20 rounded">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  KITCHENS OPEN AT 5:00 PM
                </span>
              )}
            </div>
          </div>

          {/* Column 3: Contact details */}
          <div className="space-y-4">
            <h5 className="font-display text-xs font-bold tracking-widest text-white uppercase flex items-center gap-1.5 border-b border-[#cb9e53]/10 pb-2">
              <MapPin className="w-4 h-4 text-[#cb9e53]" />
              Saffron
            </h5>
            
            <div className="space-y-3 text-xs">
              <p className="leading-relaxed">
                12-A, Block H, Connaught Place<br />
                Near India Gate<br />
                New Delhi, Delhi 110001, India
              </p>
              
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#cb9e53]" />
                <span className="text-white font-mono">+91 11 4153 9999 / +91 98100 12345</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#cb9e53]" />
                <span className="text-white font-mono">reservations@saffron-royal.in</span>
              </div>
            </div>
          </div>

          {/* Column 4: Diners Policies */}
          <div className="space-y-4">
            <h5 className="font-display text-xs font-bold tracking-widest text-white uppercase flex items-center gap-1.5 border-b border-[#cb9e53]/10 pb-2">
              <ShieldCheck className="w-4 h-4 text-[#cb9e53]" />
              Diners Policies
            </h5>
            
            <div className="space-y-2 text-xs leading-relaxed">
              <p>
                <strong className="text-white block font-display text-[10px] uppercase tracking-wider">Dress Guidelines</strong>
                Smart Casual or cultural formal attire. Collared shirts and covered shoes required for ladies & gentlemen.
              </p>
              <p>
                <strong className="text-white block font-display text-[10px] uppercase tracking-wider">Spiciness Tailoring</strong>
                We happily tailor spices (Mild, Medium, Royal) on custom order. Alert your table steward.
              </p>
            </div>
          </div>

        </div>

        {/* Divider lines */}
        <hr className="border-[#cb9e53]/10 my-8" />

        {/* Copyright section */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-[#ead8b0]/40 gap-4">
          <p>© {new Date().getFullYear()} Saffron Royal Indian Cuisine. All culinary rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Charter</a>
            <a href="#terms" className="hover:text-white transition-colors">Banqueting Terms</a>
            <a href="#licensing" className="hover:text-white transition-colors">Ayurvedic Licensing</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
