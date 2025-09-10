import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';

function SmartEquipment({ onNavigate }) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [displayProducts, setDisplayProducts] = useState([]);
  const [sortBy, setSortBy] = useState('default');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const smartEquipmentProducts = [
    {
      id: 'se1',
      name: "Smart AI-Powered Irrigation System",
      image: "/images/products/automated-irrigation.jpg",
      discount: "18% Off",
      price: 29499.00,
      oldPrice: 35999.00,
      saveAmount: 6500.00,
      reviews: 42,
      category: "Smart Irrigation",
      type: "smart-equipment",
      description: "Fully automated irrigation system with soil moisture sensors, weather monitoring, and AI-driven scheduling."
    },
    {
      id: 'se2',
      name: "Hybrid Solar-Battery Drone Sprayer",
      image: "/images/products/drone-sprayer.jpg",
      discount: "15% Off",
      price: 89500.00,
      oldPrice: 105000.00,
      saveAmount: 15500.00,
      reviews: 28,
      category: "Hybrid Drones",
      type: "smart-equipment",
      description: "Dual-powered drone system for efficient crop spraying with precise GPS targeting."
    },
    {
      id: 'se3',
      name: "Smart Soil Nutrient Analyzer",
      image: "/images/products/soil-sensor.jpg",
      discount: "20% Off",
      price: 15999.00,
      oldPrice: 19999.00,
      saveAmount: 4000.00,
      reviews: 56,
      category: "Smart Sensors",
      type: "smart-equipment",
      description: "Real-time soil analysis with smartphone connectivity for detailed nutrient reports."
    },
    {
      id: 'se4',
      name: "Hybrid Electric-Manual Tiller",
      image: "/images/products/precision-seeder.jpg",
      discount: "22% Off",
      price: 8999.00,
      oldPrice: 11499.00,
      saveAmount: 2500.00,
      reviews: 38,
      category: "Hybrid Tools",
      type: "smart-equipment",
      description: "Versatile tiller that can switch between electric and manual operation for all soil conditions."
    },
    {
      id: 'se5',
      name: "IoT-Connected Weather Station",
      image: "/images/products/weather-station.jpg",
      discount: "12% Off",
      price: 12499.00,
      oldPrice: 14199.00,
      saveAmount: 1700.00,
      reviews: 47,
      category: "Smart Monitoring",
      type: "smart-equipment",
      description: "Complete weather monitoring system with cloud connectivity and mobile alerts."
    },
    {
      id: 'se6',
      name: "Hybrid Solar-Powered Pest Repeller",
      image: "/images/products/smart-greenhouse.jpg",
      discount: "25% Off",
      price: 4499.00,
      oldPrice: 5999.00,
      saveAmount: 1500.00,
      reviews: 64,
      category: "Hybrid Pest Control",
      type: "smart-equipment",
      description: "Environmentally friendly pest control using ultrasonic and light pulses with solar charging."
    },
    {
      id: 'se7',
      name: "Smart Crop Monitoring Sensors (Pack of 5)",
      image: "/images/products/smart-greenhouse.jpg",
      discount: "16% Off",
      price: 18999.00,
      oldPrice: 22599.00,
      saveAmount: 3600.00,
      reviews: 32,
      category: "Smart Sensors",
      type: "smart-equipment",
      description: "Network of sensors to monitor crop health, growth, and environmental conditions."
    },
    {
      id: 'se8',
      name: "Hybrid Robotic Harvester",
      image: "/images/products/harvest-robot.jpg",
      discount: "10% Off",
      price: 124999.00,
      oldPrice: 139999.00,
      saveAmount: 15000.00,
      reviews: 19,
      category: "Hybrid Harvesting",
      type: "smart-equipment",
      description: "Semi-autonomous robot for assisted crop harvesting with AI vision recognition."
    }
  ];

  // Initialize display products
  useEffect(() => {
    setDisplayProducts(smartEquipmentProducts);
  }, []);

  // Filter by category
  const filterByCategory = (category) => {
    setSelectedCategory(category);
    
    if (category === 'all') {
      setDisplayProducts(smartEquipmentProducts);
    } else {
      const filtered = smartEquipmentProducts.filter(product => product.category === category);
      setDisplayProducts(filtered);
    }
  };

  // Handle sort change
  const handleSortChange = (e) => {
    const value = e.target.value;
    setSortBy(value);
    
    let sortedProducts = [...displayProducts];
    
    switch(value) {
      case 'price-low':
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        sortedProducts.sort((a, b) => b.reviews - a.reviews);
        break;
      case 'discount':
        sortedProducts.sort((a, b) => {
          const discountA = ((a.oldPrice - a.price) / a.oldPrice) * 100;
          const discountB = ((b.oldPrice - b.price) / b.oldPrice) * 100;
          return discountB - discountA;
        });
        break;
      default:
        // Default sorting by name
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    setDisplayProducts(sortedProducts);
  };

  // Handle wishlist click
  const handleWishlistClick = (e, productId) => {
    e.preventDefault();
    setToastMessage('Added to wishlist!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Handle add to cart
  const handleAddToCart = (product) => {
    addToCart(product);
    setToastMessage(`Added ${product.name.substring(0, 20)}... to cart!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Handle buy now
  const handleBuyNow = (product) => {
    addToCart(product);
    onNavigate('cart');
  };

  // Extract unique categories
  const categories = ['all', ...new Set(smartEquipmentProducts.map(product => product.category))];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Banner with Tech Theme */}
      <div className="relative bg-gradient-to-r from-blue-800 to-blue-900 py-12 px-6 overflow-hidden">
        {/* Circuit board pattern overlay */}
        <div className="absolute inset-0 opacity-10 bg-repeat" style={{ backgroundImage: "url('/images/circuit-pattern.png')" }}></div>
        
        {/* Animated tech elements */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-blue-400 filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-cyan-400 filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        <div className="relative container mx-auto">
          <div className="flex items-center mb-4">
            <div className="bg-blue-700 p-3 rounded-lg shadow-lg mr-4">
              <span className="text-3xl">🤖</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-100 mb-2">Smart & Hybrid Equipment</h1>
              <p className="text-blue-100 text-lg">Advanced farming technology for the modern agriculturist</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full flex items-center text-white">
              <span className="text-cyan-300 mr-2">✓</span>
              <span>AI-Powered Solutions</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full flex items-center text-white">
              <span className="text-cyan-300 mr-2">✓</span>
              <span>IoT Connectivity</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full flex items-center text-white">
              <span className="text-cyan-300 mr-2">✓</span>
              <span>Energy Efficient</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main content with sidebar - Enhanced */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left sidebar - Categories with tech theme */}
          <div className="md:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4 overflow-hidden">
              {/* Tech-themed decorative elements */}
              <div className="absolute -right-6 -top-6 w-12 h-12 bg-blue-500 rounded-full opacity-10"></div>
              <div className="absolute -left-6 -bottom-6 w-12 h-12 bg-cyan-500 rounded-full opacity-10"></div>
              
              <div className="flex items-center mb-6">
                <div className="p-2 bg-blue-100 rounded-md mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-gray-800">Categories</h2>
              </div>
              
              <div className="space-y-1">
                {categories.map((category, index) => (
                  <div 
                    key={category}
                    className="relative overflow-hidden rounded-lg transition-all duration-300"
                  >
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        filterByCategory(category);
                      }} 
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                        selectedCategory === category 
                          ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium shadow-md' 
                          : 'hover:bg-blue-50 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center">
                        <span className="w-8 text-center">
                          {category === 'all' && '🔍'}
                          {category === 'Smart Irrigation' && '💧'}
                          {category === 'Hybrid Drones' && '🚁'}
                          {category === 'Smart Sensors' && '📡'}
                          {category === 'Hybrid Tools' && '🔧'}
                          {category === 'Smart Monitoring' && '📊'}
                          {category === 'Hybrid Pest Control' && '🐞'}
                          {category === 'Hybrid Harvesting' && '🌾'}
                        </span>
                        <span>
                          {category === 'all' 
                            ? 'All Smart Equipment' 
                            : category}
                        </span>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
              
              {/* Tech focused promo banner */}
              <div className="mt-8 relative overflow-hidden">
                <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-lg p-5 text-white">
                  <h3 className="font-bold mb-2 flex items-center">
                    <span className="text-xl mr-2">⚡</span>
                    NEW TECH ALERT
                  </h3>
                  <p className="text-sm text-blue-100 mb-3">Experience the next generation of farming with AI-driven technology</p>
                  <a href="#" className="inline-block bg-white text-blue-700 px-3 py-1.5 rounded-md text-sm font-medium hover:bg-blue-50 transition-colors">
                    Learn More
                  </a>
                  
                  {/* Animated circuit lines */}
                  <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
                    <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 10 H 90 V 90 H 10 L 10 10" stroke="white" strokeWidth="1" fill="none" />
                      <path d="M20 20 H 80 V 80 H 20 L 20 20" stroke="white" strokeWidth="1" fill="none" />
                      <path d="M30 30 H 70 V 70 H 30 L 30 30" stroke="white" strokeWidth="1" fill="none" />
                      <path d="M10 50 H 40" stroke="white" strokeWidth="1" fill="none" />
                      <path d="M60 50 H 90" stroke="white" strokeWidth="1" fill="none" />
                      <path d="M50 10 V 40" stroke="white" strokeWidth="1" fill="none" />
                      <path d="M50 60 V 90" stroke="white" strokeWidth="1" fill="none" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Main content - Products with tech theme */}
          <div className="md:w-3/4">
            {/* Enhanced Header with Tech-style Controls */}
            <div className="bg-white rounded-xl shadow-md mb-6 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-4">
                <h2 className="text-xl font-bold text-white">
                  {selectedCategory === 'all' 
                    ? 'All Smart & Hybrid Equipment' 
                    : selectedCategory}
                </h2>
                <p className="text-sm text-blue-200">Showing {displayProducts.length} items</p>
              </div>
              
              <div className="p-4 flex flex-col sm:flex-row justify-between items-center">
                <div className="flex items-center space-x-2 mb-4 sm:mb-0">
                  <span className="text-gray-500 text-sm">View:</span>
                  <button className="p-1.5 bg-blue-100 rounded text-blue-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button className="p-1.5 rounded text-gray-400 hover:bg-blue-100 hover:text-blue-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
                
                <div className="relative">
                  <select 
                    className="appearance-none bg-white border border-gray-300 px-4 py-2 pr-8 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={sortBy}
                    onChange={handleSortChange}
                  >
                    <option value="default">Default Sorting</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="popular">Most Popular</option>
                    <option value="discount">Highest Discount</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Enhanced Products Grid with Tech Style */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProducts.map((product, index) => (
                <div 
                  key={product.id} 
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative overflow-hidden">
                    {/* Tech-themed overlay elements */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                    
                    {/* Discount badge */}
                    <div className="absolute top-2 left-2 z-20 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {product.discount}
                    </div>
                    
                    {/* Tech label */}
                    <div className="absolute top-2 right-2 z-20 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-md">
                      {product.category}
                    </div>
                    
                    {/* Product image with tech glow effect */}
                    <div className="relative bg-gray-100 p-6">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent"></div>
                      <img 
                        src={product.image || "https://via.placeholder.com/300x300?text=Smart+Equipment"} 
                        alt={product.name} 
                        className="w-full h-52 object-contain mx-auto transform group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    
                    {/* Tech quick view overlay with circuits */}
                    <div className="absolute inset-0 flex items-center justify-center bg-blue-900/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                      {/* Circuit pattern */}
                      <div className="absolute inset-0 overflow-hidden opacity-10">
                        <div className="absolute top-0 left-0 w-full h-full border-2 border-white rounded-tr-3xl"></div>
                        <div className="absolute bottom-0 right-0 w-16 h-16 border-2 border-white rounded-full"></div>
                        <div className="absolute top-1/4 right-1/4 w-8 h-8 border-2 border-white"></div>
                      </div>
                      <button className="bg-white text-blue-800 px-4 py-2 rounded-md font-medium transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg hover:bg-blue-50 z-30">
                        Quick View
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-5">
                    {/* Product name with tech styling */}
                    <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-700 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    
                    {/* Tech specifications */}
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                    
                    {/* Tech rating with IoT style */}
                    <div className="flex items-center mb-4">
                      <div className="h-2 flex-1 bg-gray-200 rounded-full overflow-hidden mr-2">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-400 to-blue-600" 
                          style={{ width: `${Math.min(100, product.reviews * 2)}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-gray-700 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-blue-500 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                        {product.reviews} reviews
                      </span>
                    </div>
                    
                    {/* Tech price display */}
                    <div className="mb-4">
                      <div className="flex items-center">
                        <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">₹{product.price.toLocaleString()}</span>
                        <span className="ml-2 text-xs text-gray-500 line-through">₹{product.oldPrice.toLocaleString()}</span>
                      </div>
                      <div className="text-xs font-medium text-red-500 mt-1 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
                        </svg>
                        Save ₹{product.saveAmount.toLocaleString()}
                      </div>
                    </div>
                    
                    {/* Tech-styled buttons */}
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleAddToCart(product)}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white py-2 rounded-lg font-medium transition-colors shadow-sm flex items-center justify-center"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Add to Cart
                      </button>
                      <button
                        onClick={() => handleBuyNow(product)}
                        className="flex-1 bg-gradient-to-r from-cyan-500 to-cyan-700 hover:from-cyan-600 hover:to-cyan-800 text-white py-2 rounded-lg font-medium transition-colors shadow-sm flex items-center justify-center"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Toast notification with tech styling */}
      {showToast && (
        <div className="fixed bottom-4 right-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white px-4 py-3 rounded-lg shadow-lg flex items-center z-50 animate-fade-in">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-cyan-300" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default SmartEquipment; 