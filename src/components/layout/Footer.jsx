import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, Send, ShieldCheck } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      showToast('Thank you for subscribing to Hamptons VIP newsletter!');
      setEmail('');
    }
  };

  const popularSearches = [
    'Embroidered Shirts', 'Linen Shirts', 'Resort Shirts',
    'Party Wear Shirt', 'Cuban Collar Shirt', 'Co-ord Sets',
    'Old Money Shirts', 'Old Money Pants'
  ];

  const supportLinks = [
    'Shipping Policy', 'Return Policy', 'Privacy Policy',
    'Terms & Conditions', 'Returns & Exchange', 'Sitemap'
  ];

  return (
    <footer className="bg-[#111111] text-[#F9F8F6] pt-16 pb-10 px-4 sm:px-6 lg:px-8 border-t border-[#222]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif-luxury text-sm font-bold tracking-[0.2em] uppercase text-white border-b border-white/10 pb-2">
              QUICK LINKS
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400 font-light tracking-wider">
              <li><Link to="/" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/#new-arrivals" className="hover:text-white transition-colors">What's Trending</Link></li>
              <li><Link to="/#shop" className="hover:text-white transition-colors">All Products</Link></li>
            </ul>
          </div>

          {/* Column 2: Popular Searches */}
          <div className="space-y-4">
            <h4 className="font-serif-luxury text-sm font-bold tracking-[0.2em] uppercase text-white border-b border-white/10 pb-2">
              POPULAR SEARCHES
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400 font-light tracking-wider">
              {popularSearches.map((s, idx) => (
                <li key={idx}>
                  <Link to="/" className="hover:text-white transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="space-y-4">
            <h4 className="font-serif-luxury text-sm font-bold tracking-[0.2em] uppercase text-white border-b border-white/10 pb-2">
              SUPPORT
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400 font-light tracking-wider">
              {supportLinks.map((s, idx) => (
                <li key={idx}>
                  <Link to="/" className="hover:text-white transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Subscribe Us */}
          <div className="space-y-4">
            <h4 className="font-serif-luxury text-sm font-bold tracking-[0.2em] uppercase text-white border-b border-white/10 pb-2">
              SUBSCRIBE US
            </h4>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Sign up to our newsletter to receive exclusive luxury offers, early drop access & style guides.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="E-mail"
                  required
                  className="w-full bg-[#1C1C1C] border border-[#333] text-white px-4 py-3 text-xs focus:outline-none focus:border-white transition-colors placeholder:text-neutral-500 rounded-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white text-[#1C1C1C] font-semibold text-xs py-3 tracking-[0.25em] uppercase hover:bg-neutral-200 transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <span>SUBSCRIBE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="pt-3 flex items-center gap-4 text-neutral-400">
              <a href="#" aria-label="Instagram" className="hover:text-white transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className="hover:text-white transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-white transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
              </a>
              <a href="#" aria-label="WhatsApp" className="hover:text-white transition-colors">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500 font-light">
          <p>© 2026 HAMPTONS FINE LINE. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <span>Powered by Hamptons E-Commerce</span>
            <span className="flex items-center gap-1.5 text-neutral-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              256-Bit SSL Encrypted
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
