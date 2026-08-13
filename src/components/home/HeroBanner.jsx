import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const HeroBanner = () => {
  const banners = [
    {
      id: 1,
      type: 'image',
      image: '/media/hero_banner_1.webp',
      alt: 'Hamptons 19.47% Off Sitewide Banner'
    },
    {
      id: 2,
      type: 'image',
      image: '/media/hero_banner_2.webp',
      alt: 'What comes to your mind when I say Designer shirts'
    },
    {
      id: 3,
      type: 'fineline',
      alt: 'The Fine Line by Hamptons - Preorder Live'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const prevSlide = () => {
    setCurrentSlide(prev => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % banners.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#F9F8F6] border-b border-[#E8E6E1] group">

      <div className="relative w-full aspect-[1880/720] min-h-[220px] max-h-[700px]">
        {banners.map((b, idx) => (
          <div
            key={b.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {b.type === 'image' ? (
              <img
                src={b.image}
                alt={b.alt}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full bg-[#0A0A0A] flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_#C9A962_0%,_transparent_70%)]" />
                <div className="relative z-10 text-center space-y-3 px-4">
                  <div className="flex items-center justify-center gap-4">
                    <div className="h-px w-16 sm:w-24 bg-[#C9A962]/50 border-t border-dashed border-[#C9A962]/40" />
                    <h2 className="font-script-accent text-5xl sm:text-6xl md:text-7xl text-[#C9A962] leading-none">
                      THE Fine Line
                    </h2>
                    <div className="h-px w-16 sm:w-24 bg-[#C9A962]/50 border-t border-dashed border-[#C9A962]/40" />
                  </div>
                  <p className="text-[10px] sm:text-xs tracking-[0.4em] uppercase text-white/70 font-light">
                    BY HAMPTONS
                  </p>
                  <div className="pt-6 space-y-1">
                    {[0, 1, 2].map(i => (
                      <p
                        key={i}
                        className="font-script-accent text-2xl sm:text-3xl text-[#C9A962]/80"
                        style={{ opacity: 1 - i * 0.25 }}
                      >
                        Preorder Live
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-white/80 text-[#1C1C1C] hover:bg-white shadow-md transition-all opacity-0 group-hover:opacity-100"
        aria-label="Previous Banner"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-white/80 text-[#1C1C1C] hover:bg-white shadow-md transition-all opacity-0 group-hover:opacity-100"
        aria-label="Next Banner"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-4 right-4 z-20 flex flex-col items-center gap-1.5">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`text-[10px] font-light transition-all ${
              idx === currentSlide ? 'text-[#1C1C1C] font-semibold' : 'text-[#1C1C1C]/40 hover:text-[#1C1C1C]/70'
            }`}
            aria-label={`Slide ${idx + 1}`}
          >
            {idx + 1}
          </button>
        ))}
      </div>

    </section>
  );
};
