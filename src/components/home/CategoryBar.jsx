import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { categories } from '../../data/categories';

export const CategoryBar = ({ activeCategory, onSelectCategory }) => {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const handleCategoryClick = (slug) => {
    if (onSelectCategory) {
      onSelectCategory(slug);
    } else {
      navigate(`/category/${slug}`);
    }
  };

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === 'left' ? -780 : 780,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="bg-[#F9F8F6] border-b border-[#E8E6E1] py-8 px-4 md:px-6 relative">
      <div className="w-full relative px-2 md:px-6">
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={() => scroll('left')}
          className="absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md border border-gray-200 z-10 hover:scale-105 transition-transform cursor-pointer"
          aria-label="Previous categories"
        >
          <ChevronLeft className="w-5 h-5 text-black" />
        </button>

        {/* Categories Row */}
        <div
          ref={scrollRef}
          className="flex items-start gap-12 sm:gap-16 md:gap-30 overflow-x-auto no-scrollbar py-3 scroll-smooth px-6 md:px-15 justify-start"
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.slug)}
                className="flex flex-col items-center gap-3 shrink-0 group/item cursor-pointer"
              >
                <div
                  className={`w-24 h-24 sm:w-28 sm:h-28 md:w-35 md:h-35 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                    isSelected
                      ? 'border-[#1C1C1C] ring-2 ring-[#1C1C1C]/20 scale-105 shadow-md'
                      : 'border-[#E2DFD7] group-hover/item:border-[#1C1C1C]/60 shadow-sm'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-300"
                  />
                </div>
                <span
                  className={`text-[10px] md:text-[11px] font-medium tracking-[0.12em] uppercase text-center max-w-[90px] leading-tight transition-colors ${
                    isSelected
                      ? 'text-[#1C1C1C] font-semibold'
                      : 'text-neutral-500 group-hover/item:text-[#1C1C1C]'
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={() => scroll('right')}
          className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md border border-gray-200 z-10 hover:scale-105 transition-transform cursor-pointer"
          aria-label="Next categories"
        >
          <ChevronRight className="w-5 h-5 text-black" />
        </button>
      </div>
    </section>
  );
};