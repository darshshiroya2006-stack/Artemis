import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../../data/products';

export const MostLovedStyle = () => {
  const navigate = useNavigate();

  // 🎯 જેટલી પ્રોડક્ટ્સ સ્લાઇડરમાં બતાવવી હોય તેના ID (અથવા પહેલી 4-5 પ્રોડક્ટ્સ)
  const lovedProductIds = ["cord.1", "cord.2", "cord.3", "cord.4", "cord.5"];
  
  // પ્રોડક્ટ્સ લિસ્ટ ફિલ્ટર કરો (જો ID ન મળે તો પહેલી ૫ પ્રોડક્ટ્સ લઇ લેશે)
  const featuredProducts = lovedProductIds
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);
  
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 5);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // ⏱️ દર 3 સેકન્ડે ઓટોમેટિક સ્લાઇડ ચેન્જ થશે
  useEffect(() => {
    if (isPaused || displayProducts.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % displayProducts.length);
    }, 3000); // 3000ms = 3 seconds

    return () => clearInterval(interval);
  }, [isPaused, displayProducts.length]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? displayProducts.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % displayProducts.length);
  };

  const currentProduct = displayProducts[currentIndex] || products[0];

  // ઇમેજ પાથ
  const lifestyleImage = currentProduct.primaryImage || currentProduct.images?.[0];
  const cardPrimaryImage = currentProduct.images?.[1] || currentProduct.primaryImage || currentProduct.images?.[0];
  const cardSecondaryImage = currentProduct.images?.[2] || currentProduct.images?.[0] || cardPrimaryImage;

  return (
    <section 
      className="py-16 bg-white border-b border-[#E8E6E1] relative select-none"
      onMouseEnter={() => setIsPaused(true)}  // માઉસ લઈ જતાં સ્લાઇડર થોભી જશે
      onMouseLeave={() => setIsPaused(false)} // માઉસ હટાવતાં સ્લાઇડર ફરી ચાલુ થઈ જશે
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* સેક્શન હેડિંગ */}
        <div className="text-center mb-10">
          <h2 className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-neutral-800">
            MOST LOVED STYLE
          </h2>
          <div className="w-8 h-[2px] bg-neutral-800 mx-auto mt-2 opacity-60"></div>
        </div>

        {/* 📐 સેન્ટર્ડ કન્ટેનર (Left: 10x18cm, Right: 5x8cm) */}
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14 max-w-4xl mx-auto">
          
          {/* 👈 ડાબી બાજુનો મોટો ફોટો: 10cm x 18cm (Ratio 10:18) */}
          <div className="w-[320px] sm:w-[360px] h-[576px] sm:h-[648px] relative group overflow-hidden bg-[#F5F4F0] shadow-sm shrink-0">
            <img
              key={`lifestyle-${currentProduct.id}`}
              src={lifestyleImage}
              alt={currentProduct.title}
              className="w-full h-full object-cover object-center transition-all duration-700 ease-in-out group-hover:scale-105 animate-fade-in"
            />
            
            {/* સેન્ટર હોટસ્પોટ પલ્સિંગ ડોટ */}
            <div className="absolute top-[52%] left-[46%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <span className="relative flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-white shadow-xl border-2 border-neutral-900"></span>
              </span>
            </div>
          </div>

          {/* 👉 જમણી બાજુનું કાર્ડ: 5cm x 8cm (Ratio 5:8) */}
          <div 
            key={`card-${currentProduct.id}`} 
            className="w-[280px] sm:w-[300px] flex flex-col items-center text-center p-5 bg-white border border-[#E8E6E1] shadow-sm shrink-0 animate-fade-in transition-all duration-500"
          >
            {/* 5cm x 8cm ફોટો બોક્સ */}
            <Link 
              to={`/product/${currentProduct.id}`} 
              className="relative block w-[200px] sm:w-[210px] h-[320px] sm:h-[336px] bg-[#F5F4F0] overflow-hidden mb-4 group/img cursor-pointer"
            >
              {/* ડિસ્કાઉન્ટ બેજ */}
              {currentProduct.discountBadge && (
                <span className="absolute top-2 left-2 bg-[#0A700A] text-white text-[9px] font-bold tracking-wider px-2 py-0.5 uppercase z-10">
                  {currentProduct.discountBadge}
                </span>
              )}

              {/* ૧. મેઈન કાર્ડ ફોટો */}
              <img
                src={cardPrimaryImage}
                alt={currentProduct.title}
                className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover/img:scale-105 group-hover/img:opacity-0"
              />

              {/* ૨. હોવર ફોટો */}
              <img
                src={cardSecondaryImage}
                alt={`${currentProduct.title} Alternate View`}
                className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover/img:opacity-100 transition-all duration-700 ease-out transform scale-100 group-hover/img:scale-105"
              />
            </Link>

            {/* રેટિંગ */}
            <div className="flex items-center justify-center gap-1 text-amber-500 text-[11px] mb-1.5">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-semibold text-neutral-800">{currentProduct.rating || 4.9}</span>
              <span className="text-neutral-400">({currentProduct.reviewCount || 124})</span>
            </div>

            {/* ટાઇટલ */}
            <Link to={`/product/${currentProduct.id}`}>
              <h3 className="text-xs font-semibold text-neutral-800 max-w-[240px] leading-snug mb-2 uppercase tracking-wide hover:opacity-75 transition-opacity line-clamp-2">
                {currentProduct.title}
              </h3>
            </Link>

            {/* પ્રાઈસ */}
            <div className="flex items-baseline justify-center gap-2 mb-4 text-xs">
              <span className="font-bold text-[#1C1C1C] text-sm">
                ₹{currentProduct.price?.toLocaleString('en-IN')}.00
              </span>
              {currentProduct.mrp && (
                <span className="line-through text-neutral-400 text-xs">
                  ₹{currentProduct.mrp?.toLocaleString('en-IN')}.00
                </span>
              )}
              {currentProduct.discountPercent && (
                <span className="text-[#0A700A] font-bold text-xs">
                  ({currentProduct.discountPercent}% off)
                </span>
              )}
            </div>

            {/* બટન */}
            <button
              onClick={() => navigate(`/product/${currentProduct.id}`)}
              className="w-full py-2.5 bg-[#111827] text-white text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-black transition-colors cursor-pointer"
            >
              VIEW PRODUCT
            </button>
          </div>

          {/* ⬅️ / ➡️ સ્લાઇડર નેવિગેશન એરોઝ */}
          <button
            onClick={handlePrev}
            aria-label="Previous style"
            className="absolute -left-3 md:-left-8 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 shadow-md border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-black hover:text-white transition-all z-20 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next style"
            className="absolute -right-3 md:-right-8 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 shadow-md border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-black hover:text-white transition-all z-20 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

        {/* 🔘 નીચે નેવિગેશન ડોટ્સ (Pagination Dots) */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {displayProducts.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                currentIndex === idx 
                  ? 'w-6 bg-black' 
                  : 'w-2 bg-neutral-300 hover:bg-neutral-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};