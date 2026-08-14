import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Navbar } from './components/layout/Navbar';
import { MobileDrawer } from './components/layout/MobileDrawer';
import { CartDrawer } from './components/modals/CartDrawer';
import { SearchModal } from './components/modals/SearchModal';
import { Footer } from './components/layout/Footer';
import { WhatsAppButton } from './components/layout/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { CategoryPage } from './pages/CategoryPage';
import { CheckoutPage } from './pages/CheckoutPage';

export function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <Router>
      <CartProvider>
        <ToastProvider>
          <div className="min-h-screen bg-[#F9F8F6] text-[#1C1C1C] flex flex-col justify-between selection:bg-[#1C1C1C] selection:text-[#F9F8F6]">
            
            {/* Header Stack — announcement scrolls away, navbar stays sticky */}
            <AnnouncementBar />
            <Navbar
              onOpenSearch={() => setIsSearchOpen(true)}
              onToggleMobileMenu={() => setIsMobileMenuOpen(true)}
            />

            {/* Main View Routes */}
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/category" element={<CategoryPage />} />
                <Route path="/category/:categorySlug" element={<CategoryPage />} />
                <Route path="/product/:id" element={<ProductDetailsPage />} />
                <Route path="*" element={<HomePage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
              </Routes>
            </main>

            {/* Footer */}
            <Footer />

            {/* Global Modals & Overlay Drawers */}
            <CartDrawer />
            
            <SearchModal
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
            />

            <MobileDrawer
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
              onOpenSearch={() => setIsSearchOpen(true)}
            />

            <WhatsAppButton />

          </div>
        </ToastProvider>
      </CartProvider>
    </Router>
  );
}

export default App;
