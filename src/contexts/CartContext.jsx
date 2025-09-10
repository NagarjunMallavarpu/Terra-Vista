import React, { createContext, useState, useContext, useEffect, useCallback, useMemo, useRef } from 'react';
import { useAuth } from './AuthContext';
import { getCart, addItemToCart, updateCartItem, removeCartItem, clearCart } from '../services/cartAPI';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  // Add throttling refs to prevent excessive fetching
  const lastFetchTimeRef = useRef(0);
  const isFetchingRef = useRef(false);
  
  // Add localStorage helpers for cart persistence
  const getLocalCart = useCallback(() => {
    try {
      const localCart = localStorage.getItem('local_cart');
      return localCart ? JSON.parse(localCart) : { items: [], totalItems: 0, totalPrice: 0 };
    } catch (err) {
      console.error('Failed to get local cart:', err);
      return { items: [], totalItems: 0, totalPrice: 0 };
    }
  }, []);

  const saveLocalCart = useCallback((cartData) => {
    try {
      localStorage.setItem('local_cart', JSON.stringify({
        items: cartData.items || [],
        totalItems: cartData.totalItems || 0,
        totalPrice: cartData.totalPrice || 0
      }));
    } catch (err) {
      console.error('Failed to save local cart:', err);
    }
  }, []);

  // Initialize state with local storage data
  const initialCart = getLocalCart();
  const [cart, setCart] = useState({
    items: initialCart.items || [],
    isLoading: false,
    error: null,
    totalItems: initialCart.totalItems || 0,
    totalPrice: initialCart.totalPrice || 0,
    lastUpdated: Date.now()
  });
  
  const { isAuthenticated, user } = useAuth();
  
  // Calculate cart totals without updating state directly
  const calculateTotals = useCallback((items) => {
    try {
      const itemCount = items.reduce((total, item) => total + (parseInt(item.quantity) || 0), 0);
      const price = items.reduce((total, item) => {
        const itemPrice = parseFloat(item.price) || 0;
        const quantity = parseInt(item.quantity) || 0;
        return total + (itemPrice * quantity);
      }, 0);
      
      return { totalItems: itemCount, totalPrice: price };
    } catch (err) {
      console.error('Error calculating totals:', err);
      return { totalItems: 0, totalPrice: 0 };
    }
  }, []);
  
  // Update the updateCartState function to sync with localStorage
  const updateCartState = useCallback((newCartData, minLoadingTime = 0) => {
    const startTime = Date.now();
    
    // If we're setting loading state to true, just do it immediately
    if (newCartData.isLoading === true) {
      setCart(prevCart => ({
        ...prevCart,
        ...newCartData,
        lastUpdated: Date.now()
      }));
      return;
    }
    
    // For state updates that finish loading, ensure minimum loading time
    // to prevent flickering
    const updateWithDelay = () => {
      const elapsed = Date.now() - startTime;
      
      if (elapsed < minLoadingTime) {
        setTimeout(() => {
          setCart(prevCart => {
            const updatedCart = {
              ...prevCart,
              ...newCartData,
              lastUpdated: Date.now()
            };
            
            // Save to localStorage if we have items data
            if (newCartData.items !== undefined) {
              saveLocalCart(updatedCart);
            }
            
            return updatedCart;
          });
        }, minLoadingTime - elapsed);
      } else {
        setCart(prevCart => {
          const updatedCart = {
            ...prevCart,
            ...newCartData,
            lastUpdated: Date.now()
          };
          
          // Save to localStorage if we have items data
          if (newCartData.items !== undefined) {
            saveLocalCart(updatedCart);
          }
          
          return updatedCart;
        });
      }
    };
    
    updateWithDelay();
  }, [saveLocalCart]);
  
  // Remove item from cart with local-first approach
  const removeFromCart = useCallback(async (productId) => {
    if (!isAuthenticated) return { success: false, message: 'Please log in to remove items' };
    
    // Minimal loading state
    updateCartState({ isLoading: true }, 0);
    
    try {
      // Get current items
      const currentItems = [...(cart.items || [])];
      
      // Remove the item locally
      const updatedItems = currentItems.filter(item => 
        (item.productId !== productId && item._id !== productId)
      );
      
      // Calculate new totals
      const totals = calculateTotals(updatedItems);
      
      // Update local state immediately
      updateCartState({
        items: updatedItems,
        ...totals,
        isLoading: false
      }, 100);
      
      // Sync with server in the background
      setTimeout(async () => {
        try {
          await removeCartItem(productId);
          console.log('Item removal synced with server');
        } catch (err) {
          console.error('Error syncing item removal with server:', err);
        }
      }, 0);
      
      return { success: true, message: 'Item removed from cart' };
    } catch (err) {
      console.error('Error in removeFromCart:', err);
      updateCartState({ isLoading: false }, 0);
      return { success: false, message: 'Failed to remove item' };
    }
  }, [isAuthenticated, cart.items, calculateTotals, updateCartState]);
  
  // Update item quantity with local-first approach
  const updateQuantity = useCallback(async (productId, quantity) => {
    if (!isAuthenticated) return { success: false, message: 'Please log in to update cart' };
    
    if (quantity <= 0) {
      return removeFromCart(productId);
    }
    
    // Minimal loading state
    updateCartState({ isLoading: true }, 0);
    
    try {
      // Get current items from state
      const currentItems = [...(cart.items || [])];
      
      // Find the item
      const itemIndex = currentItems.findIndex(item => 
        (item.productId === productId || item._id === productId)
      );
      
      if (itemIndex === -1) {
        updateCartState({ isLoading: false }, 0);
        return { success: false, message: 'Item not found in cart' };
      }
      
      // Update the quantity locally
      const updatedItems = [...currentItems];
      updatedItems[itemIndex] = {
        ...updatedItems[itemIndex],
        quantity: quantity
      };
      
      // Calculate new totals
      const totals = calculateTotals(updatedItems);
      
      // Update local state immediately
      updateCartState({
        items: updatedItems,
        ...totals,
        isLoading: false
      }, 100);
      
      // Sync with server in the background
      setTimeout(async () => {
        try {
          const itemToUpdate = currentItems[itemIndex];
          await updateCartItem(productId, quantity, itemToUpdate);
          console.log('Quantity update synced with server');
        } catch (err) {
          console.error('Error syncing quantity update with server:', err);
        }
      }, 0);
      
      return { success: true, message: 'Quantity updated' };
    } catch (err) {
      console.error('Error in updateQuantity:', err);
      updateCartState({ isLoading: false }, 0);
      return { success: false, message: 'Failed to update quantity' };
    }
  }, [isAuthenticated, cart.items, calculateTotals, updateCartState, removeFromCart]);
  
  // Modify the addToCart function to use optimistic updates
  const addToCart = useCallback(async (product) => {
    if (!isAuthenticated) {
      return { success: false, message: 'Please log in to add items to cart' };
    }
    
    // Show minimal loading state
    updateCartState({ isLoading: true }, 0);
    
    try {
      // Make sure we have an ID field
      let productId = product._id || product.id;
      if (!productId) {
        console.error('Product has no ID:', product);
        updateCartState({ isLoading: false }, 0);
        return { success: false, message: 'Product ID is required' };
      }
      
      const productToAdd = {
        _id: productId,
        productId: productId,
        name: product.name,
        price: parseFloat(product.price) || 0,
        image: product.image || '',
        quantity: 1,
        category: product.category || '',
        type: product.type || ''
      };

      // Get current items from state
      const currentItems = [...(cart.items || [])];
      
      // Check if product already exists in cart
      const existingItemIndex = currentItems.findIndex(item => 
        (item.productId === productId || item._id === productId)
      );
      
      let updatedItems;
      
      if (existingItemIndex >= 0) {
        // Update quantity if item exists
        updatedItems = [...currentItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: (parseInt(updatedItems[existingItemIndex].quantity) || 0) + 1
        };
      } else {
        // Add new item if not in cart
        updatedItems = [
          ...currentItems,
          {
            ...productToAdd,
            quantity: 1
          }
        ];
      }
      
      // Calculate new totals
      const totals = calculateTotals(updatedItems);
      
      // Update local state immediately (optimistic update)
      updateCartState({
        items: updatedItems,
        ...totals,
        isLoading: false
      }, 100);
      
      // Try to sync with server (but don't block UI)
      setTimeout(async () => {
        try {
          console.log('Syncing with server:', productToAdd);
          await addItemToCart(productToAdd);
          console.log('Server sync complete');
        } catch (err) {
          console.error('Error syncing with server (background):', err);
          // Don't revert the local changes - keep them
        }
      }, 0);
      
      return { 
        success: true, 
        message: `${product.name} added to cart`,
        ...totals
      };
    } catch (err) {
      console.error('General error in addToCart:', err);
      updateCartState({ isLoading: false, error: 'Failed to add to cart' }, 0);
      return { success: false, message: 'Failed to add item to cart' };
    }
  }, [isAuthenticated, calculateTotals, updateCartState, cart.items]);
  
  // Modify fetchCart to prioritize local data and handle auth errors better
  const fetchCart = useCallback(async () => {
    // Add throttling logic
    const now = Date.now();
    const timeSinceLastFetch = now - lastFetchTimeRef.current;
    const MIN_FETCH_INTERVAL = 2000; // Minimum 2 seconds between fetches
    
    if (isFetchingRef.current) {
      console.log('Fetch skipped: Already fetching');
      return;
    }
    
    if (timeSinceLastFetch < MIN_FETCH_INTERVAL) {
      console.log(`Fetch throttled: Last fetch was ${timeSinceLastFetch}ms ago`);
      return;
    }
    
    if (!isAuthenticated) {
      const emptyCart = { items: [], totalItems: 0, totalPrice: 0 };
      saveLocalCart(emptyCart);
      updateCartState({
        ...emptyCart,
        error: null,
        isLoading: false
      });
      return;
    }
    
    if (cart.isLoading) return;
    
    // Set fetching flags
    isFetchingRef.current = true;
    lastFetchTimeRef.current = now;
    
    // Start with minimal loading indicator
    updateCartState({ isLoading: true }, 0);
    
    try {
      // Check if we have a valid auth token
      const token = localStorage.getItem('auth_token');
      if (!token) {
        updateCartState({
          isLoading: false, 
          error: 'Please log in to view your cart'
        }, 0);
        isFetchingRef.current = false;
        return;
      }
      
      // Try to get cart from server
      const response = await getCart();
      console.log('Fetch cart response:', response);
      
      // Only use server data if it actually has items
      if (response && response.items && response.items.length > 0) {
        const items = response.items.map(item => ({
          ...item,
          price: parseFloat(item.price) || 0,
          quantity: parseInt(item.quantity) || 0
        }));
        const totals = calculateTotals(items);
        
        // Update with server data
        updateCartState({
          items,
          ...totals,
          isLoading: false,
          error: null
        }, 100);
      } else {
        console.log('Server returned empty cart, keeping local items');
        // Keep existing local items - don't overwrite with empty server data
        updateCartState({
          isLoading: false,
          error: null
        }, 100);
      }
    } catch (err) {
      console.error('Cart fetch error:', err);
      
      // Handle authentication errors specifically
      if (err.message?.includes('Session expired') || 
          err.message?.includes('authentication') ||
          err.message?.includes('No authentication token found')) {
        updateCartState({
          isLoading: false,
          error: 'Authentication issue. Please log in again.',
          items: [],
          totalItems: 0,
          totalPrice: 0
        }, 0);
      } else {
        // For other errors, just clear loading state but keep current items
        updateCartState({
          isLoading: false,
          error: null  // Don't show error to user, just keep local data
        }, 100);
      }
    } finally {
      // Reset fetching flag
      isFetchingRef.current = false;
    }
  }, [isAuthenticated, cart.isLoading, calculateTotals, updateCartState, saveLocalCart]);
  
  // Clear entire cart with local-first approach
  const emptyCart = useCallback(async () => {
    if (!isAuthenticated) return { success: false, message: 'Please log in to clear cart' };
    
    // Minimal loading state
    updateCartState({ isLoading: true }, 0);
    
    try {
      // Clear cart locally immediately
      updateCartState({
        items: [],
        totalItems: 0,
        totalPrice: 0,
        isLoading: false
      }, 100);
      
      // Sync with server in the background
      setTimeout(async () => {
        try {
          await clearCart();
          console.log('Cart clearing synced with server');
        } catch (err) {
          console.error('Error syncing cart clearing with server:', err);
        }
      }, 0);
      
      return { success: true, message: 'Cart cleared successfully' };
    } catch (err) {
      console.error('Error in emptyCart:', err);
      updateCartState({ isLoading: false }, 0);
      return { success: false, message: 'Failed to clear cart' };
    }
  }, [isAuthenticated, updateCartState]);

  // Fetch cart when authentication changes
  useEffect(() => {
    let isMounted = true;
    
    const initializeCart = async () => {
      if (!isMounted) return;
      
      if (isAuthenticated && user) {
        // Only fetch if we haven't fetched recently
        const now = Date.now();
        const timeSinceLastFetch = now - lastFetchTimeRef.current;
        if (timeSinceLastFetch > 2000) { // Only if more than 2 seconds have passed
          await fetchCart();
        } else {
          console.log('Auth change fetch skipped: Too soon since last fetch');
        }
      } else {
        // When not authenticated, reset cart state but preserve localStorage
        updateCartState({
          items: [],
          totalItems: 0,
          totalPrice: 0,
          error: null
        });
      }
    };

    // Add a small delay to ensure auth state is fully updated
    const timeoutId = setTimeout(() => {
      initializeCart();
    }, 100);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [isAuthenticated, user, fetchCart, updateCartState, lastFetchTimeRef]);
  
  // Memoize context value to prevent unnecessary re-renders of consumers
  const contextValue = useMemo(() => ({
    cartItems: cart.items,
    isLoading: cart.isLoading,
    error: cart.error,
    totalItems: cart.totalItems,
    totalPrice: cart.totalPrice,
    addToCart,
    updateQuantity,
    removeFromCart,
    emptyCart,
    refreshCart: fetchCart
  }), [
    cart.items,
    cart.isLoading,
    cart.error,
    cart.totalItems, 
    cart.totalPrice,
    addToCart,
    updateQuantity,
    removeFromCart,
    emptyCart,
    fetchCart
  ]);
  
  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext; 