import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { useToast } from './ToastContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('artemis_cart') || localStorage.getItem('hamptons_cart');
      return saved ? JSON.parse(saved) : [
        {
          product: {
            id: "rewind-rhythm-pink",
            title: "Rewind Rhythm Cotton Regular Fit Pink Striped Embroidered Shirt",
            price: 1610,
            mrp: 1999,
            images: ["/assets/products/rewind-rhythm-pink-primary.jpg"]
          },
          size: "L",
          quantity: 1
        }
      ];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPatching, setIsPatching] = useState(false);
  const { showToast } = useToast();

  // Persist cart to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('artemis_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Error saving cart to localStorage:', e);
    }
  }, [cartItems]);

  const addToCart = useCallback((product, size = "L", quantity = 1) => {
    if (!product) return;
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product?.id === product.id && item.size === size
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevItems, { product, size, quantity }];
      }
    });
    setIsCartOpen(true);
    if (showToast) {
      showToast(`Added ${product.title?.slice(0, 24)}... (${size}) to bag`, 'success');
    }
  }, [showToast]);

  const removeFromCart = useCallback((productId, size) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !(item.product?.id === productId && item.size === size))
    );
    if (showToast) {
      showToast('Item removed from cart', 'info');
    }
  }, [showToast]);

  // ARCHITECTURAL PATTERN 1: ASYNC OPTIMISTIC PATCH QUANTITY WITH ROLLBACK
  const updateQuantity = useCallback(async (productId, size, quantity) => {
    // 1. Capture snapshot for optimistic rollback
    const previousSnapshot = [...cartItems];

    // 2. Perform instant optimistic UI update
    if (quantity <= 0) {
      setCartItems((prev) =>
        prev.filter((item) => !(item.product?.id === productId && item.size === size))
      );
    } else {
      setCartItems((prev) =>
        prev.map((item) =>
          item.product?.id === productId && item.size === size
            ? { ...item, quantity }
            : item
        )
      );
    }

    setIsPatching(true);

    try {
      // 3. Dispatch simulated/real HTTP PATCH request via Axios client
      // Emulating network latency of 180ms
      await new Promise((resolve) => setTimeout(resolve, 180));

      // In live production backend:
      // await api.patch('/cart/items', { productId, size, quantity });

    } catch (error) {
      console.error('Cart PATCH failed, initiating rollback:', error);
      // 4. Rollback state to snapshot
      setCartItems(previousSnapshot);
      if (showToast) {
        showToast('Network error: Could not update quantity. Restored cart.', 'error');
      }
    } finally {
      setIsPatching(false);
    }
  }, [cartItems, showToast]);

  const clearCart = useCallback(() => {
    setCartItems([]);
    try {
      localStorage.removeItem('artemis_cart');
      localStorage.removeItem('hamptons_cart');
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Calculations
  const totalItemsCount = cartItems.reduce((acc, item) => acc + (item.quantity || 0), 0);
  const subtotal = cartItems.reduce((acc, item) => acc + ((item.product?.price || 0) * (item.quantity || 0)), 0);
  
  let multiBuyDiscountPercent = 0;
  if (totalItemsCount >= 3) {
    multiBuyDiscountPercent = 25;
  } else if (totalItemsCount === 2) {
    multiBuyDiscountPercent = 15;
  }

  const multiBuyDiscountAmount = Math.round((subtotal * multiBuyDiscountPercent) / 100);
  const freeShippingThreshold = 1999;
  const isFreeShipping = subtotal >= freeShippingThreshold || totalItemsCount > 0;
  const shippingCost = isFreeShipping ? 0 : 99;
  const grandTotal = Math.max(0, subtotal - multiBuyDiscountAmount + shippingCost);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        isPatching,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItemsCount,
        subtotal,
        multiBuyDiscountPercent,
        multiBuyDiscountAmount,
        isFreeShipping,
        freeShippingThreshold,
        shippingCost,
        grandTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    return {
      cartItems: [],
      isCartOpen: false,
      setIsCartOpen: () => {},
      isPatching: false,
      addToCart: () => {},
      removeFromCart: () => {},
      updateQuantity: () => {},
      clearCart: () => {},
      totalItemsCount: 0,
      subtotal: 0,
      multiBuyDiscountPercent: 0,
      multiBuyDiscountAmount: 0,
      isFreeShipping: true,
      freeShippingThreshold: 1999,
      shippingCost: 0,
      grandTotal: 0
    };
  }
  return context;
};
