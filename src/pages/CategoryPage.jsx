import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CategoryBar } from '../components/home/CategoryBar';
import { ProductGrid } from '../components/product/ProductGrid';
import { TrustBadges } from '../components/home/TrustBadges';
import { SkeletonGrid } from '../components/common/SkeletonGrid';
import { categories } from '../data/categories';
import { useCategoryProducts } from '../hooks/useProducts';
import {
  SlidersHorizontal,
  ArrowUpDown,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  FilterX,
  RefreshCw,
  LayoutGrid,
} from 'lucide-react';

const ITEMS_PER_PAGE = 8;

export const CategoryPage = () => {
  const { categorySlug } = useParams();
  const navigate = useNavigate();
  const currentSlug = categorySlug || 'all';

  const [sortBy, setSortBy] = useState('featured');
  const [selectedTag, setSelectedTag] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  // TanStack React Query Integration
  const { products: rawCategoryProducts, isLoading } = useCategoryProducts(currentSlug);

  const mainContentRef = useRef(null);

  // Reset pagination & view count on category or tag change
  useEffect(() => {
    setCurrentPage(1);
    setVisibleCount(ITEMS_PER_PAGE);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSlug, selectedTag, sortBy]);

  // Find active category details
  const categoryInfo = useMemo(() => {
    return (
      categories.find((c) => c.slug === currentSlug) || {
        name: currentSlug === 'all' ? 'ALL PRODUCTS' : currentSlug.replace(/-/g, ' ').toUpperCase(),
        slug: currentSlug,
        image: '/media/C.1.webp',
      }
    );
  }, [currentSlug]);

  // Apply secondary tag filter (e.g. New Arrivals, Bestseller, Embroidery)
  const filteredProducts = useMemo(() => {
    const list = rawCategoryProducts || [];
    if (selectedTag === 'all') return list;
    if (selectedTag === 'new-arrival') {
      return list.filter((p) => p.tagBadge === 'NEW ARRIVAL' || p.section === 'NEW ARRIVALS');
    }
    if (selectedTag === 'bestseller') {
      return list.filter((p) => p.tagBadge === 'BESTSELLER' || p.tagBadge === 'TOP PICK');
    }
    if (selectedTag === 'embroidery') {
      return list.filter((p) => p.isEmbroidery);
    }
    return list;
  }, [rawCategoryProducts, selectedTag]);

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

  // Pagination Calculations
  const totalProductsCount = sortedProducts.length;
  const totalPages = Math.ceil(totalProductsCount / ITEMS_PER_PAGE) || 1;

  // Active displayed items (supports both page navigation & load more continuous expansion)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = useMemo(() => {
    return sortedProducts.slice(startIndex, startIndex + visibleCount);
  }, [sortedProducts, startIndex, visibleCount]);

  const handleSelectCategory = (slug) => {
    navigate(`/category/${slug}`);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    setVisibleCount(ITEMS_PER_PAGE);
    if (mainContentRef.current) {
      mainContentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLoadMore = async () => {
    setIsLoadingMore(true);
    // Micro transition delay for smooth UX
    await new Promise((resolve) => setTimeout(resolve, 400));
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
    setIsLoadingMore(false);
  };

  const hasMoreItems = startIndex + visibleCount < totalProductsCount;

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1C1C1C] flex flex-col w-full">
      {/* Category Header Banner */}
      <div className="bg-[#F3F1EC] border-b border-[#E5E3DF] py-10 px-4 md:px-8 lg:px-12 w-full">
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center md:text-left">
            {/* Breadcrumbs */}
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs text-neutral-500 uppercase tracking-widest">
              <Link to="/" className="hover:text-black transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-neutral-400" />
              <Link to="/category/all" className="hover:text-black transition-colors">
                Categories
              </Link>
              <ChevronRight className="w-3 h-3 text-neutral-400" />
              <span className="text-[#1C1C1C] font-semibold">{categoryInfo.name}</span>
            </div>

            {/* Category Title */}
            <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal tracking-[0.15em] uppercase text-[#1C1C1C]">
              {categoryInfo.name}
            </h1>
            <p className="text-xs text-neutral-600 tracking-widest uppercase font-light">
              Explore Luxury Handcrafted Silhouettes & Modern Menswear • ({totalProductsCount} Items)
            </p>
          </div>

          {/* Category Image Avatar */}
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

      {/* Main Content Area */}
      <main
        ref={mainContentRef}
        className="flex-grow py-10 w-full px-4 md:px-8 lg:px-12 space-y-8"
      >
        {/* Filter and Sort Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E5E3DF] pb-4">
          {/* Sub-tag filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all cursor-pointer ${
                selectedTag === 'all'
                  ? 'bg-[#1C1C1C] text-white shadow-sm'
                  : 'bg-white text-neutral-600 border border-[#E2DFD7] hover:border-black'
              }`}
            >
              All Items ({rawCategoryProducts?.length || 0})
            </button>

            <button
              onClick={() => setSelectedTag('new-arrival')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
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
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all cursor-pointer ${
                selectedTag === 'bestseller'
                  ? 'bg-[#1C1C1C] text-white shadow-sm'
                  : 'bg-white text-neutral-600 border border-[#E2DFD7] hover:border-black'
              }`}
            >
              Bestsellers
            </button>

            <button
              onClick={() => setSelectedTag('embroidery')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all cursor-pointer ${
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
            <label
              htmlFor="sort-by"
              className="text-xs font-medium text-neutral-500 uppercase tracking-wider flex items-center gap-1"
            >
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

        {/* Product Grid / Skeleton State */}
        {isLoading ? (
          <SkeletonGrid count={8} />
        ) : paginatedProducts.length > 0 ? (
          <div className="space-y-10">
            <ProductGrid products={paginatedProducts} />

            {/* ARCHITECTURAL PATTERN 2: PAGINATION CONTROLS & LOAD MORE */}
            <div className="border-t border-[#E5E3DF] pt-8 flex flex-col items-center justify-center space-y-6">
              
              {/* Showing count indicator */}
              <div className="text-xs text-neutral-500 tracking-wider uppercase font-light">
                Showing{' '}
                <span className="font-semibold text-[#1C1C1C]">
                  {Math.min(startIndex + visibleCount, totalProductsCount)}
                </span>{' '}
                of <span className="font-semibold text-[#1C1C1C]">{totalProductsCount}</span> Luxury Items
              </div>

              {/* Action Buttons: Load More & Page Numbers */}
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-between">
                
                {/* Previous Page Button */}
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-white border border-[#D5D1C7] text-[#1C1C1C] hover:border-black transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer rounded-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                {/* Page Number Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    const isActive = pageNum === currentPage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-9 h-9 text-xs font-semibold transition-all rounded-xs flex items-center justify-center cursor-pointer ${
                          isActive
                            ? 'bg-[#1C1C1C] text-white shadow-sm'
                            : 'bg-white border border-[#E2DFD7] text-neutral-700 hover:border-black'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                {/* Next Page Button */}
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-white border border-[#D5D1C7] text-[#1C1C1C] hover:border-black transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer rounded-xs"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

              </div>

              {/* Load More Continuous Button (if remaining products on this view) */}
              {hasMoreItems && (
                <div className="pt-2 text-center w-full">
                  <button
                    type="button"
                    disabled={isLoadingMore}
                    onClick={handleLoadMore}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#1C1C1C] text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-black transition-all shadow-md active:scale-[0.99] cursor-pointer disabled:opacity-75 rounded-xs"
                  >
                    {isLoadingMore ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Curating Next Batch...</span>
                      </>
                    ) : (
                      <>
                        <LayoutGrid className="w-4 h-4" />
                        <span>Load More Luxury Pieces</span>
                      </>
                    )}
                  </button>
                </div>
              )}

            </div>
          </div>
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
              className="inline-block px-6 py-2.5 bg-[#1C1C1C] text-white text-xs font-semibold tracking-widest uppercase hover:bg-black transition-colors rounded-md shadow-sm cursor-pointer"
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

export default CategoryPage;
