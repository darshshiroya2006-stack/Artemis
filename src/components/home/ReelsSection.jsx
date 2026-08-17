import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, X, Volume2, VolumeX } from 'lucide-react';
import { Link } from 'react-router-dom';
import { reelsData } from '../../data/reels';

const safePlay = (video, muted = true) => {
  if (!video) return;
  video.muted = muted;
  video.play().catch(() => {});
};

/* ─── Grid card video (muted autoplay) ─── */
const GridReelVideo = ({ reel }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) safePlay(ref.current, true);
        else ref.current?.pause();
      },
      { threshold: 0.2, rootMargin: '60px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full">
      <video
        ref={ref}
        src={reel.videoUrl}
        poster={reel.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        onLoadedMetadata={(e) => safePlay(e.currentTarget, true)}
        className="w-full h-full object-cover pointer-events-none"
      />
    </div>
  );
};

/* ─── Modal carousel card ─── */
const ModalReelCard = ({ reel, isCenter, onSelect, onClose }) => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isCenter) {
      safePlay(video, true);
      setIsMuted(true);
      const timer = setTimeout(() => {
        video.muted = false;
        video.play()
          .then(() => setIsMuted(false))
          .catch(() => { video.muted = true; setIsMuted(true); safePlay(video, true); });
      }, 300);
      return () => clearTimeout(timer);
    }

    safePlay(video, true);
  }, [isCenter, reel.id]);

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || !isCenter) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (!video.muted) video.play().catch(() => {});
  };

  return (
    <div
      onClick={() => !isCenter && onSelect()}
      className={`relative w-full h-full ${isCenter ? '' : 'cursor-pointer'}`}
    >
      <video
        ref={videoRef}
        src={reel.videoUrl}
        poster={reel.poster}
        autoPlay
        loop
        muted={!isCenter || isMuted}
        playsInline
        preload={isCenter ? 'auto' : 'metadata'}
        onLoadedMetadata={(e) => safePlay(e.currentTarget, !isCenter || isMuted)}
        className="w-full h-full object-cover block"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

      {isCenter && (
        <>
          <button
            onClick={toggleMute}
            className="absolute top-3 right-3 z-40 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 transition-colors"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2 pointer-events-auto">
            <p className="text-white text-xs font-semibold uppercase tracking-wider text-center drop-shadow-md">
              {reel.title}
            </p>
            <Link
              to={reel.productLink}
              onClick={onClose}
              className="block w-full py-2.5 bg-white text-[#1C1C1C] text-center text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-neutral-100 transition-colors"
            >
              EXPLORE PRODUCT NOW
            </Link>
          </div>
        </>
      )}

      {!isCenter && (
        <div className="absolute bottom-3 left-0 right-0 text-center px-2 pointer-events-none">
          <p className="text-white text-[10px] font-semibold uppercase tracking-wider drop-shadow-md line-clamp-2">
            {reel.title}
          </p>
        </div>
      )}
    </div>
  );
};

