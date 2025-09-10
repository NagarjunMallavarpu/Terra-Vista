import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';

function Insecticides({ onNavigate }) {
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const insecticideProducts = [
    {
      id: 1,
      name: "Tafgor Insecticide Tata Rallis",
      image: "/images/products/tafgor-tata.jpg",
      discount: "34% Off",
      price: 223.00,
      oldPrice: 355.00,
      saveAmount: 122.00,
      reviews: 64,
      category: "Insecticides",
      type: "insecticide"
    },
    {
      id: 2,
      name: "Delegate Insecticide Corteva Agriscience",
      image: "/images/products/delegate-corteva.jpg",
      discount: "12% Off",
      price: 1338.00,
      oldPrice: 1520.00,
      saveAmount: 190.00,
      reviews: 79,
      category: "Insecticides",
      type: "insecticide"
    },
    {
      id: 3,
      name: "Monostar Insecticide SWAL",
      image: "/images/products/monostar-swal.jpg",
      discount: "35% Off",
      price: 170.00,
      oldPrice: 260.00,
      saveAmount: 90.00,
      reviews: 28,
      category: "Insecticides",
      type: "insecticide"
    },
    {
      id: 4,
      name: "Omite Insecticide Dhanuka",
      image: "/images/products/omite-dhanuka.jpg",
      discount: "7% Off",
      price: 411.00,
      oldPrice: 442.00,
      saveAmount: 31.00,
      reviews: 56,
      category: "Insecticides",
      type: "insecticide"
    },
    {
      id: 5,
      name: "EM-1 Insecticide Dhanuka.",
      image: "/images/products/em-1-dhanuka.jpg",
      discount: "62% Off",
      price: 209.00,
      oldPrice: 551.00,
      saveAmount: 342.00,
      reviews: 61,
      category: "Insecticides",
      type: "insecticide"
    },
    {
      id: 6,
      name: "Coragen Insecticide FMC",
      image: "/images/products/coragen-fmc.jpg",
      discount: "24% Off",
      price: 167.00,
      oldPrice: 220.00,
      saveAmount: 53.00,
      reviews: 7,
      category: "Insecticides",
      type: "insecticide"
    },
    {
      id: 7,
      name: "Simodis Insecticide Syngenta",
      image: "/images/products/simodis-syngenta.jpg",
      discount: "26% Off",
      price: 735.00,
      oldPrice: 999.00,
      saveAmount: 264.00,
      reviews: 14,
      category: "Insecticides",
      type: "insecticide"
    },
    {
      id: 8,
      name: "Benevia Insecticide FMC",
      image: "/images/products/benevia-fmc.jpg",
      discount: "21% Off",
      price: 848.00,
      oldPrice: 1075.00,
      saveAmount: 227.00,
      reviews: 18,
      category: "Insecticides",
      type: "insecticide"
    },
    {
      id: 9,
      name: "Keefun Insecticide PI Industries",
      image: "/images/products/keefun-pi.jpg",
      discount: "47% Off",
      price: 584.00,
      oldPrice: 1093.00,
      saveAmount: 509.00,
      reviews: 41,
      category: "Insecticides",
      type: "insecticide"
    },
    {
      id: 10,
      name: "Decide Insecticide Dhanuka",
      image: "/images/products/decide-dhanuka.jpg",
      discount: "6% Off",
      price: 723.00,
      oldPrice: 771.00,
      saveAmount: 48.00,
      reviews: 50,
      category: "Insecticides",
      type: "insecticide"
    },
    {
      id: 11,
      name: "Markar Insecticide Dhanuka",
      image: "/images/products/markar-dhanuka.jpg",
      discount: "40% Off",
      price: 291.00,
      oldPrice: 366.00,
      saveAmount: 147.00,
      reviews: 4,
      category: "Insecticides",
      type: "insecticide"
    },
    {
      id: 12,
      name: "Fame Insecticide Bayer",
      image: "/images/products/fame-bayer.jpg",
      discount: "45% Off",
      price: 299.00,
      oldPrice: 360.00,
      saveAmount: 61.00,
      reviews: 94,
      category: "Insecticides",
      type: "insecticide"
    }
  ];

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
    <div>
      {/* Banner section */}
      <div className="bg-red-700 py-6 px-6">
        <h1 className="text-3xl font-bold text-yellow-400 mb-2">PESTICIDE'S</h1>
        <div className="w-full h-0.5 bg-white mt-2"></div>
      </div>
      
      {/* Toast notification */}
      {showToast && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50 animate-fade-in-up">
          {toastMessage}
        </div>
      )}
      
      {/* Main content with sidebar */}
      <div className="flex">
        {/* Left sidebar - Categories */}
        <div className="w-64 bg-yellow-500 min-h-screen p-4">
          <h2 className="text-xl font-semibold mb-4 text-black">Categories</h2>
          <ul>
            <li className="py-2">
              <a href="#" onClick={(e) => {
                e.preventDefault();
                window.location.href = '/insecticides';
              }} className="text-black hover:underline">Insecticides</a>
            </li>
            <li className="py-2">
              <a href="#" className="text-black hover:underline">Chemical Insecticides</a>
            </li>
            <li className="py-2">
              <a href="#" className="text-black hover:underline">Organic Pest Control</a>
            </li>
            <li className="py-2">
              <a href="#" className="text-black hover:underline">Bio Pesticides</a>
            </li>
            <li className="py-2">
              <a href="#" className="text-black hover:underline">Traps & Lures</a>
            </li>
          </ul>
        </div>

        {/* Main content area */}
        <div className="flex-1">
          {/* Filter and Sort controls */}
          <div className="bg-gray-100 py-3 px-6 flex justify-between items-center">
            <button className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded">
              Suggested Products
            </button>
            
            <select className="border border-gray-300 rounded py-2 px-4 bg-white">
              <option>Sort by</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Most Popular</option>
              <option>Highest Rated</option>
            </select>
          </div>
          
          {/* Products Grid */}
          <div className="p-6 bg-transparent">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {insecticideProducts.map(product => (
                <div key={product.id} className="border border-gray-200 rounded-lg shadow-md overflow-hidden bg-white">
                  <div className="relative">
                    {product.discount && (
                      <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm">
                        {product.discount}
                      </span>
                    )}
                    <button className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                    <img src={product.image || "https://via.placeholder.com/300x300?text=Product"} alt={product.name} className="w-full h-48 object-contain p-4" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                    
                    {/* Price info */}
                    <div className="mb-3">
                      <div className="flex items-center">
                        <span className="text-lg font-bold text-green-600">Rs.{product.price.toFixed(2)}</span>
                        <span className="ml-2 text-sm text-gray-500 line-through">Rs.{product.oldPrice.toFixed(2)}</span>
                      </div>
                      <div className="text-sm text-red-500">save Rs.{product.saveAmount.toFixed(2)}</div>
                    </div>
                    
                    {/* Star ratings */}
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400">
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span className={product.reviews > 30 ? "text-yellow-400" : "text-gray-300"}>★</span>
                      </div>
                      <span className="ml-2 text-sm text-gray-600">{product.reviews} reviews</span>
                    </div>
                    
                    {/* Buttons */}
                    <div className="flex gap-2">
                      <button 
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded text-sm transition-colors"
                        onClick={() => handleAddToCart(product)}
                      >
                        Add to Cart
                      </button>
                      <button 
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded text-sm transition-colors"
                        onClick={() => handleBuyNow(product)}
                      >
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

export default Insecticides; 