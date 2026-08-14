import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Check, Gift, Award, Tag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

export const CartDrawer = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
  } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const { showToast } = useToast();

  // Calculate total items count
  const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Calculate active milestone tier level
  let currentTier = 0;
  if (totalItemsCount >= 4) {
    currentTier = 3;
  } else if (totalItemsCount >= 3) {
    currentTier = 2;
  } else if (totalItemsCount >= 1) {
    currentTier = 1;
  }

  const prevTierRef = useRef(0);

  // Trigger Celebration Confetti / Ribbon Blast on Milestone Tier Unlock
  useEffect(() => {
    if (isCartOpen && currentTier > prevTierRef.current && currentTier > 0) {
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { x: 0.85, y: 0.85 },
          colors: ['#238838', '#000000', '#D4AF37', '#FF5733', '#3B82F6'],
          zIndex: 9999,
        });
      } catch (err) {
        console.error('Confetti trigger error:', err);
      }
    }
    prevTierRef.current = currentTier;
  }, [currentTier, isCartOpen]);

  if (!isCartOpen) return null;

  // Calculate raw subtotal before discount
  const rawSubtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Lowest priced unit item calculation (for B3G1)
  const allUnitPrices = [];
  cartItems.forEach((item) => {
    for (let i = 0; i < item.quantity; i++) {
      allUnitPrices.push({
        id: item.product.id,
        size: item.size,
        price: item.product.price,
      });
    }
  });
  allUnitPrices.sort((a, b) => a.price - b.price);
  const lowestUnitPrice = allUnitPrices[0]?.price || 0;
  const freeItemTarget = allUnitPrices[0] || null;

  // Milestone Tier calculations
  let promoBannerText = 'Buy 1 Item – Flat 19.47% Off Sitewide | Shop Now';
  let milestoneStatusText = 'Add 1 item to unlock GET 19.47% OFF!';
  let progressPercent = 0;
  let activeBadge = null;
  let tierDiscountAmount = 0;

  if (totalItemsCount === 0) {
    promoBannerText = 'Buy 1 Item – Flat 19.47% Off Sitewide | Shop Now';
    milestoneStatusText = 'Add 1 item to unlock GET 19.47% OFF!';
    progressPercent = 0;
    activeBadge = null;
    tierDiscountAmount = 0;
  } else if (totalItemsCount === 1) {
    promoBannerText = 'Buy 1 Item – Flat 19.47% Off Sitewide | Shop Now';
    milestoneStatusText = 'Add 2 items to unlock GET 23% OFF!';
    progressPercent = 0;
    activeBadge = 'FREEDOM1947';
    tierDiscountAmount = Math.round(rawSubtotal * 0.1947);
  } else if (totalItemsCount === 2) {
    promoBannerText = 'Buy 1 Item – Flat 19.47% Off Sitewide | Shop Now';
    milestoneStatusText = 'Add 1 item to unlock GET 23% OFF!';
    progressPercent = 25;
    activeBadge = 'FREEDOM1947';
    tierDiscountAmount = Math.round(rawSubtotal * 0.1947);
  } else if (totalItemsCount === 3) {
    promoBannerText = 'Buy 4 Items – Pay Only For 3 Items | Shop Now';
    milestoneStatusText = 'Add 1 item to unlock B3G1 Free!';
    progressPercent = 50;
    activeBadge = 'OFF23';
    tierDiscountAmount = Math.round(rawSubtotal * 0.23);
  } else if (totalItemsCount >= 4) {
    promoBannerText = 'Buy 4 Items – Pay Only For 3 Items | Shop Now';
    milestoneStatusText = 'Maximum discount unlocked!';
    progressPercent = 100;
    activeBadge = 'B3G1';
    tierDiscountAmount = lowestUnitPrice;
  }

  const finalSubtotal = Math.max(0, rawSubtotal - tierDiscountAmount);
  const shippingCost = finalSubtotal >= 1999 || totalItemsCount > 0 ? 0 : 99;
  const grandTotal = finalSubtotal + shippingCost;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'ARTEMIS10' || code === 'HAMPTONS10') {
      setAppliedPromo(code);
      showToast(`Promo code ${code} applied!`);
    } else {
      showToast('Invalid promo code. Try "ARTEMIS10"', 'error');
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
        
        {/* Top Black Promo Banner */}
        <div className="bg-black text-white text-[11px] font-semibold tracking-wider text-center py-2 px-4 uppercase">
          {promoBannerText}
        </div>

        {/* Header */}
        <div className="p-4 border-b border-[#E5E3DF] flex items-center justify-between bg-[#F5F4F0]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1C1C1C]" />
            <h3 className="font-serif-luxury text-base font-bold tracking-[0.15em] text-[#1C1C1C] uppercase">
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

        {/* Milestone Progress Bar Container */}
        <div className="bg-[#FAF9F6] border-b border-[#E5E3DF] p-4 space-y-3">
          {/* Milestone Status Message */}
          <div className="text-center">
            <p className="text-xs font-bold tracking-wider uppercase text-[#1C1C1C]">
              {milestoneStatusText}
            </p>
          </div>

          {/* Milestone Progress Bar & Circles */}
          <div className="relative max-w-xs mx-auto pt-1 pb-2">
            {/* Background Line */}
            <div className="absolute top-4 left-6 right-6 h-1 bg-[#E2DFD7] rounded-full z-0" />
            
            {/* Active Black Progress Line */}
            <div
              className="absolute top-4 left-6 h-1 bg-[#1C1C1C] rounded-full transition-all duration-500 z-0"
              style={{ width: `calc(${progressPercent}% * 0.82)` }}
            />

            {/* 3 Milestone Circles */}
            <div className="flex justify-between items-center relative z-10 px-2">
              
              {/* Stage 1 Circle */}
              <div className="flex flex-col items-center gap-1.5">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  totalItemsCount >= 1
                    ? 'bg-[#1C1C1C] border-[#1C1C1C] text-white shadow-xs'
                    : 'bg-white border-[#D5D1C7] text-neutral-400'
                }`}>
                  {totalItemsCount >= 1 ? (
                    <Check className="w-4 h-4 text-white stroke-[2.5]" />
                  ) : (
                    <ShoppingBag className="w-3.5 h-3.5 text-neutral-400" />
                  )}
                </div>
                <span className={`text-[10px] font-semibold tracking-wider uppercase text-center ${
                  totalItemsCount >= 1 ? 'text-[#1C1C1C]' : 'text-neutral-400'
                }`}>
                  GET 19.47% OFF
                </span>
              </div>

              {/* Stage 2 Circle */}
              <div className="flex flex-col items-center gap-1.5">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  totalItemsCount >= 3
                    ? 'bg-[#1C1C1C] border-[#1C1C1C] text-white shadow-xs'
                    : 'bg-white border-[#D5D1C7] text-neutral-400'
                }`}>
                  {totalItemsCount >= 3 ? (
                    <Check className="w-4 h-4 text-white stroke-[2.5]" />
                  ) : (
                    <Gift className="w-3.5 h-3.5 text-neutral-400" />
                  )}
                </div>
                <span className={`text-[10px] font-semibold tracking-wider uppercase text-center ${
                  totalItemsCount >= 3 ? 'text-[#1C1C1C]' : 'text-neutral-400'
                }`}>
                  GET 23% OFF
                </span>
              </div>

              {/* Stage 3 Circle */}
              <div className="flex flex-col items-center gap-1.5">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  totalItemsCount >= 4
                    ? 'bg-[#1C1C1C] border-[#1C1C1C] text-white shadow-xs'
                    : 'bg-white border-[#D5D1C7] text-neutral-400'
                }`}>
                  {totalItemsCount >= 4 ? (
                    <Check className="w-4 h-4 text-white stroke-[2.5]" />
                  ) : (
                    <Award className="w-3.5 h-3.5 text-neutral-400" />
                  )}
                </div>
                <span className={`text-[10px] font-semibold tracking-wider uppercase text-center ${
                  totalItemsCount >= 4 ? 'text-[#1C1C1C]' : 'text-neutral-400'
                }`}>
                  B3G1 Free
                </span>
              </div>

            </div>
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
            cartItems.map((item, idx) => {
              const isFreeItemTarget =
                totalItemsCount >= 4 &&
                freeItemTarget &&
                item.product.id === freeItemTarget.id &&
                item.size === freeItemTarget.size;

              return (
                <div key={`${item.product.id}-${item.size}-${idx}`} className="pt-4 first:pt-0 flex gap-4">
                  {/* Product Image */}
                  <div className="w-20 h-24 bg-neutral-200 shrink-0 border border-[#E2DFD7] overflow-hidden relative">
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
                      
                      <div className="flex items-center justify-between flex-wrap gap-1">
                        <p className="text-[11px] text-neutral-500 font-light">
                          Size: <span className="font-semibold text-neutral-800">{item.size}</span>
                        </p>

                        {/* Green Coupon Badge */}
                        {activeBadge && (
                          <span className="bg-[#238838] text-white text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase inline-flex items-center gap-1">
                            <Tag className="w-2.5 h-2.5" />
                            <span>{activeBadge}</span>
                          </span>
                        )}
                      </div>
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

                      <div className="text-right">
                        {isFreeItemTarget ? (
                          <div className="flex flex-col items-end">
                            <span className="line-through text-neutral-400 text-[10px]">
                              ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}.00
                            </span>
                            <span className="font-bold text-[#238838] text-xs">
                              ₹{(item.product.price * (item.quantity - 1)).toLocaleString('en-IN')}.00 (FREE)
                            </span>
                          </div>
                        ) : (
                          <span className="font-semibold text-[#1C1C1C] text-xs sm:text-sm">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}.00
                          </span>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary */}
        {cartItems.length > 0 && (
          <div className="p-5 bg-[#F5F4F0] border-t border-[#E5E3DF] space-y-4">
            
            {/* Active Coupon Badge Indicator */}
            {activeBadge && (
              <div className="bg-[#238838]/10 border border-[#238838]/30 text-[#238838] p-2.5 text-xs flex items-center justify-between font-semibold">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  <span>Coupon {activeBadge} Applied</span>
                </div>
                <span>-₹{tierDiscountAmount.toLocaleString('en-IN')}.00</span>
              </div>
            )}

            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Discount Code (e.g. ARTEMIS10)"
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
                <span>₹{rawSubtotal.toLocaleString('en-IN')}.00</span>
              </div>

              {tierDiscountAmount > 0 && (
                <div className="flex justify-between text-[#238838] font-semibold">
                  <span>Milestone Discount ({activeBadge})</span>
                  <span>-₹{tierDiscountAmount.toLocaleString('en-IN')}.00</span>
                </div>
              )}

              {appliedPromo && (
                <div className="flex justify-between text-[#238838] font-semibold">
                  <span>Extra Promo {appliedPromo} (10%)</span>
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
                setIsCartOpen(false); 
                navigate('/checkout'); 
              }}
              className="w-full py-3.5 bg-[#1C1C1C] text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-black transition-colors shadow-md flex items-center justify-center gap-2"
            >
              <span>CHECKOUT • ₹{(finalGrandTotal || 0).toLocaleString('en-IN')}.00</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
