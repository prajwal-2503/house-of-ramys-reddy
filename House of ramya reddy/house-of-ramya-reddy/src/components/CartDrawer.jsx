import React from 'react';
import { X, Trash2, MessageCircle, Phone, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, removeFromCart, clearCart }) {
  if (!isOpen) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  const cartMessage = encodeURIComponent(
    `Hello House of Ramya Reddy, I would like to enquire about the following selected items:\n\n` +
    cartItems.map((item, idx) => `${idx + 1}. *${item.name}* (${item.category}) - Size: ${item.selectedSize || 'Standard'} - ₹${item.price}`).join('\n') +
    `\n\n*Total Estimated:* ₹${totalPrice}\n\nPlease let me know availability and delivery details.`
  );

  const whatsappCheckoutUrl = `https://wa.me/919538985666?text=${cartMessage}`;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#2B0A11] border-l border-[#D4AF37]/50 text-[#FDFBF7] shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-6 border-b border-[#D4AF37]/30 flex items-center justify-between bg-[#120306]">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="font-serif text-lg font-bold text-gold-gradient">Your Enquiry Bag</h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-[#D4AF37] hover:text-[#F3E5AB] rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items list */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-[#120306] rounded-full flex items-center justify-center mx-auto border border-[#D4AF37]/30 text-[#D4AF37]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="font-serif text-lg text-[#F3E5AB]">Your bag is empty</p>
                <p className="text-xs text-[#FDFBF7]/60 max-w-xs mx-auto">
                  Browse our exclusive Lehengas, Half Sarees, and Sarees and add items to your enquiry bag.
                </p>
              </div>
            ) : (
              cartItems.map((item, index) => (
                <div key={`${item.id}-${index}`} className="flex space-x-4 bg-[#120306]/80 p-3 rounded-xl border border-[#D4AF37]/30 relative group">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-20 h-24 object-cover rounded-lg border border-[#D4AF37]/30"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-serif text-sm font-bold text-[#F3E5AB] line-clamp-1">{item.name}</h4>
                      <p className="text-xs text-[#D4AF37] capitalize">{item.category} • Size: {item.selectedSize || 'Standard'}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-gold-gradient">{formatPrice(item.price)}</span>
                      <button 
                        onClick={() => removeFromCart(index)}
                        className="text-red-400 hover:text-red-300 p-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-[#D4AF37]/30 bg-[#120306] space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-[#FDFBF7]/70">
                  <span>Items Count:</span>
                  <span>{cartItems.length}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#F3E5AB]">
                  <span>Total Estimated:</span>
                  <span className="font-serif text-lg text-gold-gradient">{formatPrice(totalPrice)}</span>
                </div>
              </div>

              <div className="space-y-2">
                <a
                  href={whatsappCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-to-r from-[#D4AF37] to-[#AA820A] text-[#120306] font-bold py-3.5 px-4 rounded-xl shadow-lg hover:brightness-110 transition-all flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Send Enquiry on WhatsApp</span>
                </a>

                <button
                  onClick={clearCart}
                  className="w-full bg-[#2B0A11] hover:bg-[#3F0D17] border border-[#D4AF37]/40 text-[#FDFBF7]/80 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  Clear Bag
                </button>
              </div>

              <div className="text-center pt-2">
                <a href="tel:9538985666" className="text-xs text-[#D4AF37] hover:underline flex items-center justify-center space-x-1">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Need urgent assistance? Call 9538985666</span>
                </a>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
