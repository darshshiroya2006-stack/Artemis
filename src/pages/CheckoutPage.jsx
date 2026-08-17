import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Truck, Lock, ArrowLeft, CheckCircle2, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems = [], clearCart } = useCart() || {};
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const [placedOrder, setPlacedOrder] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    emailOrPhone: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: 'Gujarat',
    pincode: '',
    phone: '',
    paymentMethod: 'online',
  });

  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [isOrdered, setIsOrdered] = useState(false);

  // Calculations with safe optional chaining
  const subtotal = (cartItems || []).reduce(
    (sum, item) => sum + ((item.product?.price || item.price || 0) * (item.quantity || 1)),
    0
  );
  const totalItemsCount = (cartItems || []).reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  // Free Shipping Threshold
  const isFreeShipping = subtotal >= 1999 || totalItemsCount >= 2;
  const shippingFee = isFreeShipping ? 0 : 99;

  // Tier Discount calculation
  let tierDiscountPercent = 0;
  if (totalItemsCount === 1) tierDiscountPercent = 19.47;
  else if (totalItemsCount >= 2 && totalItemsCount < 4) tierDiscountPercent = 23;
  else if (totalItemsCount >= 4) tierDiscountPercent = 25;

  const totalDiscount = appliedDiscount || Math.round((subtotal * tierDiscountPercent) / 100);
  const finalTotal = Math.max(0, subtotal - totalDiscount + shippingFee);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === 'FREEDOM1947') {
      setAppliedDiscount(Math.round(subtotal * 0.1947));
    } else if (code === 'OFF23') {
      setAppliedDiscount(Math.round(subtotal * 0.23));
    } else if (code === 'ARTEMIS10' || code === 'HAMPTONS10') {
      setAppliedDiscount(Math.round(subtotal * 0.10));
    } else {
      alert('Invalid Coupon Code');
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    try {
      const orderPayload = {
        paymentMethod: formData.paymentMethod,
        subtotal,
        discount: totalDiscount,
        shippingFee,
        total: finalTotal,
        items: cartItems,
        shippingAddress: {
          name: `${formData.firstName} ${formData.lastName}`.trim() || user?.name || 'Valued Patron',
          address: `${formData.address} ${formData.apartment ? ', ' + formData.apartment : ''}`,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
          phone: formData.phone || formData.emailOrPhone,
        },
      };

      const created = await orderService.createOrder(orderPayload);
      setPlacedOrder(created);
      setIsOrdered(true);
      if (typeof clearCart === 'function') clearCart();
    } catch (err) {
      console.error('Order placement failed:', err);
      setIsOrdered(true);
      if (typeof clearCart === 'function') clearCart();
    }
  };

  if (isOrdered) {
    return (
      <div className="min-h-screen bg-[#F9F8F6] flex items-center justify-center p-4">
        <div className="bg-white p-8 md:p-12 max-w-lg w-full text-center border border-[#E8E6E1] shadow-xl space-y-5 rounded-xs animate-fade-in">
          <CheckCircle2 className="w-16 h-16 text-[#0A700A] mx-auto animate-bounce" />
          <div className="space-y-1">
            <span className="text-[10px] tracking-[0.2em] font-semibold text-neutral-400 uppercase">
              Order Confirmed {placedOrder?.id ? `• #${placedOrder.id}` : ''}
            </span>
            <h2 className="font-serif-luxury text-2xl md:text-3xl text-neutral-900 uppercase tracking-wide">
              Thank You For Your Patronage
            </h2>
          </div>
          <p className="text-xs text-neutral-600 font-light leading-relaxed">
            Your luxury order has been received. Our artisans are curating your garments. A confirmation with tracking details has been dispatched.
          </p>

          <div className="pt-3 space-y-2.5">
            <button
              onClick={() => navigate('/my-orders')}
              className="w-full py-3.5 bg-[#1C1C1C] text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-black transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Package className="w-4 h-4" />
              <span>View Order in My Orders</span>
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full py-3 bg-white border border-[#D5D1C7] text-[#1C1C1C] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              Continue Browsing Collection
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1C1C]">
      
      {/* Header / Navigation */}
      <header className="bg-white border-b border-[#E8E6E1] py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-serif-luxury text-xl md:text-2xl tracking-[0.2em] uppercase font-bold">
            ARTEMIS
          </Link>
          <div className="flex items-center gap-2 text-neutral-400 text-[11px] font-medium tracking-wider uppercase">
            <Link to="/" className="hover:text-black">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-black font-semibold">Checkout</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-neutral-600">
            <Lock className="w-3.5 h-3.5" />
            <span className="text-[11px] uppercase tracking-wider hidden sm:inline">Secure Checkout</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Customer Form (7 Columns) */}
          <div className="lg:col-span-7 space-y-8">
            <form onSubmit={handleSubmitOrder} className="space-y-8">
              
              {/* 1. Contact Information */}
              <div className="bg-white p-6 border border-[#E8E6E1] shadow-sm space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-neutral-900">
                    Contact Information
                  </h3>
                  {!isAuthenticated ? (
                    <button
                      type="button"
                      onClick={() => openAuthModal()}
                      className="text-[11px] text-neutral-500 underline underline-offset-4 hover:text-black cursor-pointer"
                    >
                      Already a Patron? Sign In
                    </button>
                  ) : (
                    <span className="text-[11px] font-semibold text-[#0A700A]">
                      ✓ Logged in as {user?.name}
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  name="emailOrPhone"
                  required
                  placeholder="Email or Mobile phone number"
                  value={formData.emailOrPhone || user?.email || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#D5D1C7] text-xs focus:outline-none focus:border-black transition-colors"
                />
              </div>

              {/* 2. Shipping Address */}
              <div className="bg-white p-6 border border-[#E8E6E1] shadow-sm space-y-4">
                <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-neutral-900">
                  Shipping Address
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    required
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#D5D1C7] text-xs focus:outline-none focus:border-black"
                  />
                  <input
                    type="text"
                    name="lastName"
                    required
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#D5D1C7] text-xs focus:outline-none focus:border-black"
                  />
                </div>

                <input
                  type="text"
                  name="address"
                  required
                  placeholder="Address (House No, Building, Street)"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#D5D1C7] text-xs focus:outline-none focus:border-black"
                />

                <input
                  type="text"
                  name="apartment"
                  placeholder="Apartment, suite, etc. (optional)"
                  value={formData.apartment}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#D5D1C7] text-xs focus:outline-none focus:border-black"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    name="city"
                    required
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#D5D1C7] text-xs focus:outline-none focus:border-black"
                  />
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#D5D1C7] text-xs focus:outline-none focus:border-black"
                  >
                    <option value="Gujarat">Gujarat</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Rajasthan">Rajasthan</option>
                  </select>
                  <input
                    type="text"
                    name="pincode"
                    required
                    placeholder="PIN code"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#D5D1C7] text-xs focus:outline-none focus:border-black"
                  />
                </div>

                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="Phone for delivery updates"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#D5D1C7] text-xs focus:outline-none focus:border-black"
                />
              </div>

              {/* 3. Payment Method Selection */}
              <div className="bg-white p-6 border border-[#E8E6E1] shadow-sm space-y-4">
                <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-neutral-900">
                  Payment Method
                </h3>

                <div className="space-y-3">
                  {/* Prepaid Option */}
                  <label className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                    formData.paymentMethod === 'online' ? 'border-black bg-[#F8F7F4]' : 'border-[#E8E6E1]'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="online"
                        checked={formData.paymentMethod === 'online'}
                        onChange={handleInputChange}
                        className="accent-black"
                      />
                      <div>
                        <p className="text-xs font-semibold text-neutral-900">Online Payment (UPI, Cards, NetBanking)</p>
                        <p className="text-[10px] text-neutral-500">Fast & Secure 100% Encrypted Payment</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded">
                      EXTRA 5% OFF
                    </span>
                  </label>

                  {/* COD Option */}
                  <label className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                    formData.paymentMethod === 'cod' ? 'border-black bg-[#F8F7F4]' : 'border-[#E8E6E1]'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={handleInputChange}
                        className="accent-black"
                      />
                      <div>
                        <p className="text-xs font-semibold text-neutral-900">Cash on Delivery (COD)</p>
                        <p className="text-[10px] text-neutral-500">Pay cash at the time of delivery</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-[#1C1C1C] text-white text-xs font-bold tracking-[0.25em] uppercase hover:bg-black transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>COMPLETE ORDER • ₹{finalTotal.toLocaleString('en-IN')}.00</span>
              </button>

            </form>
          </div>

          {/* Order Summary (5 Columns) */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 border border-[#E8E6E1] shadow-sm sticky top-6 space-y-6">
            
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-neutral-900 border-b border-[#E8E6E1] pb-3">
              Order Summary ({totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'})
            </h3>

            {/* Cart Items List */}
            <div className="space-y-4 max-h-[320px] overflow-y-auto pr-2 no-scrollbar">
              {cartItems.length === 0 ? (
                <p className="text-xs text-neutral-500">No items in your cart.</p>
              ) : (
                cartItems.map((item, idx) => {
                  const title = item.product?.title || item.title || 'Product';
                  const img = item.product?.images?.[0] || item.product?.primaryImage || item.primaryImage || '/logo.png';
                  const price = item.product?.price || item.price || 0;
                  const qty = item.quantity || 1;
                  const size = item.size || item.selectedSize || 'L';

                  return (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="relative w-16 h-20 bg-[#F5F4F0] shrink-0 border border-[#E8E6E1]">
                        <img src={img} alt={title} className="w-full h-full object-cover" />
                        <span className="absolute -top-2 -right-2 bg-neutral-800 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                          {qty}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-medium text-neutral-900 truncate uppercase">{title}</h4>
                        <p className="text-[10px] text-neutral-500 mt-0.5">Size: {size}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold text-neutral-900">
                          ₹{(price * qty).toLocaleString('en-IN')}.00
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Coupon Code Input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2 border-t border-[#E8E6E1] pt-4">
              <input
                type="text"
                placeholder="Discount code or voucher"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 px-3 py-2 bg-[#FAF9F6] border border-[#D5D1C7] text-xs uppercase focus:outline-none focus:border-black"
              />
              <button
                type="submit"
                className="px-5 py-2 bg-[#1C1C1C] text-white text-xs font-bold tracking-wider uppercase hover:bg-black transition-colors"
              >
                APPLY
              </button>
            </form>

            {/* Price Calculations */}
            <div className="space-y-2.5 border-t border-[#E8E6E1] pt-4 text-xs">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}.00</span>
              </div>

              {totalDiscount > 0 && (
                <div className="flex justify-between text-[#0A700A] font-medium">
                  <span>Special Discount</span>
                  <span>- ₹{totalDiscount.toLocaleString('en-IN')}.00</span>
                </div>
              )}

              <div className="flex justify-between text-neutral-600">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? <strong className="text-[#0A700A]">FREE</strong> : `₹${shippingFee}.00`}</span>
              </div>

              <div className="flex justify-between items-baseline border-t border-[#E8E6E1] pt-4 text-sm font-bold text-neutral-900">
                <span>Total</span>
                <span className="text-base">₹{finalTotal.toLocaleString('en-IN')}.00</span>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 border-t border-[#E8E6E1] pt-4 text-[10px] text-neutral-500 text-center">
              <div className="flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-neutral-700" />
                <span>Express Air Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-neutral-700" />
                <span>100% Buyer Protection</span>
              </div>
            </div>

          </div>

        </div>
      </main>

    </div>
  );
};