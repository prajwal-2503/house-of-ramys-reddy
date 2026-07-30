import React from 'react';
import { Sparkles, Crown, ArrowRight, Phone, ShieldCheck, Heart } from 'lucide-react';

export default function Hero({ setActiveTab }) {
  return (
    <div className="relative overflow-hidden bg-[#120306] text-[#FDFBF7] py-16 lg:py-24 border-b border-[#D4AF37]/20">
      {/* Background ambient glow and subtle pattern */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Brand Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center space-x-2 bg-[#2B0A11] border border-[#D4AF37]/50 px-4 py-1.5 rounded-full shadow-lg">
              <Crown className="w-4 h-4 text-[#D4AF37] animate-bounce" />
              <span className="text-xs uppercase tracking-widest text-[#F3E5AB] font-semibold">
                Royal Heritage Collection 2026
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gold-gradient leading-tight">
              HOUSE OF <br className="hidden sm:inline" />
              <span className="relative inline-block">
                R<span className="text-[#F3E5AB] underline decoration-[#D4AF37] underline-offset-8">A</span>MYA REDDY
                <span className="absolute -top-3 -right-6 text-[#D4AF37] animate-ping">✨</span>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#FDFBF7]/90 font-light tracking-wide max-w-2xl mx-auto lg:mx-0 font-serif italic">
              "Exclusive for Lehengas & Half Sarees — where timeless tradition meets regal elegance."
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => setActiveTab('lehengas')}
                className="bg-gradient-to-r from-[#D4AF37] via-[#E6CA65] to-[#AA820A] text-[#120306] font-bold px-8 py-4 rounded-full shadow-xl hover:scale-105 transition-transform flex items-center space-x-3 group"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="https://wa.me/919538985666?text=Hello%20House%20of%20Ramya%20Reddy,%20I%20would%20like%20to%20enquire%20about%20your%20Lehengas%20and%20Half%20Sarees."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#2B0A11] hover:bg-[#3F0D17] border border-[#D4AF37] text-[#F3E5AB] font-semibold px-8 py-4 rounded-full shadow-lg transition-all flex items-center space-x-3 hover:scale-105"
              >
                <Phone className="w-5 h-5 text-[#D4AF37]" />
                <span>WhatsApp Enquiry (9538985666)</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[#D4AF37]/20 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <p className="font-serif text-2xl font-bold text-[#D4AF37]">100%</p>
                <p className="text-xs uppercase tracking-wider text-[#FDFBF7]/70">Pure Silk & Zari</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-serif text-2xl font-bold text-[#D4AF37]">Custom</p>
                <p className="text-xs uppercase tracking-wider text-[#FDFBF7]/70">Tailoring Available</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-serif text-2xl font-bold text-[#D4AF37]">Pan-India</p>
                <p className="text-xs uppercase tracking-wider text-[#FDFBF7]/70">& Global Shipping</p>
              </div>
            </div>

          </div>

          {/* Right Column: Animated Logo Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-96 h-72 sm:h-96">
              {/* Rotating golden decorative border */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#D4AF37]/60 animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute inset-4 rounded-full border border-[#D4AF37]/30 animate-[spin_15s_linear_infinite_reverse]"></div>
              
              {/* Central glowing backdrop */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#2B0A11] via-[#3F0D17] to-[#120306] shadow-2xl border border-[#D4AF37] flex items-center justify-center p-6 animate-float">
                <div className="text-center space-y-4">
                  <div className="w-32 h-32 mx-auto rounded-full p-1 bg-gradient-to-tr from-[#D4AF37] to-[#F3E5AB] shadow-xl shadow-[#D4AF37]/30">
                    <img 
                      src="/logo.png" 
                      alt="House of Ramya Reddy Logo" 
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-[#D4AF37]">Exclusive for</span>
                    <span className="font-serif text-sm font-bold text-[#F3E5AB] tracking-wide">Lehengas & Half Sarees</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
