import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';

const AllProducts = ({ onNavigate }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('default');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const { addToCart } = useCart();

  // Fetch products from all categories
  useEffect(() => {
    const seedProducts = [
      { id: 's1', type: 'seed', name: 'Bhindi (Okra) Hybrid Seeds Lady Finger F1 Vegetable Seeds', image: '/images/products/bhindi-seeds.jpg', category: 'Vegetable', price: 359, originalPrice: 599, discount: 40, reviews: 31 },
      { id: 's2', type: 'seed', name: 'Watermelon Hybrid Seeds Sugar Baby F1 Fruit', image: '/images/products/watermelon-seeds.jpg', category: 'Fruit', price: 269, originalPrice: 449, discount: 40, reviews: 18 },
      { id: 's3', type: 'seed', name: 'Chilli Hybrid Seeds Hot Pepper F1 Super Teja Vegetable Seeds', image: '/images/products/chilli-seeds.jpg', category: 'Vegetable', price: 269, originalPrice: 449, discount: 40, reviews: 12 },
      { id: 's4', type: 'seed', name: 'Tomato Hybrid Seeds Cherry Red Tomato F1 Vegetable Seeds', image: '/images/products/tomato-seeds.jpg', category: 'Vegetable', price: 299, originalPrice: 499, discount: 40, reviews: 23 },
    ];

    const fertilizerProducts = [
      { id: 'f1', type: 'fertilizer', name: 'Noble Zyme Unique Soil Conditioner Noble Crop Science', image: '/images/products/noble-zyme.jpg', category: 'Soil Conditioner', price: 440, originalPrice: 550, discount: 20, reviews: 15 },
      { id: 'f2', type: 'fertilizer', name: 'Calcium Nitrate Katyayani', image: '/images/products/calcium-nitrate.jpg', category: 'Nutrients', price: 225, originalPrice: 300, discount: 25, reviews: 27 },
      { id: 'f3', type: 'fertilizer', name: 'MYCO GOLD (VESICULAR ARBUSCULAR MYCORRHIZAL - VAM) GRANULES Jaipur Bio Fertilizers', image: '/images/products/myco-gold.jpg', category: 'Bio Fertilizer', price: 414, originalPrice: 499, discount: 17, reviews: 39 },
      { id: 'f4', type: 'fertilizer', name: 'Iron EDTA | Fe 12% EDTA Fertilizer', image: '/images/products/iron-edta.jpg', category: 'Nutrients', price: 247, originalPrice: 299, discount: 18, reviews: 42 },
    ];

    const pesticideProducts = [
      { id: 'p1', type: 'pesticide', name: 'Tata Tafgor - Dimethoate 30% EC', image: '/images/products/tafgor-tata.jpg', category: 'Insecticide', price: 320, originalPrice: 400, discount: 20, reviews: 28 },
      { id: 'p2', type: 'pesticide', name: 'Bayer Confidor - Imidacloprid 17.8% SL', image: '/images/products/confidor.jpg', category: 'Insecticide', price: 285, originalPrice: 380, discount: 25, reviews: 34 },
      { id: 'p3', type: 'pesticide', name: 'Syngenta Amistar Top - Azoxystrobin 18.2% + Difenoconazole 11.4% SC', image: '/images/products/amistar.jpg', category: 'Fungicide', price: 550, originalPrice: 650, discount: 15, reviews: 22 },
      { id: 'p4', type: 'pesticide', name: 'Bayer Antracol - Propineb 70% WP', image: '/images/products/antracol.jpg', category: 'Fungicide', price: 375, originalPrice: 450, discount: 16, reviews: 19 },
    ];

    const insecticideProducts = [
      { id: 'i1', type: 'insecticide', name: 'EM-1 Microbial Inoculant EMNZ', image: '/images/products/em-1.jpg', category: 'Microbial', price: 493, originalPrice: 1299, discount: 62, reviews: 61 },
      { id: 'i2', type: 'insecticide', name: 'Coragen Insecticide DuPont', image: '/images/products/coragen-fmc.jpg', category: 'Chemical', price: 760, originalPrice: 999, discount: 24, reviews: 7 },
      { id: 'i3', type: 'insecticide', name: 'Simodis Insecticide SWAL', image: '/images/products/simodis-syngenta.jpg', category: 'Chemical', price: 703, originalPrice: 950, discount: 26, reviews: 14 },
      { id: 'i4', type: 'insecticide', name: 'Benevia Insecticide FMC', image: '/images/products/benevia-fmc.jpg', category: 'Chemical', price: 1106, originalPrice: 1399, discount: 21, reviews: 18 },
    ];

    const equipmentProducts = [
      { id: 'e2', type: 'equipment', name: 'Manual Sprayer 5L Capacity', image: '/images/products/manual-sprayer.jpg', category: 'Sprayers', price: 849, originalPrice: 999, discount: 15, reviews: 37 },
      { id: 'e3', type: 'equipment', name: 'Drip Irrigation Starter Kit', image: '/images/products/drip-irrigation.jpg', category: 'Irrigation', price: 1649, originalPrice: 1999, discount: 18, reviews: 29 },
      { id: 'e4', type: 'equipment', name: 'Pruning Shears - Professional Grade', image: '/images/products/pruning-shears.jpg', category: 'Garden Tools', price: 649, originalPrice: 799, discount: 19, reviews: 52 },
    ];

    const allProducts = [
      ...seedProducts,
      ...fertilizerProducts,
      ...pesticideProducts,
      ...insecticideProducts,
      ...equipmentProducts
    ];

    setProducts(allProducts);
    setFilteredProducts(allProducts);

    // Extract unique categories
    const uniqueCategories = ['All', ...new Set(allProducts.map(product => product.type))];
    setCategories(uniqueCategories);
  }, []);

  // Filter and sort products
  useEffect(() => {
    let result = [...products];
    
    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(item => item.type === selectedCategory);
    }
    
    // Sort products
    switch (sortOption) {
      case 'price-low-high':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'discount':
        result.sort((a, b) => b.discount - a.discount);
        break;
      case 'reviews':
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        // Default sorting (by name)
        result.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    setFilteredProducts(result);
  }, [products, selectedCategory, sortOption]);

  const handleAddToCart = (product) => {
    addToCart(product);
    setToastMessage(`Added ${product.name.substring(0, 20)}... to cart!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleBuyNow = (product) => {
    addToCart(product);
    onNavigate('cart');
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 page-transition">
      {/* Enhanced Banner with Parallax Effect */}
      <div className="relative h-80 bg-gradient-to-r from-green-800 via-green-600 to-green-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-repeat transform scale-110 hover:scale-100 transition-transform duration-6000" style={{ backgroundImage: 'url(/images/pattern.png)' }}></div>
        </div>
        {/* Decorative circles */}
        <div className="absolute -left-20 -top-20 w-64 h-64 bg-green-500 rounded-full opacity-20 mix-blend-multiply"></div>
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-yellow-500 rounded-full opacity-20 mix-blend-multiply"></div>
        
        <div className="text-center text-white z-10 animate-fade-in max-w-4xl px-6">
          <div className="inline-block mb-3 px-4 py-1 bg-green-700/60 backdrop-blur-sm rounded-full text-sm font-semibold">Terra Vista Market</div>
          <h1 className="text-5xl font-bold mb-4 animate-slide-up">Agricultural Products</h1>
          <p className="text-xl animate-slide-up delay-200 max-w-2xl mx-auto">Explore our comprehensive range of high-quality agricultural supplies, carefully selected to help your crops thrive</p>
          <div className="flex justify-center mt-8 gap-4">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center">
              <span className="text-2xl mr-2">🌱</span>
              <span className="text-sm">Premium Seeds</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center">
              <span className="text-2xl mr-2">🧪</span>
              <span className="text-sm">Quality Fertilizers</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center">
              <span className="text-2xl mr-2">🔧</span>
              <span className="text-sm">Professional Equipment</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar for categories */}
          <div className="md:w-1/4 animate-slide-right">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6 hover:shadow-xl transition-shadow duration-300 sticky top-4">
              <h3 className="text-xl font-semibold mb-6 text-green-800 border-b border-green-200 pb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                Categories
              </h3>
              <ul className="space-y-3">
                {categories.map((category, index) => (
                  <li key={category} style={{ animationDelay: `${index * 0.1}s` }}>
                    <button
                      onClick={() => handleCategoryChange(category)}
                      className={`flex items-center w-full text-left px-4 py-3 rounded-lg transition-all duration-300 animate-fade-in ${
                        selectedCategory === category
                          ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-md'
                          : 'text-gray-700 hover:bg-green-50 border border-transparent hover:border-green-200'
                      }`}
                    >
                      <span className="mr-3 text-xl">
                        {category === 'All' && '🏠'}
                        {category === 'seed' && '🌱'}
                        {category === 'fertilizer' && '🧪'}
                        {category === 'pesticide' && '🐞'}
                        {category === 'insecticide' && '🐜'}
                        {category === 'equipment' && '🔧'}
                      </span>
                      <span>{category.charAt(0).toUpperCase() + category.slice(1)}</span>
                      {selectedCategory === category && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-auto" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
              
              {/* Added banner in sidebar */}
              <div className="mt-8 bg-gradient-to-br from-yellow-400 to-yellow-600 p-4 rounded-lg text-white shadow-lg">
                <h4 className="font-bold mb-2">Seasonal Offers!</h4>
                <p className="text-sm opacity-90">Get up to 30% off on seasonal products</p>
                <button className="mt-3 bg-white text-yellow-600 px-3 py-1 rounded text-sm font-semibold hover:bg-yellow-100 transition-colors">
                  View Offers
                </button>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="md:w-3/4 animate-slide-left">
            {/* Enhanced header with breadcrumbs and sort options */}
            <div className="bg-white p-4 rounded-xl shadow-md mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                <div className="text-sm breadcrumbs mb-4 sm:mb-0">
                  <ul className="flex items-center space-x-2">
                    <li><a className="text-green-700 hover:text-green-600" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>Home</a></li>
                    <li className="before:content-['/'] before:mr-2">All Products</li>
                    {selectedCategory !== 'All' && (
                      <li className="before:content-['/'] before:mr-2">{selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}</li>
                    )}
                  </ul>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">Sort by:</span>
                  <select
                    className="p-2 border border-green-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-300"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                  >
                    <option value="default">Default</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                    <option value="discount">Highest Discount</option>
                    <option value="reviews">Most Reviewed</option>
                  </select>
                </div>
              </div>
              
              {/* Results info row */}
              <div className="flex justify-between items-center text-sm">
                <p className="text-gray-600">Showing <span className="font-semibold">{filteredProducts.length}</span> products</p>
                
                {/* View toggle buttons - can be functional in future */}
                <div className="flex border border-gray-200 rounded-lg overflow-hidden">
                  <button className="bg-green-50 text-green-700 px-3 py-1 border border-r-0 border-gray-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                  <button className="px-3 py-1 text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Enhanced product grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                  <div 
                    key={product.id} 
                    className="bg-white rounded-xl shadow-md overflow-hidden product-card animate-fade-in group"
                    style={{ animationDelay: `${(index % 3) * 0.1 + 0.1}s` }}
                  >
                    <div className="relative overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-52 object-cover transform group-hover:scale-110 transition-transform duration-700" 
                      />
                      <div className="absolute top-0 right-0 bg-gradient-to-l from-red-500 to-red-600 text-white p-1.5 px-3 rounded-bl-lg font-semibold">
                        {product.discount}% OFF
                      </div>
                      <div className="absolute bottom-0 left-0 bg-gradient-to-r from-green-600 to-green-700 text-white p-1.5 px-3 rounded-tr-lg font-semibold">
                        {product.type.charAt(0).toUpperCase() + product.type.slice(1)}
                      </div>
                      {/* Quick view button */}
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button className="bg-white text-gray-800 px-4 py-2 rounded-lg font-semibold transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          Quick View
                        </button>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold line-clamp-2 text-gray-800 group-hover:text-green-700 transition-colors duration-300 flex-1 mr-2">{product.name}</h3>
                        <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          {(product.reviews / 10).toFixed(1)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3 flex items-center">
                        <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                          product.category === 'Vegetable' ? 'bg-green-500' : 
                          product.category === 'Fruit' ? 'bg-orange-500' : 
                          product.category === 'Chemical' ? 'bg-purple-500' : 
                          product.category === 'Nutrients' ? 'bg-blue-500' : 
                          product.category === 'Bio Fertilizer' ? 'bg-teal-500' : 
                          product.category === 'Soil Conditioner' ? 'bg-amber-500' : 
                          product.category === 'Microbial' ? 'bg-indigo-500' : 
                          product.category === 'Fungicide' ? 'bg-rose-500' : 
                          product.category === 'Insecticide' ? 'bg-red-500' : 
                          product.category === 'Garden Tools' ? 'bg-cyan-500' : 
                          product.category === 'Sprayers' ? 'bg-lime-500' : 
                          product.category === 'Irrigation' ? 'bg-sky-500' : 'bg-gray-500'
                        }`}></span>
                        {product.category}
                      </p>
                      <div className="flex items-center mb-3">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-sm">★</span>
                          ))}
                        </div>
                        <span className="text-xs text-gray-600 ml-2">({product.reviews} reviews)</span>
                      </div>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <span className="text-xl font-bold text-green-700">₹{product.price}</span>
                          <span className="text-sm text-gray-500 line-through ml-2">₹{product.originalPrice}</span>
                        </div>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Save ₹{product.originalPrice - product.price}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-2.5 px-4 rounded-lg text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-md flex items-center justify-center"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          Add to Cart
                        </button>
                        <button
                          onClick={() => handleBuyNow(product)}
                          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-2.5 px-4 rounded-lg text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-md flex items-center justify-center"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-12 text-center bg-white rounded-xl shadow-md">
                  <div className="text-6xl mb-4">😔</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No products found</h3>
                  <p className="text-gray-600">Try changing your search or filter criteria</p>
                </div>
              )}
            </div>
            
            {/* Added pagination */}
            {filteredProducts.length > 0 && (
              <div className="flex justify-center mt-10">
                <div className="flex rounded-lg overflow-hidden shadow-sm">
                  <button className="bg-white px-4 py-2 border border-r-0 border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button className="bg-green-600 px-4 py-2 text-white font-medium">1</button>
                  <button className="bg-white px-4 py-2 border border-gray-200 border-l-0 border-r-0 text-gray-700 hover:bg-gray-50">2</button>
                  <button className="bg-white px-4 py-2 border border-gray-200 border-l-0 border-r-0 text-gray-700 hover:bg-gray-50">3</button>
                  <button className="bg-white px-4 py-2 border border-gray-200 border-l-0 text-gray-700 hover:bg-gray-50">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced footer banner */}
      <div className="bg-gradient-to-r from-green-800 to-green-900 py-12 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold text-white mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-green-200">Get updates on new products and seasonal offers</p>
            </div>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-3 rounded-l-lg w-64 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-r-lg font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Toast Notification */}
      {showToast && (
        <div className="fixed bottom-8 right-8 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-4 rounded-xl shadow-2xl animate-fade-in-out flex items-center">
          <div className="bg-white bg-opacity-30 rounded-full p-2 mr-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h4 className="font-bold">Added to Cart!</h4>
            <p className="text-sm opacity-90">{toastMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllProducts; 