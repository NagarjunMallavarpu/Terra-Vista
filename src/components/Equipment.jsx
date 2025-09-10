import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import { FaStar, FaLeaf, FaTractor, FaTools, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Equipment = ({ onNavigate }) => {
  // State for selected category, sorting, and toast notifications
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [displayProducts, setDisplayProducts] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const equipmentProducts = [
    {
      id: 'e1',
      name: "Tractor's",
      image: "/images/products/tractor.jpg",
      discount: "15% Off",
      price: 127500.00,
      oldPrice: 150000.00,
      saveAmount: 22500.00,
      reviews: 78,
      category: "Tractors",
      type: "equipment",
      priceRange: "₹10,000 - ₹150,000",
      description: "Used for pulling heavy agricultural machinery."
    },
    {
      id: 'e2',
      name: "Seed Drill's",
      image: "/images/products/seed-drill.jpg",
      discount: "10% Off",
      price: 36000.00,
      oldPrice: 40000.00,
      saveAmount: 4000.00,
      reviews: 42,
      category: "Planting Equipment",
      type: "equipment",
      priceRange: "₹2,000 - ₹40,000",
      description: "Sows seeds evenly and accurately in rows."
    },
    {
      id: 'e3',
      name: "Plow's",
      image: "/images/products/plow.jpg",
      discount: "8% Off",
      price: 13800.00,
      oldPrice: 15000.00,
      saveAmount: 1200.00,
      reviews: 56,
      category: "Tillage Equipment",
      type: "equipment",
      priceRange: "₹1,000 - ₹15,000",
      description: "Turns and breaks soil for planting crops."
    },
    {
      id: 'e4',
      name: "Combine Harvester's",
      image: "/images/products/combine-harvester.jpg",
      discount: "12% Off",
      price: 440000.00,
      oldPrice: 500000.00,
      saveAmount: 60000.00,
      reviews: 34,
      category: "Harvesting Equipment",
      type: "equipment",
      priceRange: "₹100,000 - ₹500,000",
      description: "Harvests, threshes, and cleans grain crops."
    },
    {
      id: 'e5',
      name: "Rotavator",
      image: "/images/products/rotavator.jpg",
      discount: "20% Off",
      price: 68000.00,
      oldPrice: 85000.00,
      saveAmount: 17000.00,
      reviews: 63,
      category: "Tillage Equipment",
      type: "equipment",
      priceRange: "₹45,000 - ₹90,000",
      description: "Pulverizes soil and mixes crop residue for better seed bed preparation."
    },
    {
      id: 'e6',
      name: "Power Sprayer",
      image: "/images/products/power-sprayer.jpg",
      discount: "25% Off",
      price: 7500.00,
      oldPrice: 10000.00,
      saveAmount: 2500.00,
      reviews: 89,
      category: "Spraying Equipment",
      type: "equipment",
      priceRange: "₹3,000 - ₹15,000",
      description: "Applies pesticides and fertilizers efficiently to crops."
    },
    {
      id: 'e7',
      name: "Cultivator",
      image: "/images/products/cultivator.jpg",
      discount: "18% Off",
      price: 8200.00,
      oldPrice: 10000.00,
      saveAmount: 1800.00,
      reviews: 47,
      category: "Tillage Equipment",
      type: "equipment",
      priceRange: "₹5,000 - ₹12,000",
      description: "Loosens soil and uproots weeds between growing crops."
    },
    {
      id: 'e8',
      name: "Thresher",
      image: "/images/products/thresher.jpg",
      discount: "15% Off",
      price: 59500.00,
      oldPrice: 70000.00,
      saveAmount: 10500.00,
      reviews: 52,
      category: "Harvesting Equipment",
      type: "equipment",
      priceRange: "₹40,000 - ₹80,000",
      description: "Separates grain from stalks and husks."
    },
    {
      id: 'e9',
      name: "Disc Harrow",
      image: "/images/products/disc-harrow.jpg",
      discount: "10% Off",
      price: 27000.00,
      oldPrice: 30000.00,
      saveAmount: 3000.00,
      reviews: 38,
      category: "Tillage Equipment",
      type: "equipment",
      priceRange: "₹20,000 - ₹40,000",
      description: "Breaks up and smooths plowed ground in preparation for planting."
    },
    {
      id: 'e10',
      name: "Paddy Transplanter",
      image: "/images/products/paddy-transplanter.jpg",
      discount: "22% Off",
      price: 117000.00,
      oldPrice: 150000.00,
      saveAmount: 33000.00,
      reviews: 31,
      category: "Planting Equipment",
      type: "equipment",
      priceRange: "₹80,000 - ₹200,000",
      description: "Plants rice seedlings in paddy fields with precise spacing."
    },
    {
      id: 'e11',
      name: "Drip Irrigation System",
      image: "/images/products/drip-irrigation.jpg",
      discount: "30% Off",
      price: 14000.00,
      oldPrice: 20000.00,
      saveAmount: 6000.00,
      reviews: 76,
      category: "Irrigation Equipment",
      type: "equipment",
      priceRange: "₹10,000 - ₹30,000",
      description: "Water-saving irrigation system that delivers water directly to plant roots."
    },
    {
      id: 'e12',
      name: "Power Weeder",
      image: "/images/products/power-weeder.jpg",
      discount: "15% Off",
      price: 38250.00,
      oldPrice: 45000.00,
      saveAmount: 6750.00,
      reviews: 42,
      category: "Weeding Equipment",
      type: "equipment",
      priceRange: "₹30,000 - ₹50,000",
      description: "Mechanical weeding machine for row crops that saves labor and time."
    }
  ];

  // Initialize displayProducts on component mount
  useEffect(() => {
    setDisplayProducts(equipmentProducts);
  }, []);

  // Function to sort products
  const sortProducts = (products, sortType) => {
    const productsCopy = [...products]; // Create a new copy to avoid mutating state directly
    
    switch (sortType) {
      case 'price-low':
        return productsCopy.sort((a, b) => a.price - b.price);
      case 'price-high':
        return productsCopy.sort((a, b) => b.price - a.price);
      case 'popular':
      case 'popularity': // Handle both variants
        return productsCopy.sort((a, b) => b.reviews - a.reviews);
      case 'discount':
        return productsCopy.sort((a, b) => {
          const discountA = ((a.oldPrice - a.price) / a.oldPrice) * 100;
          const discountB = ((b.oldPrice - b.price) / b.oldPrice) * 100;
          return discountB - discountA;
        });
      default:
        return productsCopy.sort((a, b) => a.id.localeCompare(b.id));
    }
  };

  // Filter and sort products when category or sort option changes
  useEffect(() => {
    let filtered = equipmentProducts;
    if (selectedCategory !== 'All') {
      filtered = equipmentProducts.filter(product => 
        product.category === selectedCategory
      );
    }
    
    setDisplayProducts(sortProducts(filtered, sortBy));
  }, [selectedCategory, sortBy]);

  // Handle Add to Cart
  const handleAddToCart = async (product) => {
    const { success, message } = await addToCart(product);
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Handle Buy Now
  const handleBuyNow = async (product) => {
    const { success, message } = await addToCart(product);
    if (success) {
      navigate('/cart');
    } else {
      setToastMessage(message);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  // Create categories list dynamically
  const categories = ['All', ...new Set(equipmentProducts.map(product => product.category))];

  // Handle wishlist click
  const handleWishlistClick = (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    console.log(`Added product ${productId} to wishlist`);
    
    // Display toast
    setShowToast(true);
    setToastMessage("Added to wishlist!");
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <div className="equipment-container min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 relative overflow-hidden">
      {/* Toast notification */}
      {showToast && (
        <div className="fixed bottom-4 right-4 bg-amber-600 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in-up">
          {toastMessage}
        </div>
      )}
      
      {/* Decorative Elements */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute top-1/3 -left-32 w-64 h-64 bg-orange-200 rounded-full opacity-20 blur-3xl"></div>
      
      {/* Banner */}
      <div className="relative w-full h-64 bg-gradient-to-r from-amber-600 to-orange-500 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('/images/pattern.png')] bg-repeat"></div>
        <div className="absolute bottom-0 right-0 w-full h-16 bg-gradient-to-t from-amber-50 to-transparent"></div>
        
        {/* Farm Equipment Illustrations */}
        <div className="absolute bottom-5 right-5">
          <FaTractor className="text-white text-6xl opacity-30" />
        </div>
        <div className="absolute top-10 right-20">
          <FaTools className="text-white text-4xl opacity-20" />
        </div>
        
        {/* Header Content */}
        <div className="container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 animate-fade-in">
            Farm Equipment
          </h1>
          <p className="text-amber-100 max-w-xl animate-slide-up">
            Professional-grade equipment for every farming need. Durable, reliable, and designed for optimal performance.
          </p>
          
          <div className="flex gap-3 mt-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white bg-opacity-20 text-amber-50 text-sm">
              <FaLeaf className="mr-1" /> Premium Quality
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white bg-opacity-20 text-amber-50 text-sm">
              <FaTools className="mr-1" /> Durable Build
            </span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Product Categories */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-1/4">
            <div className="bg-white rounded-xl shadow-md p-5 mb-6 transform transition-all duration-300 hover:shadow-lg border border-amber-100">
              <h3 className="text-xl font-semibold text-amber-800 mb-4 border-b border-amber-100 pb-2">Categories</h3>
              <ul className="space-y-2">
                <li 
                  className={`cursor-pointer px-4 py-2 rounded-lg transition-all duration-300 flex items-center ${selectedCategory === 'All' ? 'bg-amber-100 text-amber-800 font-medium' : 'hover:bg-amber-50'}`}
                  onClick={() => setSelectedCategory('All')}
                >
                  <span className="w-8">🌾</span> All Equipment
                </li>
                <li 
                  className={`cursor-pointer px-4 py-2 rounded-lg transition-all duration-300 flex items-center ${selectedCategory === 'Tractors' ? 'bg-amber-100 text-amber-800 font-medium' : 'hover:bg-amber-50'}`}
                  onClick={() => setSelectedCategory('Tractors')}
                >
                  <span className="w-8">🚜</span> Tractors
                </li>
                <li 
                  className={`cursor-pointer px-4 py-2 rounded-lg transition-all duration-300 flex items-center ${selectedCategory === 'Harvesting Equipment' ? 'bg-amber-100 text-amber-800 font-medium' : 'hover:bg-amber-50'}`}
                  onClick={() => setSelectedCategory('Harvesting Equipment')}
                >
                  <span className="w-8">🌾</span> Harvesting Equipment
                </li>
                <li 
                  className={`cursor-pointer px-4 py-2 rounded-lg transition-all duration-300 flex items-center ${selectedCategory === 'Spraying Equipment' ? 'bg-amber-100 text-amber-800 font-medium' : 'hover:bg-amber-50'}`}
                  onClick={() => setSelectedCategory('Spraying Equipment')}
                >
                  <span className="w-8">💦</span> Spraying Equipment
                </li>
                <li 
                  className={`cursor-pointer px-4 py-2 rounded-lg transition-all duration-300 flex items-center ${selectedCategory === 'Tillage Equipment' ? 'bg-amber-100 text-amber-800 font-medium' : 'hover:bg-amber-50'}`}
                  onClick={() => setSelectedCategory('Tillage Equipment')}
                >
                  <span className="w-8">⚒️</span> Tillage Equipment
                </li>
                <li 
                  className={`cursor-pointer px-4 py-2 rounded-lg transition-all duration-300 flex items-center ${selectedCategory === 'Planting Equipment' ? 'bg-amber-100 text-amber-800 font-medium' : 'hover:bg-amber-50'}`}
                  onClick={() => setSelectedCategory('Planting Equipment')}
                >
                  <span className="w-8">🌱</span> Planting Equipment
                </li>
                <li 
                  className={`cursor-pointer px-4 py-2 rounded-lg transition-all duration-300 flex items-center ${selectedCategory === 'Irrigation Equipment' ? 'bg-amber-100 text-amber-800 font-medium' : 'hover:bg-amber-50'}`}
                  onClick={() => setSelectedCategory('Irrigation Equipment')}
                >
                  <span className="w-8">💧</span> Irrigation Equipment
                </li>
                <li 
                  className={`cursor-pointer px-4 py-2 rounded-lg transition-all duration-300 flex items-center ${selectedCategory === 'Weeding Equipment' ? 'bg-amber-100 text-amber-800 font-medium' : 'hover:bg-amber-50'}`}
                  onClick={() => setSelectedCategory('Weeding Equipment')}
                >
                  <span className="w-8">🪴</span> Weeding Equipment
                </li>
              </ul>
            </div>

            {/* Seasonal Promo */}
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl shadow-md p-5 text-white relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 text-8xl opacity-20">
                <FaTractor />
              </div>
              <h3 className="text-xl font-bold mb-2">Harvest Season Sale</h3>
              <p className="text-amber-100 mb-3">Save up to 30% on select equipment!</p>
              <button className="flex items-center text-sm font-medium bg-white text-amber-700 px-3 py-1 rounded-lg hover:bg-amber-100 transition-colors">
                View Offers <FaArrowRight className="ml-2" />
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:w-3/4">
            {/* Sort Options */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-amber-800">
                {selectedCategory === 'All' ? 'All Equipment' : selectedCategory}
              </h2>
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">Sort by:</span>
                <select 
                  className="border border-amber-200 rounded-lg px-3 py-1 bg-white text-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-300"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="default">Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="popularity">Popularity</option>
                  <option value="discount">Discount</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {displayProducts.map((product, index) => (
                <div 
                  key={product.id} 
                  className="bg-white rounded-xl shadow-sm border border-amber-100 overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-1 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Product Image */}
                  <div className="relative h-48 overflow-hidden bg-amber-50">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-contain p-4 transition-transform duration-300 hover:scale-105"
                    />
                    {product.discount && (
                      <div className="absolute top-2 right-2 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        {product.discount}
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-white to-transparent"></div>
                  </div>
                  
                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-amber-900 mb-1 line-clamp-2 h-14">
                      {product.name}
                    </h3>
                    
                    <div className="flex items-center mb-2">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <FaStar 
                            key={i} 
                            className={i < Math.floor(product.reviews / 20) ? 'text-amber-400' : 'text-gray-200'} 
                            size={14}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500 ml-1">
                        ({product.reviews} reviews)
                      </span>
                    </div>
                    
                    <div className="mb-2 text-sm text-gray-600">
                      <p className="line-clamp-2">{product.description}</p>
                    </div>
                    
                    <div className="flex justify-between items-end mt-4">
                      <div className="flex flex-col">
                        <span className="text-amber-900 font-bold text-lg">₹{product.price.toLocaleString()}</span>
                        {product.oldPrice > product.price && (
                          <span className="text-gray-500 text-xs line-through">₹{product.oldPrice.toLocaleString()}</span>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <button 
                          onClick={() => handleAddToCart(product)}
                          className="w-full bg-amber-100 hover:bg-amber-200 text-amber-800 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                        >
                          Add to Cart
                        </button>
                        <button 
                          onClick={() => handleBuyNow(product)}
                          className="w-full bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                        >
                          Buy Now
                        </button>
                      </div>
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
};

export default Equipment; 