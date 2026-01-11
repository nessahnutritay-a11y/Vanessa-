
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-blue-900 font-black text-2xl tracking-tighter italic">RESET <span className="text-blue-600">14</span></span>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#programa" className="text-slate-600 hover:text-blue-900 font-medium transition">O Programa</a>
            <a href="#depoimentos" className="text-slate-600 hover:text-blue-900 font-medium transition">Resultados</a>
            <a href="#sobre" className="text-slate-600 hover:text-blue-900 font-medium transition">Sobre Mim</a>
            <a 
              href="https://pay.kiwify.com.br/DFH6af5" 
              className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-200"
            >
              COMEÇAR AGORA
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
