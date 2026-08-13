import React from 'react';
import { Tag } from 'lucide-react';

export const AnnouncementBar = () => {
  const tickerItems = [
    "Avail COD options at checkout",
    "Flat 19.47% off Sitewide | Shop Now",
    "Get express shipping across India",
    "Flat 19.47% off Sitewide | Shop Now",
    "Easy 15 days return & exchanges",
    "Flat 19.47% off Sitewide | Shop Now"
  ];

  return (
    <div className="bg-[#1C1C1C] text-[#F9F8F6] py-2 px-4 overflow-hidden border-b border-[#2C2C2C] text-xs font-light tracking-widest uppercase relative select-none">
      <div className="animate-marquee whitespace-nowrap flex items-center justify-around gap-12">
        {tickerItems.concat(tickerItems).map((text, idx) => (
          <div key={idx} className="flex items-center gap-3 shrink-0">
            <Tag className="w-3 h-3 text-emerald-400 opacity-80" />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
