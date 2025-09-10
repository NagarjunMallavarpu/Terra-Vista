import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';

function Search({ searchQuery, onNavigate }) {
  const { addToCart } = useCart();
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Combine all product data for search
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      
      // Import product data from different components
      // In a real app, this would be an API call to a backend server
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
        // More fertilizer products would be here
      ];
      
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
        // More pesticide products would be here
      ];
      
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
        // More seed products would be here
      ];
      
      const insecticideProducts = [
        {
          id: 'i1',
          name: "EM-1 Effective Microorganism",
          image: "/images/products/em-1.jpg",
          discount: "62% Off",
          price: 525.00,
          oldPrice: 1375.00,
          saveAmount: 850.00,
          reviews: 61,
          category: "Insecticides",
          type: "insecticide"
        },
        {
          id: 'i2',
          name: "Coragen",
          image: "/images/products/coragen.jpg",
          discount: "24% Off",
          price: 725.00,
          oldPrice: 950.00,
          saveAmount: 225.00,
          reviews: 7,
          category: "Insecticides",
          type: "insecticide"
        },
        // More insecticide products would be here
      ];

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
          type: "equipment"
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
          type: "equipment"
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
          type: "equipment"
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
          type: "equipment"
        }
      ];

      // Combine all products
      const allProducts = [
        ...fertilizerProducts,
        ...pesticideProducts,
        ...seedProducts,
        ...insecticideProducts,
        ...equipmentProducts
      ];
      
      // Filter products based on search query
      if (searchQuery.trim() === '') {
        setSearchResults([]);
      } else {
        const lowerCaseQuery = searchQuery.toLowerCase();
        const results = allProducts.filter(product => 
          product.name.toLowerCase().includes(lowerCaseQuery) ||
          product.category.toLowerCase().includes(lowerCaseQuery)
        );
        setSearchResults(results);
      }
      
      setIsLoading(false);
    };

    fetchProducts();
  }, [searchQuery]);

  // Handle product click
  const handleProductClick = (product) => {
    // Navigate to the product's category page
    if (product.type === 'equipment') {
      onNavigate('equipment');
    } else {
      onNavigate(product.type + 's'); // e.g., 'fertilizer' becomes 'fertilizers'
    }
  };

  // Handle Add to Cart
  const handleAddToCart = (e, product) => {
    e.stopPropagation(); // Prevent navigating to product page
    addToCart(product);
    
    // Show toast/notification
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50 animate-fade-in-up';
    toast.textContent = `${product.name} added to cart`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add('animate-fade-out');
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 500);
    }, 2000);
  };
  
  // Handle Buy Now
  const handleBuyNow = (e, product) => {
    e.stopPropagation(); // Prevent navigating to product page
    addToCart(product);
    // Navigate to cart page
    onNavigate('cart');
  };

  if (isLoading) {
    return <div className="p-8 text-center">Loading search results...</div>;
  }

  if (searchResults.length === 0 && searchQuery.trim() !== '') {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Search Results</h2>
        <p>No products found matching "{searchQuery}"</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Search Results for "{searchQuery}"</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {searchResults.map(product => (
          <div 
            key={product.id} 
            className="border rounded-lg shadow-md overflow-hidden bg-white flex flex-col h-full cursor-pointer"
            onClick={() => handleProductClick(product)}
          >
            <div className="relative">
              {product.discount && (
                <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm">
                  {product.discount}
                </span>
              )}
              <img 
                src={product.image || "https://via.placeholder.com/300x300?text=Product"} 
                alt={product.name} 
                className="w-full h-48 object-contain p-4"
              />
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="text-sm text-blue-600 uppercase mb-1">{product.type}</div>
              <h3 className="text-lg font-semibold mb-2 line-clamp-2 h-14">{product.name}</h3>
              
              {/* Star ratings */}
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span className={product.reviews > 30 ? "text-yellow-400" : "text-gray-300"}>★</span>
                </div>
                <span className="ml-2 text-sm text-gray-600">{product.reviews} reviews</span>
              </div>
              
              {/* Price info */}
              <div className="mt-auto mb-4">
                <div className="flex items-center">
                  <span className="text-xl font-bold text-green-600">Rs.{product.price.toFixed(2)}</span>
                  <span className="ml-2 text-sm text-gray-500 line-through">Rs.{product.oldPrice.toFixed(2)}</span>
                </div>
                <div className="text-sm text-red-500">save Rs.{product.saveAmount.toFixed(2)}</div>
              </div>
              
              {/* Buttons */}
              <div className="flex gap-3 mt-auto">
                <button 
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded font-medium"
                  onClick={(e) => handleAddToCart(e, product)}
                >
                  Add to Cart
                </button>
                <button 
                  className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded font-medium"
                  onClick={(e) => handleBuyNow(e, product)}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search; 