import axios from 'axios';

// Using direct URL instead of process.env to avoid build issues
const API_URL = 'http://localhost:5000/api';
const AUTH_TOKEN_KEY = 'auth_token';

// Get stored auth token
export const getAuthToken = () => {
  return localStorage.getItem(AUTH_TOKEN_KEY);
};

// Set auth token in storage
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
};

// Login user
export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/users/login`, {
      email,
      password
    });
    
    const { token, ...userData } = response.data;
    setAuthToken(token);
    return { success: true, user: userData };
  } catch (error) {
    console.error('Login error:', error);
    const message = error.response?.data?.error || 'Login failed. Please try again.';
    return { success: false, message };
  }
};

// Register user
export const registerUser = async (userData) => {
  try {
    // Validate required fields before sending request
    if (!userData.name || !userData.email || !userData.password) {
      return { 
        success: false, 
        message: 'Please provide name, email, and password'
      };
    }
    
    // Log request for debugging (excluding password)
    console.log('Sending registration request with data:', {
      ...userData,
      password: '[FILTERED]'
    });
    
    const response = await axios.post(`${API_URL}/users/register`, userData);
    
    // Ensure we received a token
    if (!response.data || !response.data.token) {
      console.error('No token received in registration response');
      return { 
        success: false, 
        message: 'Invalid response from server. No authentication token received.'
      };
    }
    
    const { token, ...user } = response.data;
    setAuthToken(token);
    
    // Log success
    console.log('Registration successful, token saved');
    return { success: true, user };
  } catch (error) {
    console.error('Registration error details:', error);
    
    // Better error message extraction from response
    let errorMessage = 'Registration failed. Please try again.';
    
    if (error.response) {
      // The server responded with a status code outside the 2xx range
      console.error('Server responded with error:', {
        status: error.response.status,
        data: error.response.data
      });
      
      // Extract error message from different possible formats
      if (error.response.data) {
        if (error.response.data.error) {
          errorMessage = error.response.data.error;
        } else if (error.response.data.message) {
          errorMessage = error.response.data.message;
        } else if (typeof error.response.data === 'string') {
          errorMessage = error.response.data;
        }
      }
      
      // Handle specific status codes
      if (error.response.status === 400) {
        // Could be validation error or user already exists
        if (errorMessage.includes('already exists')) {
          errorMessage = 'This email is already registered. Please use a different email or try logging in.';
        }
      } else if (error.response.status === 500) {
        errorMessage = 'Server error. Please try again later.';
      }
    } else if (error.request) {
      // The request was made but no response was received
      console.error('No response received from server');
      errorMessage = 'No response from server. Please check your internet connection and try again.';
    } else {
      // Something happened in setting up the request that triggered an Error
      console.error('Error setting up request:', error.message);
    }
    
    return { success: false, message: errorMessage };
  }
};

// Logout user
export const logoutUser = () => {
  setAuthToken(null);
  return { success: true };
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!getAuthToken();
};

// Get current user
export const getCurrentUser = async () => {
  try {
    const token = getAuthToken();
    if (!token) {
      return { success: false, message: 'Not authenticated' };
    }
    
    const response = await axios.get(`${API_URL}/users/profile`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    
    return { success: true, user: response.data };
  } catch (error) {
    console.error('Get current user error:', error);
    if (error.response?.status === 401) {
      setAuthToken(null); // Clear token if expired
    }
    return { success: false, message: 'Session expired. Please login again.' };
  }
};

// Update user profile
export const updateUserProfile = async (userData) => {
  try {
    const token = getAuthToken();
    if (!token) {
      return { success: false, message: 'Not authenticated' };
    }
    
    const response = await axios.put(`${API_URL}/users/profile`, userData, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    
    return { success: true, user: response.data };
  } catch (error) {
    console.error('Update profile error:', error);
    const message = error.response?.data?.error || 'Failed to update profile. Please try again.';
    return { success: false, message };
  }
}; 