import React from 'react';

const Home = ({ onNavigate }) => {
  const handleExploreClick = () => {
    // Navigate to all-products page when clicked
    onNavigate('all-products');
  };

  return (
    <div className="relative">
      {/* Hero Section with Parallax Effect */}
      <div className="relative min-h-[650px] flex items-center justify-center bg-cover bg-center bg-fixed" 
           style={{ backgroundImage: 'url(/images/home-banner.jpg)' }}>
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/80 via-green-900/70 to-blue-900/80"></div>
        
        {/* Decorative Elements */}
        <div className="absolute left-0 top-0 w-full h-full overflow-hidden">
          <div className="absolute -left-16 -top-16 w-64 h-64 bg-yellow-500 rounded-full opacity-20 mix-blend-multiply"></div>
          <div className="absolute -right-20 bottom-1/4 w-80 h-80 bg-green-500 rounded-full opacity-20 mix-blend-multiply"></div>
        </div>
        
        <div className="container mx-auto relative z-10 text-center text-white p-6 max-w-5xl">
          <div className="inline-block px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-5 animate-fade-in">Welcome to Terra Vista Market</div>
          <h1 className="text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-green-300 animate-slide-up leading-tight">
            Premium Agricultural Solutions
          </h1>
          <p className="text-xl mb-8 animate-slide-up delay-200 max-w-3xl mx-auto leading-relaxed">
            Your One-Stop Shop for High-Quality Seeds, Fertilizers, Pesticides, and Farming Equipment, 
            designed to help your crops thrive and maximize your yield.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12 animate-slide-up delay-300">
            <button 
              onClick={handleExploreClick}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 px-10 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center"
            >
              <span className="mr-2">Explore Products</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <button 
              onClick={() => onNavigate('about')}
              className="bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-4 px-10 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Learn More
            </button>
          </div>
          
          {/* Animated features section with improved styling */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              { title: "Premium Products", icon: "🌱", description: "Highest quality agricultural supplies", delay: "delay-400" },
              { title: "Expert Advice", icon: "👨‍🌾", description: "Guidance from farming specialists", delay: "delay-500" },
              { title: "Fast Delivery", icon: "🚚", description: "Quick shipping to your location", delay: "delay-600" }
            ].map((feature, index) => (
              <div key={index} className={`bg-white/10 backdrop-blur-sm p-6 rounded-xl shadow-lg animate-slide-up ${feature.delay} group hover:bg-white/20 transition-all duration-300 transform hover:scale-105`}>
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/80">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Product Categories Section */}
      <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Product Categories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore our wide range of agricultural products designed to meet all your farming needs</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Seeds", image: "/images/categories/seeds.jpg", icon: "🌱", color: "from-green-500 to-green-600" },
              { name: "Fertilizers", image: "/images/categories/fertilizers.jpg", icon: "🧪", color: "from-blue-500 to-blue-600" },
              { name: "Pesticides", image: "/images/categories/pesticides.jpg", icon: "🐛", color: "from-yellow-500 to-yellow-600" },
              { name: "Equipment", image: "/images/categories/tools.jpg", icon: "🔧", color: "from-red-500 to-red-600" }
            ].map((category, index) => (
              <div 
                key={index} 
                className="relative rounded-xl shadow-lg overflow-hidden group cursor-pointer"
                onClick={() => onNavigate(category.name.toLowerCase())}
              >
                <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-30 transition-opacity duration-300"></div>
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                  <span className="text-4xl mb-3">{category.icon}</span>
                  <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                  <div className="w-0 group-hover:w-32 h-1 bg-white transition-all duration-300"></div>
                </div>
                <div className={`absolute -bottom-12 left-0 right-0 bg-gradient-to-r ${category.color} text-white text-center py-3 transform group-hover:translate-y-[-3rem] transition-transform duration-300`}>
                  <span className="font-medium">View Products</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Featured Products Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Products</h2>
              <p className="text-gray-600 max-w-2xl">Our most popular products, handpicked for quality and performance</p>
            </div>
            <button 
              onClick={() => onNavigate('all-products')}
              className="mt-6 md:mt-0 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center"
            >
              View All Products
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[
              { id: 1, name: "Premium Vegetable Seeds Mix", image: "/images/products/bhindi-seeds.jpg", price: "₹359", originalPrice: "₹599", category: "Seeds", discount: "40%" },
              { id: 2, name: "Organic Bio Fertilizer", image: "/images/products/myco-gold.jpg", price: "₹414", originalPrice: "₹499", category: "Fertilizers", discount: "17%" },
              { id: 3, name: "Professional Drip Irrigation Kit", image: "/images/products/drip-irrigation.jpg", price: "₹1649", originalPrice: "₹1999", category: "Equipment", discount: "18%" },
              { id: 4, name: "Organic Pest Control Solution", image: "/images/products/coragen-fmc.jpg", price: "₹760", originalPrice: "₹999", category: "Pesticides", discount: "24%" },
            ].map((product, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-52 object-cover transform group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute top-0 right-0 bg-red-500 text-white px-3 py-1 rounded-bl-lg font-semibold">
                    {product.discount} OFF
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-medium text-green-600">{product.category}</span>
                    <div className="flex text-yellow-400 text-sm">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-green-700 transition-colors">{product.name}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <div>
                      <span className="text-xl font-bold text-gray-800">{product.price}</span>
                      <span className="text-sm text-gray-500 line-through ml-2">{product.originalPrice}</span>
                    </div>
                    <button 
                      onClick={() => onNavigate('all-products')}
                      className="bg-green-50 text-green-700 hover:bg-green-100 p-2 rounded-full transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Testimonials Section */}
      <div className="bg-gradient-to-r from-green-700 to-green-900 py-20 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-green-200 max-w-2xl mx-auto">Hear from farmers who have transformed their agricultural practices with our products</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Rajesh Kumar", location: "Punjab", image: "/images/profiles/farmer1.jpg", quote: "The seeds I purchased yielded a crop that exceeded my expectations. Will definitely buy again!" },
              { name: "Anita Sharma", location: "Maharashtra", image: "/images/profiles/farmer2.jpg", quote: "Their organic fertilizers have transformed my soil health. My crops have never looked better." },
              { name: "Sunil Patel", location: "Gujarat", image: "/images/profiles/farmer3.jpg", quote: "The irrigation system was easy to install and has saved me countless hours of manual watering." },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
                <div className="flex items-center mb-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden mr-4">
                    <img src={testimonial.image || `https://ui-avatars.com/api/?name=${testimonial.name}&background=0D8ABC&color=fff`} alt={testimonial.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">{testimonial.name}</h4>
                    <p className="text-green-200">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-white/90 italic">"{testimonial.quote}"</p>
                <div className="mt-4 flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Call to Action Section */}
      <div className="bg-gray-100 py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-gradient-to-r from-green-600 to-green-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 p-12 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Boost Your Agricultural Productivity?</h2>
                <p className="text-green-200 mb-8">Join thousands of satisfied farmers who have improved their yields with our premium products.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={handleExploreClick}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-lg transition-colors"
                  >
                    Shop Now
                  </button>
                  <button 
                    onClick={() => onNavigate('about')}
                    className="bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-3 px-8 rounded-lg transition-colors"
                  >
                    Contact Us
                  </button>
                </div>
              </div>
              <div className="md:w-1/2 relative min-h-[300px]">
                <img 
                  src="/images/home-banner.jpg" 
                  alt="Farmer in field" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 