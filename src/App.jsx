import React, { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Categories from './components/Categories'
import Brands from './components/Brands'
import AboutUs from './components/AboutUs'
import Pesticides from './components/Pesticides'
import Insecticides from './components/Insecticides'
import Fertilizers from './components/Fertilizers'
import Seeds from './components/Seeds'
import Equipment from './components/Equipment'
import SmartEquipment from './components/SmartEquipment'
import Search from './components/Search'
import Cart from './components/Cart'
import Login from './components/Login'
import Register from './components/Register'
import Profile from './components/Profile'
import Orders from './components/Orders'
import AllProducts from './components/AllProducts'
import AdminDashboard from './components/AdminDashboard'
import { useCart } from './contexts/CartContext'
import { useAuth } from './contexts/AuthContext'

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const { user, login, logout, register, updateUser } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get current page name from URL
  const getCurrentPage = () => {
    const path = location.pathname.substring(1) || 'home';
    return path;
  };

  const handleNavigation = (page) => {
    // Clear search query when navigating to a new page
    if (page !== 'search') {
      setSearchQuery('');
    }
    navigate(`/${page}`);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  // Login handler
  const handleLogin = async (userData) => {
    const result = await login(userData.email, userData.password);
    if (result.success) {
      navigate('/');
    }
  };

  // Register handler
  const handleRegister = async (userData) => {
    const result = await register(userData);
    if (result.success) {
      navigate('/');
    }
  };

  // Logout handler
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Update user information
  const handleUpdateUser = (updatedUser) => {
    updateUser(updatedUser);
  };

  // Get total items in cart
  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  // Extract search query from URL on mount
  useEffect(() => {
    if (location.pathname === '/search') {
      const params = new URLSearchParams(location.search);
      const query = params.get('q') || '';
      setSearchQuery(query);
    }
  }, [location]);

  return (
    <div className="min-h-screen">
      <Navbar 
        onNavigate={handleNavigation} 
        currentPage={getCurrentPage()} 
        onSearch={handleSearch}
        searchQuery={searchQuery}
        cartItemsCount={getCartItemsCount()}
        user={user}
        onLogout={handleLogout}
      />

      <Routes>
        <Route path="/" element={
          <>
            <div className="container mx-auto p-4">
              <Home onNavigate={handleNavigation} />
            </div>
            <Categories onNavigate={handleNavigation} />
            <Brands />
          </>
        } />
        <Route path="/login" element={<Login onLogin={handleLogin} onNavigate={handleNavigation} />} />
        <Route path="/register" element={<Register onRegister={handleRegister} onNavigate={handleNavigation} />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/orders" element={<Orders user={user} onNavigate={handleNavigation} />} />
        <Route path="/admin" element={<AdminDashboard onNavigate={handleNavigation} />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/pesticides" element={<Pesticides onNavigate={handleNavigation} />} />
        <Route path="/insecticides" element={<Insecticides onNavigate={handleNavigation} />} />
        <Route path="/fertilizers" element={<Fertilizers onNavigate={handleNavigation} />} />
        <Route path="/seeds" element={<Seeds onNavigate={handleNavigation} />} />
        <Route path="/equipment" element={<Equipment onNavigate={handleNavigation} />} />
        <Route path="/smart-equipment" element={<SmartEquipment onNavigate={handleNavigation} />} />
        <Route path="/search" element={<Search searchQuery={searchQuery} onNavigate={handleNavigation} />} />
        <Route path="/cart" element={<Cart onNavigate={handleNavigation} />} />
        <Route path="/all-products" element={<AllProducts onNavigate={handleNavigation} />} />
        <Route path="*" element={
          <>
            <div className="container mx-auto p-4">
              <Home onNavigate={handleNavigation} />
            </div>
            <Categories onNavigate={handleNavigation} />
            <Brands />
          </>
        } />
      </Routes>
    </div>
  )
}

export default App
