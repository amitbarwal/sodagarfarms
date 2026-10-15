"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const savedCart = localStorage.getItem("sodagar_cart");
        if (savedCart) {
          return JSON.parse(savedCart);
        }
      } catch (e) {
        console.warn("Unable to read cart from localStorage:", e);
      }
    }
    return [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Save to localStorage whenever cart updates
  useEffect(() => {
    try {
      localStorage.setItem("sodagar_cart", JSON.stringify(cart));
    } catch (e) {
      console.warn("Unable to save cart to localStorage:", e);
    }
  }, [cart]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const addToCart = (product, selectedVariant, quantity = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.productId === (product._id || product.id) && item.variantWeight === selectedVariant.weight
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [
        ...prevCart,
        {
          productId: product._id || product.id,
          name: product.name,
          image: product.image,
          floralSource: product.floralSource,
          variantWeight: selectedVariant.weight,
          price: selectedVariant.price,
          originalPrice: selectedVariant.originalPrice,
          quantity,
        },
      ];
    });

    showToast(`Added ${quantity}x ${product.name} (${selectedVariant.weight}) to your jar! 🍯`);
  };

  const updateQuantity = (productId, variantWeight, delta) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.productId === productId && item.variantWeight === variantWeight) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (productId, variantWeight) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.productId === productId && item.variantWeight === variantWeight))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
        toastMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
