import React from 'react';
import { Sparkles } from 'lucide-react';

export const MarqueeBanner = () => {
  const phrase = "HOME TO INDIA'S LARGEST RANGE OF EMBROIDERY SHIRTS";
  const items = Array(8).fill(phrase);

  return (
    <section className="bg-[#1C1C1C] text-[#F9F8F6] py-5 border-y border-[#333] overflow-hidden my-12">
      <div className="animate-marquee whitespace-nowrap flex items-center gap-12 font-serif-luxury text-xl sm:text-2xl md:text-3xl font-light tracking-[0.2em]">
        {items.concat(items).map((text, i) => (
          <div key={i} className="flex items-center gap-8 shrink-0">
            <span>{text}</span>
            <Sparkles className="w-5 h-5 text-amber-400 opacity-75 shrink-0" />
          </div>
        ))}
      </div>
    </section>
  );
};
