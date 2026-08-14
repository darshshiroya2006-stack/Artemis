import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';

export const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      id: 1,
      type: 'sale',
      bgImage: '/media/imgi_78_BD0A2145.jpg',
      badge: 'EXCLUSIVE OFFER • BY ARTEMIS',
      title: 'FLAT 19.47% OFF',
      subtitle: 'Luxury Embroidered Shirts & Pure Cotton Essentials',
      coupon: 'FREEDOM1947',
      link: '/category/all',
      buttonText: 'SHOP THE COLLECTION'
    },
    {
      id: 2,
      type: 'editorial',
      bgImage: '/media/imgi_55_BD0A0638.jpg',
      brand: 'ARTEMIS',
      quote: 'What comes to your mind when I say Designer shirts?',
      tagline: 'Refined European Silhouettes & Minimal Threadwork',
      link: '/category/all',
      buttonText: 'EXPLORE ARTEMIS LUXURY'
    },
    {
      id: 3,
      type: 'fineline',
      link: '/category/all'
    }
  ];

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
    <section className="relative w-full overflow-hidden bg-[#0A0A0A] border-b border-[#E8E6E1] group">

      <div className="relative w-full aspect-[1880/720] min-h-[280px] sm:min-h-[380px] max-h-[700px]">
        {banners.map((b, idx) => (
          <div
            key={b.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Banner 1: Artemis Flat 19.47% Off Sitewide */}
            {b.type === 'sale' && (
              <div className="relative w-full h-full flex items-center justify-start px-6 sm:px-12 md:px-20 overflow-hidden">
                <img
                  src={b.bgImage}
                  alt="Artemis 19.47% Off Banner"
                  className="absolute inset-0 w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent sm:w-2/3" />
                
                <div className="relative z-10 max-w-xl text-white space-y-2 sm:space-y-4">
                  <div className="inline-flex items-center gap-1.5 bg-[#C9A962]/20 border border-[#C9A962]/40 text-[#C9A962] text-[9px] sm:text-xs font-semibold tracking-[0.25em] px-3 py-1 uppercase backdrop-blur-xs">
                    <Sparkles className="w-3 h-3 text-[#C9A962]" />
                    <span>{b.badge}</span>
                  </div>

                  <h1 className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                    {b.title}
                  </h1>

                  <p className="text-xs sm:text-sm md:text-base text-neutral-300 font-light max-w-md">
                    {b.subtitle}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white text-[10px] sm:text-xs font-mono font-semibold px-3 py-2 uppercase backdrop-blur-xs">
                      <span className="text-[#C9A962]">CODE:</span>
                      <span className="tracking-widest">{b.coupon}</span>
                    </div>

                    <Link
                      to={b.link}
                      className="inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 bg-[#C9A962] hover:bg-[#b5954e] text-black text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase transition-all shadow-lg hover:scale-105"
                    >
                      <span>{b.buttonText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Banner 2: Artemis Designer Shirts Editorial */}
            {b.type === 'editorial' && (
              <div className="relative w-full h-full flex items-center justify-center text-center px-4 sm:px-8 overflow-hidden">
                <img
                  src={b.bgImage}
                  alt="Artemis Designer Shirts Collection"
                  className="absolute inset-0 w-full h-full object-cover object-center brightness-60 scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]" />
                
                <div className="relative z-10 max-w-2xl text-white space-y-3 sm:space-y-4">
                  <p className="text-[11px] sm:text-xs tracking-[0.5em] font-semibold text-[#C9A962] uppercase">
                    THE EDITORIAL COLLECTION • {b.brand}
                  </p>

                  <h2 className="font-serif-luxury text-xl sm:text-3xl md:text-5xl font-medium italic text-white leading-snug px-2">
                    "{b.quote}"
                  </h2>

                  <p className="text-[11px] sm:text-sm text-neutral-300 font-light tracking-wide max-w-lg mx-auto">
                    {b.tagline}
                  </p>

                  <div className="pt-2">
                    <Link
                      to={b.link}
                      className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 bg-white text-black hover:bg-[#C9A962] hover:text-black text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase transition-all shadow-xl hover:scale-105"
                    >
                      <span>{b.buttonText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Banner 3: The Fine Line by Artemis */}
            {b.type === 'fineline' && (
              <div className="w-full h-full bg-[#0A0A0A] flex flex-col items-center justify-center relative overflow-hidden px-4">
                <div className="absolute inset-0 opacity-25 bg-[radial-gradient(ellipse_at_center,_#C9A962_0%,_transparent_70%)]" />
                <div className="relative z-10 text-center space-y-2 sm:space-y-3">
                  <div className="flex items-center justify-center gap-4">
                    <div className="h-px w-16 sm:w-28 bg-[#C9A962]/50 border-t border-dashed border-[#C9A962]/40" />
                    <h2 className="font-script-accent text-4xl sm:text-6xl md:text-7xl text-[#C9A962] leading-none">
                      THE Fine Line
                    </h2>
                    <div className="h-px w-16 sm:w-28 bg-[#C9A962]/50 border-t border-dashed border-[#C9A962]/40" />
                  </div>
                  <p className="text-[10px] sm:text-xs tracking-[0.45em] uppercase text-white/80 font-light">
                    BY ARTEMIS
                  </p>
                  <div className="pt-3 sm:pt-5 space-y-1">
                    {[0, 1, 2].map(i => (
                      <p
                        key={i}
                        className="font-script-accent text-xl sm:text-3xl text-[#C9A962]/80"
                        style={{ opacity: 1 - i * 0.25 }}
                      >
                        Preorder Live
                      </p>
                    ))}
                  </div>
                  <div className="pt-3">
                    <Link
                      to="/category/all"
                      className="inline-flex items-center gap-2 px-5 py-2 border border-[#C9A962] text-[#C9A962] hover:bg-[#C9A962] hover:text-black text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase transition-all"
                    >
                      <span>PREORDER NOW</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Prev / Next Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/60 text-white hover:bg-black transition-all opacity-0 group-hover:opacity-100 backdrop-blur-xs"
        aria-label="Previous Banner"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/60 text-white hover:bg-black transition-all opacity-0 group-hover:opacity-100 backdrop-blur-xs"
        aria-label="Next Banner"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 right-6 z-20 flex items-center gap-2">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-1.5 rounded-full transition-all ${
              idx === currentSlide ? 'w-6 bg-[#C9A962]' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

    </section>
  );
};
