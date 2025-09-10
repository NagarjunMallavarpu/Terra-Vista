import React from 'react';

function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[500px] bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('/images/farm-background.jpg')" }}>
        {/* Gradient overlay for better readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute -left-20 top-20 w-64 h-64 bg-green-500 rounded-full opacity-20 mix-blend-multiply"></div>
          <div className="absolute -right-20 bottom-20 w-80 h-80 bg-yellow-500 rounded-full opacity-20 mix-blend-multiply"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-center items-center text-center">
          <div className="inline-block mb-3 px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-semibold text-white animate-fade-in">Our Story</div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-slide-up max-w-4xl leading-tight">
            Driving Innovation and Sustainability in Farming
          </h1>
          <div className="w-20 h-1 bg-green-500 rounded-full mb-6 animate-slide-up delay-200"></div>
          <p className="text-xl text-white/90 max-w-2xl mx-auto animate-slide-up delay-300">
            Terra Vista Market is dedicated to revolutionizing agriculture through sustainable practices and cutting-edge solutions.
          </p>
        </div>
      </div>
      
      {/* Mission & Vision Section */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-800">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                To pioneer innovative agricultural solutions that empower farmers, enhance crop yields, and promote sustainable farming practices. We strive to provide superior products and unparalleled services while fostering long-term customer relationships built on trust and excellence.
              </p>
            </div>
            
            <div className="md:w-1/2">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-800">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                To become the global leader in agricultural innovation, setting new standards for sustainable farming. We envision a world where cutting-edge agricultural technologies and eco-friendly practices work in harmony to ensure food security, environmental sustainability, and prosperity for farming communities worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Values Section */}
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">The principles that guide our work and define our commitment to farmers and sustainable agriculture</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Innovation", icon: "💡", description: "Continuously developing cutting-edge solutions that redefine agricultural practices" },
              { title: "Sustainability", icon: "🌱", description: "Promoting eco-friendly farming practices that preserve our environment for future generations" },
              { title: "Quality", icon: "✅", description: "Delivering premium products that meet the highest standards of excellence" },
              { title: "Integrity", icon: "🤝", description: "Building trust through transparent and honest business relationships" }
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Leadership Section */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Leadership</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Meet the visionary minds driving our mission forward</p>
          </div>
          
          <div className="flex flex-col items-center justify-center">
            <div className="mb-12">
              <div className="relative">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-green-500 shadow-xl mb-6 mx-auto group">
                  <img 
                    src="/images/team/nagarjun.jpg" 
                    alt="Nagarjun Mallavarpu" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <div className="flex space-x-3">
                      <a href="#" className="text-white hover:text-green-300 transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.162 5.656a8.384 8.384 0 0 1-2.402.658A4.196 4.196 0 0 0 21.6 4c-.82.488-1.719.83-2.656 1.015a4.182 4.182 0 0 0-7.126 3.814 11.874 11.874 0 0 1-8.62-4.37 4.168 4.168 0 0 0-.566 2.103c0 1.45.738 2.731 1.86 3.481a4.168 4.168 0 0 1-1.894-.523v.052a4.185 4.185 0 0 0 3.355 4.101 4.21 4.21 0 0 1-1.89.072A4.185 4.185 0 0 0 7.97 16.65a8.394 8.394 0 0 1-6.191 1.732 11.83 11.83 0 0 0 6.41 1.88c7.693 0 11.9-6.373 11.9-11.9 0-.18-.005-.362-.013-.54a8.496 8.496 0 0 0 2.087-2.165z"/></svg>
                      </a>
                      <a href="#" className="text-white hover:text-green-300 transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.237 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      </a>
                      <a href="#" className="text-white hover:text-green-300 transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-center text-gray-800 mb-2">Nagarjun Mallavarpu</h3>
              <p className="text-xl text-center text-green-600 mb-4">Chief Executive Officer</p>
              <p className="text-gray-600 max-w-2xl mx-auto text-center">
                A visionary leader with over years of experience in agricultural technology and sustainable farming practices. Nagarjun's innovative approach has transformed Terra Vista Market into a leading provider of premium agricultural solutions.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
              {/* Placeholder for additional team members - can be populated later */}
              {[1, 2, 3].map((_, index) => (
                <div key={index} className="bg-gray-100 p-6 rounded-xl text-center opacity-50">
                  <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-semibold text-gray-600">Coming Soon</h4>
                  <p className="text-gray-500">Team Member</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Contact CTA Section */}
      <div className="py-16 bg-gradient-to-r from-green-700 to-green-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Have Questions About Our Services?</h2>
          <p className="text-green-200 max-w-2xl mx-auto mb-8">Our team is ready to assist you with expert advice and personalized solutions</p>
          <button className="bg-white text-green-800 font-bold py-3 px-8 rounded-lg hover:bg-green-100 transition-colors transform hover:scale-105 duration-300">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}

export default AboutUs; 
