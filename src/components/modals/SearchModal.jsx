import React, { useState } from 'react';
import { Search, X, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../../data/products';

export const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredProducts = query.trim() === ''
    ? []
    : products.filter(p =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );

  const quickTags = ['Embroidered Shirts', 'Pants', 'Co-ord Sets', 'Linen', 'Pink Shirt', 'Beige Pants'];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Modal Card */}
      <div className="relative min-h-screen flex items-start justify-center p-4 sm:p-6 lg:p-8 pt-16 sm:pt-24 z-50">
        <div className="bg-[#F9F8F6] w-full max-w-2xl border border-[#E5E3DF] shadow-2xl p-6 space-y-6 animate-fade-in">
          
          {/* Header Input */}
          <div className="flex items-center gap-3 border-b border-[#1C1C1C] pb-3">
            <Search className="w-5 h-5 text-[#1C1C1C]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product title, material, style (e.g. Pink Striped Shirt)..."
              className="w-full bg-transparent text-sm md:text-base text-[#1C1C1C] placeholder:text-neutral-500 focus:outline-none"
            />
            <button onClick={onClose} className="p-1 text-neutral-500 hover:text-black">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Suggestions Tags */}
          {query.trim() === '' && (
            <div className="space-y-3">
              <p className="text-xs tracking-[0.2em] font-semibold uppercase text-neutral-500">
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {quickTags.map((tag, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1.5 bg-[#F5F4F0] border border-[#E2DFD7] text-xs text-neutral-800 hover:border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white transition-all rounded-full flex items-center gap-1.5"
                  >
                    <Tag className="w-3 h-3 text-neutral-400" />
                    <span>{tag}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Results List */}
          {query.trim() !== '' && (
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
              <div className="text-xs text-neutral-500 font-light flex justify-between">
                <span>FOUND {filteredProducts.length} PRODUCTS</span>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-8 text-center text-neutral-500 space-y-2">
                  <p className="font-serif-luxury text-base">No products match your search criteria.</p>
                  <p className="text-xs font-light">Try searching for "Embroidered", "Shirt", or "Pants"</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredProducts.map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.id}`}
                      onClick={onClose}
                      className="flex gap-3 bg-white p-2.5 border border-[#E5E3DF] hover:border-[#1C1C1C] transition-all group"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="w-16 h-20 object-cover shrink-0"
                      />
                      <div className="flex flex-col justify-between py-1">
                        <h4 className="font-serif-luxury text-xs font-semibold text-[#1C1C1C] line-clamp-2 group-hover:underline">
                          {p.title}
                        </h4>
                        <div className="text-xs font-semibold text-[#1C1C1C]">
                          ₹{p.price.toLocaleString('en-IN')}.00
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
