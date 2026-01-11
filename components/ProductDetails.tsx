
import React from 'react';

const ProductDetails: React.FC = () => {
  const lessons = [
    { day: "Dia 01", title: "O Despertar Metabólico", desc: "Limpando as toxinas e preparando o terreno." },
    { day: "Dia 02", title: "Controle de Ansiedade", desc: "Técnicas nutricionais para domar a vontade de doce." },
    { day: "Dia 03", title: "Substituições Inteligentes", desc: "O prazer de comer sem a culpa do açúcar." },
    { day: "Dia 04-07", title: "Fase de Queima Intensa", desc: "Protocolos para acelerar o gasto calórico." },
    { day: "Dia 08-14", title: "Consolidação de Hábito", desc: "O segredo para nunca mais sair da dieta." },
  ];

  return (
    <section id="programa" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex gap-16 items-center">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h2 className="text-4xl font-extrabold text-blue-900 mb-8">
              O que você vai aprender no <span className="text-blue-600 underline">RESET 14</span>?
            </h2>
            <div className="space-y-6">
              {lessons.map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border-l-4 border-blue-600 transform hover:translate-x-2 transition">
                  <div className="text-blue-600 font-bold whitespace-nowrap">{item.day}</div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10 p-6 bg-blue-100 rounded-2xl border border-blue-200">
              <h5 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                <i className="fas fa-bonus"></i> BÔNUS EXCLUSIVO:
              </h5>
              <p className="text-blue-800 text-sm">
                Lista de compras otimizada + Ebook de Receitas de 5 minutos para quem não tem tempo de cozinhar.
              </p>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/400/500?random=21" className="rounded-2xl shadow-lg mt-8" alt="Healthy Food" />
              <img src="https://picsum.photos/400/500?random=22" className="rounded-2xl shadow-lg" alt="Healthy Person" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
