import React from 'react';

function Brands() {
  const brands = [
    { 
      name: 'Tapas', 
      logo: '/images/brands/tapas.jpg'
    },
    { 
      name: 'Seminis', 
      logo: '/images/brands/seminis.jpg'
    },
    { 
      name: 'Jantina', 
      logo: '/images/brands/jantina.jpg'
    },
    { 
      name: 'FMC', 
      logo: '/images/brands/fmc.jpg'
    },
  ];

  return (
    <div className="py-10 bg-white border-t border-gray-200">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Our Brands</h2>
        
        <div className="flex justify-center items-center gap-x-16">
          {brands.map((brand, index) => (
            <div 
              key={index} 
              className="w-24 h-24 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
            >
              <img 
                src={brand.logo} 
                alt={brand.name} 
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Brands; 