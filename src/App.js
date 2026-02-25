import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/theme.css';

import Navbar from "./components/Navbar"; 
import Home from "./pages/Home";
import Products from "./pages/Products"; 
import Cart from "./pages/Cart";
import AdminDashboard from "./pages/AdminDashboard";
import ShippingPage from "./pages/Shipping"; 
import LoginPage from "./pages/Login"; 

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (index) => setCart(cart.filter((_, i) => i !== index));

  return (
    <BrowserRouter>
      <Navbar cartCount={cart.length} />
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
          <Route path="/shipping" element={<ShippingPage cart={cart} setCart={setCart} />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
      <footer className="text-white text-center py-4 mt-5" style={{ background: '#1e3a8a' }}>
        <p className="mb-0">© 2026 Zainith Prime Pharmacare Store</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;