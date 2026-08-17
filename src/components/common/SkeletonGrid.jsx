import React from 'react';

export const SkeletonCard = () => {
  return (
    <div className="flex flex-col space-y-3 animate-pulse">
      {/* Product Image Placeholder */}
      <div className="relative aspect-[3/4] bg-[#EFECE6] border border-[#E5E3DF] overflow-hidden">
        {/* Shimmer gradient overlay */}
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </div>

      {/* Product Information Placeholder */}
      <div className="space-y-2 pt-1">
        {/* Category tag */}
        <div className="h-2.5 bg-[#E8E5DF] rounded-xs w-1/3" />
        
        {/* Title */}
        <div className="h-3.5 bg-[#E2DFD7] rounded-xs w-4/5" />
        <div className="h-3.5 bg-[#E2DFD7] rounded-xs w-2/3" />

        {/* Price & Badge */}
        <div className="flex items-center gap-2 pt-1">
          <div className="h-4 bg-[#DCD9D0] rounded-xs w-16" />
          <div className="h-3 bg-[#EAE7E1] rounded-xs w-12" />
        </div>
      </div>
    </div>
  );
};

export const SkeletonGrid = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full">
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonCard key={idx} />
      ))}
    </div>
  );
};

export default SkeletonGrid;
