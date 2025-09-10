import React, { useState, useEffect, useCallback } from 'react';
import { useCart } from '../contexts/CartContext';

function Pesticides({ onNavigate }) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [displayProducts, setDisplayProducts] = useState([]);
  const [sortBy, setSortBy] = useState('default');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const pesticideProducts = [
    {
      id: 'p1',
      name: "Boron 20% EDTA Katyayani",
      image: "/images/products/boron-edta.jpg",
      discount: "5% Off",
      price: 406.00,
      oldPrice: 430.00,
      saveAmount: 24.00,
      reviews: 11,
      category: "Chemical Insecticides",
      type: "pesticide"
    },
    {
      id: 'p2',
      name: "MR RAJA Bhumi Agro Industries",
      image: "/images/products/mr-raja.jpg",
      discount: "4% Off",
      price: 240.00,
      oldPrice: 250.00,
      saveAmount: 10.00,
      reviews: 16,
      category: "Bio Pesticides",
      type: "pesticide"
    },
    {
      id: 3,
      name: "Tropical VISHAL TRIACONTANOL EW 0.1% MIN. PGR Tropical",
      image: "/images/products/vishal.jpg",
      discount: "15% Off",
      price: 280.00,
      oldPrice: 330.00,
      saveAmount: 50.00,
      reviews: 39,
      category: "Organic Pest Control"
    },
    {
      id: 4,
      name: "HUBEL - Humic Acid 98% Potassium Humate Noble Crop Science.",
      image: "/images/products/hubel.jpg",
      discount: "61% Off",
      price: 261.00,
      oldPrice: 670.00,
      saveAmount: 409.00,
      reviews: 317,
      category: "Chemical Insecticides"
    },
    {
      id: 5,
      name: "Organic Plant Growth Booster",
      image: "/images/products/growth-booster.jpg",
      discount: "62% Off",
      price: 199.00,
      oldPrice: 520.00,
      saveAmount: 321.00,
      reviews: 24,
      category: "Organic Pest Control"
    },
    {
      id: 6,
      name: "Katyayani Micronutrient Mix",
      image: "/images/products/katyayani.jpg",
      discount: "54% Off",
      price: 215.00,
      oldPrice: 470.00,
      saveAmount: 255.00,
      reviews: 42,
      category: "Chemical Insecticides"
    },
    {
      id: 7,
      name: "Myco Gold Fungicide Solution",
      image: "/images/products/myco-gold.jpg",
      discount: "27% Off",
      price: 310.00,
      oldPrice: 425.00,
      saveAmount: 115.00,
      reviews: 19,
      category: "Bio Pesticides"
    },
    {
      id: 8,
      name: "Red Force Concentrate Insect Repellent",
      image: "/images/products/red-force.jpg",
      discount: "6% Off",
      price: 390.00,
      oldPrice: 415.00,
      saveAmount: 25.00,
      reviews: 31,
      category: "Traps & Lures"
    },
    {
      id: 9,
      name: "Chlorpyrifos 20% EC",
      image: "/images/products/chlorpyrifos.jpg",
      discount: "25% Off",
      price: 450.00,
      oldPrice: 600.00,
      saveAmount: 150.00,
      reviews: 45,
      category: "Chemical Insecticides"
    },
    {
      id: 10,
      name: "Lambda-Cyhalothrin 5% EC",
      image: "/images/products/lambda-cyhalothrin.jpg",
      discount: "30% Off",
      price: 380.00,
      oldPrice: 542.00,
      saveAmount: 162.00,
      reviews: 38,
      category: "Chemical Insecticides"
    },
    {
      id: 11,
      name: "Imidacloprid 17.8% SL",
      image: "/images/products/imidacloprid.jpg",
      discount: "20% Off",
      price: 520.00,
      oldPrice: 650.00,
      saveAmount: 130.00,
      reviews: 52,
      category: "Chemical Insecticides"
    },
    {
      id: 12,
      name: "Thiamethoxam 25% WG",
      image: "/images/products/thiamethoxam.jpg",
      discount: "15% Off",
      price: 680.00,
      oldPrice: 800.00,
      saveAmount: 120.00,
      reviews: 29,
      category: "Chemical Insecticides"
    },
    {
      id: 13,
      name: "Acetamiprid 20% SP",
      image: "/images/products/acetamiprid.jpg",
      discount: "35% Off",
      price: 420.00,
      oldPrice: 646.00,
      saveAmount: 226.00,
      reviews: 63,
      category: "Chemical Insecticides"
    },
    {
      id: 14,
      name: "Profenofos 50% EC",
      image: "/images/products/profenofos.jpg",
      discount: "28% Off",
      price: 550.00,
      oldPrice: 763.00,
      saveAmount: 213.00,
      reviews: 41,
      category: "Chemical Insecticides"
    },
    {
      id: 15,
      name: "Neem Oil Organic Spray",
      image: "/images/products/neem-oil-spray.jpg",
      discount: "35% Off",
      price: 280.00,
      oldPrice: 430.00,
      saveAmount: 150.00,
      reviews: 87,
      category: "Organic Pest Control"
    },
    {
      id: 16,
      name: "Garlic Pest Repellent",
      image: "/images/products/garlic-repellent.jpg",
      discount: "25% Off",
      price: 320.00,
      oldPrice: 425.00,
      saveAmount: 105.00,
      reviews: 45,
      category: "Organic Pest Control"
    },
    {
      id: 17,
      name: "Pyrethrin Natural Spray",
      image: "/images/products/pyrethrin-spray.jpg",
      discount: "20% Off",
      price: 450.00,
      oldPrice: 562.00,
      saveAmount: 112.00,
      reviews: 62,
      category: "Organic Pest Control"
    },
    {
      id: 18,
      name: "Citrus Oil Repellent",
      image: "/images/products/citrus-repellent.jpg",
      discount: "30% Off",
      price: 380.00,
      oldPrice: 542.00,
      saveAmount: 162.00,
      reviews: 38,
      category: "Organic Pest Control"
    },
    {
      id: 19,
      name: "Bacillus Thuringiensis",
      image: "/images/products/bacillus-thuringiensis.jpg",
      discount: "15% Off",
      price: 520.00,
      oldPrice: 612.00,
      saveAmount: 92.00,
      reviews: 54,
      category: "Bio Pesticides"
    },
    {
      id: 20,
      name: "Trichoderma Harzianum",
      image: "/images/products/trichoderma.jpg",
      discount: "40% Off",
      price: 280.00,
      oldPrice: 466.00,
      saveAmount: 186.00,
      reviews: 42,
      category: "Bio Pesticides"
    },
    {
      id: 21,
      name: "Beauveria Bassiana",
      image: "/images/products/beauveria.jpg",
      discount: "25% Off",
      price: 350.00,
      oldPrice: 466.00,
      saveAmount: 116.00,
      reviews: 35,
      category: "Bio Pesticides"
    },
    {
      id: 22,
      name: "Yellow Sticky Traps",
      image: "/images/products/yellow-traps.jpg",
      discount: "45% Off",
      price: 180.00,
      oldPrice: 327.00,
      saveAmount: 147.00,
      reviews: 89,
      category: "Traps & Lures"
    },
    {
      id: 23,
      name: "Pheromone Lure Traps",
      image: "/images/products/pheromone-traps.jpg",
      discount: "30% Off",
      price: 420.00,
      oldPrice: 600.00,
      saveAmount: 180.00,
      reviews: 67,
      category: "Traps & Lures"
    },
    {
      id: 'p24',
      name: "Light Trap with UV",
      image: "/images/products/light-trap.jpg",
      discount: "20% Off",
      price: 580.00,
      oldPrice: 725.00,
      saveAmount: 145.00,
      reviews: 48,
      category: "Traps & Lures",
      type: "pesticide"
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

  // Extract all unique categories from products and add 'all' category
  useEffect(() => {
    // Always include 'all' and then get unique categories from products
    const allCategories = ['all', ...new Set(pesticideProducts.map(product => product.category.toLowerCase()))];
    
    // Initial products to display (all products sorted by default)
    setDisplayProducts(sortProducts(pesticideProducts, sortBy));
  }, [sortBy]);

  // Update displayed products when category or sort changes
  useEffect(() => {
    let filtered = pesticideProducts;
    if (selectedCategory !== 'all') {
      filtered = pesticideProducts.filter(product => 
        product.category.toLowerCase() === selectedCategory
      );
    }
    
    setDisplayProducts(sortProducts(filtered, sortBy));
  }, [selectedCategory, sortBy]);

  // Function to filter products by category
  const filterByCategory = (category) => {
    setSelectedCategory(category.toLowerCase());
    
    // When a category is selected, we need to update the displayed products
    let filtered = [...pesticideProducts];
    if (category.toLowerCase() !== 'all') {
      filtered = pesticideProducts.filter(product => 
        product.category.toLowerCase() === category.toLowerCase()
      );
    }
    
    setDisplayProducts(sortProducts(filtered, sortBy));
  };

  // Handle sort change
  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  // Handle Add to Cart
  const handleAddToCart = (product) => {
    addToCart(product);
    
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
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
      }
      .animate-fade-in-up {
        animation: fadeInUp 0.3s ease-out forwards;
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
    <div className="container mx-auto px-4 py-6">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 bg-gradient-to-r from-green-500 to-green-700 text-white p-4 rounded-lg shadow-lg z-50 flex items-center transform animate-slideInRight">
          <svg className="w-6 h-6 mr-2 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-6">
        {/* Left sidebar - Categories */}
        <div className="md:w-1/4">
          <div className="bg-green-50 rounded-lg p-4 mb-6">
            <h2 className="text-xl font-semibold mb-4 text-green-800 flex items-center">
              <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
              </svg>
              Categories
            </h2>
            
            <ul className="space-y-1">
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
                  All Pesticides
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Insecticides'); }}
                  className={`flex items-center p-2 rounded-lg transition-all ${selectedCategory === 'insecticides' 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'text-green-800 hover:bg-green-100'}`}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                  </svg>
                  Insecticides
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Chemical Insecticides'); }}
                  className={`flex items-center p-2 rounded-lg transition-all ${selectedCategory === 'chemical insecticides' 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'text-green-800 hover:bg-green-100'}`}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                  </svg>
                  Chemical Insecticides
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Organic Pest Control'); }}
                  className={`flex items-center p-2 rounded-lg transition-all ${selectedCategory === 'organic pest control' 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'text-green-800 hover:bg-green-100'}`}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  Organic Pest Control
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Bio Pesticides'); }}
                  className={`flex items-center p-2 rounded-lg transition-all ${selectedCategory === 'bio pesticides' 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'text-green-800 hover:bg-green-100'}`}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                  </svg>
                  Bio Pesticides
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Traps & Lures'); }}
                  className={`flex items-center p-2 rounded-lg transition-all ${selectedCategory === 'traps & lures' 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'text-green-800 hover:bg-green-100'}`}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path>
                  </svg>
                  Traps & Lures
                </a>
              </li>
            </ul>
          </div>

          {/* Seasonal offers banner */}
          <div className="bg-yellow-400 rounded-lg p-4">
            <h3 className="text-xl font-bold mb-2">Seasonal Offers</h3>
            <p className="text-sm mb-4">Special discounts on pest solutions for the current growing season</p>
            <button className="bg-white text-yellow-700 hover:bg-yellow-50 px-4 py-2 rounded font-medium">
              View Offers
            </button>
          </div>
        </div>
        
        {/* Main content - Products */}
        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            {/* Header with title and controls */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-green-100">
              <h2 className="text-2xl font-bold text-green-800 mb-4 md:mb-0">
                {selectedCategory === 'all' ? 'All Pesticide Products' : selectedCategory}
                <div className="h-1 w-20 bg-gradient-to-r from-green-500 to-green-300 rounded-full mt-2"></div>
              </h2>
              
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-2 px-4 rounded-lg shadow-sm transition-all transform hover:scale-105">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                    Suggested Products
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
                    {/* Toxicity indicator - example for a pesticide-specific feature */}
                    <div className="flex mb-2">
                      <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full mr-2">
                        {product.category === 'Organic Pest Control' ? 'Low Toxicity' : 'Standard Application'}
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

export default Pesticides; 