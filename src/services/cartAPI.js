import axios from 'axios';

// Using direct URL instead of process.env to avoid build issues
const API_URL = 'http://localhost:5000/api';

// Helper to get auth token
const getAuthHeader = () => {
  const token = localStorage.getItem('auth_token');
  if (!token) {
    throw new Error('No authentication token found');
  }
  return { Authorization: `Bearer ${token}` };
};

// Validate response data
const validateResponse = (response) => {
  if (!response || !response.data) {
    throw new Error('Invalid response from server');
  }
  return response.data;
};

// Get cart items for current user
export const getCart = async () => {
  try {
    const headers = getAuthHeader();
    const response = await axios.get(`${API_URL}/cart`, { headers });
    return validateResponse(response);
  } catch (error) {
    console.error('Error fetching cart:', error);
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      throw new Error('Session expired. Please login again.');
    }
    throw new Error(error.response?.data?.message || 'Failed to fetch cart');
  }
};

// Add item to cart
export const addItemToCart = async (product) => {
  try {
    if (!product) {
      throw new Error('No product provided');
    }

    // Allow either _id or productId to be used
    const productId = product._id || product.productId;
    if (!productId) {
      throw new Error('Product ID is required');
    }

    const headers = getAuthHeader();
    const productData = {
      productId: productId,
      quantity: product.quantity || 1,
      name: product.name,
      price: product.price,
      image: product.image
    };

    console.log('Sending product data:', productData); // Debug log
    
    try {
      const response = await axios.post(
        `${API_URL}/cart/add`,
        productData,
        { headers }
      );
      
      // If successful, immediately fetch the updated cart
      if (response.status >= 200 && response.status < 300) {
        try {
          const updatedCart = await axios.get(`${API_URL}/cart`, { headers });
          return validateResponse(updatedCart);
        } catch (fetchError) {
          console.error('Error fetching updated cart after add:', fetchError);
          // Still return original response if refetch fails
          return validateResponse(response);
        }
      } else {
        return validateResponse(response);
      }
    } catch (axiosError) {
      console.error('Axios error during add to cart:', axiosError);
      throw axiosError;
    }
  } catch (error) {
    console.error('Error adding item to cart:', error);
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      throw new Error('Session expired. Please login again.');
    }
    throw new Error(error.response?.data?.message || 'Failed to add item to cart');
  }
};

// Update cart item quantity
export const updateCartItem = async (productId, quantity, productDetails = null) => {
  try {
    if (!productId) {
      throw new Error('No product ID provided');
    }
    if (quantity < 1) {
      throw new Error('Invalid quantity');
    }

    const headers = getAuthHeader();
    const updateData = productDetails ? {
      productId,
      quantity,
      name: productDetails.name || '',
      price: parseFloat(productDetails.price) || 0,
      image: productDetails.image || '',
      category: productDetails.category || '',
      type: productDetails.type || ''
    } : { productId, quantity };

    console.log('Sending update data:', updateData); // Debug log
    const response = await axios.put(
      `${API_URL}/cart/update`,
      updateData,
      { headers }
    );
    return validateResponse(response);
  } catch (error) {
    console.error('Error updating cart item:', error);
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      throw new Error('Session expired. Please login again.');
    }
    throw new Error(error.response?.data?.message || 'Failed to update cart item');
  }
};

// Remove item from cart
export const removeCartItem = async (productId) => {
  try {
    if (!productId) {
      throw new Error('No product ID provided');
    }

    const headers = getAuthHeader();
    console.log('Removing product:', productId); // Debug log
    const response = await axios.delete(
      `${API_URL}/cart/remove/${productId}`,
      { headers }
    );
    return validateResponse(response);
  } catch (error) {
    console.error('Error removing item from cart:', error);
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      throw new Error('Session expired. Please login again.');
    }
    throw new Error(error.response?.data?.message || 'Failed to remove item from cart');
  }
};

// Clear entire cart
export const clearCart = async () => {
  try {
    const headers = getAuthHeader();
    const response = await axios.delete(
      `${API_URL}/cart/clear`,
      { headers }
    );
    return validateResponse(response);
  } catch (error) {
    console.error('Error clearing cart:', error);
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      throw new Error('Session expired. Please login again.');
    }
    throw new Error(error.response?.data?.message || 'Failed to clear cart');
  }
};

export default {
  getCart,
  addItemToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
}; 