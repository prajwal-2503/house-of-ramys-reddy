import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import AdminGuide from './components/AdminGuide';
import HostingGuide from './components/HostingGuide';
import Footer from './components/Footer';
import productsData from './data/products.json';
import { Crown, Sparkles, Filter, Phone, MessageCircle, ChevronRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [products, setProducts] = useState(productsData.products);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const addToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-[#120306] text-[#FDFBF7] flex flex-col font-sans selection:bg-[#D4AF37] selection:text-[#120306]">
      
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-[#2B0A11] via-[#3F0D17] to-[#2B0A11] text-[#F3E5AB] text-xs py-2 px-4 text-center border-b border-[#D4AF37]/30 flex items-center justify-center space-x-3 shadow-inner">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
        <span className="font-medium tracking-wide">
          ✨ House of Ramya Reddy — Exclusive for Lehengas & Half Sarees | Direct WhatsApp Enquiry: <b>9538985666</b>
        </span>
        <a 
          href="https://wa.me/919538985666" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="underline font-bold text-[#F3E5AB] hover:text-white hidden sm:inline"
        >
          Chat Now
        </a>
      </div>

      {/* Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartCount={cartItems.length} 
        openCart={() => setIsCartOpen(true)} 
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <div>
            <Hero setActiveTab={setActiveTab} />

            {/* Collections Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
              
              {/* Lehengas Section */}
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#D4AF37]/30 pb-4">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Regal Craftsmanship</span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gold-gradient mt-1">
                      Exclusive Lehengas
                    </h2>
                  </div>
                  <button 
                    onClick={() => setActiveTab('lehengas')}
                    className="mt-3 sm:mt-0 text-xs font-bold uppercase tracking-wider text-[#F3E5AB] hover:text-[#D4AF37] flex items-center space-x-1 transition-colors group"
                  >
                    <span>View All Lehengas</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products
                    .filter((p) => p.category === 'lehengas')
                    .slice(0, 3)
                    .map((product) => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        onSelect={setSelectedProduct} 
                        onAddToCart={addToCart} 
                      />
                    ))}
                </div>
              </div>

              {/* Half Sarees Section */}
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#D4AF37]/30 pb-4">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Traditional Heritage</span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gold-gradient mt-1">
                      Half Sarees & Langa Voni
                    </h2>
                  </div>
                  <button 
                    onClick={() => setActiveTab('half-sarees')}
                    className="mt-3 sm:mt-0 text-xs font-bold uppercase tracking-wider text-[#F3E5AB] hover:text-[#D4AF37] flex items-center space-x-1 transition-colors group"
                  >
                    <span>View All Half Sarees</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products
                    .filter((p) => p.category === 'half-sarees')
                    .slice(0, 3)
                    .map((product) => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        onSelect={setSelectedProduct} 
                        onAddToCart={addToCart} 
                      />
                    ))}
                </div>
              </div>

              {/* Sarees Section */}
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#D4AF37]/30 pb-4">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Pure Silk & Zari</span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gold-gradient mt-1">
                      Designer Sarees
                    </h2>
                  </div>
                  <button 
                    onClick={() => setActiveTab('sarees')}
                    className="mt-3 sm:mt-0 text-xs font-bold uppercase tracking-wider text-[#F3E5AB] hover:text-[#D4AF37] flex items-center space-x-1 transition-colors group"
                  >
                    <span>View All Sarees</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products
                    .filter((p) => p.category === 'sarees')
                    .slice(0, 3)
                    .map((product) => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        onSelect={setSelectedProduct} 
                        onAddToCart={addToCart} 
                      />
                    ))}
                </div>
              </div>

              {/* Boutique Banner Callout */}
              <div className="glass-card rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/50 relative overflow-hidden text-center space-y-6">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>
                <div className="relative z-10 max-w-2xl mx-auto space-y-4">
                  <Crown className="w-12 h-12 text-[#D4AF37] mx-auto animate-bounce" />
                  <h3 className="font-serif text-2xl sm:text-4xl font-bold text-gold-gradient">
                    Looking for Custom Bridal or Festive Enquiries?
                  </h3>
                  <p className="text-sm text-[#FDFBF7]/80 leading-relaxed">
                    Connect directly with Ramya Reddy boutique experts for custom color matching, personalized fittings, and video call viewings.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-4">
                    <a
                      href="https://wa.me/919538985666?text=Hello%20House%20of%20Ramya%20Reddy,%20I%20would%20like%20to%20schedule%20a%20consultation."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gradient-to-r from-[#D4AF37] to-[#AA820A] text-[#120306] font-bold px-6 py-3 rounded-full shadow-lg hover:brightness-110 transition-all flex items-center space-x-2 text-xs uppercase tracking-wider"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp: 9538985666</span>
                    </a>
                    <a
                      href="tel:9538985666"
                      className="bg-[#2B0A11] hover:bg-[#3F0D17] border border-[#D4AF37] text-[#F3E5AB] font-bold px-6 py-3 rounded-full shadow-lg transition-all flex items-center space-x-2 text-xs uppercase tracking-wider"
                    >
                      <Phone className="w-4 h-4 text-[#D4AF37]" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* LEHENGAS TAB */}
        {activeTab === 'lehengas' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-fadeIn">
            <div className="text-center space-y-3 pb-6 border-b border-[#D4AF37]/30">
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">House of Ramya Reddy Collection</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-gold-gradient">Exclusive Lehengas</h1>
              <p className="text-sm text-[#FDFBF7]/70 max-w-xl mx-auto">
                Handcrafted wedding and festive lehengas featuring pure silk, intricate zardozi, and majestic gold borders.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
              {products
                .filter((p) => p.category === 'lehengas')
                .map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onSelect={setSelectedProduct} 
                    onAddToCart={addToCart} 
                  />
                ))}
            </div>
          </div>
        )}

        {/* HALF SAREES TAB */}
        {activeTab === 'half-sarees' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-fadeIn">
            <div className="text-center space-y-3 pb-6 border-b border-[#D4AF37]/30">
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">House of Ramya Reddy Collection</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-gold-gradient">Half Sarees & Langa Voni</h1>
              <p className="text-sm text-[#FDFBF7]/70 max-w-xl mx-auto">
                Traditional South Indian Pattu half saree sets designed for timeless elegance and grand celebrations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
              {products
                .filter((p) => p.category === 'half-sarees')
                .map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onSelect={setSelectedProduct} 
                    onAddToCart={addToCart} 
                  />
                ))}
            </div>
          </div>
        )}

        {/* SAREES TAB */}
        {activeTab === 'sarees' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-fadeIn">
            <div className="text-center space-y-3 pb-6 border-b border-[#D4AF37]/30">
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">House of Ramya Reddy Collection</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-gold-gradient">Designer Sarees</h1>
              <p className="text-sm text-[#FDFBF7]/70 max-w-xl mx-auto">
                Pure Kanchipuram silk and zardozi organza sarees curated for the discerning connoisseur.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
              {products
                .filter((p) => p.category === 'sarees')
                .map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onSelect={setSelectedProduct} 
                    onAddToCart={addToCart} 
                  />
                ))}
            </div>
          </div>
        )}

        {/* ADMIN GUIDE TAB */}
        {activeTab === 'admin-guide' && <AdminGuide />}

        {/* HOSTING GUIDE TAB */}
        {activeTab === 'hosting-guide' && <HostingGuide />}

      </main>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          onAddToCart={addToCart} 
        />
      )}

      {/* Cart Enquiry Drawer */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems} 
        removeFromCart={removeFromCart} 
        clearCart={clearCart} 
      />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
