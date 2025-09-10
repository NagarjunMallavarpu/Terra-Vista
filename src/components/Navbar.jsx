import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar({ onSearch, searchQuery, cartItemsCount = 0, user, onLogout }) {
  const [pesticidesDropdown, setPesticidesDropdown] = useState(false);
  const [seedsDropdown, setSeedsDropdown] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState(searchQuery || '');
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get current page from URL path
  const currentPage = location.pathname.substring(1) || 'home';
  
  // Update local search term when the searchQuery prop changes
  useEffect(() => {
    setSearchTerm(searchQuery || '');
  }, [searchQuery]);
  
  const togglePesticidesDropdown = () => {
    setPesticidesDropdown(!pesticidesDropdown);
  };

  const toggleSeedsDropdown = () => {
    setSeedsDropdown(!seedsDropdown);
  };

  const toggleUserDropdown = () => {
    setUserDropdown(!userDropdown);
  };

  const handleLogoutClick = (e) => {
    e.preventDefault();
    onLogout();
    setUserDropdown(false);
  };
  
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };
  
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  return (
    <nav className="bg-gradient-to-r from-red-700 to-red-900 text-white py-3 shadow-lg">
      <div className="max-w-full px-6 flex items-center justify-between">
        {/* Logo and Brand Name */}
        <Link to="/" className="flex items-center cursor-pointer transform transition-transform duration-300 hover:scale-105">
          <img src="/images/logo.jpg" alt="Terra Vista Market Logo" className="h-12 w-12 rounded-full border-2 border-yellow-400 animate-pulse" />
          <div className="ml-2">
            <h1 className="text-2xl font-bold leading-none text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">Terra Vista</h1>
            <h2 className="text-xl leading-none text-green-300">Market</h2>
          </div>
        </Link>
        
        {/* Navigation Links */}
        <div className="flex items-center space-x-6 text-sm font-medium">
          <Link 
            to="/"
            className={`hover:underline hover:text-yellow-300 transition-colors duration-300 ${currentPage === 'home' ? 'font-bold underline text-yellow-300' : ''}`}
          >
            HOME
          </Link>
          <Link 
            to="/all-products"
            className={`hover:underline hover:text-yellow-300 transition-colors duration-300 ${currentPage === 'all-products' ? 'font-bold underline text-yellow-300' : ''}`}
          >
            ALL PRODUCTS
          </Link>
          <Link 
            to="/about"
            className={`hover:underline hover:text-yellow-300 transition-colors duration-300 ${currentPage === 'about' ? 'font-bold underline text-yellow-300' : ''}`}
          >
            ABOUT US
          </Link>
          
          {/* Pesticides - converted from dropdown to simple link */}
          <Link 
            to="/pesticides"
            className={`hover:underline hover:text-yellow-300 transition-colors duration-300 ${currentPage === 'pesticides' ? 'font-bold underline text-yellow-300' : ''}`}
          >
            PESTICIDES
          </Link>
          
          <Link 
            to="/fertilizers"
            className={`hover:underline hover:text-yellow-300 transition-colors duration-300 ${currentPage === 'fertilizers' ? 'font-bold underline text-yellow-300' : ''}`}
          >
            FERTILIZERS
          </Link>
          
          {/* Seeds - converted from dropdown to simple link */}
          <Link 
            to="/seeds"
            className={`hover:underline hover:text-yellow-300 transition-colors duration-300 ${currentPage === 'seeds' ? 'font-bold underline text-yellow-300' : ''}`}
          >
            SEEDS
          </Link>
          
          <Link 
            to="/equipment"
            className={`hover:underline hover:text-yellow-300 transition-colors duration-300 ${currentPage === 'equipment' ? 'font-bold underline text-yellow-300' : ''}`}
          >
            EQUIPMENTS
          </Link>
          <Link 
            to="/smart-equipment"
            className={`hover:underline hover:text-yellow-300 transition-colors duration-300 ${currentPage === 'smart-equipment' ? 'font-bold underline text-yellow-300' : ''}`}
          >
            SMART EQUIPMENTS
          </Link>
        </div>
        
        {/* Search and Auth Links */}
        <div className="flex items-center space-x-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={handleSearchChange}
              className="bg-white text-gray-800 rounded-full py-1 px-4 text-sm w-40 focus:outline-none focus:w-56 transition-all"
            />
            <button 
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>

          {/* Cart Link */}
          <Link to="/cart" className="relative p-1 rounded-full hover:bg-red-800 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow-500 text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </Link>

          {/* User Authentication Links */}
          {user ? (
            <div className="relative">
              <button
                onClick={toggleUserDropdown}
                className="flex items-center space-x-1 hover:text-yellow-300 transition-colors focus:outline-none"
              >
                <span className="text-sm font-medium">{user.name || 'User'}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transform transition-transform ${userDropdown ? 'rotate-180' : 'rotate-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {userDropdown && (
                <div className="absolute right-0 mt-2 py-2 w-48 bg-white rounded-lg shadow-xl z-20">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700"
                    onClick={() => setUserDropdown(false)}
                  >
                    Profile
                  </Link>
                  <Link
                    to="/orders"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700"
                    onClick={() => setUserDropdown(false)}
                  >
                    Orders
                  </Link>
                  {user.role === 'admin' && (
                    <Link
                      to="/admin"
                      className="block px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 hover:text-blue-700 border-t border-gray-100"
                      onClick={() => setUserDropdown(false)}
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <div className="border-t border-gray-100 my-1"></div>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    onClick={handleLogoutClick}
                  >
                    Logout
                  </a>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                to="/login"
                className="text-sm font-medium hover:text-yellow-300 transition-colors"
              >
                Login
              </Link>
              <span className="text-gray-400">|</span>
              <Link
                to="/register"
                className="text-sm font-medium hover:text-yellow-300 transition-colors"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar; 