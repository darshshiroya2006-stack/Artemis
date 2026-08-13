import React from 'react';
import { categories } from '../../data/categories';

export const CategoryBar = ({ activeCategory, onSelectCategory }) => {
  return (
    <section className="bg-[#F9F8F6] border-b border-[#E8E6E1] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-start gap-6 sm:gap-10 overflow-x-auto no-scrollbar py-2 scroll-smooth justify-start sm:justify-center">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.slug;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.slug)}
                className="flex flex-col items-center gap-2.5 shrink-0 group"
              >
                <div
                  className={`w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full overflow-hidden border-2 transition-all duration-300 ${
                    isSelected
                      ? 'border-[#1C1C1C] ring-2 ring-[#1C1C1C]/20 scale-105'
                      : 'border-[#E2DFD7] group-hover:border-[#1C1C1C]/60'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className={`text-[9px] sm:text-[10px] font-medium tracking-[0.12em] uppercase text-center max-w-[80px] leading-tight transition-colors ${
                    isSelected ? 'text-[#1C1C1C] font-semibold' : 'text-neutral-500 group-hover:text-[#1C1C1C]'
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
