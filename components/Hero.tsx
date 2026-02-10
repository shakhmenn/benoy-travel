import React from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_BG } from '../assets/images';

const Hero = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-900">
      {/* Background Image from local assets */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
        style={{ backgroundImage: `url("${HERO_BG}")` }}
      ></div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/50 via-transparent to-black/70"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white font-display mb-6 tracking-tight drop-shadow-lg animate-fade-in">
          Benoy Travel
        </h1>
        <p className="text-lg md:text-2xl text-white/90 max-w-2xl font-light mb-10 drop-shadow-md animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Откройте для себя величие гор. Туры по Кавказу, Чечне и Дагестану с комфортом и душой.
        </p>
        <button 
          onClick={() => document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/50 text-white px-8 py-4 rounded-full font-medium transition-all transform hover:scale-105 group flex items-center gap-2 animate-fade-in"
          style={{ animationDelay: '0.4s' }}
        >
          Выбрать путешествие
          <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default Hero;