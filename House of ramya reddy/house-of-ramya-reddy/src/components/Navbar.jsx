import React, { useState } from 'react';
import { ShoppingBag, Phone, Menu, X, Sparkles, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, cartCount, openCart }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'lehengas', label: 'Lehengas' },
    { id: 'half-sarees', label: 'Half Sarees' },
    { id: 'sarees', label: 'Sarees' },
    { id: 'admin-guide', label: 'Manage Inventory' },
    { id: 'hosting-guide', label: 'Vercel Hosting' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#120306]/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="relative w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-[#D4AF37] via-[#F3E5AB] to-[#997A15] shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition-transform duration-300">
              <img 
                src="/logo.png" 
                alt="House of Ramya Reddy" 
                className="w-full h-full object-cover rounded-full"
              />
              <div className="absolute -bottom-1 -right-1 bg-[#2B0A11] rounded-full p-0.5 border border-[#D4AF37]">
                <Sparkles className="w-3 h-3 text-[#D4AF37] animate-pulse" />
              </div>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                House Of
              </span>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-wide text-gold-gradient">
                R<span className="text-[#F3E5AB] underline decoration-[#D4AF37] underline-offset-4">a</span>mya Reddy
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`text-sm font-medium tracking-wider transition-all duration-300 uppercase py-1 border-b-2 ${
                  activeTab === link.id
                    ? 'text-[#F3E5AB] border-[#D4AF37]'
                    : 'text-[#FDFBF7]/80 border-transparent hover:text-[#D4AF37] hover:border-[#D4AF37]/50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-4">
            <a
              href="tel:9538985666"
              className="hidden sm:flex items-center space-x-2 bg-[#2B0A11] hover:bg-[#3F0D17] border border-[#D4AF37]/50 text-[#F3E5AB] px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 shadow-md hover:border-[#D4AF37]"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>9538985666</span>
            </a>

            <button
              onClick={openCart}
              className="relative p-2.5 bg-gradient-to-r from-[#D4AF37] to-[#AA820A] text-[#120306] rounded-full hover:brightness-110 transition-all shadow-md group"
              title="View Enquiries / Cart"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#2B0A11] text-[#F3E5AB] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-[#D4AF37] shadow">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#D4AF37] hover:text-[#F3E5AB] transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#2B0A11] border-b border-[#D4AF37]/30 px-4 pt-2 pb-6 space-y-3 shadow-2xl animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium tracking-wider uppercase transition-colors ${
                activeTab === link.id
                  ? 'bg-[#120306] text-[#F3E5AB] border-l-4 border-[#D4AF37]'
                  : 'text-[#FDFBF7]/80 hover:bg-[#120306]/50 hover:text-[#D4AF37]'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-[#D4AF37]/20 flex items-center justify-between">
            <a
              href="tel:9538985666"
              className="flex items-center space-x-2 text-xs font-semibold text-[#F3E5AB] bg-[#120306] px-4 py-2 rounded-lg border border-[#D4AF37]/40 w-full justify-center"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>Call: 9538985666</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
