import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'lankacraft_cart';

/**
 * CartProvider Component
 * Manages shopping cart items, quantities, subtotal calculations,
 * and automatic persistence to localStorage.
 */
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Automatically synchronize cart changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      console.error('Failed to persist cart to localStorage', err);
    }
  }, [cart]);

  /**
   * Add a product to the cart or increment quantity if already present
   * @param {Object} product - Product item object
   * @param {number} quantity - Number of units to add (default: 1)
   */
  const addToCart = (product, quantity = 1) => {
    const productId = product?._id || product?.id;
    if (!product || !productId) return;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === productId);

      if (existingIndex > -1) {
        // Product exists: update quantity
        return prevCart.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      // New product: append to list
      return [
        ...prevCart,
        {
          id: productId,
          _id: productId,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          artisanName: product.artisanName,
          brandName: product.brandName,
          countInStock: product.countInStock,
          quantity: Math.max(1, quantity),
        },
      ];
    });
  };

  /**
   * Remove a product completely from the cart by its ID
   * @param {string} productId
   */
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  /**
   * Update the specific quantity of a product in the cart
   * If quantity is 0 or less, the item is removed.
   * @param {string} productId
   * @param {number} newQuantity
   */
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  /**
   * Remove all items from the cart
   */
  const clearCart = () => {
    setCart([]);
  };

  // Total quantity count across all items
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Total amount in base currency (LKR)
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        cartItems: cart,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

/**
 * Hook to access shopping cart context
 */
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;
