import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import { FaTrash, FaArrowLeft, FaShoppingCart, FaMinus, FaPlus, FaShoppingBag, FaCreditCard, FaRegCreditCard, FaTruck, FaGift, FaShieldAlt } from 'react-icons/fa';

const Cart = ({ onNavigate }) => {
  const { 
    cartItems, 
    isLoading, 
    error, 
    totalItems, 
    totalPrice, 
    updateQuantity, 
    removeFromCart, 
    emptyCart,
    refreshCart 
  } = useCart();
  
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [itemToRemove, setItemToRemove] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const [animatedItem, setAnimatedItem] = useState(null);
  const [animateCheckout, setAnimateCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('creditCard');

  // Debug logging
  useEffect(() => {
    if (cartItems && cartItems.length > 0) {
      console.log('Cart items:', cartItems);
    }
  }, [cartItems]);

  // Scroll to top and load cart on mount
  useEffect(() => {
    let mounted = true;

    const initializeCart = async () => {
      if (!mounted) return;
      
      // Scroll to top
      window.scrollTo(0, 0);
      
      try {
        await refreshCart();
      } catch (err) {
        console.error('Error loading cart:', err);
        showToast(err.message || 'Failed to load cart', 'error');
      }
    };

    initializeCart();

    return () => {
      mounted = false;
    };
  }, []); // Remove refreshCart from dependencies to prevent infinite loops

  // Handle quantity update
  const handleQuantityChange = async (productId, newQuantity) => {
    try {
      if (newQuantity < 1) return;
      
      // Set animation for visual feedback
      setAnimatedItem(productId);
      setTimeout(() => setAnimatedItem(null), 300);
      
      const response = await updateQuantity(productId, newQuantity);
      if (response.success) {
        showToast('Quantity updated', 'success');
      } else {
        showToast(response.message || 'Failed to update quantity', 'error');
      }
    } catch (err) {
      console.error('Error updating quantity:', err);
      showToast(err.message || 'Failed to update quantity', 'error');
    }
  };

  // Handle item removal
  const handleRemoveItem = async (productId) => {
    try {
      const response = await removeFromCart(productId);
      if (response.success) {
        showToast('Item removed from cart', 'success');
        setShowConfirmModal(false);
      } else {
        showToast(response.message || 'Failed to remove item', 'error');
      }
    } catch (err) {
      console.error('Error removing item:', err);
      showToast(err.message || 'Failed to remove item', 'error');
    }
  };

  // Handle cart clearance
  const handleClearCart = async () => {
    try {
      const response = await emptyCart();
      if (response.success) {
        showToast('Cart cleared successfully', 'success');
        setShowConfirmModal(false);
      } else {
        showToast(response.message || 'Failed to clear cart', 'error');
      }
    } catch (err) {
      console.error('Error clearing cart:', err);
      showToast(err.message || 'Failed to clear cart', 'error');
    }
  };

  // Handle checkout animation and navigation
  const handleCheckout = () => {
    // Show confirmation of payment method
    showToast(`Proceeding with ${getPaymentMethodName(paymentMethod)} payment`, 'success');

    // Animate checkout
    setAnimateCheckout(true);
    setTimeout(() => {
      onNavigate('checkout');
    }, 1000);
  };

  // Get readable payment method name
  const getPaymentMethodName = (method) => {
    switch(method) {
      case 'creditCard': return 'Credit/Debit Card';
      case 'upi': return 'UPI';
      case 'netBanking': return 'Net Banking';
      case 'cashOnDelivery': return 'Cash on Delivery';
      default: return method;
    }
  };

  // Show toast notification
  const showToast = (message, type = 'error') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: '' });
    }, 3000);
  };

  // Show confirmation modal
  const confirmRemove = (productId) => {
    setItemToRemove(productId);
    setShowConfirmModal(true);
  };

  // Custom loading animation
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="relative w-24 h-24">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-200 rounded-full animate-ping opacity-75"></div>
          <div className="absolute top-0 left-0 w-full h-full border-4 border-t-blue-500 border-blue-200 rounded-full animate-spin"></div>
          <FaShoppingCart className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-500 text-2xl" />
        </div>
        <p className="mt-6 text-gray-600 font-semibold animate-pulse">Loading your shopping cart...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-sky-50 py-12 px-4 sm:px-6 lg:px-8 animate-fadeIn">
      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-xl z-50 animate-slideDown ${
          toast.type === 'success' ? 'bg-gradient-to-r from-emerald-500 to-teal-600' : 'bg-gradient-to-r from-rose-500 to-red-600'
        }`}>
          <p className="text-white font-medium flex items-center">
            {toast.type === 'success' ? (
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            )}
            {toast.message}
          </p>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-sm mx-auto animate-scaleIn shadow-2xl border border-gray-100">
            <div className="text-center mb-4">
              <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-red-100 mb-4">
                <FaTrash className="text-red-500 text-lg" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">Confirm Action</h3>
              <p className="text-gray-600">Are you sure you want to {itemToRemove === 'all' ? 'clear the entire cart' : 'remove this item'}?</p>
            </div>
            <div className="flex justify-center space-x-4 mt-6">
              <button 
                className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium text-gray-700"
                onClick={() => setShowConfirmModal(false)}
              >
                Cancel
              </button>
              <button 
                className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white rounded-lg transition-colors font-medium shadow-md"
                onClick={() => itemToRemove === 'all' ? handleClearCart() : handleRemoveItem(itemToRemove)}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="mb-4 md:mb-0">
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
              Your Shopping Cart
            </h1>
            <p className="text-gray-500 mt-1 flex items-center">
              <FaShoppingBag className="mr-2 text-blue-500" />
              You have {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
            </p>
          </div>
          <button 
            onClick={() => onNavigate('all-products')}
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-50 hover:bg-gray-100 rounded-full transition-all transform hover:scale-105 shadow-sm font-medium text-gray-700"
          >
            <FaArrowLeft className="text-blue-500" /> Continue Shopping
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-6 shadow-md animate-fadeIn">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Empty cart state */}
        {cartItems.length === 0 && !isLoading && !error && (
          <div className="text-center py-20 bg-white rounded-xl shadow-md transition-all animate-fadeIn border border-gray-100">
            <div className="inline-block p-8 rounded-full bg-blue-50 mb-6 animate-bounce-slow">
              <FaShoppingCart className="text-6xl text-blue-400" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Your cart is empty</h2>
            <p className="text-gray-600 max-w-lg mx-auto mb-8 text-lg">
              Looks like you haven't added any products to your cart yet. Explore our collection and find something you'll love!
            </p>
            <button 
              onClick={() => onNavigate('all-products')}
              className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-medium rounded-full hover:shadow-lg transition-all transform hover:scale-105 shadow-md"
            >
              Start Shopping
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto mt-16 text-left">
              <div className="p-4 bg-gray-50 rounded-lg flex items-start">
                <div className="flex-shrink-0 bg-blue-100 rounded-full p-3 mr-4">
                  <FaShieldAlt className="text-blue-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Secure Shopping</h3>
                  <p className="text-sm text-gray-600">Protected transactions</p>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg flex items-start">
                <div className="flex-shrink-0 bg-teal-100 rounded-full p-3 mr-4">
                  <FaTruck className="text-teal-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Fast Delivery</h3>
                  <p className="text-sm text-gray-600">Quick and reliable shipping</p>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg flex items-start">
                <div className="flex-shrink-0 bg-emerald-100 rounded-full p-3 mr-4">
                  <FaGift className="text-emerald-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Special Offers</h3>
                  <p className="text-sm text-gray-600">Exclusive deals and discounts</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Cart content */}
        {cartItems.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart items list */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-all hover:shadow-lg">
                <div className="p-5 bg-gradient-to-r from-blue-50 to-teal-50 border-b flex justify-between items-center">
                  <h2 className="font-bold text-gray-800 text-xl flex items-center">
                    <FaShoppingBag className="mr-2 text-blue-500" /> Cart Items ({totalItems})
                  </h2>
                  <button 
                    onClick={() => {
                      setItemToRemove('all');
                      setShowConfirmModal(true);
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 bg-white rounded-full text-sm text-red-500 hover:bg-red-50 transition-colors shadow-sm"
                  >
                    <FaTrash className="text-xs" /> Clear All
                  </button>
                </div>

                <ul className="divide-y divide-gray-100">
                  {cartItems.map((item) => {
                    const isAnimated = animatedItem === (item.productId || item._id);
                    return (
                    <li 
                      key={item.productId || item._id} 
                      className={`p-6 hover:bg-blue-50 transition-all ${isAnimated ? 'animate-pulse bg-blue-50' : ''}`}
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                        <div className="relative group">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-28 h-28 object-cover rounded-lg shadow-md transform transition-transform group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"></div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 text-xl">{item.name}</h3>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {item.category && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {item.category}
                              </span>
                            )}
                            {item.type && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800">
                                {item.type}
                              </span>
                            )}
                          </div>
                          <div className="mt-3 flex items-baseline gap-3">
                            <p className="text-lg font-bold text-teal-600">₹{parseFloat(item.price).toFixed(2)}</p>
                            <p className="text-sm text-gray-500">× {item.quantity}</p>
                            <p className="text-base font-medium text-gray-800">= ₹{(parseFloat(item.price) * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-3 mt-2 sm:mt-0">
                          <div className="flex items-center border border-gray-200 rounded-full shadow-sm overflow-hidden bg-white">
                            <button 
                              onClick={() => handleQuantityChange(item.productId || item._id, item.quantity - 1)}
                              className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                              disabled={item.quantity <= 1}
                            >
                              <FaMinus className="text-xs" />
                            </button>
                            <span className="px-3 py-2 text-center w-12 font-medium border-x border-gray-200 bg-gray-50">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => handleQuantityChange(item.productId || item._id, item.quantity + 1)}
                              className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                            >
                              <FaPlus className="text-xs" />
                            </button>
                          </div>
                          <button
                            onClick={() => confirmRemove(item.productId || item._id)}
                            className="text-sm text-red-500 hover:text-red-700 font-medium flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-red-50 transition-colors"
                          >
                            <FaTrash className="text-xs" /> Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  )})}
                </ul>
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className={`bg-white rounded-xl shadow-md p-7 border border-gray-100 sticky top-6 transition-all ${animateCheckout ? 'transform scale-95 opacity-75' : 'hover:shadow-lg'}`}>
                <h2 className="text-xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-100 flex items-center">
                  <FaRegCreditCard className="mr-2 text-teal-500" /> Order Summary
                </h2>
                
                <div className="space-y-4 mb-7">
                  <div className="flex justify-between items-center">
                    <p className="text-gray-600">Subtotal ({totalItems} items)</p>
                    <p className="font-medium text-gray-800">₹{totalPrice.toFixed(2)}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-gray-600">Shipping</p>
                    <p className="font-medium text-teal-600">Free</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-gray-600">Tax (5%)</p>
                    <p className="font-medium text-gray-800">₹{(totalPrice * 0.05).toFixed(2)}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-gray-100">
                    <div className="flex justify-between items-center">
                      <p className="font-bold text-gray-800">Total</p>
                      <p className="font-bold text-xl text-teal-600">₹{(totalPrice + (totalPrice * 0.05)).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
                
                {/* Payment Methods Selection */}
                <div className="mb-6">
                  <h3 className="font-medium text-gray-800 mb-3">Payment Method</h3>
                  <div className="space-y-3">
                    <label className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        value="creditCard" 
                        checked={paymentMethod === 'creditCard'}
                        onChange={() => setPaymentMethod('creditCard')}
                        className="h-4 w-4 text-teal-500 focus:ring-teal-500" 
                      />
                      <span className="ml-3 flex items-center">
                        <FaCreditCard className="text-blue-500 mr-2" />
                        <span>Credit/Debit Card</span>
                      </span>
                    </label>
                    
                    <label className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        value="upi" 
                        checked={paymentMethod === 'upi'}
                        onChange={() => setPaymentMethod('upi')}
                        className="h-4 w-4 text-teal-500 focus:ring-teal-500" 
                      />
                      <span className="ml-3 flex items-center">
                        <svg className="h-5 w-5 mr-2 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0L4 8l8 8 8-8-8-8zM4 16l8 8 8-8-8-8-8 8z" />
                        </svg>
                        <span>UPI Payment</span>
                      </span>
                    </label>
                    
                    <label className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        value="netBanking" 
                        checked={paymentMethod === 'netBanking'}
                        onChange={() => setPaymentMethod('netBanking')}
                        className="h-4 w-4 text-teal-500 focus:ring-teal-500" 
                      />
                      <span className="ml-3 flex items-center">
                        <svg className="h-5 w-5 mr-2 text-indigo-500" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm0 14h16V8H4v10z" />
                          <path d="M4 7h16v2H4z" />
                        </svg>
                        <span>Net Banking</span>
                      </span>
                    </label>
                    
                    <label className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        value="cashOnDelivery" 
                        checked={paymentMethod === 'cashOnDelivery'}
                        onChange={() => setPaymentMethod('cashOnDelivery')}
                        className="h-4 w-4 text-teal-500 focus:ring-teal-500" 
                      />
                      <span className="ml-3 flex items-center">
                        <svg className="h-5 w-5 mr-2 text-yellow-500" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77-.01-2.2-1.9-2.96-3.66-3.42z" />
                        </svg>
                        <span>Cash on Delivery</span>
                      </span>
                    </label>
                  </div>
                </div>
                
                <button 
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-medium rounded-full hover:from-blue-600 hover:to-teal-600 transition-all transform hover:scale-[1.02] shadow-md flex items-center justify-center"
                  onClick={handleCheckout}
                >
                  {paymentMethod === 'creditCard' && <FaCreditCard className="mr-2" />}
                  {paymentMethod === 'upi' && (
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0L4 8l8 8 8-8-8-8zM4 16l8 8 8-8-8-8-8 8z" />
                    </svg>
                  )}
                  {paymentMethod === 'netBanking' && (
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm0 14h16V8H4v10z" />
                      <path d="M4 7h16v2H4z" />
                    </svg>
                  )}
                  {paymentMethod === 'cashOnDelivery' && (
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77-.01-2.2-1.9-2.96-3.66-3.42z" />
                    </svg>
                  )}
                  Proceed to Checkout with {getPaymentMethodName(paymentMethod)}
                </button>
                
                <div className="mt-6 space-y-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <FaTruck className="text-teal-500 mr-2 flex-shrink-0" />
                    <p>Free shipping on orders over ₹500</p>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <FaShieldAlt className="text-blue-500 mr-2 flex-shrink-0" />
                    <p>Secure checkout with SSL encryption</p>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-sm text-blue-800 flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
                    </svg>
                    Estimated delivery: 3-5 business days
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Trust badges */}
        {cartItems.length > 0 && (
          <div className="mt-12 bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center">
                <div className="bg-blue-100 rounded-full p-3 mr-4">
                  <FaShieldAlt className="text-blue-500 text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Secure Payment</h3>
                  <p className="text-sm text-gray-600">Your payment info is protected</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-teal-100 rounded-full p-3 mr-4">
                  <FaTruck className="text-teal-500 text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Fast Delivery</h3>
                  <p className="text-sm text-gray-600">Delivered to your doorstep</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-emerald-100 rounded-full p-3 mr-4">
                  <FaGift className="text-emerald-500 text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Special Offers</h3>
                  <p className="text-sm text-gray-600">Save with exclusive deals</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart; 