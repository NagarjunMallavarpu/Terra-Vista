import React from 'react';

function Categories({ onNavigate }) {
  const categories = [
    { name: 'All Products', image: '/images/logo.jpg', route: 'all-products' },
    { name: 'Seeds', image: '/images/categories/seeds.jpg' },
    { name: 'Fertilizers', image: '/images/categories/fertilizers.jpg' },
    { name: 'Pesticides', image: '/images/categories/pesticides.jpg' },
    { name: 'Equipment', image: '/images/categories/tools.jpg' },
  ];

  const handleCategoryClick = (category) => {
    if (onNavigate) {
      // Use custom route if provided, otherwise convert category name to lowercase
      const route = category.route || category.name.toLowerCase();
      onNavigate(route);
    }
  };

  return (
    <div className="py-10 bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 relative">
      {/* Optional background pattern overlay */}
      <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-multiply" 
           style={{ backgroundImage: "url('/images/pattern.jpg')" }}>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-8">Shop By Category</h2>
        
        <div className="flex justify-center items-center gap-x-16">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform"
              onClick={() => handleCategoryClick(category)}
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-3 shadow-md">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-medium">{category.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Categories; 