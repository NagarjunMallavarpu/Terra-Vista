import React, { createContext, useState, useContext, useEffect } from 'react';
import { 
  loginUser, 
  registerUser, 
  logoutUser, 
  getCurrentUser, 
  updateUserProfile, 
  isAuthenticated as checkAuth 
} from '../services/authAPI';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Load user data on initial mount
  useEffect(() => {
    const loadUser = async () => {
      if (checkAuth()) {
        setIsLoading(true);
        try {
          const response = await getCurrentUser();
          if (response.success) {
            // Ensure user has an image, if not use avatar
            const userWithImage = {
              ...response.user,
              image: response.user.image || `https://ui-avatars.com/api/?name=${response.user.name}&background=0D8ABC&color=fff`
            };
            setUser(userWithImage);
            setIsAuthenticated(true);
          }
        } catch (error) {
          console.error("Failed to load user:", error);
        } finally {
          setIsLoading(false);
        }
      } else {
        setIsLoading(false);
      }
    };
    
    loadUser();
  }, []);
  
  // Login handler
  const login = async (email, password) => {
    setError(null);
    setIsLoading(true);
    
    try {
      const response = await loginUser(email, password);
      if (response.success) {
        setUser(response.user);
        setIsAuthenticated(true);
        return { success: true };
      } else {
        setError(response.message);
        return { success: false, message: response.message };
      }
    } catch (err) {
      const message = err.message || "Failed to login";
      setError(message);
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  };
  
  // Logout handler
  const logout = () => {
    setError(null);
    logoutUser();
    setUser(null);
    setIsAuthenticated(false);
    return { success: true };
  };
  
  // Register handler
  const register = async (userData) => {
    setError(null);
    setIsLoading(true);
    
    try {
      // Validate input data at the context level too
      if (!userData.name || !userData.email || !userData.password) {
        setError('Please provide all required fields');
        return { success: false, message: 'Please provide all required fields' };
      }
      
      // Log the registration attempt (excluding sensitive info)
      console.log('Auth context: Attempting registration for:', userData.email);
      
      const response = await registerUser(userData);
      
      // Handle successful registration
      if (response.success && response.user) {
        // Format the user object to include a default image if none is provided
        const userWithDefaults = {
          ...response.user,
          image: response.user.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(response.user.name)}&background=0D8ABC&color=fff`
        };
        
        setUser(userWithDefaults);
        setIsAuthenticated(true);
        return { success: true };
      } else {
        // Handle API level errors
        const errorMsg = response.message || 'Registration failed. Please try again.';
        setError(errorMsg);
        return { success: false, message: errorMsg };
      }
    } catch (err) {
      // Handle unexpected errors
      console.error('Unexpected error during registration:', err);
      const message = err.message || "Failed to register";
      setError(message);
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  };
  
  // Update user handler
  const updateUser = async (updatedData) => {
    setError(null);
    setIsLoading(true);
    
    try {
      const response = await updateUserProfile(updatedData);
      if (response.success) {
        // Ensure user has an image, if not use avatar
        const userWithImage = {
          ...response.user,
          image: response.user.image || `https://ui-avatars.com/api/?name=${response.user.name}&background=0D8ABC&color=fff`
        };
        setUser(userWithImage);
        return { success: true };
      } else {
        setError(response.message);
        return { success: false, message: response.message };
      }
    } catch (err) {
      const message = err.message || "Failed to update user";
      setError(message);
      return { success: false, message };
    } finally {
      setIsLoading(false);
    }
  };
  
  const value = {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
    register,
    updateUser
  };
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext; 