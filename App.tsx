
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Booking from './components/Booking';
import Auth from './components/Auth';
import AIAssistant from './components/AIAssistant';
import { AppView, User, CartItem, Product } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.LANDING);
  const [user, setUser] = useState<User>({ name: '', email: '', isLoggedIn: false });
  const [cart, setCart] = useState<CartItem[]>([]);

  // Persistent Auth Mockup
  useEffect(() => {
    const savedUser = localStorage.getItem('ff_coffee_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('ff_coffee_user', JSON.stringify(newUser));
    setView(AppView.LANDING);
  };

  const handleLogout = () => {
    setUser({ name: '', email: '', isLoggedIn: false });
    localStorage.removeItem('ff_coffee_user');
    setCart([]);
    setView(AppView.LANDING);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar 
        currentView={view} 
        setView={setView} 
        user={user} 
        onLogout={handleLogout} 
        cartCount={cartTotalCount}
      />

      <main>
        {view === AppView.LANDING && <Hero onExplore={setView} />}
        
        {view === AppView.MENU && (
          <Menu 
            onAddToCart={addToCart} 
            isLoggedIn={user.isLoggedIn} 
            onNavigateToAuth={() => setView(AppView.AUTH)} 
          />
        )}
        
        {view === AppView.BOOKING && (
          <Booking 
            isLoggedIn={user.isLoggedIn} 
            onNavigateToAuth={() => setView(AppView.AUTH)} 
          />
        )}
        
        {view === AppView.AUTH && (
          <Auth 
            onLogin={handleLogin} 
            onClose={() => setView(AppView.LANDING)} 
          />
        )}
      </main>

      <footer className="bg-stone-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-bold mb-6">F&F <span className="text-amber-500">COFFEE</span></h3>
            <p className="text-stone-400 max-w-sm mb-8">
              Brewing excellence since 2024. We pride ourselves on the finest beans and a community-first atmosphere.
            </p>
            <div className="flex space-x-4">
              {/* Mock Socials */}
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-stone-400">
              <li className="hover:text-amber-500 cursor-pointer transition-colors" onClick={() => setView(AppView.MENU)}>Our Menu</li>
              <li className="hover:text-amber-500 cursor-pointer transition-colors" onClick={() => setView(AppView.BOOKING)}>Bookings</li>
              <li className="hover:text-amber-500 cursor-pointer transition-colors">Locations</li>
              <li className="hover:text-amber-500 cursor-pointer transition-colors">Careers</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">Open Hours</h4>
            <ul className="space-y-4 text-stone-400">
              <li className="flex justify-between"><span>Mon - Fri:</span> <span>07:00 - 19:00</span></li>
              <li className="flex justify-between"><span>Sat - Sun:</span> <span>08:00 - 20:00</span></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center text-stone-500 text-sm">
          &copy; 2024 F&F Coffee Roasters. All rights reserved.
        </div>
      </footer>

      {/* Floating AI Assistant */}
      <AIAssistant />
    </div>
  );
};

export default App;
