import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export const Navbar = ({ onOpenSearch, onToggleMobileMenu }) => {
  const { totalItemsCount, setIsCartOpen } = useCart();
  const { openAuthModal, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-[#F9F8F6] border-b border-[#E8E6E1] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 relative flex items-center justify-between gap-4">

        {/* Mobile Left: Menu & Search */}
        <div className="flex items-center gap-3 lg:hidden z-10">
          <button
            onClick={onToggleMobileMenu}
            className="p-2 text-[#1C1C1C] hover:opacity-75 transition-opacity focus:outline-none cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5 stroke-[1.5]" />
          </button>
          <button
            onClick={onOpenSearch}
            className="p-2 text-[#1C1C1C] hover:opacity-75 transition-opacity cursor-pointer"
            aria-label="Search"
          >
            <Search className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Logo: Centered on mobile via absolute, static on desktop */}
        <div className="absolute lg:static left-1/2 lg:left-auto top-1/2 lg:top-auto -translate-x-1/2 lg:translate-x-0 -translate-y-1/2 lg:translate-y-0 flex items-center gap-3 z-10 pointer-events-auto">
          <Link to="/" className="flex items-center gap-3 group py-1">
            <img
              src="/logo.svg"
              alt="ARTEMIS"
              className="h-10 sm:h-12 w-auto object-contain group-hover:scale-105 transition-transform"
            />
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-medium tracking-[0.18em] text-[#1C1C1C]/90">
          <Link
            to="/category/all"
            className="hover:text-black hover:underline underline-offset-8 decoration-1 transition-all"
          >
            SHOP BY COLLECTION
          </Link>
          <Link
            to="/#new-arrivals"
            className="hover:text-black hover:underline underline-offset-8 decoration-1 transition-all"
          >
            NEW ARRIVALS
          </Link>
          <Link
            to="/my-orders"
            className="hover:text-black hover:underline underline-offset-8 decoration-1 transition-all"
          >
            MY ORDERS
          </Link>
          <Link
            to="/#returns"
            className="hover:text-black hover:underline underline-offset-8 decoration-1 transition-all"
          >
            RETURNS AND EXCHANGES
          </Link>
          <Link
            to="/"
            className="font-serif-luxury italic text-base capitalize tracking-normal text-[#1C1C1C] hover:opacity-80 transition-opacity font-semibold"
          >
            The Fine Line
          </Link>
        </nav>

        {/* Right Action Icons */}
        <div className="flex items-center gap-4 sm:gap-6 z-10">
          <button
            onClick={onOpenSearch}
            className="hidden lg:block text-[#1C1C1C] hover:opacity-75 transition-opacity cursor-pointer"
            aria-label="Search products"
          >
            <Search className="w-5 h-5 stroke-[1.5]" />
          </button>

          <button
            onClick={() => openAuthModal()}
            className="hidden sm:flex items-center gap-2 text-[#1C1C1C] hover:opacity-75 transition-opacity cursor-pointer"
            aria-label="Account profile"
          >
            {isAuthenticated ? (
              <div className="w-6 h-6 rounded-full bg-[#1C1C1C] text-white text-[10px] flex items-center justify-center font-bold">
                {user?.name?.charAt(0) || 'A'}
              </div>
            ) : (
              <User className="w-5 h-5 stroke-[1.5]" />
            )}
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative text-[#1C1C1C] hover:opacity-75 transition-opacity p-1 cursor-pointer"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-5.5 h-5.5 stroke-[1.5]" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1 -right-1.5 bg-[#0A700A] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#F9F8F6]">
                {totalItemsCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
};



