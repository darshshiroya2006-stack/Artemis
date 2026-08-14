import React, { createContext, useContext, useState, useEffect } from 'react';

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
            images: ["/media/1d3be6efee0148bd8b21c035238c9a6b.mp4"]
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

  useEffect(() => {
    try {
      localStorage.setItem('artemis_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  const addToCart = (product, size = "L", quantity = 1) => {
    if (!product) return;
    setCartItems(prevItems => {
      const existingIndex = prevItems.findIndex(
        item => item.product?.id === product.id && item.size === size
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
  };

  const removeFromCart = (productId, size) => {
    setCartItems(prevItems =>
      prevItems.filter(item => !(item.product?.id === productId && item.size === size))
    );
  };

  const updateQuantity = (productId, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.product?.id === productId && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    try {
      localStorage.removeItem('artemis_cart');
      localStorage.removeItem('hamptons_cart');
    } catch (e) {
      console.error(e);
    }
  };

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
    <CartContext.Provider value={{
      cartItems,
      isCartOpen,
      setIsCartOpen,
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
      grandTotal
    }}>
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
