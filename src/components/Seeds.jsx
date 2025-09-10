import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';

function Seeds({ onNavigate }) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [displayProducts, setDisplayProducts] = useState([]);
  const [sortBy, setSortBy] = useState('default');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const seedProducts = [
    {
      id: 's1',
      name: "Tomato Seeds - High Yield Variety",
      image: "/images/products/tomato-seeds.jpg",
      discount: "25% Off",
      price: 120.00,
      oldPrice: 160.00,
      saveAmount: 40.00,
      reviews: 45,
      category: "Vegetable Seeds",
      type: "seed"
    },
    {
      id: 's2',
      name: "Wheat Seeds - Premium Quality",
      image: "/images/products/wheat-seeds.jpg",
      discount: "15% Off",
      price: 350.00,
      oldPrice: 410.00,
      saveAmount: 60.00,
      reviews: 32,
      category: "Field Crop Seeds",
      type: "seed"
    },
    {
      id: 's3',
      name: "Purple Carrot Seeds - Organic",
      image: "/images/products/purple-carrot-seeds.jpg",
      discount: "20% Off",
      price: 180.00,
      oldPrice: 225.00,
      saveAmount: 45.00,
      reviews: 19,
      category: "Exotic Vegetable Seeds",
      type: "seed"
    },
    {
      id: 's4',
      name: "Papaya Seeds - Dwarf Variety",
      image: "/images/products/papaya-seeds.jpg",
      discount: "10% Off",
      price: 270.00,
      oldPrice: 300.00,
      saveAmount: 30.00,
      reviews: 27,
      category: "Fruit Crop Seeds",
      type: "seed"
    },
    {
      id: 's5',
      name: "Sunflower Seeds - Giant Variety",
      image: "/images/products/sunflower-seeds.jpg",
      discount: "30% Off",
      price: 140.00,
      oldPrice: 200.00,
      saveAmount: 60.00,
      reviews: 56,
      category: "Flower Seeds",
      type: "seed"
    },
    {
      id: 's6',
      name: "Cucumber Seeds - Hybrid",
      image: "/images/products/cucumber-seeds.jpg",
      discount: "18% Off",
      price: 120.00,
      oldPrice: 146.00,
      saveAmount: 26.00,
      reviews: 28,
      category: "Vegetable Seeds",
      type: "seed"
    },
    {
      id: 's7',
      name: "Maize Seeds - High Quality",
      image: "/images/products/maize-seeds.jpg",
      discount: "12% Off",
      price: 390.00,
      oldPrice: 445.00,
      saveAmount: 55.00,
      reviews: 42,
      category: "Field Crop Seeds",
      type: "seed"
    },
    {
      id: 's8',
      name: "Red Dragon Fruit Seeds",
      image: "/images/products/dragon-fruit-seeds.jpg",
      discount: "22% Off",
      price: 320.00,
      oldPrice: 410.00,
      saveAmount: 90.00,
      reviews: 15,
      category: "Exotic Vegetable Seeds",
      type: "seed"
    },
    {
      id: 's9',
      name: "Capsicum Seeds - Bell Pepper Mix",
      image: "/images/products/capsicum-seeds.jpg",
      discount: "15% Off",
      price: 135.00,
      oldPrice: 159.00,
      saveAmount: 24.00,
      reviews: 37,
      category: "Vegetable Seeds",
      type: "seed"
    },
    {
      id: 's10',
      name: "Brinjal Seeds - Long Purple Variety",
      image: "/images/products/brinjal-seeds.jpg",
      discount: "10% Off",
      price: 95.00,
      oldPrice: 105.00,
      saveAmount: 10.00,
      reviews: 22,
      category: "Vegetable Seeds",
      type: "seed"
    },
    {
      id: 's11',
      name: "Rice Seeds - Basmati Premium",
      image: "/images/products/rice-seeds.jpg",
      discount: "8% Off",
      price: 450.00,
      oldPrice: 490.00,
      saveAmount: 40.00,
      reviews: 53,
      category: "Field Crop Seeds",
      type: "seed"
    },
    {
      id: 's12',
      name: "Cotton Seeds - Long Staple",
      image: "/images/products/cotton-seeds.jpg",
      discount: "18% Off",
      price: 520.00,
      oldPrice: 635.00,
      saveAmount: 115.00,
      reviews: 31,
      category: "Field Crop Seeds",
      type: "seed"
    },
    {
      id: 's13',
      name: "Kale Seeds - Organic",
      image: "/images/products/kale-seeds.jpg",
      discount: "25% Off",
      price: 210.00,
      oldPrice: 280.00,
      saveAmount: 70.00,
      reviews: 18,
      category: "Exotic Vegetable Seeds",
      type: "seed"
    },
    {
      id: 's14',
      name: "Asparagus Seeds - Green Variety",
      image: "/images/products/asparagus-seeds.jpg",
      discount: "12% Off",
      price: 190.00,
      oldPrice: 215.00,
      saveAmount: 25.00,
      reviews: 12,
      category: "Exotic Vegetable Seeds",
      type: "seed"
    },
    {
      id: 's15',
      name: "Mango Seeds - Alphonso Variety",
      image: "/images/products/mango-seeds.jpg",
      discount: "20% Off",
      price: 380.00,
      oldPrice: 475.00,
      saveAmount: 95.00,
      reviews: 41,
      category: "Fruit Crop Seeds",
      type: "seed"
    },
    {
      id: 's16',
      name: "Watermelon Seeds - Seedless Variety",
      image: "/images/products/watermelon-seeds.jpg",
      discount: "15% Off",
      price: 140.00,
      oldPrice: 165.00,
      saveAmount: 25.00,
      reviews: 29,
      category: "Fruit Crop Seeds",
      type: "seed"
    },
    {
      id: 's17',
      name: "Marigold Seeds - Mixed Colors",
      image: "/images/products/marigold-seeds.jpg",
      discount: "30% Off",
      price: 85.00,
      oldPrice: 120.00,
      saveAmount: 35.00,
      reviews: 47,
      category: "Flower Seeds",
      type: "seed"
    },
    {
      id: 's18',
      name: "Rose Seeds - Hybrid Tea Variety",
      image: "/images/products/rose-seeds.jpg",
      discount: "22% Off",
      price: 180.00,
      oldPrice: 230.00,
      saveAmount: 50.00,
      reviews: 64,
      category: "Flower Seeds",
      type: "seed"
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
    const allCategories = ['all', ...new Set(seedProducts.map(product => product.category.toLowerCase()))];
    
    // Initial products to display (all products sorted by default)
    setDisplayProducts(sortProducts(seedProducts, sortBy));
  }, [sortBy]);

  // Update displayed products when category or sort changes
  useEffect(() => {
    let filtered = seedProducts;
    if (selectedCategory !== 'all') {
      filtered = seedProducts.filter(product => 
        product.category.toLowerCase() === selectedCategory
      );
    }
    
    setDisplayProducts(sortProducts(filtered, sortBy));
  }, [selectedCategory, sortBy]);

  // Function to filter products by category
  const filterByCategory = (category) => {
    setSelectedCategory(category.toLowerCase());
    
    // When a category is selected, we need to update the displayed products
    let filtered = [...seedProducts];
    if (category.toLowerCase() !== 'all') {
      filtered = seedProducts.filter(product => 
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
    <div className="container mx-auto p-4 font-sans">
      {/* Toast notification */}
      {showToast && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50 animate-fade-in-up">
          {toastMessage}
        </div>
      )}
      
      {/* Enhanced Header with Icon */}
      <div className="text-center mb-8 relative">
        <div className="absolute left-1/2 -top-6 transform -translate-x-1/2 w-16 h-16 bg-green-600 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
          <span className="text-3xl text-white">🌱</span>
        </div>
        <h1 className="text-4xl font-bold pt-10 text-green-800 relative">
          <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">Seed Products</span>
          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-yellow-500 rounded-full"></div>
        </h1>
        <p className="text-gray-600 mt-6 max-w-2xl mx-auto">Grow your success with our premium quality seeds, carefully selected for optimal germination and yield</p>
      </div>
      
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left sidebar - Categories with enhanced styling */}
        <div className="md:w-1/4">
          <div className="bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-lg p-5 shadow-lg mb-6 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute -right-4 -top-4 w-20 h-20 bg-yellow-200 rounded-full opacity-30"></div>
            <div className="absolute -left-4 -bottom-4 w-16 h-16 bg-yellow-600 rounded-full opacity-20"></div>
            
            <div className="flex items-center mb-4">
              <span className="text-2xl mr-2">🌾</span>
              <h2 className="text-xl font-bold text-gray-800">Categories</h2>
            </div>
            
            <ul className="space-y-2 relative z-10">
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('all'); }}
                  className={`block px-3 py-2 rounded-md transition-all duration-200 ${
                    selectedCategory === 'all' 
                      ? 'bg-white text-yellow-700 font-bold shadow-md transform -translate-y-0.5' 
                      : 'text-gray-800 hover:bg-yellow-400/50'
                  }`}
                >
                  <span className="flex items-center">
                    <span className="text-lg mr-2">📋</span>
                    All Seeds
                  </span>
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Vegetable Seeds'); }}
                  className={`block px-3 py-2 rounded-md transition-all duration-200 ${
                    selectedCategory === 'vegetable seeds' 
                      ? 'bg-white text-yellow-700 font-bold shadow-md transform -translate-y-0.5' 
                      : 'text-gray-800 hover:bg-yellow-400/50'
                  }`}
                >
                  <span className="flex items-center">
                    <span className="text-lg mr-2">🥕</span>
                    Vegetable Seeds
                  </span>
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Field Crop Seeds'); }}
                  className={`block px-3 py-2 rounded-md transition-all duration-200 ${
                    selectedCategory === 'field crop seeds' 
                      ? 'bg-white text-yellow-700 font-bold shadow-md transform -translate-y-0.5' 
                      : 'text-gray-800 hover:bg-yellow-400/50'
                  }`}
                >
                  <span className="flex items-center">
                    <span className="text-lg mr-2">🌾</span>
                    Field Crop Seeds
                  </span>
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Exotic Vegetable Seeds'); }}
                  className={`block px-3 py-2 rounded-md transition-all duration-200 ${
                    selectedCategory === 'exotic vegetable seeds' 
                      ? 'bg-white text-yellow-700 font-bold shadow-md transform -translate-y-0.5' 
                      : 'text-gray-800 hover:bg-yellow-400/50'
                  }`}
                >
                  <span className="flex items-center">
                    <span className="text-lg mr-2">🍆</span>
                    Exotic Vegetable Seeds
                  </span>
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Fruit Crop Seeds'); }}
                  className={`block px-3 py-2 rounded-md transition-all duration-200 ${
                    selectedCategory === 'fruit crop seeds' 
                      ? 'bg-white text-yellow-700 font-bold shadow-md transform -translate-y-0.5' 
                      : 'text-gray-800 hover:bg-yellow-400/50'
                  }`}
                >
                  <span className="flex items-center">
                    <span className="text-lg mr-2">🍎</span>
                    Fruit Crop Seeds
                  </span>
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); filterByCategory('Flower Seeds'); }}
                  className={`block px-3 py-2 rounded-md transition-all duration-200 ${
                    selectedCategory === 'flower seeds' 
                      ? 'bg-white text-yellow-700 font-bold shadow-md transform -translate-y-0.5' 
                      : 'text-gray-800 hover:bg-yellow-400/50'
                  }`}
                >
                  <span className="flex items-center">
                    <span className="text-lg mr-2">🌼</span>
                    Flower Seeds
                  </span>
                </a>
              </li>
            </ul>
            
            {/* Promo banner */}
            <div className="mt-8 bg-white/90 p-4 rounded-lg shadow-md">
              <div className="flex items-center text-green-800 text-sm font-semibold mb-2">
                <span className="text-lg mr-2">🌿</span>
                <span>NEW ARRIVALS</span>
              </div>
              <p className="text-gray-700 mb-3 text-sm">Check out our exotic vegetable seed collection!</p>
              <a href="#" className="text-xs bg-green-700 hover:bg-green-800 text-white px-3 py-1 rounded-md inline-block transition-colors">Explore Now</a>
            </div>
          </div>
        </div>
        
        {/* Main content - Product grid with enhanced styling */}
        <div className="flex-1">
          {/* Enhanced Header with search and controls */}
          <div className="bg-white rounded-xl shadow-md mb-6 overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-green-800 p-4 text-white">
              <h2 className="text-2xl font-bold">
                {selectedCategory === 'all' 
                  ? 'All Seed Products' 
                  : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
              </h2>
              <p className="text-sm text-green-100 mt-1">Showing {displayProducts.length} products</p>
            </div>
            
            <div className="p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center space-x-2">
                <span className="text-gray-500 text-sm">View:</span>
                <button className="p-1.5 bg-green-100 rounded-md">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-800" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button className="p-1.5 rounded-md hover:bg-green-100">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              
              <div className="relative w-full sm:w-auto">
                <select 
                  className="block w-full sm:w-auto appearance-none border border-gray-300 rounded-md py-2 pl-4 pr-10 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                  value={sortBy}
                  onChange={handleSortChange}
                >
                  <option value="default">Default Sorting</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                  <option value="discount">Highest Discount</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          {/* Enhanced Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProducts.map((product, index) => (
              <div 
                key={product.id} 
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full transform hover:-translate-y-1 transition-transform"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="relative overflow-hidden group">
                  {/* Discount badge with enhanced styling */}
                  {product.discount && (
                    <div className="absolute top-2 left-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-md z-10 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                      </svg>
                      {product.discount}
                    </div>
                  )}
                  
                  {/* Category badge */}
                  <div className="absolute top-2 right-2 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium z-10">
                    {product.category}
                  </div>
                  
                  {/* Product image with hover effect and growing background */}
                  <div className="relative bg-green-50 p-6">
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-30 transition-opacity duration-300 rounded-full scale-0 group-hover:scale-100 transform origin-center transition-transform duration-500" style={{ aspectRatio: '1' }}></div>
                    <img 
                      src={product.image || "https://via.placeholder.com/300x300?text=Product"} 
                      alt={product.name} 
                      className="w-full h-48 object-contain mx-auto transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Quick view overlay */}
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-white text-gray-800 px-4 py-2 rounded-lg font-medium transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-green-50">
                      Quick View
                    </button>
                  </div>
                </div>
                
                <div className="p-5 flex flex-col flex-grow border-t border-gray-100">
                  {/* Product name with hover effect */}
                  <h3 className="text-lg font-semibold mb-2 line-clamp-2 h-14 hover:text-green-700 transition-colors">{product.name}</h3>
                  
                  {/* Enhanced star ratings */}
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${i < Math.min(4, Math.floor(product.reviews/20)) ? 'text-yellow-400' : 'text-gray-300'}`} viewBox="0 0 20 20" fill="currentColor">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="ml-2 text-xs text-gray-600">{product.reviews} reviews</span>
                  </div>
                  
                  {/* Germination rate indicator - seed-specific feature */}
                  <div className="mb-4 bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-400 to-green-600" 
                      style={{ width: `${85 + Math.floor(Math.random() * 15)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600 mb-4">
                    <span>Germination Rate</span>
                    <span className="font-medium">{85 + Math.floor(Math.random() * 15)}%</span>
                  </div>
                  
                  {/* Enhanced price display */}
                  <div className="mt-auto mb-4">
                    <div className="flex items-center">
                      <span className="text-xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">Rs.{product.price.toFixed(2)}</span>
                      <span className="ml-2 text-xs text-gray-500 line-through">Rs.{product.oldPrice.toFixed(2)}</span>
                    </div>
                    <div className="text-xs font-medium text-red-600 flex items-center mt-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                      save Rs.{product.saveAmount.toFixed(2)}
                    </div>
                  </div>
                  
                  {/* Enhanced buttons */}
                  <div className="flex gap-2 mt-auto">
                    <button 
                      className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-2.5 rounded-lg font-medium transition-colors shadow-sm text-sm flex items-center justify-center"
                      onClick={() => handleAddToCart(product)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      Add to Cart
                    </button>
                    <button 
                      className="flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white py-2.5 rounded-lg font-medium transition-colors shadow-sm text-sm flex items-center justify-center"
                      onClick={() => handleBuyNow(product)}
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
  );
}

export default Seeds; 