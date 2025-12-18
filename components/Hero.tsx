
import React from 'react';
import { AppView } from '../types';

interface HeroProps {
  onExplore: (view: AppView) => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Video or Static Image */}
      <div className="absolute inset-0">
        <img 
          src="https://picsum.photos/seed/coffeehero/1920/1080" 
          alt="Coffee Pouring" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative h-full flex flex-col justify-center items-center text-center px-4 max-w-5xl mx-auto">
        <span className="text-amber-500 font-bold tracking-[0.3em] uppercase mb-4 animate-fade-in">Established 2024</span>
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
          Crafted Coffee, <br />
          <span className="serif italic font-light">Endless Moments.</span>
        </h1>
        <p className="text-xl text-stone-300 mb-10 max-w-2xl leading-relaxed">
          More than just a caffeine kick. F&F Coffee is where artisan craftsmanship meets your morning routine. Discover our seasonal blends and hand-crafted delicacies.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => onExplore(AppView.MENU)}
            className="px-10 py-4 bg-amber-700 hover:bg-amber-800 text-white font-bold rounded-full shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95"
          >
            Order Delivery
          </button>
          <button 
            onClick={() => onExplore(AppView.BOOKING)}
            className="px-10 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full backdrop-blur-md border border-white/30 transition-all transform hover:-translate-y-1 active:scale-95"
          >
            Book a Table
          </button>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white animate-bounce">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
        </div>
      </div>
    </div>
  );
};

export default Hero;
