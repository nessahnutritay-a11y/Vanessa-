
import React from 'react';

const ProblemSection: React.FC = () => {
  const problems = [
    {
      title: "Promessas de Ano Novo",
      desc: "Você começa janeiro animada, mas na segunda semana já voltou aos velhos hábitos.",
      icon: "fa-calendar-xmark"
    },
    {
      title: "Efeito Sanfona",
      desc: "Até consegue emagrecer, mas ganha tudo de novo por falta de um método sustentável.",
      icon: "fa-arrows-up-down"
    },
    {
      title: "Confusão Mental",
      desc: "Tanta informação na internet que você não sabe mais o que pode ou não comer.",
      icon: "fa-brain"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-6">Por que a maioria das pessoas desiste em fevereiro?</h2>
          <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Não é falta de força de vontade. É falta de um **reset metabólico** e comportamental. Sem o direcionamento certo, seu cérebro sempre vai te puxar de volta para o conforto dos ultraprocessados.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((p, idx) => (
            <div key={idx} className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:border-blue-200 hover:bg-blue-50 transition group">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition">
                <i className={`fas ${p.icon} text-2xl text-blue-600 group-hover:text-white`}></i>
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-4">{p.title}</h3>
              <p className="text-slate-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
