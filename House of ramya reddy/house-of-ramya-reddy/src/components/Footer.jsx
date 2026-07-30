import React from 'react';
import { Phone, MessageCircle, Crown, Sparkles, MapPin, Mail, Heart } from 'lucide-react';

export default function Footer({ setActiveTab }) {
  return (
    <footer className="bg-[#120306] border-t border-[#D4AF37]/30 text-[#FDFBF7] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#D4AF37]/20">
          
          {/* Brand info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-[#D4AF37] to-[#F3E5AB]">
                <img src="/logo.png" alt="Logo" className="w-full h-full object-cover rounded-full" />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[#D4AF37]">House Of</span>
                <span className="font-serif text-lg font-bold text-gold-gradient">Ramya Reddy</span>
              </div>
            </div>
            <p className="text-xs text-[#FDFBF7]/70 leading-relaxed font-serif italic">
              Exclusive for Lehengas & Half Sarees. Handcrafted with love, rich silk, zari, and royal heritage aesthetics.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href="https://wa.me/919538985666" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-[#2B0A11] hover:bg-[#3F0D17] border border-[#D4AF37] text-[#D4AF37] p-2.5 rounded-full transition-all"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a 
                href="tel:9538985666" 
                className="bg-[#2B0A11] hover:bg-[#3F0D17] border border-[#D4AF37] text-[#D4AF37] p-2.5 rounded-full transition-all"
                title="Call Us"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-bold text-[#F3E5AB] uppercase tracking-wider">Collections</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setActiveTab('lehengas')} className="text-[#FDFBF7]/80 hover:text-[#D4AF37] transition-colors">
                  Exclusive Lehengas
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('half-sarees')} className="text-[#FDFBF7]/80 hover:text-[#D4AF37] transition-colors">
                  Half Sarees & Langa Voni
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('sarees')} className="text-[#FDFBF7]/80 hover:text-[#D4AF37] transition-colors">
                  Heritage Sarees
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('admin-guide')} className="text-[#FDFBF7]/80 hover:text-[#D4AF37] transition-colors">
                  Manage Inventory Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-bold text-[#F3E5AB] uppercase tracking-wider">Contact Boutique</h4>
            <div className="space-y-3 text-xs text-[#FDFBF7]/80">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Flagship Studio & Boutique, Bengaluru, Karnataka, India</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href="tel:9538985666" className="font-bold text-[#F3E5AB] hover:underline">
                  +91 9538985666
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href="https://wa.me/919538985666" target="_blank" rel="noopener noreferrer" className="text-[#F3E5AB] hover:underline">
                  WhatsApp: 9538985666
                </a>
              </div>
            </div>
          </div>

          {/* Vercel Hosting Notice */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-bold text-[#F3E5AB] uppercase tracking-wider">Hosting & Support</h4>
            <p className="text-xs text-[#FDFBF7]/70 leading-relaxed">
              Successfully hosted on <span className="text-[#F3E5AB] font-semibold">Vercel</span> for free of cost with high-speed global CDN.
            </p>
            <button
              onClick={() => setActiveTab('hosting-guide')}
              className="bg-[#2B0A11] hover:bg-[#3F0D17] border border-[#D4AF37]/50 text-[#F3E5AB] text-xs font-semibold px-4 py-2 rounded-xl transition-all w-full text-center"
            >
              View Vercel Deployment Guide
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FDFBF7]/60 space-y-4 sm:space-y-0">
          <p>© 2026 House of Ramya Reddy. All rights reserved. Exclusive for Lehengas & Half Sarees.</p>
          <div className="flex items-center space-x-4">
            <span>Contact: 9538985666</span>
            <span>•</span>
            <span>Crafted with Royal Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
