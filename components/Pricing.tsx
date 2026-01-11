
import React from 'react';

const Pricing: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center border-2 border-blue-600 rounded-[2.5rem] p-10 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 bg-blue-600 text-white px-6 py-2 rounded-bl-3xl font-bold text-sm">
            OFERTA DE LANÇAMENTO
          </div>
          
          <h2 className="text-3xl font-extrabold text-blue-900 mb-4">Invista em Você</h2>
          <p className="text-slate-500 mb-8 uppercase tracking-widest font-bold">Acesso vitalício ao RESET 14</p>
          
          <div className="mb-8">
            <span className="text-slate-400 line-through text-2xl mr-4">de R$ 197,00</span>
            <div className="flex items-center justify-center">
              <span className="text-blue-900 text-2xl font-bold mt-2 mr-2">12x de</span>
              <span className="text-6xl md:text-7xl font-black text-blue-600">R$ 9,70</span>
            </div>
            <p className="text-slate-600 font-medium mt-2">ou R$ 97,00 à vista</p>
          </div>
          
          <div className="space-y-4 mb-10 text-left max-w-sm mx-auto">
             <div className="flex gap-3 items-center text-slate-700">
                <i className="fas fa-check-circle text-green-500"></i>
                <span>14 dias de lições práticas em vídeo</span>
             </div>
             <div className="flex gap-3 items-center text-slate-700">
                <i className="fas fa-check-circle text-green-500"></i>
                <span>Guia completo de suplementação</span>
             </div>
             <div className="flex gap-3 items-center text-slate-700">
                <i className="fas fa-check-circle text-green-500"></i>
                <span>Comunidade exclusiva no Telegram</span>
             </div>
             <div className="flex gap-3 items-center text-slate-700">
                <i className="fas fa-check-circle text-green-500"></i>
                <span>Garantia incondicional de 7 dias</span>
             </div>
          </div>

          <a 
            href="https://pay.kiwify.com.br/DFH6af5" 
            className="block w-full bg-blue-600 text-white text-center py-6 rounded-2xl font-black text-2xl hover:bg-blue-700 transition shadow-xl shadow-blue-200 transform hover:scale-105"
          >
            QUERO COMEÇAR AGORA!
          </a>
          
          <div className="mt-6 flex items-center justify-center gap-6">
            <img src="https://img.icons8.com/color/48/000000/visa.png" className="h-6 opacity-50" alt="Visa" />
            <img src="https://img.icons8.com/color/48/000000/mastercard.png" className="h-6 opacity-50" alt="Mastercard" />
            <img src="https://img.icons8.com/color/48/000000/pix.png" className="h-6 opacity-50" alt="Pix" />
            <i className="fas fa-shield-halved text-slate-300 text-xl" title="Compra 100% segura"></i>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
