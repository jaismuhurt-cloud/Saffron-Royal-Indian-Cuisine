import React from 'react';
import { MapPin, Phone, Mail, Clock, Sparkles } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-[#fcf9f2] relative border-b border-[#cb9e53]/20 overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#cb9e53]/[0.03] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#cb9e53]/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif italic text-sm text-[#7d5408] tracking-widest block mb-2 uppercase">
            Royal Concierge
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2c2010] tracking-widest uppercase">
            Contact Concierge
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#cb9e53] to-transparent mx-auto my-4" />
          <p className="font-sans text-sm text-[#2c2010]/75">
            Whether planning a bespoke private banquet, custom royal catering, or general queries, our hosts stand ready to serve you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {/* Column 1: Info Card */}
          <div className="bg-[#f5eed9]/65 p-8 rounded-xl border border-[#cb9e53]/30 shadow-sm space-y-6 flex flex-col justify-center">
            <h3 className="font-display text-lg font-bold text-[#2c2010] tracking-wider uppercase flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#7d5408]" />
              Saffron
            </h3>

            <div className="space-y-4 font-sans text-sm text-[#2c2010]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#7d5408] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#2c2010] font-semibold">Address</strong>
                  <span>12-A, Block H, Connaught Place, Near India Gate, New Delhi, Delhi 110001, India</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#7d5408] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#2c2010] font-semibold">Phone</strong>
                  <span className="font-mono text-[#7d5408]">+91 11 4153 9999 / +91 98100 12345</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#7d5408] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#2c2010] font-semibold">Email Contact</strong>
                  <span className="font-mono text-[#7d5408]">concierge@saffron-royal.in</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#7d5408] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#2c2010] font-semibold">Concierge Desk</strong>
                  <span>Daily from 11:30 AM - 11:30 PM IST</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Stylized Visual Map */}
          <div className="relative rounded-xl overflow-hidden border border-[#cb9e53]/30 shadow-md group min-h-[300px]">
            <div className="absolute inset-0 bg-[#ebdcc4]/30 flex flex-col items-center justify-center p-8 text-center z-10">
              <div className="w-12 h-12 rounded-full bg-[#fdfaf2] border border-[#cb9e53] flex items-center justify-center text-[#7d5408] shadow-md group-hover:scale-110 transition-transform duration-300">
                <MapPin className="w-6 h-6 animate-bounce" />
              </div>
              <h4 className="font-display font-bold text-xs text-[#2c2010] uppercase tracking-wider mt-3">
                Interactive Dining Grounds
              </h4>
              <p className="font-serif italic text-[11px] text-[#7d5408] mt-1">
                Valet parking is standard at the Maharaja entrance gate.
              </p>
              <div className="mt-4 px-4 py-1.5 bg-[#7d5408] text-white text-[10px] font-display font-semibold tracking-widest uppercase rounded shadow hover:bg-[#9e700a] transition-colors cursor-pointer">
                Get Directions
              </div>
            </div>
            
            {/* Abstract decorative grid for map feel */}
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[linear-gradient(to_right,#cb9e53_1px,transparent_1px),linear-gradient(to_bottom,#cb9e53_1px,transparent_1px)] bg-[size:24px_24px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
