import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem('artemis_auth_token') || null;
    } catch {
      return null;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('artemis_auth_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authCallback, setAuthCallback] = useState(null);

  // Sync token & user with localStorage
  useEffect(() => {
    try {
      if (token) {
        localStorage.setItem('artemis_auth_token', token);
      } else {
        localStorage.removeItem('artemis_auth_token');
      }

      if (user) {
        localStorage.setItem('artemis_auth_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('artemis_auth_user');
      }
    } catch (e) {
      console.error('Failed to sync auth with storage', e);
    }
  }, [token, user]);

  // Listen for 401 unauthorized events from Axios interceptor
  useEffect(() => {
    const handleUnauthorized = () => {
      setToken(null);
      setUser(null);
    };

    window.addEventListener('artemis:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('artemis:unauthorized', handleUnauthorized);
  }, []);

  const openAuthModal = useCallback((callback = null) => {
    setAuthCallback(() => (typeof callback === 'function' ? callback : null));
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
    setAuthCallback(null);
  }, []);

  // Login action (simulates luxury JWT token creation)
  const login = async (email, password = 'password123') => {
    // In production, this hits api.post('/auth/login', { email, password })
    // Simulate luxury authentication response
    await new Promise((resolve) => setTimeout(resolve, 600));

    const simulatedToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({ email, exp: Date.now() + 86400000 }))}.signature_artemis_secure`;
    const username = email.split('@')[0];
    const formattedName = username.charAt(0).toUpperCase() + username.slice(1);

    const loggedUser = {
      id: `usr-${Date.now()}`,
      email,
      name: formattedName,
      tier: 'Luxury Private Club',
      points: 450,
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    };

    setToken(simulatedToken);
    setUser(loggedUser);
    setIsAuthModalOpen(false);

    if (authCallback) {
      authCallback(loggedUser);
      setAuthCallback(null);
    }

    return loggedUser;
  };

  // Register action
  const register = async ({ name, email, phone = '', password = 'password123' }) => {
    await new Promise((resolve) => setTimeout(resolve, 700));

    const simulatedToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({ email, exp: Date.now() + 86400000 }))}.signature_artemis_secure`;
    const registeredUser = {
      id: `usr-${Date.now()}`,
      email,
      name: name || 'Artemis Patron',
      phone,
      tier: 'Luxury Private Club',
      points: 100, // Welcome bonus
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    };

    setToken(simulatedToken);
    setUser(registeredUser);
    setIsAuthModalOpen(false);

    if (authCallback) {
      authCallback(registeredUser);
      setAuthCallback(null);
    }

    return registeredUser;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    try {
      localStorage.removeItem('artemis_auth_token');
      localStorage.removeItem('artemis_auth_user');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: !!token && !!user,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
