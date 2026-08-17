import React, { useState, useEffect } from "react";
import { Search, X, ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";

// Helper function to normalize text (case-insensitive, hyphen/underscore normalization)
const normalizeText = (text) =>
  (text || "")
    .toLowerCase()
    .replace(/[-_]/g, " ")
    .trim();

const quickTags = [
  "Embroidered Shirts",
  "Pants",
  "Co-ord Sets",
  "Linen",
  "Pink Shirt",
  "Beige Pants",
];

export const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);

    const timer = setTimeout(() => {
      // ૧. યૂઝરના ઇનપુટને નોર્મલાઈઝ કર્યું
      const cleanQuery = normalizeText(query);
      // સ્પેસ વગરનો શબ્દ પણ ચેક કરવા માટે (દા.ત. "coord")
      const collapsedQuery = cleanQuery.replace(/\s+/g, "");

      const matchedProducts = products.filter((item) => {
        // ૨. પ્રોડક્ટના બધા ફીલ્ડ્સને નોર્મલાઈઝ કર્યા
        const normTitle = normalizeText(item.title);
        const normCategory = normalizeText(item.category);
        const normDesc = normalizeText(item.description);

        // સ્પેસ વગરના વર્ઝન પણ ચેક કરો
        const collCategory = normCategory.replace(/\s+/g, "");
        const collTitle = normTitle.replace(/\s+/g, "");

        // ૩. બંને રીતે મેચિંગ ચેક થશે:
        const matchesStandard =
          normTitle.includes(cleanQuery) ||
          normCategory.includes(cleanQuery) ||
          normDesc.includes(cleanQuery);

        const matchesCollapsed =
          collTitle.includes(collapsedQuery) ||
          collCategory.includes(collapsedQuery);

        return matchesStandard || matchesCollapsed;
      });

      setResults(matchedProducts);
      setIsSearching(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // જ્યારે મોડલ બંધ થાય ત્યારે ઇનપુટ સાફ કરવું
  const handleClose = () => {
    setQuery("");
    setResults([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4">
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      <div className="relative bg-[#F9F8F6] w-full max-w-2xl border border-[#E5E3DF] shadow-2xl p-6 space-y-6 z-50 animate-fade-in">
        
        {/* Search Header */}
        <div className="flex items-center justify-between border-b border-[#E5E3DF] pb-4">
          <div className="flex items-center gap-3 flex-1">
            <Search className="w-5 h-5 text-neutral-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Artemis collection (e.g. Linen, Shirt, White)..."
              className="w-full bg-transparent text-sm sm:text-base focus:outline-none text-[#1C1C1C] placeholder:text-neutral-400 font-light"
            />
          </div>
          <button
            onClick={handleClose}
            className="p-1 text-neutral-500 hover:text-black cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results / Suggestions Container */}
        <div className="max-h-[60vh] overflow-y-auto space-y-3 pr-1">
          
          {/* Quick Suggestions when search input is empty */}
          {!query.trim() && (
            <div className="space-y-3 py-2">
              <p className="text-xs tracking-[0.2em] font-semibold uppercase text-neutral-500">
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {quickTags.map((tag, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1.5 bg-[#F5F4F0] border border-[#E2DFD7] text-xs text-neutral-800 hover:border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white transition-all rounded-full flex items-center gap-1.5 cursor-pointer"
                  >
                    <Tag className="w-3 h-3 text-neutral-400" />
                    <span>{tag}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Searching Status */}
          {isSearching && (
            <div className="py-8 text-center text-xs uppercase tracking-widest text-neutral-400">
              Searching Artemis Inventory...
            </div>
          )}

          {/* Empty State */}
          {!isSearching && query.trim() && results.length === 0 && (
            <div className="py-8 text-center text-xs uppercase tracking-widest text-neutral-400">
              No luxury pieces matching "{query}"
            </div>
          )}

          {/* Search Result Items */}
          {!isSearching && results.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs text-neutral-500 font-light pb-1">
                FOUND {results.length} PRODUCT{results.length > 1 ? "S" : ""}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.map((product) => {
                  const img =
                    product.images?.[0] || product.primaryImage || "/logo.png";

                  return (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      onClick={handleClose}
                      className="flex items-center gap-3 p-2 bg-white border border-[#E5E3DF] hover:border-[#1C1C1C] transition-all cursor-pointer group rounded-xs"
                    >
                      <img
                        src={img}
                        alt={product.title}
                        className="w-14 h-18 object-cover bg-neutral-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] uppercase tracking-widest text-neutral-400 truncate block">
                          {product.category || "Artemis Exclusive"}
                        </span>
                        <h4 className="text-xs font-semibold text-[#1C1C1C] truncate uppercase group-hover:underline">
                          {product.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-bold text-[#1C1C1C]">
                            ₹{product.price?.toLocaleString("en-IN")}.00
                          </span>
                          {product.mrp && (
                            <span className="text-[10px] text-neutral-400 line-through">
                              ₹{product.mrp?.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black group-hover:translate-x-1 transition-all shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default SearchModal;