import React, { useState } from 'react';
import { X, Lock, Mail, User, Phone, Sparkles, CheckCircle2, ShieldCheck, Package } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const AuthModal = () => {
  const { isAuthModalOpen, closeAuthModal, login, register, user, isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      showToast('Please enter your email address', 'error');
      return;
    }

    setIsLoading(true);
    try {
      if (mode === 'login') {
        const u = await login(email, password);
        showToast(`Welcome back, ${u.name}!`, 'success');
      } else {
        const u = await register({ name, email, phone, password });
        showToast(`Welcome to Artemis Private Club, ${u.name}!`, 'success');
      }
    } catch (err) {
      showToast(err.message || 'Authentication failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={closeAuthModal}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Modal Card */}
      <div className="relative bg-[#F9F8F6] w-full max-w-md border border-[#E5E3DF] shadow-2xl p-6 sm:p-8 space-y-6 z-50 animate-fade-in rounded-xs">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E3DF] pb-4">
          <div className="space-y-0.5">
            <span className="text-[10px] tracking-[0.25em] font-semibold text-neutral-400 uppercase">
              The Artemis Experience
            </span>
            <h3 className="font-serif-luxury text-xl sm:text-2xl font-normal text-[#1C1C1C] uppercase tracking-wider">
              {isAuthenticated ? 'Your Account' : mode === 'login' ? 'Patron Sign In' : 'Join The Club'}
            </h3>
          </div>
          <button
            onClick={closeAuthModal}
            className="p-1 text-neutral-400 hover:text-black transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isAuthenticated ? (
          /* Profile Details View */
          <div className="space-y-6">
            <div className="bg-white border border-[#E5E3DF] p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#1C1C1C] text-white flex items-center justify-center font-serif text-lg">
                  {user?.name?.charAt(0) || 'A'}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#1C1C1C]">{user?.name}</h4>
                  <p className="text-xs text-neutral-500 font-light">{user?.email}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs">
                <span className="text-neutral-500">Tier Status:</span>
                <span className="font-semibold text-[#0A700A] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  {user?.tier || 'Luxury Member'}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-500">Privilege Points:</span>
                <span className="font-bold text-[#1C1C1C]">{user?.points || 0} pts</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => {
                  closeAuthModal();
                  window.location.href = '/my-orders';
                }}
                className="w-full py-3 bg-[#1C1C1C] text-white text-xs font-bold tracking-widest uppercase hover:bg-black transition-colors cursor-pointer shadow-md flex items-center justify-center gap-2"
              >
                <Package className="w-4 h-4" />
                <span>View My Orders</span>
              </button>
              <button
                onClick={() => {
                  logout();
                  showToast('You have been logged out.');
                }}
                className="w-full py-3 bg-white border border-[#1C1C1C] text-[#1C1C1C] text-xs font-semibold tracking-widest uppercase hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          /* Auth Tabs & Form */
          <>
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 bg-[#F1EFEA] p-1 border border-[#E2DFD7]">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`py-2 text-xs font-semibold tracking-wider uppercase transition-all ${
                  mode === 'login'
                    ? 'bg-white text-[#1C1C1C] shadow-xs'
                    : 'text-neutral-500 hover:text-black'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`py-2 text-xs font-semibold tracking-wider uppercase transition-all ${
                  mode === 'register'
                    ? 'bg-white text-[#1C1C1C] shadow-xs'
                    : 'text-neutral-500 hover:text-black'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Perks Banner */}
            <div className="bg-[#FAF9F6] border border-[#E5E3DF] p-3 text-[11px] text-neutral-600 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#0A700A] shrink-0" />
              <span>Members receive 100 bonus pts, early access & verified order tracking.</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === 'register' && (
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-neutral-600 block mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Vikram Malhotra"
                      className="w-full bg-white border border-[#D5D1C7] pl-9 pr-3 py-2.5 text-xs text-[#1C1C1C] focus:outline-none focus:border-black rounded-xs"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wider text-neutral-600 block mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-white border border-[#D5D1C7] pl-9 pr-3 py-2.5 text-xs text-[#1C1C1C] focus:outline-none focus:border-black rounded-xs"
                  />
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-neutral-600 block mb-1">
                    Phone (Optional for SMS Dispatch Updates)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-white border border-[#D5D1C7] pl-9 pr-3 py-2.5 text-xs text-[#1C1C1C] focus:outline-none focus:border-black rounded-xs"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wider text-neutral-600 block mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white border border-[#D5D1C7] pl-9 pr-3 py-2.5 text-xs text-[#1C1C1C] focus:outline-none focus:border-black rounded-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 mt-2 bg-[#1C1C1C] text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-black transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isLoading ? (
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span>{mode === 'login' ? 'Enter Artemis Realm' : 'Create Artemis Membership'}</span>
                )}
              </button>
            </form>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={closeAuthModal}
                className="text-[11px] text-neutral-500 underline underline-offset-4 hover:text-black cursor-pointer"
              >
                Continue as Guest
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
};
