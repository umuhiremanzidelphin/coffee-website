
import React from 'react';
import { AppView, User } from '../types';

interface NavbarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  user: User;
  onLogout: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, user, onLogout, cartCount }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setView(AppView.LANDING)}>
            <span className="text-2xl font-bold tracking-tighter text-stone-800">F&F <span className="text-amber-700">COFFEE</span></span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button onClick={() => setView(AppView.LANDING)} className={`${currentView === AppView.LANDING ? 'text-amber-700' : 'text-stone-600'} hover:text-amber-700 transition-colors`}>Home</button>
            <button onClick={() => setView(AppView.MENU)} className={`${currentView === AppView.MENU ? 'text-amber-700' : 'text-stone-600'} hover:text-amber-700 transition-colors`}>Menu</button>
            <button onClick={() => setView(AppView.BOOKING)} className={`${currentView === AppView.BOOKING ? 'text-amber-700' : 'text-stone-600'} hover:text-amber-700 transition-colors`}>Book Table</button>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative cursor-pointer" onClick={() => setView(AppView.MENU)}>
              <svg className="w-6 h-6 text-stone-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-700 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{cartCount}</span>
              )}
            </div>
            
            {user.isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <span className="hidden sm:inline text-sm text-stone-600">Hi, {user.name.split(' ')[0]}</span>
                <button 
                  onClick={onLogout}
                  className="px-4 py-2 text-sm font-medium text-stone-700 border border-stone-300 rounded-full hover:bg-stone-50 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setView(AppView.AUTH)}
                className="px-6 py-2 text-sm font-medium text-white bg-amber-800 rounded-full hover:bg-amber-900 shadow-md transition-all active:scale-95"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
