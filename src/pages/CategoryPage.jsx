import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CategoryBar } from '../components/home/CategoryBar';
import { ProductGrid } from '../components/product/ProductGrid';
import { TrustBadges } from '../components/home/TrustBadges';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { SlidersHorizontal, ArrowUpDown, ChevronRight, Sparkles, FilterX } from 'lucide-react';

export const CategoryPage = () => {
  const { categorySlug } = useParams();
  const navigate = useNavigate();
  const currentSlug = categorySlug || 'all';

  const [sortBy, setSortBy] = useState('featured');
  const [selectedTag, setSelectedTag] = useState('all');

  // Scroll to top when category changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSlug]);

  // Find active category details
  const categoryInfo = useMemo(() => {
    return categories.find(c => c.slug === currentSlug) || {
      name: currentSlug === 'all' ? 'ALL PRODUCTS' : currentSlug.replace(/-/g, ' ').toUpperCase(),
      slug: currentSlug,
      image: '/media/C.1.webp',
    };
  }, [currentSlug]);

  // Filter products by category
  const categoryProducts = useMemo(() => {
    if (currentSlug === 'all') {
      return products;
    }
    return products.filter(p => {
      if (!p.category) return false;
      const catLower = p.category.toLowerCase().trim();
      const slugLower = currentSlug.toLowerCase().trim();
      return catLower === slugLower || catLower.replace(/\s+/g, '-') === slugLower;
    });
  }, [currentSlug]);

  // Apply secondary tag filter (e.g. New Arrivals, Bestseller)
  const filteredProducts = useMemo(() => {
    if (selectedTag === 'all') return categoryProducts;
    if (selectedTag === 'new-arrival') {
      return categoryProducts.filter(p => p.tagBadge === 'NEW ARRIVAL' || p.section === 'NEW ARRIVALS');
    }
    if (selectedTag === 'bestseller') {
      return categoryProducts.filter(p => p.tagBadge === 'BESTSELLER' || p.tagBadge === 'TOP PICK');
    }
    if (selectedTag === 'embroidery') {
      return categoryProducts.filter(p => p.isEmbroidery);
    }
    return categoryProducts;
  }, [categoryProducts, selectedTag]);

  // Apply Sorting
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'price-low-high') {
      return list.sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-high-low') {
      return list.sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return list; // featured / default
  }, [filteredProducts, sortBy]);

  const handleSelectCategory = (slug) => {
    navigate(`/category/${slug}`);
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1C1C1C] flex flex-col w-full">
      
      {/* Category Header Banner */}
      <div className="bg-[#F3F1EC] border-b border-[#E5E3DF] py-10 px-4 md:px-8 lg:px-12 w-full">
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="space-y-3 text-center md:text-left">
            {/* Breadcrumbs */}
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs text-neutral-500 uppercase tracking-widest">
              <Link to="/" className="hover:text-black transition-colors">Home</Link>
              <ChevronRight className="w-3 h-3 text-neutral-400" />
              <Link to="/category/all" className="hover:text-black transition-colors">Categories</Link>
              <ChevronRight className="w-3 h-3 text-neutral-400" />
              <span className="text-[#1C1C1C] font-semibold">{categoryInfo.name}</span>
            </div>

            {/* Category Title */}
            <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal tracking-[0.15em] uppercase text-[#1C1C1C]">
              {categoryInfo.name}
            </h1>
            <p className="text-xs text-neutral-600 tracking-widest uppercase font-light">
              Explore Luxury Handcrafted Silhouettes & Modern Menswear • ({sortedProducts.length} Items)
            </p>
          </div>

          {/* Category Image Avatar / Card */}
          {categoryInfo.image && (
            <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-[#1C1C1C]/20 shadow-lg shrink-0">
              <img
                src={categoryInfo.image}
                alt={categoryInfo.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

        </div>
      </div>

      {/* Category Navigation Bar */}
      <CategoryBar
        activeCategory={currentSlug}
        onSelectCategory={handleSelectCategory}
      />

      {/* Main Content Area — matching HomePage section layout */}
      <main className="flex-grow py-12 w-full px-4 md:px-8 lg:px-12 space-y-6">

        {/* Filter and Sort Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E5E3DF] pb-4">
          
          {/* Sub-tag filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all ${
                selectedTag === 'all'
                  ? 'bg-[#1C1C1C] text-white shadow-sm'
                  : 'bg-white text-neutral-600 border border-[#E2DFD7] hover:border-black'
              }`}
            >
              All Items ({categoryProducts.length})
            </button>
            
            <button
              onClick={() => setSelectedTag('new-arrival')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                selectedTag === 'new-arrival'
                  ? 'bg-[#1C1C1C] text-white shadow-sm'
                  : 'bg-white text-neutral-600 border border-[#E2DFD7] hover:border-black'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>New Arrivals</span>
            </button>

            <button
              onClick={() => setSelectedTag('bestseller')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all ${
                selectedTag === 'bestseller'
                  ? 'bg-[#1C1C1C] text-white shadow-sm'
                  : 'bg-white text-neutral-600 border border-[#E2DFD7] hover:border-black'
              }`}
            >
              Bestsellers
            </button>

            <button
              onClick={() => setSelectedTag('embroidery')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all ${
                selectedTag === 'embroidery'
                  ? 'bg-[#1C1C1C] text-white shadow-sm'
                  : 'bg-white text-neutral-600 border border-[#E2DFD7] hover:border-black'
              }`}
            >
              Embroidery
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <label htmlFor="sort-by" className="text-xs font-medium text-neutral-500 uppercase tracking-wider flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Sort:</span>
            </label>
            <select
              id="sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-[#E2DFD7] text-xs font-medium text-[#1C1C1C] py-1.5 px-3 rounded-md shadow-sm focus:outline-none focus:border-black cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

        </div>

        {/* Product Grid */}
        {sortedProducts.length > 0 ? (
          <ProductGrid products={sortedProducts} />
        ) : (
          <div className="py-16 text-center space-y-4 bg-white rounded-2xl border border-[#E5E3DF] p-8 shadow-sm">
            <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center mx-auto text-neutral-400">
              <FilterX className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl text-[#1C1C1C] uppercase tracking-wider">
              No products found in this category
            </h3>
            <p className="text-xs text-neutral-500 max-w-md mx-auto">
              We are constantly adding new styles to our collection. Try exploring other categories or view all products.
            </p>
            <button
              onClick={() => {
                setSelectedTag('all');
                navigate('/category/all');
              }}
              className="inline-block px-6 py-2.5 bg-[#1C1C1C] text-white text-xs font-semibold tracking-widest uppercase hover:bg-black transition-colors rounded-md shadow-sm"
            >
              View All Products
            </button>
          </div>
        )}

      </main>

      <TrustBadges />

    </div>
  );
};
