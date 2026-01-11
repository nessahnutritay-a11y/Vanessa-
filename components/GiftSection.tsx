
import React from 'react';

const GiftSection: React.FC = () => {
  return (
    <section id="brinde" className="py-20 bg-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-blue-800 rounded-3xl p-8 md:p-12 border border-blue-700 relative overflow-hidden shadow-2xl">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-400 opacity-20 rounded-full blur-2xl"></div>
          
          <i className="fas fa-gift text-5xl text-blue-300 mb-6"></i>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Como prometido, aqui está o seu <span className="text-blue-300 underline decoration-blue-300">PRESENTE!</span>
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Preparei um material exclusivo para você dar o primeiro passo hoje mesmo. Baixe agora o Guia de Ativação e comece a sentir a diferença.
          </p>
          
          <a 
            href="https://drive.google.com/file/d/1OekIc_ES9VLy5FpnR9A9gr2d0TXkYU18/view?usp=sharing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-blue-900 px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-50 transition shadow-lg transform hover:-translate-y-1"
          >
            BAIXAR MEU GUIA GRATUITO <i className="fas fa-download"></i>
          </a>
          
          <p className="mt-6 text-blue-300 text-sm italic">
            *O download começará imediatamente em uma nova aba.
          </p>
        </div>
      </div>
    </section>
  );
};

export default GiftSection;
