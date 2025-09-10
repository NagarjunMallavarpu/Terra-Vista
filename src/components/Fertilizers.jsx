import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';

function Fertilizers({ onNavigate }) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [displayProducts, setDisplayProducts] = useState([]);
  const [sortBy, setSortBy] = useState('default');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortOption, setSortOption] = useState('default');

  const fertilizerProducts = [
    {
      id: 'f1',
      name: "Noble Zyme Unique Soil Conditioner Noble Crop Science",
      image: "/images/products/noble-zyme.jpg",
      discount: "62% Off",
      price: 23920.00,
      oldPrice: 62400.00,
      saveAmount: 38480.00,
      reviews: 63,
      category: "Organic Fertilizers",
      type: "fertilizer"
    },
    {
      id: 'f2',
      name: "Calcium Nitrate Katyayani",
      image: "/images/products/calcium-nitrate.jpg",
      discount: "54% Off",
      price: 284.00,
      oldPrice: 623.00,
      saveAmount: 339.00,
      reviews: 21,
      category: "Micronutrients",
      type: "fertilizer"
    },
    {
      id: 3,
      name: "MYCO GOLD (VESICULAR ARBUSCULAR MYCORRHIZAL - VAM) GRANULES Jaipur Bio Fertilizers",
      image: "/images/products/myco-gold.jpg",
      discount: "27% Off",
      price: 617.00,
      oldPrice: 850.00,
      saveAmount: 233.00,
      reviews: 38,
      category: "Biofertilizers"
    },
    {
      id: 4,
      name: "Iron EDTA | Fe 12% EDTA Fertilizer",
      image: "/images/products/iron-edta.jpg",
      discount: "6% Off",
      price: 635.00,
      oldPrice: 675.00,
      saveAmount: 40.00,
      reviews: 27,
      category: "Micronutrients"
    },
    {
      id: 5,
      name: "Boron 20% EDTA Katyayani",
      image: "/images/products/boron-edta.jpg",
      discount: "5% Off",
      price: 406.00,
      oldPrice: 430.00,
      saveAmount: 24.00,
      reviews: 11,
      category: "Micronutrients"
    },
    {
      id: 6,
      name: "MR RAJA Bhumi Agro Industries",
      image: "/images/products/mr-raja.jpg",
      discount: "4% Off",
      price: 240.00,
      oldPrice: 250.00,
      saveAmount: 10.00,
      reviews: 16,
      category: "Biofertilizers"
    },
    {
      id: 7,
      name: "Tropical VISHAL TRIACONTANOL EW 0.1% MIN. PGR Tropical",
      image: "/images/products/vishal.jpg",
      discount: "15% Off",
      price: 280.00,
      oldPrice: 330.00,
      saveAmount: 50.00,
      reviews: 39,
      category: "Plant Growth Regulators"
    },
    {
      id: 'f8',
      name: "HUBEL - Humic Acid 98% Potassium Humate Noble Crop Science.",
      image: "/images/products/hubel.jpg",
      discount: "61% Off",
      price: 261.00,
      oldPrice: 670.00,
      saveAmount: 409.00,
      reviews: 317,
      category: "Organic Fertilizers",
      type: "fertilizer"
    }
  ];

  // Function to sort products
  const sortProducts = (products, sortType) => {
    const productsCopy = [...products]; // Create a new copy to avoid mutating state directly
    
    switch (sortType) {
      case 'price-low':
        return productsCopy.sort((a, b) => a.price - b.price);
      case 'price-high':
        return productsCopy.sort((a, b) => b.price - a.price);
      case 'popular':
        return productsCopy.sort((a, b) => b.reviews - a.reviews);
      case 'discount':
        return productsCopy.sort((a, b) => {
          const discountA = ((a.oldPrice - a.price) / a.oldPrice) * 100;
          const discountB = ((b.oldPrice - b.price) / b.oldPrice) * 100;
          return discountB - discountA;
        });
      default:
        return productsCopy.sort((a, b) => a.id - b.id);
    }
  };

  // Effect to handle both category filtering and sorting
  useEffect(() => {
    let filtered = selectedCategory === 'all' 
      ? [...fertilizerProducts]
      : fertilizerProducts.filter(p => p.category === selectedCategory);
    
    const sorted = sortProducts(filtered, sortBy);
    setDisplayProducts(sorted);
  }, [selectedCategory, sortBy]); // Re-run when either category or sort type changes

  // Function to filter products by category
  const filterByCategory = (category) => {
    setSelectedCategory(category);
  };

  // Handle sort change
  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  // Handle Add to Cart
  const handleAddToCart = (product) => {
    addToCart(product);
    
    // Show toast notification
    setToastMessage(`${product.name} added to cart`);
    setShowToast(true);
    
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // Handle Buy Now
  const handleBuyNow = (product) => {
    addToCart(product);
    // Navigate to cart page
    onNavigate('cart');
  };

  // Add keyframes for toast animations
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
      }
      .animate-fade-in {
        animation: fadeIn 0.3s ease-out forwards;
      }
      .animate-fade-out {
        animation: fadeOut 0.5s ease-out forwards;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 bg-gradient-to-r from-green-500 to-green-700 text-white p-4 rounded-lg shadow-lg z-50 flex items-center transform animate-slideInRight">
          <svg className="w-6 h-6 mr-2 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Banner with fertilizer theme */}
      <div className="relative overflow-hidden rounded-xl mb-8 bg-gradient-to-r from-green-900 to-green-600">
        <div className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay" style={{ backgroundImage: "url('/images/pattern.png')" }}></div>
        
        {/* Decorative elements */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-green-400 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute top-20 left-1/4 w-16 h-16 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-5 right-1/3 w-24 h-24 bg-green-300 rounded-full opacity-20 animate-pulse"></div>
        
        <div className="relative py-12 px-8 text-white z-10">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-green-300 animate-fadeIn">
              Nourish Your Soil, Boost Your Yield
            </h1>
            <p className="text-lg md:text-xl mb-6 opacity-90 animate-slideInUp" style={{ animationDelay: "0.2s" }}>
              Premium fertilizers engineered to maximize crop nutrition and promote sustainable agriculture
            </p>
            
            {/* Feature badges */}
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="bg-green-600 bg-opacity-60 px-3 py-1 rounded-full text-sm border border-green-300 animate-fadeIn" style={{ animationDelay: "0.3s" }}>
                Soil Enrichment
              </span>
              <span className="bg-green-600 bg-opacity-60 px-3 py-1 rounded-full text-sm border border-green-300 animate-fadeIn" style={{ animationDelay: "0.4s" }}>
                Nutrient-Rich
              </span>
              <span className="bg-green-600 bg-opacity-60 px-3 py-1 rounded-full text-sm border border-green-300 animate-fadeIn" style={{ animationDelay: "0.5s" }}>
                Organic Options
              </span>
              <span className="bg-green-600 bg-opacity-60 px-3 py-1 rounded-full text-sm border border-green-300 animate-fadeIn" style={{ animationDelay: "0.6s" }}>
                Eco-Friendly
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Left sidebar with enhanced styling */}
        <div className="md:w-1/4">
          <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-xl p-6 mb-6 shadow-md border border-green-100">
            <h2 className="text-xl font-semibold mb-4 text-green-800 flex items-center">
              <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
              </svg>
              Categories
            </h2>
            
            <ul className="space-y-2">
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('all'); }}
                  className={`flex items-center p-2 rounded-lg transition-all ${selectedCategory === 'all' 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'text-green-800 hover:bg-green-100'}`}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                  </svg>
                  All Fertilizers
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Organic Fertilizers'); }}
                  className={`flex items-center p-2 rounded-lg transition-all ${selectedCategory === 'organic fertilizers' 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'text-green-800 hover:bg-green-100'}`}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                  Organic Fertilizers
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('NPK Fertilizers'); }}
                  className={`flex items-center p-2 rounded-lg transition-all ${selectedCategory === 'npk fertilizers' 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'text-green-800 hover:bg-green-100'}`}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"></path>
                  </svg>
                  NPK Fertilizers
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Phosphate Fertilizers'); }}
                  className={`flex items-center p-2 rounded-lg transition-all ${selectedCategory === 'phosphate fertilizers' 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'text-green-800 hover:bg-green-100'}`}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                  </svg>
                  Phosphate Fertilizers
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Potassium Fertilizers'); }}
                  className={`flex items-center p-2 rounded-lg transition-all ${selectedCategory === 'potassium fertilizers' 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'text-green-800 hover:bg-green-100'}`}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                  Potassium Fertilizers
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Micronutrient Fertilizers'); }}
                  className={`flex items-center p-2 rounded-lg transition-all ${selectedCategory === 'micronutrient fertilizers' 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'text-green-800 hover:bg-green-100'}`}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  Micronutrient Fertilizers
                </a>
              </li>
            </ul>
          </div>

          {/* Soil health promo card */}
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 p-5 shadow-md">
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-white opacity-10 rounded-full"></div>
            <div className="absolute -left-4 -bottom-4 w-16 h-16 bg-white opacity-10 rounded-full"></div>
            
            <h3 className="text-white font-bold text-lg mb-2">Soil Testing Kit</h3>
            <p className="text-blue-100 text-sm mb-3">Analyze your soil before applying fertilizers for optimal results</p>
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
              Shop Now
            </button>
          </div>
        </div>
        
        {/* Main content - Product grid with enhanced styling */}
        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            {/* Header with title and controls */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-green-100">
              <h2 className="text-2xl font-bold text-green-800 mb-4 md:mb-0">
                {selectedCategory === 'all' ? 'All Fertilizer Products' : selectedCategory}
                <div className="h-1 w-20 bg-gradient-to-r from-green-500 to-green-300 rounded-full mt-2"></div>
              </h2>
              
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-2 px-4 rounded-lg shadow-sm transition-all transform hover:scale-105">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                    Best Sellers
                  </span>
                </button>
                
                <div className="relative">
                  <select 
                    className="appearance-none border border-gray-200 rounded-lg py-2 pl-4 pr-10 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    value={sortBy}
                    onChange={handleSortChange}
                  >
                    <option value="default">Default Sorting</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="popular">Most Popular</option>
                    <option value="discount">Highest Discount</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-600 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-white">
              {displayProducts.map((product, index) => (
                <div 
                  key={product.id} 
                  className="rounded-xl shadow-md overflow-hidden bg-white border border-gray-100 flex flex-col h-full transform transition-all duration-300 hover:shadow-lg hover:scale-[1.02] animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative overflow-hidden group">
                    {product.discount && (
                      <span className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium z-10 shadow-sm">
                        {product.discount}
                      </span>
                    )}
                    
                    {/* Category tag */}
                    <span className="absolute top-3 right-3 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                      {product.category}
                    </span>
                    
                    <img 
                      src={product.image || "https://via.placeholder.com/300x300?text=Product"} 
                      alt={product.name} 
                      className="w-full h-56 object-contain p-4 transition-transform duration-300 group-hover:scale-110"
                    />
                    
                    {/* Quick view overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="bg-white text-green-700 hover:bg-green-50 px-4 py-2 rounded-lg font-medium transform transition-transform duration-300 hover:scale-105">
                        Quick View
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-4 flex flex-col flex-grow">
                    {/* Nutrient indicator - specific to fertilizers */}
                    <div className="flex mb-2">
                      <span className="text-xs font-medium text-white bg-green-600 px-2 py-1 rounded-full mr-2">
                        {product.type === 'NPK Fertilizers' ? 'NPK' : 
                         product.type === 'Organic Fertilizers' ? 'Organic' : 
                         product.type === 'Phosphate Fertilizers' ? 'Phosphate' : 
                         product.type === 'Potassium Fertilizers' ? 'Potassium' : 
                         product.type === 'Micronutrient Fertilizers' ? 'Micronutrient' : 'General'}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold mb-2 text-gray-800 line-clamp-2 h-14">{product.name}</h3>
                    
                    {/* Star ratings enhanced */}
                    <div className="flex items-center mb-4">
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg 
                            key={star} 
                            className={`w-4 h-4 ${product.reviews > star * 7 ? "text-yellow-400" : "text-gray-300"}`} 
                            fill="currentColor" 
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                          </svg>
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">{product.reviews} reviews</span>
                    </div>
                    
                    {/* Price info */}
                    <div className="mt-auto mb-4">
                      <div className="flex items-center">
                        <span className="text-xl font-bold text-green-600">Rs.{product.price.toFixed(2)}</span>
                        {product.oldPrice > product.price && (
                          <span className="ml-2 text-sm text-gray-500 line-through">Rs.{product.oldPrice.toFixed(2)}</span>
                        )}
                      </div>
                      {product.saveAmount > 0 && (
                        <div className="text-sm text-red-500 font-medium">Save Rs.{product.saveAmount.toFixed(2)}</div>
                      )}
                    </div>
                    
                    {/* Fertilizer application area - unique feature */}
                    <div className="mb-4 bg-green-50 p-2 rounded-lg">
                      <div className="text-xs text-green-800 font-medium mb-1">Coverage Area</div>
                      <div className="flex items-center">
                        <div className="h-2 flex-grow bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-green-400 to-green-600" style={{ width: `${Math.min(100, product.reviews * 2)}%` }}></div>
                        </div>
                        <span className="ml-2 text-xs text-gray-600">{Math.round(product.reviews * 20)} m²</span>
                      </div>
                    </div>
                    
                    {/* Buttons */}
                    <div className="flex gap-2 mt-auto">
                      <button 
                        className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-2.5 rounded-lg font-medium transition-colors shadow-sm text-sm flex items-center justify-center"
                        onClick={() => handleAddToCart(product)}
                      >
                        <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                        </svg>
                        Add to Cart
                      </button>
                      <button 
                        className="flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white py-2.5 rounded-lg font-medium transition-colors shadow-sm text-sm flex items-center justify-center"
                        onClick={() => handleBuyNow(product)}
                      >
                        <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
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
    </div>
  );
}

export default Fertilizers; 