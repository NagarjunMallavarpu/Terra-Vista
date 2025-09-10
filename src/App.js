import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Home from './components/Home';
import AllProducts from './components/AllProducts';
import Equipment from './components/Equipment';
import SmartEquipment from './components/SmartEquipment';
import Seeds from './components/Seeds';
import Fertilizers from './components/Fertilizers';
import Pesticides from './components/Pesticides';
import AboutUs from './components/AboutUs';
import Navbar from './components/Navbar';
import Search from './components/Search';
import Cart from './components/Cart';
import ProductDetail from './components/ProductDetail';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="App">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<AllProducts />} />
              <Route path="/equipment" element={<Equipment />} />
              <Route path="/smart-equipment" element={<SmartEquipment />} />
              <Route path="/seeds" element={<Seeds />} />
              <Route path="/fertilizers" element={<Fertilizers />} />
              <Route path="/pesticides" element={<Pesticides />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/search" element={<Search />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
            </Routes>
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App; 