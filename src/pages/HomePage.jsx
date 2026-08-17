import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeroBanner } from '../components/home/HeroBanner';
import { CategoryBar } from '../components/home/CategoryBar';
import { ReelsSection } from '../components/home/ReelsSection';
import { ProductGrid } from '../components/product/ProductGrid';
import { FeatureBanner } from '../components/home/FeatureBanner';
import { MarqueeBanner } from '../components/home/MarqueeBanner';
import { TrustBadges } from '../components/home/TrustBadges';
import { products as fallbackProducts } from '../data/products';
import { useProducts } from '../hooks/useProducts';
import { ArrowRight } from 'lucide-react';
import { MostLovedStyle } from '../components/home/MostLovedStyle';

const sectionClass = 'py-12 w-full px-4 md:px-8 lg:px-12 space-y-6';

export const HomePage = () => {
  const navigate = useNavigate();
  const { data: products = fallbackProducts } = useProducts();

  const handleSelectCategory = (catSlug) => {
    navigate(`/category/${catSlug}`);
  };

  const bottomWearProducts = products.filter(p => p.category === 'bottom-wear');
  const newArrivals = products.filter(p => p.section === 'NEW ARRIVALS' || p.tagBadge === 'NEW ARRIVAL');
  const topPicks = products.filter(p => p.section === 'TOP PICKS BY CUSTOMERS THIS WEEK' || p.tagBadge === 'TOP PICK');
  const mostLoved = products.filter(p => p.section === 'MOST LOVED STYLE' || p.tagBadge === 'MOST LOVED' || p.isEmbroidery);

  return (
    <div className="min-h-screen bg-[#F9F8F6] w-full">

      <HeroBanner />

      <CategoryBar
        activeCategory="all"
        onSelectCategory={handleSelectCategory}
      />

      <ReelsSection />

      {/* Main Home Sections */}
      <section className={sectionClass}>
        <div className="text-center space-y-2 border-b border-[#E5E3DF] pb-10">
          <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-normal tracking-[0.15em] text-[#1C1C1C] uppercase">
            OUR SHIRTS' BEST FRIEND
          </h2>
          <button
            onClick={() => handleSelectCategory('bottom-wear')}
            className="text-xs text-neutral-500 underline underline-offset-4 hover:text-[#1C1C1C] transition-colors tracking-wider uppercase"
          >
            Explore Bottom Wear
          </button>
        </div>

        <ProductGrid products={bottomWearProducts} limit={4} />
      </section>

      <FeatureBanner onSelectCategory={(cat) => handleSelectCategory(cat)} />

      <section id="new-arrivals" className={sectionClass}>
        <div className="flex items-center justify-center border-b border-[#E5E3DF] pb-23">
          <div className="flex flex-col items-center justify-center gap-4">
            <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-normal tracking-[0.15em] text-[#1C1C1C] uppercase">
              NEW ARRIVALS
            </h2>
            <button
              onClick={() => handleSelectCategory('embroidered-shirts')}
              className="hidden sm:flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#1C1C1C] hover:opacity-75 transition-opacity"
            >
              <span>Handcrafted Embroidery & Resort Silhouettes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
         
        </div>

        <ProductGrid products={newArrivals} limit={4} />
        
      </section>

      <MarqueeBanner />

      <section className={sectionClass}>
        <div className="flex flex-col items-center justify-center border-b border-[#E5E3DF] pb-23 ">
          <div className='flex flex-col items-center justify-center gap-4'>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-normal tracking-[0.15em] text-[#1C1C1C] uppercase">
              TOP PICKS BY CUSTOMERS THIS WEEK
            </h2>
             <button
            onClick={() => handleSelectCategory('all')}
            className="hidden sm:flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#1C1C1C] hover:opacity-75 transition-opacity"
          >
            <span>Most Loved Modern Menswear Icons</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          </div>
        
        </div>

        <ProductGrid products={topPicks} limit={4} />
      </section>

      <section className={sectionClass}>
        <div className="flex items-center justify-center border-b border-[#E5E3DF] pb-23">
          <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-normal tracking-[0.15em] text-[#1C1C1C] uppercase">
            MOST LOVED STYLE
          </h2>
        </div>

        <ProductGrid products={mostLoved} limit={4} />
      </section>
      <MostLovedStyle />
      
      <TrustBadges />
      
    </div>
  );
};

