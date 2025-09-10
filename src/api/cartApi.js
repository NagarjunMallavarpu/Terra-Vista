// Cart API helper functions
// Note: This is a mock implementation that uses localStorage
// In a real app, these would call actual API endpoints

// Helper to get cart from localStorage
const getCartFromStorage = () => {
  try {
    const cartData = localStorage.getItem('cart');
    return cartData ? JSON.parse(cartData) : { items: [], totalItems: 0, totalPrice: 0 };
  } catch (error) {
    console.error('Error getting cart from storage:', error);
    return { items: [], totalItems: 0, totalPrice: 0 };
  }
};

// Helper to save cart to localStorage
const saveCartToStorage = (cart) => {
  try {
    localStorage.setItem('cart', JSON.stringify(cart));
  } catch (error) {
    console.error('Error saving cart to storage:', error);
  }
};

// Calculate totals for cart
const calculateTotals = (items) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return { totalItems, totalPrice };
};

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fetch cart data
 * @param {string} userId - User ID (optional, for authenticated users)
 * @returns {Promise} - Promise resolving to cart data
 */
export const fetchCart = async (userId = null) => {
  try {
    // Simulate API call delay
    await delay(500);
    
    // In a real app, we would fetch from an API using the userId
    // For now, we'll use localStorage
    const cart = getCartFromStorage();
    return { 
      success: true, 
      data: cart 
    };
  } catch (error) {
    console.error('Error fetching cart:', error);
    return { 
      success: false, 
      error: 'Failed to fetch cart data'
    };
  }
};

/**
 * Add item to cart
 * @param {Object} product - Product to add to cart
 * @param {number} quantity - Quantity to add
 * @returns {Promise} - Promise resolving to updated cart
 */
export const addToCart = async (product, quantity = 1) => {
  try {
    // Simulate API call delay
    await delay(300);
    
    const cart = getCartFromStorage();
    const { items } = cart;
    
    // Check if item already exists in cart
    const existingItemIndex = items.findIndex(item => item.id === product.id);
    
    if (existingItemIndex >= 0) {
      // Update quantity if item exists
      items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      items.push({
        ...product,
        quantity
      });
    }
    
    // Calculate new totals
    const { totalItems, totalPrice } = calculateTotals(items);
    const updatedCart = { items, totalItems, totalPrice };
    
    // Save to storage
    saveCartToStorage(updatedCart);
    
    return {
      success: true,
      data: updatedCart
    };
  } catch (error) {
    console.error('Error adding to cart:', error);
    return {
      success: false,
      error: 'Failed to add item to cart'
    };
  }
};

/**
 * Update item quantity in cart
 * @param {string|number} productId - ID of product to update
 * @param {number} quantity - New quantity
 * @returns {Promise} - Promise resolving to updated cart
 */
export const updateQuantity = async (productId, quantity) => {
  try {
    // Simulate API call delay
    await delay(300);
    
    if (quantity < 1) {
      return {
        success: false,
        error: 'Quantity must be at least 1'
      };
    }
    
    const cart = getCartFromStorage();
    const { items } = cart;
    
    // Find the item
    const itemIndex = items.findIndex(item => item.id === productId);
    
    if (itemIndex === -1) {
      return {
        success: false,
        error: 'Item not found in cart'
      };
    }
    
    // Update quantity
    items[itemIndex].quantity = quantity;
    
    // Calculate new totals
    const { totalItems, totalPrice } = calculateTotals(items);
    const updatedCart = { items, totalItems, totalPrice };
    
    // Save to storage
    saveCartToStorage(updatedCart);
    
    return {
      success: true,
      data: updatedCart
    };
  } catch (error) {
    console.error('Error updating cart quantity:', error);
    return {
      success: false,
      error: 'Failed to update item quantity'
    };
  }
};

/**
 * Remove item from cart
 * @param {string|number} productId - ID of product to remove
 * @returns {Promise} - Promise resolving to updated cart
 */
export const removeFromCart = async (productId) => {
  try {
    // Simulate API call delay
    await delay(300);
    
    const cart = getCartFromStorage();
    let { items } = cart;
    
    // Filter out the item to remove
    items = items.filter(item => item.id !== productId);
    
    // Calculate new totals
    const { totalItems, totalPrice } = calculateTotals(items);
    const updatedCart = { items, totalItems, totalPrice };
    
    // Save to storage
    saveCartToStorage(updatedCart);
    
    return {
      success: true,
      data: updatedCart
    };
  } catch (error) {
    console.error('Error removing item from cart:', error);
    return {
      success: false,
      error: 'Failed to remove item from cart'
    };
  }
};

/**
 * Empty/clear the cart
 * @returns {Promise} - Promise resolving to empty cart
 */
export const emptyCart = async () => {
  try {
    // Simulate API call delay
    await delay(300);
    
    const emptyCart = { items: [], totalItems: 0, totalPrice: 0 };
    
    // Save to storage
    saveCartToStorage(emptyCart);
    
    return {
      success: true,
      data: emptyCart
    };
  } catch (error) {
    console.error('Error emptying cart:', error);
    return {
      success: false,
      error: 'Failed to empty cart'
    };
  }
}; 