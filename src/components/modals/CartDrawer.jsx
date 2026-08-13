import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

export const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalItemsCount,
    multiBuyDiscountPercent,
    multiBuyDiscountAmount,
    isFreeShipping,
    freeShippingThreshold,
    shippingCost,
    grandTotal
  } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const { showToast } = useToast();

  if (!isCartOpen) return null;

  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'HAMPTONS19') {
      setAppliedPromo('HAMPTONS19');
      showToast('Promo code HAMPTONS19 applied successfully!');
    } else {
      showToast('Invalid promo code. Try "HAMPTONS19"', 'error');
    }
  };

  const finalGrandTotal = appliedPromo ? Math.round(grandTotal * 0.9) : grandTotal;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-[#F9F8F6] shadow-2xl flex flex-col justify-between z-50 animate-fade-in border-l border-[#E5E3DF]">
        
        {/* Header */}
        <div className="p-5 border-b border-[#E5E3DF] flex items-center justify-between bg-[#F5F4F0]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1C1C1C]" />
            <h3 className="font-serif-luxury text-lg font-bold tracking-[0.15em] text-[#1C1C1C] uppercase">
              YOUR CART ({totalItemsCount})
            </h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-neutral-600 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="bg-[#EFECE6] px-5 py-3 border-b border-[#E2DFD7] space-y-1.5">
          <div className="text-[11px] text-[#1C1C1C] font-medium tracking-wide flex justify-between">
            {isFreeShipping ? (
              <span className="text-[#0A700A] font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                You qualified for Free Express Air Shipping!
              </span>
            ) : (
              <span>Add ₹{amountNeededForFreeShipping.toLocaleString('en-IN')} more for FREE shipping</span>
            )}
          </div>
          <div className="w-full h-1.5 bg-[#D8D4CB] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0A700A] transition-all duration-500 rounded-full"
              style={{ width: `${shippingProgressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-[#E5E3DF]">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-16 text-neutral-500">
              <ShoppingBag className="w-12 h-12 stroke-1 text-neutral-400" />
              <p className="font-serif-luxury text-lg font-medium text-neutral-800">Your bag is currently empty.</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-2.5 bg-[#1C1C1C] text-white text-xs tracking-[0.2em] uppercase font-semibold hover:bg-black transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div key={`${item.product.id}-${item.size}-${idx}`} className="pt-4 first:pt-0 flex gap-4">
                {/* Product Image */}
                <div className="w-20 h-24 bg-neutral-200 shrink-0 border border-[#E2DFD7] overflow-hidden">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div className="space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-serif-luxury text-xs font-semibold text-[#1C1C1C] leading-snug line-clamp-2">
                        {item.product.title}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        className="text-neutral-400 hover:text-rose-600 transition-colors p-0.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <p className="text-[11px] text-neutral-500 font-light">
                      Size: <span className="font-semibold text-neutral-800">{item.size}</span>
                    </p>
                  </div>

                  {/* Quantity & Price */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-[#D5D1C7] bg-[#F5F4F0]">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                        className="p-1 text-neutral-600 hover:text-black transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-semibold text-[#1C1C1C]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                        className="p-1 text-neutral-600 hover:text-black transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-semibold text-[#1C1C1C] text-xs sm:text-sm">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}.00
                    </span>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary */}
        {cartItems.length > 0 && (
          <div className="p-5 bg-[#F5F4F0] border-t border-[#E5E3DF] space-y-4">
            
            {/* Multi-Buy Discount Alert */}
            {multiBuyDiscountPercent > 0 && (
              <div className="bg-[#EAF5EA] border border-[#A8E0A8] text-[#0A700A] p-2.5 rounded-none text-xs flex items-center justify-between font-semibold">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  <span>Beginning of End Sale ({multiBuyDiscountPercent}% Off)</span>
                </div>
                <span>-₹{multiBuyDiscountAmount.toLocaleString('en-IN')}</span>
              </div>
            )}

            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Discount Code (e.g. HAMPTONS19)"
                className="flex-1 bg-white border border-[#D5D1C7] text-xs px-3 py-2 uppercase placeholder:normal-case focus:outline-none focus:border-[#1C1C1C]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#1C1C1C] text-white text-xs font-semibold tracking-wider uppercase hover:bg-black transition-colors"
              >
                Apply
              </button>
            </form>

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-neutral-600 pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}.00</span>
              </div>
              {multiBuyDiscountAmount > 0 && (
                <div className="flex justify-between text-[#0A700A] font-semibold">
                  <span>Multi-Buy Savings</span>
                  <span>-₹{multiBuyDiscountAmount.toLocaleString('en-IN')}.00</span>
                </div>
              )}
              {appliedPromo && (
                <div className="flex justify-between text-[#0A700A] font-semibold">
                  <span>Promo HAMPTONS19 (10%)</span>
                  <span>-₹{Math.round(grandTotal * 0.1).toLocaleString('en-IN')}.00</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span>{shippingCost === 0 ? 'FREE' : `₹${shippingCost}.00`}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-[#1C1C1C] pt-2 border-t border-[#D5D1C7]">
                <span>Total Amount</span>
                <span>₹{finalGrandTotal.toLocaleString('en-IN')}.00</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => {
                showToast('Redirecting to Secure Checkout...', 'success');
              }}
              className="w-full py-3.5 bg-[#1C1C1C] text-white font-semibold text-xs tracking-[0.25em] uppercase hover:bg-black transition-all shadow-md flex items-center justify-center gap-3"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
