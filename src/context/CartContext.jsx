import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('hamptons_cart');
    return saved ? JSON.parse(saved) : [
      // Default pre-populated items for demo feel
      {
        product: {
          id: "rewind-rhythm-pink",
          title: "Rewind Rhythm Cotton Regular Fit Pink Striped Embroidered Shirt",
          price: 1610,
          mrp: 1999,
          images: ["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop"]
        },
        size: "L",
        quantity: 1
      }
    ];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('hamptons_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, size = "L", quantity = 1) => {
    setCartItems(prevItems => {
      const existingIndex = prevItems.findIndex(
        item => item.product.id === product.id && item.size === size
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
      prevItems.filter(item => !(item.product.id === productId && item.size === size))
    );
  };

  const updateQuantity = (productId, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.product.id === productId && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Calculations
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  // Promotional Multi-Buy Discount Rules:
  // Buy 2 items -> 15% extra off
  // Buy 3+ items -> 25% extra off
  let multiBuyDiscountPercent = 0;
  if (totalItemsCount >= 3) {
    multiBuyDiscountPercent = 25;
  } else if (totalItemsCount === 2) {
    multiBuyDiscountPercent = 15;
  }

  const multiBuyDiscountAmount = Math.round((subtotal * multiBuyDiscountPercent) / 100);
  const freeShippingThreshold = 1999;
  const isFreeShipping = subtotal >= freeShippingThreshold;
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

export const useCart = () => useContext(CartContext);
