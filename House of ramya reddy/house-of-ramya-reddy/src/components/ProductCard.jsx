import React from 'react';
import { Eye, MessageCircle, Heart, Sparkles } from 'lucide-react';

export default function ProductCard({ product, onSelect, onAddToCart }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  };

  const whatsappUrl = `https://wa.me/919538985666?text=Hello%20House%20of%20Ramya%20Reddy,%20I%20am%20interested%20in%20enquiring%20about%20item:%20${encodeURIComponent(product.name)}%20(Price:%20₹${product.price})`;

  return (
    <div className="glass-card rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/20 transition-all duration-300 flex flex-col group border border-[#D4AF37]/30">
      
      {/* Image Container */}
      <div className="relative h-80 sm:h-96 overflow-hidden bg-[#2B0A11] cursor-pointer" onClick={() => onSelect(product)}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000";
          }}
        />
        
        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#2B0A11]/90 text-[#F3E5AB] text-xs font-semibold px-3 py-1 rounded-full border border-[#D4AF37]/60 shadow-md">
            {product.badge}
          </span>
        )}

        {/* Quick View Button */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
          <button 
            onClick={(e) => { e.stopPropagation(); onSelect(product); }}
            className="bg-[#2B0A11] text-[#F3E5AB] p-3 rounded-full border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#120306] transition-colors shadow-lg"
            title="View Details"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-[#D4AF37] uppercase tracking-wider mb-1">
            <span>{product.category.replace('-', ' ')}</span>
            <span>House of Ramya Reddy</span>
          </div>

          <h3 
            onClick={() => onSelect(product)}
            className="font-serif text-lg font-bold text-[#FDFBF7] group-hover:text-[#F3E5AB] transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-[#FDFBF7]/70 mt-1 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-[#D4AF37]/20 flex items-center justify-between">
          <div>
            <span className="font-serif text-xl font-bold text-gold-gradient">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="block text-xs text-[#FDFBF7]/50 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#2B0A11] hover:bg-[#3F0D17] border border-[#D4AF37]/50 text-[#F3E5AB] p-2.5 rounded-xl transition-all shadow hover:border-[#D4AF37]"
              title="Enquire on WhatsApp (9538985666)"
            >
              <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
            </a>

            <button
              onClick={() => onAddToCart(product)}
              className="bg-gradient-to-r from-[#D4AF37] to-[#AA820A] text-[#120306] text-xs font-bold px-4 py-2.5 rounded-xl hover:brightness-110 transition-all shadow"
            >
              Enquire
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
