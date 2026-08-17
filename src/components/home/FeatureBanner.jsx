import React from 'react';
import { ArrowRight } from 'lucide-react';

export const FeatureBanner = ({ onSelectCategory }) => {
  return (
    <section className="my-8 sm:my-12 px-4 sm:px-6 lg:px-8">
      {/* Desktop View (md and up): Exact Original 2-Column Beige & Photo Layout */}
      <div className="hidden md:grid max-w-6xl mx-auto relative rounded-none overflow-hidden bg-[#E8E4DD] border border-[#D5D1C7] grid-cols-2 items-center min-h-[380px]">
        {/* Left Text Box */}
        <div className="p-8 sm:p-12 space-y-4 z-10">
          <span className="text-[10px] tracking-[0.3em] font-semibold uppercase text-neutral-600 bg-white/60 px-3 py-1 border border-neutral-300 w-fit inline-block">
            CURATED SELECTION
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#1C1C1C] leading-tight">
            Old Money <br />
            <span className="italic font-normal font-script-accent text-4xl sm:text-5xl md:text-6xl text-neutral-800">
              Co-ordinated
            </span> Outfits
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 font-light max-w-md">
            Hand-tailored twin sets in pure linen slubs and cotton poplin engineered for understated luxury aesthetics.
          </p>
          
          <div className="pt-2">
            <button
              onClick={() => onSelectCategory && onSelectCategory("co-ord-sets")}
              className="px-7 py-3 bg-[#1C1C1C] text-white text-xs font-semibold tracking-[0.25em] uppercase hover:bg-black transition-all flex items-center gap-3 group cursor-pointer"
            >
              <span>SHOP NOW</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Image Feature */}
        <div className="relative h-full w-full overflow-hidden">
          <img
            src="/media/imgi_103_5_fbdc9163-31e2-44e7-a7d3-2205d731e047.jpg"
            alt="Old Money Co-ordinated Outfits"
            className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#E8E4DD] via-transparent to-transparent opacity-100 pointer-events-none" />
        </div>
      </div>

      {/* Mobile View (< md): Full-Cover Photo Box with Text Overlay */}
      <div className="md:hidden max-w-6xl mx-auto relative rounded-none overflow-hidden border border-[#D5D1C7] min-h-[400px] flex items-end shadow-sm group">
        <img
          src="/media/imgi_103_5_fbdc9163-31e2-44e7-a7d3-2205d731e047.jpg"
          alt="Old Money Co-ordinated Outfits"
          className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20" />
        
        <div className="relative z-10 p-6 space-y-3.5 max-w-xl">
          <span className="text-[9px] tracking-[0.25em] font-semibold uppercase text-white bg-white/15 backdrop-blur-md px-3 py-1 border border-white/25 w-fit inline-block">
            CURATED SELECTION
          </span>

          <h2 className="font-serif-luxury text-2xl font-light text-white leading-tight">
            Old Money <br />
            <span className="italic font-normal font-script-accent text-3xl text-[#E8DCC4]">
              Co-ordinated
            </span> Outfits
          </h2>

          <p className="text-xs text-neutral-200 font-light leading-relaxed">
            Hand-tailored twin sets in pure linen slubs and cotton poplin engineered for understated luxury aesthetics.
          </p>
          
          <div className="pt-1">
            <button
              onClick={() => onSelectCategory && onSelectCategory("co-ord-sets")}
              className="px-6 py-2.5 bg-white text-[#1C1C1C] hover:bg-[#FAF8F5] text-[10px] font-bold tracking-[0.2em] uppercase transition-all flex items-center gap-2.5 shadow-lg active:scale-[0.98] cursor-pointer"
            >
              <span>SHOP NOW</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};



