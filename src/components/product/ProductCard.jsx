import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [isPressed, setIsPressed] = useState(false);

  if (!product) return null;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 'L', 1);
  };

  const primaryImage = product.primaryImage || product.images?.[0] || '/logo.png';
  const secondaryImage = product.secondaryImage || product.images?.[1] || primaryImage;
  const price = product.price || 0;
  const mrp = product.mrp || 0;

  return (
    <div className="group relative bg-[#F9F8F6] flex flex-col w-full transition-all duration-300 select-none">

      <Link
        to={`/product/${product.id}`}
        onTouchStart={() => setIsPressed(true)}
        onTouchEnd={() => setIsPressed(false)}
        onTouchCancel={() => setIsPressed(false)}
        className="relative block w-full aspect-[4/5] bg-[#F5F4F0] overflow-hidden group/img cursor-pointer"
      >
        {/* Primary Image */}
        <img
          src={primaryImage}
          alt={product.title}
          className={`w-full h-full object-cover object-center transition-all duration-300 ease-out group-hover/img:scale-105 group-hover/img:opacity-0 ${
            isPressed ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
          loading="lazy"
        />

        {/* Secondary / Detail Image (on hover or touch press & hold) */}
        <img
          src={secondaryImage}
          alt={`${product.title} Alternate View`}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-300 ease-out transform group-hover/img:scale-105 group-hover/img:opacity-100 ${
            isPressed ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          }`}
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col items-start gap-1 z-10 pointer-events-none">
          {product.tagBadge === 'NEW ARRIVAL' && (
            <span className="bg-[#1C1C1C] text-white text-[9px] font-semibold tracking-wider px-2 py-0.5 uppercase">
              NEW ARRIVAL
            </span>
          )}
          {product.discountBadge && (
            <span className="bg-[#0A700A] text-white text-[9px] font-bold tracking-wider px-2 py-0.5 uppercase">
              {product.discountBadge}
            </span>
          )}
        </div>

        {/* Desktop Quick Add Button Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-end justify-center p-3 z-20 pointer-events-none group-hover/img:pointer-events-auto">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full py-2.5 bg-[#1C1C1C] text-white text-xs font-medium tracking-[0.15em] uppercase hover:bg-black transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Cart</span>
          </button>
        </div>
      </Link>

      {/* Product Information */}
      <div className="pt-3 flex flex-col space-y-1.5">
        <div className="flex items-center gap-1 text-amber-500 text-[10px]">
          <Star className="w-3 h-3 fill-current" />
          <span className="font-semibold text-neutral-800">{product.rating}</span>
          <span className="text-neutral-400">({product.reviewCount})</span>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-[11px] sm:text-xs font-normal leading-snug text-[#1C1C1C] line-clamp-2 group-hover:opacity-75 transition-opacity uppercase tracking-wide">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2 text-xs pt-0.5">
          <span className="font-semibold text-[#1C1C1C]">
            ₹{price.toLocaleString('en-IN')}.00
          </span>
          {mrp > 0 && (
            <span className="line-through text-neutral-400 text-[10px]">
              ₹{mrp.toLocaleString('en-IN')}.00
            </span>
          )}
          {product.discountPercent && (
            <span className="text-[#0A700A] font-bold text-[10px]">
              ({product.discountPercent}% off)
            </span>
          )}
        </div>
      </div>

    </div>
  );
};

