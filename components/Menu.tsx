
import React, { useState } from 'react';
import { Product } from '../types';
import { MENU_ITEMS } from '../constants';

interface MenuProps {
  onAddToCart: (item: Product) => void;
  isLoggedIn: boolean;
  onNavigateToAuth: () => void;
}

const Menu: React.FC<MenuProps> = ({ onAddToCart, isLoggedIn, onNavigateToAuth }) => {
  const [filter, setFilter] = useState<string>('All');
  const categories = ['All', 'Coffee', 'Tea', 'Pastry', 'Brunch'];

  const filteredItems = filter === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === filter);

  return (
    <div className="pt-24 pb-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-stone-800 mb-4">Our Signature Menu</h2>
        <p className="text-stone-600 max-w-2xl mx-auto">From bean to cup, our coffee is ethically sourced and roasted with precision. Paired perfectly with our handmade pastries.</p>
      </div>

      <div className="flex justify-center flex-wrap gap-2 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              filter === cat 
                ? 'bg-amber-800 text-white shadow-lg' 
                : 'bg-white text-stone-600 border border-stone-200 hover:border-amber-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map(item => (
          <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-stone-100 group">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-amber-800 font-bold shadow-sm">
                ${item.price.toFixed(2)}
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-stone-800">{item.name}</h3>
                <span className="text-xs uppercase tracking-widest text-stone-400 font-bold">{item.category}</span>
              </div>
              <p className="text-stone-500 text-sm mb-6 h-12 line-clamp-2">{item.description}</p>
              
              <button
                onClick={() => isLoggedIn ? onAddToCart(item) : onNavigateToAuth()}
                className="w-full py-3 bg-stone-50 hover:bg-amber-800 hover:text-white text-stone-800 font-semibold rounded-2xl border border-stone-200 hover:border-amber-800 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                {isLoggedIn ? 'Add to Cart' : 'Login to Order'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
