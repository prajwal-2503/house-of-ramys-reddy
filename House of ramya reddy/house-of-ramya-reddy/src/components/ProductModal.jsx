import React, { useState } from 'react';
import { X, MessageCircle, ShoppingBag, Check, ShieldCheck, Phone, Sparkles } from 'lucide-react';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : 'Standard');
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  };

  const whatsappUrl = `https://wa.me/919538985666?text=Hello%20House%20of%20Ramya%20Reddy,%20I%20would%20like%20to%20place%20an%20order/enquiry%20for:%0A*%20Item:%20${encodeURIComponent(product.name)}%0A*%20Category:%20${encodeURIComponent(product.category)}%0A*%20Size:%20${encodeURIComponent(selectedSize)}%0A*%20Price:%20₹${product.price}`;

  const handleAdd = () => {
    onAddToCart({ ...product, selectedSize });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#2B0A11] border border-[#D4AF37] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative text-[#FDFBF7]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-[#120306]/80 text-[#D4AF37] p-2 rounded-full border border-[#D4AF37]/50 hover:bg-[#D4AF37] hover:text-[#120306] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Image */}
          <div className="relative h-80 md:h-[500px] bg-[#120306]">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover object-top"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-[#120306]/90 text-[#F3E5AB] text-xs font-semibold px-3 py-1 rounded-full border border-[#D4AF37]">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#D4AF37] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>House of Ramya Reddy • {product.category.replace('-', ' ')}</span>
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-gold-gradient">
                  {product.name}
                </h2>
              </div>

              <div className="flex items-baseline space-x-3">
                <span className="font-serif text-3xl font-bold text-[#F3E5AB]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#FDFBF7]/50 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="text-sm text-[#FDFBF7]/80 leading-relaxed">
                {product.description}
              </p>

              {/* Size selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-2 pt-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    Select Size / Fit:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
                          selectedSize === size
                            ? 'bg-[#D4AF37] text-[#120306] border-[#D4AF37] shadow-lg'
                            : 'bg-[#120306] text-[#FDFBF7] border-[#D4AF37]/40 hover:border-[#D4AF37]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Boutique assurance */}
              <div className="bg-[#120306]/60 p-4 rounded-xl border border-[#D4AF37]/20 space-y-1 text-xs text-[#FDFBF7]/70">
                <div className="flex items-center space-x-2 text-[#D4AF37] font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Authentic Handcrafted Designer Boutique</span>
                </div>
                <p>For custom sizing inquiries or video call preview, contact us directly at <span className="text-[#F3E5AB] font-semibold">9538985666</span>.</p>
              </div>

            </div>

            {/* Action buttons */}
            <div className="pt-6 space-y-3 border-t border-[#D4AF37]/20 mt-6">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleAdd}
                  className="bg-[#120306] hover:bg-[#3F0D17] border border-[#D4AF37] text-[#F3E5AB] py-3 px-4 rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center space-x-2 shadow"
                >
                  {added ? <Check className="w-4 h-4 text-green-400" /> : <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />}
                  <span>{added ? 'Added to Cart' : 'Add to Enquiry'}</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#D4AF37] to-[#AA820A] hover:brightness-110 text-[#120306] py-3 px-4 rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center space-x-2 shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Order</span>
                </a>
              </div>

              <div className="text-center">
                <a
                  href="tel:9538985666"
                  className="text-xs text-[#D4AF37] hover:underline flex items-center justify-center space-x-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Boutique: 9538985666</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
