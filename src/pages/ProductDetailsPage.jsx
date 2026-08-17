import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Trash2, ChevronDown, ChevronUp, ShieldCheck, Truck, RefreshCw, Plus, Minus, Ruler, ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../data/products';
import { reviews as initialReviews } from '../data/reviews';
import { ProductGrid } from '../components/product/ProductGrid';
import { SizeChartModal } from '../components/modals/SizeChartModal';
import WriteReviewModal from '../components/modals/WriteReviewModal';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { useProduct, useProducts } from '../hooks/useProducts';
import { reviewService } from '../services/reviewService';

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const { showToast } = useToast();
  const { isAuthenticated, openAuthModal, user } = useAuth();

  // TanStack React Query Integration
  const { data: product = products[0] } = useProduct(id);
  const { data: allProducts = products } = useProducts();

  const images = product?.images && product.images.length > 0
    ? product.images
    : [product?.primaryImage || '/logo.png'];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'L');
  const [quantity, setQuantity] = useState(1);
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [customerReviews, setCustomerReviews] = useState(initialReviews);

  // Swipe support for mobile gallery
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Accordion Expand/Collapse States
  const [openAccordions, setOpenAccordions] = useState({
    info: true,
    description: false,
    shipping: false,
    manufacturer: false
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (product) {
      const imgs = product.images && product.images.length > 0 ? product.images : [product.primaryImage || '/logo.png'];
      setSelectedImage(imgs[0]);
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
    }
  }, [id, product]);

  // Load persistent reviews from Service Layer on mount
  useEffect(() => {
    const loadReviews = async () => {
      try {
        const stored = await reviewService.getReviews(initialReviews);
        setCustomerReviews(stored);
      } catch (err) {
        console.error('Failed to load reviews from service:', err);
      }
    };
    loadReviews();
  }, []);

  const currentIndex = images.indexOf(selectedImage) !== -1 ? images.indexOf(selectedImage) : 0;

  const handlePrevImage = () => {
    const prevIdx = (currentIndex - 1 + images.length) % images.length;
    setSelectedImage(images[prevIdx]);
  };

  const handleNextImage = () => {
    const nextIdx = (currentIndex + 1) % images.length;
    setSelectedImage(images[nextIdx]);
  };

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 45) {
      handleNextImage();
    } else if (distance < -45) {
      handlePrevImage();
    }
  };

  const toggleAccordion = (key) => {
    setOpenAccordions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddToCart = () => {
    if (product) addToCart(product, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    if (product) {
      addToCart(product, selectedSize, quantity);
      setIsCartOpen(false);
      navigate('/checkout');
    }
  };

  const handleAddReview = (newReview) => {
    setCustomerReviews((prev) => [newReview, ...prev]);
  };

  const handleOpenReviewModal = () => {
    if (!isAuthenticated) {
      openAuthModal(() => {
        setIsReviewModalOpen(true);
      });
    } else {
      setIsReviewModalOpen(true);
    }
  };

  const relatedProducts = (allProducts || []).filter(p => p.id !== product?.id).slice(0, 4);

  const handleDeleteReview = async (idToDelete) => {
    if (!window.confirm("Are you sure you want to remove this verified review?")) return;

    try {
      // 1. Delete from Service Layer (LocalStorage + Network Delay)
      await reviewService.deleteReview(idToDelete);

      // 2. Update React State
      setCustomerReviews((prev) => prev.filter((item) => item.id !== idToDelete));
      showToast("Review removed successfully", "info");
    } catch (err) {
      showToast(err.message || "Error deleting review", "error");
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] py-3 sm:py-6 pb-24 lg:pb-12 space-y-8 sm:space-y-12">
      
      {/* Main Details Container */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        
        {/* Breadcrumb Navigation */}
        <nav className="text-[11px] sm:text-xs text-neutral-500 font-light flex flex-wrap items-center gap-1.5 sm:gap-2 tracking-wider">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <span>/</span>
          <Link to="/#shop" className="hover:text-black transition-colors">Products</Link>
          <span>/</span>
          <span className="text-[#1C1C1C] font-semibold truncate max-w-[200px] sm:max-w-xs">{product.title}</span>
        </nav>

        {/* Main Product Layout (2 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 lg:sticky lg:top-24">
            
            {/* Thumbnails List */}
            <div className="flex sm:flex-col gap-2 sm:gap-3 overflow-x-auto sm:overflow-y-auto no-scrollbar shrink-0 py-1 sm:py-0">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  onMouseEnter={() => setSelectedImage(img)}
                  className={`w-14 h-18 sm:w-20 sm:h-24 bg-[#F5F4F0] border transition-all overflow-hidden shrink-0 cursor-pointer rounded-xs ${
                    selectedImage === img ? 'border-[#1C1C1C] ring-1.5 ring-[#1C1C1C]' : 'border-[#E2DFD7] opacity-75 hover:opacity-100 hover:border-neutral-400'
                  }`}
                  aria-label={`View Image ${idx + 1}`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Large Image Box */}
            <div
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              className="relative flex-1 aspect-[4/5] bg-[#F5F4F0] border border-[#E5E3DF] overflow-hidden zoom-container group rounded-xs select-none"
            >
              <img
                src={selectedImage}
                alt={product.title}
                className="w-full h-full object-cover object-center transition-transform duration-300"
              />

              {/* Prev / Next Arrows for touch & quick click */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 bg-white/80 hover:bg-white text-[#1C1C1C] rounded-full flex items-center justify-center shadow-md backdrop-blur-xs transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer z-10"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 bg-white/80 hover:bg-white text-[#1C1C1C] rounded-full flex items-center justify-center shadow-md backdrop-blur-xs transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer z-10"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </>
              )}

              {/* Image Counter Badge on Mobile */}
              {images.length > 1 && (
                <div className="absolute bottom-3 right-3 bg-black/65 backdrop-blur-xs text-white text-[10px] sm:text-xs font-light px-2.5 py-0.5 rounded-full border border-white/20 z-10">
                  {currentIndex + 1} / {images.length}
                </div>
              )}

              {/* Model Height Overlay Tag */}
              {product.modelInfo && (
                <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-xs text-white text-[10px] sm:text-[11px] font-light px-2.5 sm:px-3 py-1 rounded-full border border-white/20 z-10">
                  {product.modelInfo}
                </div>
              )}

              {/* Top Discount Tag */}
              {product.discountBadge && (
                <div className="absolute top-3 left-3 bg-[#0A700A] text-white text-[10px] sm:text-xs font-bold px-2 sm:px-2.5 py-1 tracking-wider uppercase z-10 shadow-xs">
                  {product.discountBadge}
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Product Details & Purchase Actions */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            
            {/* Title & Ratings */}
            <div className="space-y-2 border-b border-[#E5E3DF] pb-3 sm:pb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-500">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-neutral-800 font-bold">{product.rating}</span>
                <span className="text-neutral-400 font-light">({product.reviewCount} reviews)</span>
              </div>

              <h1 className="font-serif-luxury text-xl sm:text-2xl font-normal leading-snug text-[#1C1C1C] uppercase tracking-wide">
                {product.title}
              </h1>
            </div>

            {/* Price & Tax Note */}
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3">
                <span className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1C1C1C]">
                  ₹{product.price.toLocaleString('en-IN')}.00
                </span>
                <span className="line-through text-neutral-400 text-sm font-light">
                  ₹{product.mrp.toLocaleString('en-IN')}.00
                </span>
                <span className="bg-[#0A700A] text-white text-[11px] sm:text-xs font-bold px-2 py-0.5 uppercase">
                  {product.discountPercent}% OFF
                </span>
              </div>
              <p className="text-[11px] text-neutral-500 font-light">Tax Included. Free Shipping on Prepaid Orders.</p>
            </div>

            {/* Size Selector + Size Chart Modal Link */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#1C1C1C]">
                  Select Size: <span className="font-bold text-black">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizeChartOpen(true)}
                  className="text-[#1C1C1C] underline underline-offset-4 font-medium hover:opacity-75 flex items-center gap-1.5 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Chart</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(product.sizes || []).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[42px] h-10 sm:min-w-[44px] sm:h-11 px-3 border text-xs font-semibold uppercase transition-all cursor-pointer flex items-center justify-center ${
                      selectedSize === s
                        ? 'bg-[#1C1C1C] text-white border-[#1C1C1C] shadow-sm'
                        : 'bg-white text-[#1C1C1C] border-[#D5D1C7] hover:border-[#1C1C1C]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Promotional Multi-Buy Offers Box ("BEGINNING OF THE END SALE") */}
            <div className="bg-[#F5F4F0] border border-[#E2DFD7] p-3 sm:p-4 space-y-2.5 rounded-none">
              <div className="text-[11px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.18em] uppercase text-[#1C1C1C] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0A700A] shrink-0" />
                <span>BEGINNING OF THE END SALE</span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between bg-white p-2 sm:p-2.5 border border-[#E2DFD7] gap-2">
                  <span className="font-medium text-[#1C1C1C] text-[11px] sm:text-xs">Buy 2 and get 15% off at Checkout</span>
                  <span className="bg-[#0A700A] text-white font-bold px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] uppercase shrink-0">SAVE 15%</span>
                </div>
                <div className="flex items-center justify-between bg-white p-2 sm:p-2.5 border border-[#E2DFD7] gap-2">
                  <span className="font-medium text-[#1C1C1C] text-[11px] sm:text-xs">Buy 3 and get 25% off at Checkout</span>
                  <span className="bg-[#0A700A] text-white font-bold px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] uppercase shrink-0">SAVE 25%</span>
                </div>
              </div>
            </div>

            {/* Quantity Selector + Add to Cart & Buy Now Buttons */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <span className="text-xs text-neutral-600 font-medium sm:hidden">Quantity:</span>
                <div className="flex items-center border border-[#D5D1C7] bg-white h-11 sm:h-12 px-2">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1.5 sm:p-2 text-neutral-600 hover:text-black cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-sm font-semibold min-w-[28px] text-center">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1.5 sm:p-2 text-neutral-600 hover:text-black cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="h-11 sm:h-12 bg-white sm:bg-[#1C1C1C] text-[#1C1C1C] sm:text-white border border-[#1C1C1C] font-semibold text-[11px] sm:text-xs tracking-[0.1em] sm:tracking-[0.2em] uppercase hover:bg-neutral-100 sm:hover:bg-black transition-colors shadow-sm cursor-pointer"
                >
                  ADD TO CART
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="h-11 sm:h-12 bg-[#1C1C1C] text-white font-semibold text-[11px] sm:text-xs tracking-[0.1em] sm:tracking-[0.2em] uppercase hover:bg-black transition-colors shadow-md cursor-pointer"
                >
                  BUY NOW
                </button>
              </div>
            </div>

            {/* Trust Highlights */}
            <div className="pt-3 border-t border-[#E5E3DF] grid grid-cols-3 gap-1.5 sm:gap-2 text-center text-[9px] sm:text-[10px] text-neutral-600 font-light">
              <div className="space-y-1 p-1">
                <ShieldCheck className="w-4 h-4 text-[#0A700A] mx-auto" />
                <p className="leading-tight">Loved by 20,000+ Indians</p>
              </div>
              <div className="space-y-1 p-1">
                <Truck className="w-4 h-4 text-[#0A700A] mx-auto" />
                <p className="leading-tight">Express COD Shipping</p>
              </div>
              <div className="space-y-1 p-1">
                <RefreshCw className="w-4 h-4 text-[#0A700A] mx-auto" />
                <p className="leading-tight">Seamless Return & Exchange</p>
              </div>
            </div>

            {/* Collapsible Accordions */}
            <div className="border-t border-[#E5E3DF] pt-3 sm:pt-4 space-y-2.5 sm:space-y-3">
              
              {/* 1. PRODUCT INFO */}
              <div className="border-b border-[#E5E3DF] pb-2.5 sm:pb-3">
                <button
                  type="button"
                  onClick={() => toggleAccordion('info')}
                  className="w-full flex items-center justify-between text-xs font-bold tracking-[0.15em] sm:tracking-[0.18em] uppercase text-[#1C1C1C] py-1 text-left cursor-pointer"
                >
                  <span>PRODUCT INFO</span>
                  {openAccordions.info ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openAccordions.info && product.productInfo && (
                  <ul className="mt-2.5 space-y-1.5 text-xs text-neutral-600 font-light list-disc list-inside animate-fade-in">
                    {product.productInfo.map((info, idx) => (
                      <li key={idx}>{info}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* 2. DESCRIPTION */}
              <div className="border-b border-[#E5E3DF] pb-2.5 sm:pb-3">
                <button
                  type="button"
                  onClick={() => toggleAccordion('description')}
                  className="w-full flex items-center justify-between text-xs font-bold tracking-[0.15em] sm:tracking-[0.18em] uppercase text-[#1C1C1C] py-1 text-left cursor-pointer"
                >
                  <span>DESCRIPTION</span>
                  {openAccordions.description ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openAccordions.description && (
                  <p className="mt-2.5 text-xs text-neutral-600 font-light leading-relaxed animate-fade-in">
                    {product.description}
                  </p>
                )}
              </div>

              {/* 3. SHIPPING, RETURNS & EXCHANGE */}
              <div className="border-b border-[#E5E3DF] pb-2.5 sm:pb-3">
                <button
                  type="button"
                  onClick={() => toggleAccordion('shipping')}
                  className="w-full flex items-center justify-between text-xs font-bold tracking-[0.15em] sm:tracking-[0.18em] uppercase text-[#1C1C1C] py-1 text-left cursor-pointer"
                >
                  <span>SHIPPING, RETURNS & EXCHANGE</span>
                  {openAccordions.shipping ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openAccordions.shipping && (
                  <p className="mt-2.5 text-xs text-neutral-600 font-light leading-relaxed animate-fade-in">
                    {product.shippingInfo}
                  </p>
                )}
              </div>

              {/* 4. MANUFACTURED AND PACKAGED BY */}
              <div className="border-b border-[#E5E3DF] pb-2.5 sm:pb-3">
                <button
                  type="button"
                  onClick={() => toggleAccordion('manufacturer')}
                  className="w-full flex items-center justify-between text-xs font-bold tracking-[0.15em] sm:tracking-[0.18em] uppercase text-[#1C1C1C] py-1 text-left cursor-pointer"
                >
                  <span>MANUFACTURED AND PACKAGED BY</span>
                  {openAccordions.manufacturer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openAccordions.manufacturer && (
                  <p className="mt-2.5 text-xs text-neutral-600 font-light leading-relaxed animate-fade-in">
                    {product.manufacturer}
                  </p>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* Customer Reviews Section - VERIFIED WITH LOVE */}
        <section className="pt-8 sm:pt-12 border-t border-[#E5E3DF] space-y-6 sm:space-y-8">

          <div className="text-center space-y-1.5 sm:space-y-2">
            <h2 className="font-serif-luxury text-xl sm:text-3xl font-light tracking-[0.15em] sm:tracking-[0.2em] text-[#1C1C1C] uppercase">
              VERIFIED WITH LOVE
            </h2>
            <button
              type="button"
              onClick={handleOpenReviewModal}
              className="text-xs text-neutral-500 underline underline-offset-4 hover:text-[#1C1C1C] transition-colors cursor-pointer"
            >
              Write a review
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {customerReviews.map((rev) => (
              <div key={rev.id} className="flex gap-3 items-start bg-white/60 sm:bg-transparent p-3 sm:p-0 border sm:border-0 border-[#E5E3DF] rounded-xs">
                {rev.photo && (
                  <img
                    src={rev.photo}
                    alt={rev.author}
                    className="w-20 h-20 sm:w-28 sm:h-28 object-cover shrink-0 rounded-xs"
                  />
                )}
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <span className="text-xs font-semibold text-[#1C1C1C] truncate">{rev.author}</span>
                      <span className="text-[10px] text-neutral-400">{rev.date || 'Verified Buyer'}</span>
                     </div>
                     <button
                      type="button"
                      onClick={() => handleDeleteReview(rev.id)}
                      className="text-neutral-400 hover:text-red-600 transition-colors p-1"
                      title="Delete review"
                     >
                      <Trash2 className="w-3.5 h-3.5" />
                     </button>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${i < rev.rating ? 'fill-current' : 'text-neutral-200'}`}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] sm:text-xs text-neutral-600 font-light leading-relaxed line-clamp-4">
                    {rev.comment}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </section>

      </div>

      {/* Related Products Section */}
      <section className="pt-8 sm:pt-12 border-t border-[#E5E3DF] space-y-4 sm:space-y-6 px-3.5 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <h3 className="font-serif-luxury text-lg sm:text-2xl font-normal tracking-[0.15em] text-[#1C1C1C] uppercase">
          RELATED PRODUCTS
        </h3>

        <ProductGrid products={relatedProducts} />
      </section>

      {/* Sticky Mobile Bottom Purchase Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E5E3DF] p-3 px-3.5 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] flex items-center gap-2.5">
        <div className="flex flex-col min-w-0 pr-1 shrink-0">
          <div className="text-[10px] text-neutral-500 font-light flex items-center gap-1">
            <span>Size:</span>
            <span className="font-bold text-neutral-900 uppercase">{selectedSize}</span>
          </div>
          <div className="font-serif-luxury text-base font-bold text-[#1C1C1C] leading-tight">
            ₹{product.price.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="flex-1 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            className="h-11 bg-white text-[#1C1C1C] border border-[#1C1C1C] font-semibold text-[10px] sm:text-xs tracking-wider uppercase hover:bg-neutral-100 transition-colors flex items-center justify-center active:scale-[0.98]"
          >
            ADD TO CART
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            className="h-11 bg-[#1C1C1C] text-white font-semibold text-[10px] sm:text-xs tracking-wider uppercase hover:bg-black transition-colors flex items-center justify-center shadow-sm active:scale-[0.98]"
          >
            BUY NOW
          </button>
        </div>
      </div>

      {/* Modals */}
      <SizeChartModal
        isOpen={isSizeChartOpen}
        onClose={() => setIsSizeChartOpen(false)}
      />

      <WriteReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onAddReview={handleAddReview}
      />

    </div>
  );
};

