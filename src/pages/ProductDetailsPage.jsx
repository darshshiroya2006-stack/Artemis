import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ChevronDown, ChevronUp, ShieldCheck, Truck, RefreshCw, Plus, Minus, Ruler } from 'lucide-react';
import { products } from '../data/products';
import { reviews as initialReviews } from '../data/reviews';
import { ProductGrid } from '../components/product/ProductGrid';
import { SizeChartModal } from '../components/modals/SizeChartModal';
import WriteReviewModal from '../components/modals/WriteReviewModal';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const { showToast } = useToast();

  const product = products.find(p => p.id === id) || products[0];

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState('L');
  const [quantity, setQuantity] = useState(1);
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [customerReviews, setCustomerReviews] = useState(initialReviews);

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
      const imgs = product.images || [product.primaryImage || '/logo.png'];
      setSelectedImage(imgs[0]);
    }
  }, [id, product]);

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
    setCustomerReviews([newReview, ...customerReviews]);
  };

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#F9F8F6] py-6 space-y-12">
      
      {/* Main Details Container - Original Size */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Breadcrumb Navigation */}
      <nav className="text-xs text-neutral-500 font-light flex items-center gap-2 tracking-wider">
        <Link to="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <Link to="/#shop" className="hover:text-black transition-colors">Products</Link>
        <span>/</span>
        <span className="text-[#1C1C1C] font-semibold truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main Product Layout (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Image Gallery (Sticky on desktop) */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 sticky top-24">
          
          {/* Vertical Thumbnails List */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto no-scrollbar shrink-0">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(img)}
                onMouseEnter={() => setSelectedImage(img)}
                className={`w-16 h-20 sm:w-20 sm:h-24 bg-[#F5F4F0] border transition-all overflow-hidden shrink-0 cursor-pointer ${
                  selectedImage === img ? 'border-[#1C1C1C] ring-1 ring-[#1C1C1C]' : 'border-[#E2DFD7] hover:border-neutral-400'
                }`}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main Large Image Box */}
          <div className="relative flex-1 aspect-[4/5] bg-[#F5F4F0] border border-[#E5E3DF] overflow-hidden zoom-container group">
            <img
              src={selectedImage}
              alt={product.title}
              className="w-full h-full object-cover object-center"
            />

            {/* Model Height Overlay Tag */}
            {product.modelInfo && (
              <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-xs text-white text-[11px] font-light px-3 py-1 rounded-full border border-white/20">
                {product.modelInfo}
              </div>
            )}

            {/* Top Discount Tag */}
            {product.discountBadge && (
              <div className="absolute top-4 left-4 bg-[#0A700A] text-white text-xs font-bold px-2.5 py-1 tracking-wider uppercase">
                {product.discountBadge}
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Product Details & Purchase Actions */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Title & Ratings */}
          <div className="space-y-2 border-b border-[#E5E3DF] pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-500">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-neutral-800 font-bold">{product.rating}</span>
              <span className="text-neutral-400 font-light">({product.reviewCount} customer reviews)</span>
            </div>

            <h1 className="font-serif-luxury text-xl sm:text-2xl font-normal leading-snug text-[#1C1C1C] uppercase tracking-wide">
              {product.title}
            </h1>
          </div>

          {/* Price & Tax Note */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#1C1C1C]">
                ₹{product.price.toLocaleString('en-IN')}.00
              </span>
              <span className="line-through text-neutral-400 text-sm font-light">
                ₹{product.mrp.toLocaleString('en-IN')}.00
              </span>
              <span className="bg-[#0A700A] text-white text-xs font-bold px-2 py-0.5 uppercase">
                {product.discountPercent}% OFF
              </span>
            </div>
            <p className="text-[11px] text-neutral-500 font-light">Tax Included.</p>
          </div>

          {/* Size Selector + Size Chart Modal Link */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#1C1C1C]">Select Size</span>
              <button
                onClick={() => setIsSizeChartOpen(true)}
                className="text-[#1C1C1C] underline underline-offset-4 font-medium hover:opacity-75 flex items-center gap-1.5"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Size Chart</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`w-11 h-11 border text-xs font-semibold uppercase transition-all ${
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
          <div className="bg-[#F5F4F0] border border-[#E2DFD7] p-4 space-y-3 rounded-none">
            <div className="text-xs font-bold tracking-[0.18em] uppercase text-[#1C1C1C] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0A700A]" />
              <span>BEGINNING OF THE END SALE</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between bg-white p-2.5 border border-[#E2DFD7]">
                <span className="font-medium text-[#1C1C1C]">Buy 2 and get 15% off at Checkout</span>
                <span className="bg-[#0A700A] text-white font-bold px-2 py-0.5 text-[10px] uppercase">SAVE 15%</span>
              </div>
              <div className="flex items-center justify-between bg-white p-2.5 border border-[#E2DFD7]">
                <span className="font-medium text-[#1C1C1C]">Buy 3 and get 25% off at Checkout</span>
                <span className="bg-[#0A700A] text-white font-bold px-2 py-0.5 text-[10px] uppercase">SAVE 25%</span>
              </div>
            </div>
          </div>

          {/* Quantity Selector + Add to Cart & Buy Now Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#D5D1C7] bg-white h-12 px-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-neutral-600 hover:text-black"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-sm font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-neutral-600 hover:text-black"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                className="h-12 bg-[#1C1C1C] text-white font-semibold text-xs tracking-[0.2em] uppercase hover:bg-black transition-colors shadow-md"
              >
                ADD TO CART
              </button>
              <button
                onClick={handleBuyNow}
                className="h-12 bg-[#1C1C1C] text-white font-semibold text-xs tracking-[0.2em] uppercase hover:bg-black transition-colors shadow-md"
              >
                BUY NOW
              </button>
            </div>
          </div>

          {/* Trust Highlights */}
          <div className="pt-3 border-t border-[#E5E3DF] grid grid-cols-3 gap-2 text-center text-[10px] text-neutral-600 font-light">
            <div className="space-y-1">
              <ShieldCheck className="w-4 h-4 text-[#0A700A] mx-auto" />
              <p>Loved by 20,000+ Indians</p>
            </div>
            <div className="space-y-1">
              <Truck className="w-4 h-4 text-[#0A700A] mx-auto" />
              <p>Express COD Shipping</p>
            </div>
            <div className="space-y-1">
              <RefreshCw className="w-4 h-4 text-[#0A700A] mx-auto" />
              <p>Seamless Return & Exchange</p>
            </div>
          </div>

          {/* Collapsible Accordions */}
          <div className="border-t border-[#E5E3DF] pt-4 space-y-3">
            
            {/* 1. PRODUCT INFO */}
            <div className="border-b border-[#E5E3DF] pb-3">
              <button
                onClick={() => toggleAccordion('info')}
                className="w-full flex items-center justify-between text-xs font-bold tracking-[0.18em] uppercase text-[#1C1C1C] py-1 text-left"
              >
                <span>PRODUCT INFO</span>
                {openAccordions.info ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordions.info && (
                <ul className="mt-3 space-y-1.5 text-xs text-neutral-600 font-light list-disc list-inside animate-fade-in">
                  {product.productInfo.map((info, idx) => (
                    <li key={idx}>{info}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* 2. DESCRIPTION */}
            <div className="border-b border-[#E5E3DF] pb-3">
              <button
                onClick={() => toggleAccordion('description')}
                className="w-full flex items-center justify-between text-xs font-bold tracking-[0.18em] uppercase text-[#1C1C1C] py-1 text-left"
              >
                <span>DESCRIPTION</span>
                {openAccordions.description ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordions.description && (
                <p className="mt-3 text-xs text-neutral-600 font-light leading-relaxed animate-fade-in">
                  {product.description}
                </p>
              )}
            </div>

            {/* 3. SHIPPING, RETURNS & EXCHANGE */}
            <div className="border-b border-[#E5E3DF] pb-3">
              <button
                onClick={() => toggleAccordion('shipping')}
                className="w-full flex items-center justify-between text-xs font-bold tracking-[0.18em] uppercase text-[#1C1C1C] py-1 text-left"
              >
                <span>SHIPPING, RETURNS & EXCHANGE</span>
                {openAccordions.shipping ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordions.shipping && (
                <p className="mt-3 text-xs text-neutral-600 font-light leading-relaxed animate-fade-in">
                  {product.shippingInfo}
                </p>
              )}
            </div>

            {/* 4. MANUFACTURED AND PACKAGED BY */}
            <div className="border-b border-[#E5E3DF] pb-3">
              <button
                onClick={() => toggleAccordion('manufacturer')}
                className="w-full flex items-center justify-between text-xs font-bold tracking-[0.18em] uppercase text-[#1C1C1C] py-1 text-left"
              >
                <span>MANUFACTURED AND PACKAGED BY</span>
                {openAccordions.manufacturer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {openAccordions.manufacturer && (
                <p className="mt-3 text-xs text-neutral-600 font-light leading-relaxed animate-fade-in">
                  {product.manufacturer}
                </p>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* Customer Reviews Section - VERIFIED WITH LOVE */}
      <section className="pt-12 border-t border-[#E5E3DF] space-y-8">

        <div className="text-center space-y-2">
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-light tracking-[0.2em] text-[#1C1C1C] uppercase">
            VERIFIED WITH LOVE
          </h2>
          <button
            onClick={() => setIsReviewModalOpen(true)}
            className="text-xs text-neutral-500 underline underline-offset-4 hover:text-[#1C1C1C] transition-colors"
          >
            Write a review
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customerReviews.map((rev) => (
            <div key={rev.id} className="flex gap-3 items-start">
              {rev.photo && (
                <img
                  src={rev.photo}
                  alt={rev.author}
                  className="w-24 h-24 sm:w-28 sm:h-28 object-cover shrink-0"
                />
              )}
              <div className="space-y-2 flex-1 min-w-0">
                <p className="text-[11px] text-neutral-600 font-light leading-relaxed">
                  {rev.comment}
                </p>
                <div className="flex items-center gap-0.5 text-neutral-300">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < rev.rating ? 'fill-neutral-400 text-neutral-400' : 'text-neutral-200'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      </div>

      {/* Related Products Section — Matching HomePage Width & Product Cards */}
      <section className="pt-12 border-t border-[#E5E3DF] space-y-6 px-4 md:px-8 lg:px-12 w-full">
        <h3 className="font-serif-luxury text-xl sm:text-2xl font-normal tracking-[0.15em] text-[#1C1C1C] uppercase">
          RELATED PRODUCTS
        </h3>

        <ProductGrid products={relatedProducts} />
      </section>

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