/* ─── Full-screen carousel modal ─── */
export const ReelCarouselModal = ({ activeReel, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const idx = reelsData.findIndex(r => r.id === activeReel.id);
    setActiveIndex(idx >= 0 ? idx : 0);
  }, [activeReel]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const prevReel = useCallback(() => {
    setActiveIndex(i => Math.max(0, i - 1));
  }, []);

  const nextReel = useCallback(() => {
    setActiveIndex(i => Math.min(reelsData.length - 1, i + 1));
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && activeIndex > 0) prevReel();
      if (e.key === 'ArrowRight' && activeIndex < reelsData.length - 1) nextReel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, prevReel, nextReel, activeIndex]);

  const centerReel = reelsData[activeIndex];

  const canGoPrev = activeIndex > 0;
  const canGoNext = activeIndex < reelsData.length - 1;

  const centerCardClasses =
    'w-[320px] sm:w-[360px] md:w-[380px] h-[80vh] max-h-[720px] z-30 scale-100 opacity-100 flex-shrink-0 shadow-2xl rounded-2xl overflow-hidden';

  const getSideCardClasses = (distance) => {
    if (distance === 1) {
      return 'hidden md:block w-[260px] sm:w-[280px] md:w-[300px] h-[72vh] aspect-[9/16] opacity-80 scale-95 flex-shrink-0 rounded-2xl overflow-hidden shadow-lg cursor-pointer z-20 transition-all duration-300 hover:opacity-90';
    }
    return 'hidden md:block w-[210px] sm:w-[230px] md:w-[250px] h-[65vh] aspect-[9/16] opacity-60 scale-[0.85] flex-shrink-0 rounded-2xl overflow-hidden shadow-md cursor-pointer z-10 transition-all duration-300 hover:opacity-75';
  };

  const getSpacerClasses = (distance) => {
    if (distance === 1) {
      return 'hidden md:block w-[260px] sm:w-[280px] md:w-[300px] h-[72vh] aspect-[9/16] flex-shrink-0 invisible pointer-events-none';
    }
    return 'hidden md:block w-[210px] sm:w-[230px] md:w-[250px] h-[65vh] aspect-[9/16] flex-shrink-0 invisible pointer-events-none';
  };

  const carouselSlots = [-2, -1, 0, 1, 2].map((offset) => {
    const index = activeIndex + offset;
    return {
      offset,
      index,
      valid: index >= 0 && index < reelsData.length,
    };
  });

  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center overflow-hidden"
      onClick={onClose}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        className="absolute top-5 right-5 z-[60] flex items-center gap-1.5 bg-black/70 hover:bg-black text-white px-3.5 py-1.5 rounded-md border border-white/20 text-xs font-semibold tracking-wider transition-all"
        aria-label="Close"
      >
        <X className="w-4 h-4" />
        <span>Close</span>
      </button>

      {canGoPrev && (
        <button
          onClick={(e) => { e.stopPropagation(); prevReel(); }}
          className="fixed left-6 md:left-12 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shadow-2xl text-black z-50 hover:scale-110 transition-transform"
          aria-label="Previous reel"
        >
          <ChevronLeft className="w-8 h-8 text-black stroke-[2.5]" />
        </button>
      )}

      {canGoNext && (
        <button
          onClick={(e) => { e.stopPropagation(); nextReel(); }}
          className="fixed right-6 md:right-12 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shadow-2xl text-black z-50 hover:scale-110 transition-transform"
          aria-label="Next reel"
        >
          <ChevronRight className="w-8 h-8 text-black stroke-[2.5]" />
        </button>
      )}

      <div
        className="relative w-full h-[85vh] px-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-center gap-4 md:gap-5 relative w-full h-full">
          {carouselSlots.map(({ offset, index, valid }) => {
            const distance = Math.abs(offset);

            if (!valid) {
              return (
                <div
                  key={`spacer-${offset}`}
                  className={getSpacerClasses(distance)}
                  aria-hidden
                />
              );
            }

            if (offset === 0) {
              return (
                <div key={centerReel.id} className={`${centerCardClasses} transition-all duration-300`}>
                  <ModalReelCard
                    reel={centerReel}
                    isCenter
                    onSelect={() => {}}
                    onClose={onClose}
                  />
                </div>
              );
            }

            return (
              <div key={reelsData[index].id} className={getSideCardClasses(distance)}>
                <ModalReelCard
                  reel={reelsData[index]}
                  isCenter={false}
                  onSelect={() => setActiveIndex(index)}
                  onClose={onClose}
                />
              </div>
            );
          })}
        </div>
      </div>

      <p className="absolute bottom-6 left-0 right-0 text-center text-[10px] text-white/40 pointer-events-none">
        powered by <span className="font-semibold text-white/60">ReelCart</span>
      </p>
    </div>
  );
};

/* ─── Main Reels Section ─── */
export const ReelsSection = () => {
  const scrollRef = useRef(null);
  const [modalReel, setModalReel] = useState(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -300 : 300, behavior: 'smooth' });
  };

  return (
    <>
      <section className="bg-[#F9F8F6] py-10 w-full px-4 md:px-8 lg:px-12 border-b border-[#E5E3DF]">
        <div className="relative w-full">
          <div
            ref={scrollRef}
            className="flex items-center gap-4 md:gap-5 w-full overflow-x-auto no-scrollbar py-2 scroll-smooth"
          >
            {reelsData.map((reel) => (
              <div
                key={reel.id}
                onClick={() => setModalReel(reel)}
                className="relative w-[160px] sm:w-[190px] md:w-[220px] lg:w-[240px] aspect-[9/16] shrink-0 rounded-2xl overflow-hidden cursor-pointer group shadow-md border border-black/5 transition-transform duration-300 hover:scale-105"
              >
                <GridReelVideo reel={reel} />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 pointer-events-none" />

                <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm pointer-events-none">
                  <Play className="w-3.5 h-3.5 fill-[#1C1C1C] text-[#1C1C1C] ml-0.5" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-3 pointer-events-none">
                  <h3 className="text-white text-[11px] sm:text-xs font-medium leading-snug line-clamp-2 drop-shadow-md">
                    {reel.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Left Arrow Button */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#E2DFD7] flex items-center justify-center text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white transition-colors shadow-md z-10 cursor-pointer"
            aria-label="Previous reel"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#E2DFD7] flex items-center justify-center text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white transition-colors shadow-md z-10 cursor-pointer"
            aria-label="Next reel"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {modalReel && (
        <ReelCarouselModal
          activeReel={modalReel}
          onClose={() => setModalReel(null)}
        />
      )}
    </>
  );
};
