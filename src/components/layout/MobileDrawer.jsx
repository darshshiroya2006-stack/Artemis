import React from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronRight, ShoppingBag, User, Search, RefreshCw, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const MobileDrawer = ({ isOpen, onClose, onOpenSearch }) => {
  const { openAuthModal, isAuthenticated, user } = useAuth();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Drawer panel */}
      <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-[#F9F8F6] text-[#1C1C1C] p-6 shadow-2xl flex flex-col justify-between z-50 overflow-y-auto animate-fade-in">
        
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#E5E3DF]">
            <div className="flex items-center gap-2">
              <img src="/logo.svg" alt="ARTEMIS" className="h-9 w-auto object-contain" />
            </div>
            <button onClick={onClose} className="p-2 hover:opacity-70 text-[#1C1C1C]">
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Search Quick Action */}
          <div className="my-6">
            <button
              onClick={() => { onClose(); onOpenSearch(); }}
              className="w-full bg-[#EFECE6] px-4 py-2.5 rounded-full flex items-center gap-3 text-xs tracking-wider text-neutral-600 hover:bg-[#E5E2DB] transition-colors"
            >
              <Search className="w-4 h-4 text-neutral-500" />
              <span>Search shirts, pants, styles...</span>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-4 py-2 text-xs font-semibold tracking-[0.2em] uppercase">
            <Link
              to="/category/all"
              onClick={onClose}
              className="flex items-center justify-between py-2 border-b border-[#E5E3DF]/60 hover:pl-1 transition-all"
            >
              <span>SHOP BY COLLECTION</span>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>
            <Link
              to="/#new-arrivals"
              onClick={onClose}
              className="flex items-center justify-between py-2 border-b border-[#E5E3DF]/60 hover:pl-1 transition-all"
            >
              <span>NEW ARRIVALS</span>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>
            <Link
              to="/#returns"
              onClick={onClose}
              className="flex items-center justify-between py-2 border-b border-[#E5E3DF]/60 hover:pl-1 transition-all"
            >
              <span>RETURNS & EXCHANGES</span>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>
            <Link
              to="/my-orders"
              onClick={onClose}
              className="flex items-center justify-between py-2 border-b border-[#E5E3DF]/60 hover:pl-1 transition-all"
            >
              <span>MY ORDERS</span>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>
            <Link
              to="/"
              onClick={onClose}
              className="flex items-center justify-between py-2 border-b border-[#E5E3DF]/60 hover:pl-1 transition-all text-neutral-900"
            >
              <span className="font-serif-luxury normal-case text-base italic font-medium">The Fine Line</span>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>
            <button
              type="button"
              onClick={() => {
                onClose();
                openAuthModal();
              }}
              className="flex items-center justify-between py-2 border-b border-[#E5E3DF]/60 hover:pl-1 transition-all text-left uppercase text-xs font-semibold tracking-[0.2em] cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-neutral-500" />
                <span>{isAuthenticated ? `${user?.name} (Account)` : 'Patron Sign In'}</span>
              </span>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </button>
          </nav>
        </div>

        {/* Footer info in drawer */}
        <div className="pt-6 border-t border-[#E5E3DF] space-y-4">
          <div className="flex items-center gap-3 text-xs text-neutral-600">
            <ShieldCheck className="w-4 h-4 text-[#0A700A]" />
            <span>100% Authentic Luxury Guarantee</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-neutral-600">
            <RefreshCw className="w-4 h-4 text-[#0A700A]" />
            <span>Easy 15-Day Free Returns</span>
          </div>
          <p className="text-[10px] text-neutral-400 font-light pt-2 text-center">
            © ARTEMIS FINE LINE 2026.
          </p>
        </div>

      </div>
    </div>
  );
};
