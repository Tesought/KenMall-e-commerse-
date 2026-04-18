/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartItem, Product } from './types';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Cart from './components/Cart';
import ProductDetail from './components/ProductDetail';
import SignIn from './components/SignIn';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

function AppContent() {
  const { user } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  if (!user) {
    return <SignIn />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-bg-page font-sans selection:bg-[#ffebeb] selection:text-primary">
      <ScrollToTop />
      <Navbar cartCount={cartCount} />
      
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home onAddToCart={addToCart} />} />
          <Route path="/product/:id" element={<ProductDetail onAddToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} />} />
        </Routes>
      </main>

      <footer className="bg-[#212121] text-white pt-12 pb-6 border-t-[3px] border-primary mt-auto">
        <div className="max-w-7xl mx-auto px-[15px] grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div className="col-span-1">
            <span className="text-2xl font-bold text-white tracking-tight mb-4 block underline decoration-primary decoration-[3px] underline-offset-8">KENMALL</span>
            <p className="text-gray-400 text-[13px] leading-relaxed">KenMall is Kenya's leading online shopping mall. We connect millions of buyers and sellers around the world, empowering people & creating economic opportunity for all.</p>
          </div>
          <div>
            <h3 className="text-[13px] font-bold text-white mb-5 uppercase tracking-wide">Shopping Guide</h3>
            <ul className="space-y-2.5 text-[12px] text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">How to Buy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Payment Methods</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Return Policy</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[13px] font-bold text-white mb-5 uppercase tracking-wide">Customer Service</h3>
            <ul className="space-y-2.5 text-[12px] text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
             <h3 className="text-[13px] font-bold text-white mb-5 uppercase tracking-wide">Newsletter</h3>
             <p className="text-gray-400 text-[12px] mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
             <div className="flex bg-white rounded-[2px] overflow-hidden p-1 shadow-sm">
               <input type="email" placeholder="Email Address" className="w-full px-3 py-1.5 text-black text-xs outline-none" />
               <button className="bg-primary hover:opacity-90 px-4 py-1.5 rounded-[2px] font-bold text-[11px] uppercase transition-colors text-white">Join</button>
             </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-[15px] pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500">
          <p className="text-[11px] font-medium">© 2026 KENMALL ONLINE SHOP. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4 grayscale opacity-20">
             <img src="https://picsum.photos/seed/visa/100/30" alt="Visa" className="h-4" referrerPolicy="no-referrer" />
             <img src="https://picsum.photos/seed/master/100/30" alt="Master" className="h-4" referrerPolicy="no-referrer" />
             <img src="https://picsum.photos/seed/mpesa/100/30" alt="Mpesa" className="h-4" referrerPolicy="no-referrer" />
          </div>
        </div>
      </footer>
    </div>
  );
}

