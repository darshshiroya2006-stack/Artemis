import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';
import { products } from '../../data/products';

export const MostLovedStyle = () => {
  const navigate = useNavigate();

  // 🎯 પ્રોડક્ટ ID
  const selectedProductId = "cord.4"; 
  const product = products.find((p) => p.id === selectedProductId) || products[0];

  const lifestyleImage = "/media/cord.4.webp";        // 👈 ડાબી બાજુનો મોટો ફોટો
const cardPrimaryImage = "/media/cord.4.2.webp";    // 👉 જમણી બાજુ કાર્ડનો ફ્રન્ટ ફોટો
const cardSecondaryImage = "/media/cord.4.1.webp";  // 👉 કાર્ડ પર હોવર કરતાં દેખાતો ફોટો

  return (
    <section className="py-16 bg-white border-b border-[#E8E6E1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* સેક્શન હેડિંગ */}
        <div className="text-center mb-12">
          <h2 className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-neutral-800">
            MOST LOVED STYLE
          </h2>
        </div>

        {/* 📐 સેન્ટર્ડ ફ્લેક્સ કન્ટેનર (બંને ફોટા તેં આપેલા ચોક્કસ સે.મી. માપ મુજબ) */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-14 max-w-4xl mx-auto">
          
          {/* 👈 ડાબી બાજુનો ફોટો: ૧૦ cm પહોળો × ૧૮ cm લાંબો */}
          <div className="w-[340px] sm:w-[360px] h-[612px] sm:h-[648px] relative group overflow-hidden bg-[#F5F4F0] shadow-sm shrink-0">
            <img
              src={lifestyleImage}
              alt={product.title}
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* સેન્ટર હોટસ્પોટ પલ્સિંગ ડોટ */}
            <div className="absolute top-[52%] left-[46%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <span className="relative flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-white shadow-xl border-2 border-neutral-900"></span>
              </span>
            </div>
          </div>

          {/* 👉 જમણી બાજુનું કાર્ડ: ૫ cm પહોળો × ૮ cm લાંબો ફોટો */}
          <div className="w-[280px] sm:w-[300px] flex flex-col items-center text-center p-5 bg-white border border-[#E8E6E1] shadow-sm shrink-0">
            
            {/* ૫ cm × ૮ cm ફોટો બોક્સ */}
            <Link 
              to={`/product/${product.id}`} 
              className="relative block w-[200px] sm:w-[210px] h-[320px] sm:h-[336px] bg-[#F5F4F0] overflow-hidden mb-4 group/img cursor-pointer"
            >
              {/* ડિસ્કાઉન્ટ બેજ */}
              {product.discountBadge && (
                <span className="absolute top-2 left-2 bg-[#0A700A] text-white text-[9px] font-bold tracking-wider px-2 py-0.5 uppercase z-10">
                  {product.discountBadge}
                </span>
              )}

              {/* ૧. મેઈન ફોટો */}
              <img
                src={cardPrimaryImage}
                alt={product.title}
                className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover/img:scale-105 group-hover/img:opacity-0"
              />

              {/* ૨. હોવર કરવા પર બીજો ફોટો */}
              <img
                src={cardSecondaryImage}
                alt={`${product.title} Alternate View`}
                className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover/img:opacity-100 transition-all duration-700 ease-out transform scale-100 group-hover/img:scale-105"
              />
            </Link>

            {/* રેટિંગ */}
            <div className="flex items-center justify-center gap-1 text-amber-500 text-[11px] mb-1.5">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-semibold text-neutral-800">{product.rating}</span>
              <span className="text-neutral-400">({product.reviewCount})</span>
            </div>

            {/* ટાઇટલ */}
            <Link to={`/product/${product.id}`}>
              <h3 className="text-xs font-semibold text-neutral-800 max-w-[240px] leading-snug mb-2 uppercase tracking-wide hover:opacity-75 transition-opacity line-clamp-2">
                {product.title}
              </h3>
            </Link>

            {/* પ્રાઈસ */}
            <div className="flex items-baseline justify-center gap-2 mb-4 text-xs">
              <span className="font-bold text-[#1C1C1C] text-sm">
                ₹{product.price.toLocaleString('en-IN')}.00
              </span>
              {product.mrp && (
                <span className="line-through text-neutral-400 text-xs">
                  ₹{product.mrp.toLocaleString('en-IN')}.00
                </span>
              )}
              {product.discountPercent && (
                <span className="text-[#0A700A] font-bold text-xs">
                  ({product.discountPercent}% off)
                </span>
              )}
            </div>

            {/* બટન */}
            <button
              onClick={() => navigate(`/product/${product.id}`)}
              className="w-full py-2.5 bg-[#111827] text-white text-[10px] font-bold tracking-[0.25em] uppercase hover:bg-black transition-colors cursor-pointer"
            >
              VIEW PRODUCT
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};