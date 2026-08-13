import React, { useState } from 'react';
import { HeroBanner } from '../components/home/HeroBanner';
import { CategoryBar } from '../components/home/CategoryBar';
import { ReelsSection } from '../components/home/ReelsSection';
import { ProductGrid } from '../components/product/ProductGrid';
import { FeatureBanner } from '../components/home/FeatureBanner';
import { MarqueeBanner } from '../components/home/MarqueeBanner';
import { TrustBadges } from '../components/home/TrustBadges';
import { products } from '../data/products';
import { ArrowRight } from 'lucide-react';

const sectionClass = 'py-12 w-full px-4 md:px-8 lg:px-12 space-y-6';

export const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const bottomWearProducts = products.filter(p => p.category === 'bottom-wear');
  const newArrivals = products.filter(p => p.section === 'NEW ARRIVALS' || p.tagBadge === 'NEW ARRIVAL');
  const topPicks = products.filter(p => p.section === 'TOP PICKS BY CUSTOMERS THIS WEEK' || p.tagBadge === 'TOP PICK');
  const mostLoved = products.filter(p => p.section === 'MOST LOVED STYLE' || p.tagBadge === 'MOST LOVED' || p.isEmbroidery);

  return (
    <div className="min-h-screen bg-[#F9F8F6] w-full">

      <HeroBanner />

      <CategoryBar
        activeCategory={selectedCategory}
        onSelectCategory={(catSlug) => setSelectedCategory(catSlug)}
      />

      <ReelsSection />

      {selectedCategory !== 'all' ? (
        <section id="shop" className={sectionClass}>
          <div className="flex items-center justify-between border-b border-[#E5E3DF] pb-4">
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-normal uppercase tracking-wider text-[#1C1C1C]">
              {selectedCategory.replace('-', ' ')}
            </h2>
            <button
              onClick={() => setSelectedCategory('all')}
              className="text-xs font-semibold uppercase tracking-widest text-neutral-500 hover:text-black"
            >
              Clear Filter ({filteredProducts.length})
            </button>
          </div>

          <ProductGrid products={filteredProducts} />
        </section>
      ) : (
        <>
          <section className={sectionClass}>
            <div className="text-center space-y-2 border-b border-[#E5E3DF] pb-6">
              <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-normal tracking-[0.15em] text-[#1C1C1C] uppercase">
                OUR SHIRTS' BEST FRIEND
              </h2>
              <button
                onClick={() => setSelectedCategory('bottom-wear')}
                className="text-xs text-neutral-500 underline underline-offset-4 hover:text-[#1C1C1C] transition-colors tracking-wider uppercase"
              >
                Explore Bottom Wear
              </button>
            </div>

            <ProductGrid products={bottomWearProducts} limit={4} />
          </section>

          <FeatureBanner onSelectCategory={(cat) => setSelectedCategory(cat)} />

          <section id="new-arrivals" className={sectionClass}>
            <div className="flex items-center justify-between border-b border-[#E5E3DF] pb-4">
              <div>
                <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-normal tracking-[0.15em] text-[#1C1C1C] uppercase">
                  NEW ARRIVALS
                </h2>
                <p className="text-xs text-neutral-500 font-light tracking-widest uppercase pt-1">
                  Handcrafted Embroidery & Resort Silhouettes
                </p>
              </div>
              <button
                onClick={() => setSelectedCategory('embroidered-shirts')}
                className="hidden sm:flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#1C1C1C] hover:opacity-75 transition-opacity"
              >
                <span>VIEW ALL</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <ProductGrid products={newArrivals} limit={4} />
          </section>

          <MarqueeBanner />

          <section className={sectionClass}>
            <div className="flex items-center justify-between border-b border-[#E5E3DF] pb-4">
              <div>
                <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-normal tracking-[0.15em] text-[#1C1C1C] uppercase">
                  TOP PICKS BY CUSTOMERS THIS WEEK
                </h2>
                <p className="text-xs text-neutral-500 font-light tracking-widest uppercase pt-1">
                  Most Loved Modern Menswear Icons
                </p>
              </div>
              <button
                onClick={() => setSelectedCategory('all')}
                className="hidden sm:flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#1C1C1C] hover:opacity-75 transition-opacity"
              >
                <span>VIEW ALL</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <ProductGrid products={topPicks} limit={4} />
          </section>

          <section className={sectionClass}>
            <div className="flex items-center justify-between border-b border-[#E5E3DF] pb-4">
              <h2 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-normal tracking-[0.15em] text-[#1C1C1C] uppercase">
                MOST LOVED STYLE
              </h2>
            </div>

            <ProductGrid products={mostLoved} limit={4} />
          </section>
        </>
      )}

      <TrustBadges />

    </div>
  );
};
