import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FeatureBanner = ({ onSelectCategory }) => {
  return (
    <section className="my-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto relative rounded-none overflow-hidden bg-[#E8E4DD] border border-[#D5D1C7] grid grid-cols-1 md:grid-cols-2 items-center min-h-[380px] ">
        
        {/* Left Text Box */}
        <div className="p-8 sm:p-12 space-y-4 z-10">
          <span className="text-[10px] tracking-[0.3em] font-semibold uppercase text-neutral-600 bg-white/60 px-3 py-1 border border-neutral-300 w-fit">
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
              onClick={() => onSelectCategory("co-ord-sets")}
              className="px-7 py-3 bg-[#1C1C1C] text-white text-xs font-semibold tracking-[0.25em] uppercase hover:bg-black transition-all flex items-center gap-3 group"
            >
              <span>SHOP NOW</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Image Feature */}
        <div className="relative h-64 md:h-full w-full overflow-hidden">
          <img
            src="/media/imgi_103_5_fbdc9163-31e2-44e7-a7d3-2205d731e047.jpg"
            alt="Old Money Co-ordinated Outfits"
            className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#E8E4DD] via-transparent to-transparent opacity-80 md:opacity-100" />
        </div>

      </div>
    </section>
  );
};
