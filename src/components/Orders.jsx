import React, { useState, useEffect } from 'react';

function Orders({ user, onNavigate }) {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate fetching orders from an API
  useEffect(() => {
    if (user) {
      setIsLoading(true);
      // Simulate API call with timeout
      setTimeout(() => {
        // Mock order data
        const mockOrders = [
          {
            id: "ORD-12345",
            date: "2023-09-01",
            status: "Delivered",
            totalAmount: 3250.00,
            items: [
              {
                id: "p1",
                name: "Boron 20% EDTA Katyayani",
                quantity: 2,
                price: 406.00,
                image: "/images/products/boron-edta.jpg"
              },
              {
                id: "s2",
                name: "Wheat Seeds - Premium Quality",
                quantity: 1,
                price: 350.00,
                image: "/images/products/wheat-seeds.jpg"
              },
              {
                id: "f3",
                name: "MYCO GOLD GRANULES",
                quantity: 3,
                price: 617.00,
                image: "/images/products/myco-gold.jpg"
              }
            ]
          },
          {
            id: "ORD-12346",
            date: "2023-08-15",
            status: "Processing",
            totalAmount: 1520.00,
            items: [
              {
                id: "e2",
                name: "Seed Drill",
                quantity: 1,
                price: 1520.00,
                image: "/images/products/seed-drill.jpg"
              }
            ]
          }
        ];
        
        setOrders(mockOrders);
        setIsLoading(false);
      }, 1000);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-red-700 mb-4">Not Logged In</h1>
          <p className="mb-4">You need to be logged in to view your orders.</p>
          <button 
            onClick={() => onNavigate('login')}
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-red-700 text-white px-6 py-4">
            <h1 className="text-2xl font-bold">My Orders</h1>
          </div>
          
          {/* Orders content */}
          <div className="p-6">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <p className="text-gray-500">Loading your orders...</p>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <h3 className="mt-4 text-lg font-medium text-gray-900">No orders yet</h3>
                <p className="mt-1 text-sm text-gray-500">Start shopping and your orders will appear here.</p>
                <div className="mt-6">
                  <button
                    onClick={() => onNavigate('home')}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  >
                    Browse Products
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {orders.map((order) => (
                  <div key={order.id} className="border rounded-lg overflow-hidden">
                    {/* Order header */}
                    <div className="bg-gray-50 px-4 py-4 sm:px-6 flex flex-wrap justify-between">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">Order #{order.id}</h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Placed on {new Date(order.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="mt-2 sm:mt-0">
                        <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                    
                    {/* Order items */}
                    <div className="px-4 py-5 sm:p-6">
                      <ul className="divide-y divide-gray-200">
                        {order.items.map((item) => (
                          <li key={item.id} className="py-4 flex">
                            <div className="flex-shrink-0 w-16 h-16 border border-gray-200 rounded-md overflow-hidden">
                              <img
                                src={item.image || "https://via.placeholder.com/150"}
                                alt={item.name}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="ml-4 flex-1 flex flex-col">
                              <div>
                                <div className="flex justify-between text-sm font-medium text-gray-900">
                                  <h4>{item.name}</h4>
                                  <p className="ml-4">Rs.{item.price.toFixed(2)}</p>
                                </div>
                                <p className="mt-1 text-sm text-gray-500">Quantity: {item.quantity}</p>
                              </div>
                              <div className="flex-1 flex items-end justify-between text-sm">
                                <p className="text-gray-500">Total: Rs.{(item.price * item.quantity).toFixed(2)}</p>
                                <div className="flex">
                                  <button 
                                    type="button" 
                                    className="font-medium text-green-600 hover:text-green-500"
                                  >
                                    Buy Again
                                  </button>
                                </div>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Order footer */}
                    <div className="border-t border-gray-200 px-4 py-4 sm:px-6 flex flex-wrap justify-between">
                      <div className="text-sm font-medium text-gray-500">
                        Total Amount: <span className="text-gray-900">Rs.{order.totalAmount.toFixed(2)}</span>
                      </div>
                      <div className="mt-2 sm:mt-0 flex space-x-2">
                        <button
                          type="button"
                          className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                          Track Order
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Orders; 