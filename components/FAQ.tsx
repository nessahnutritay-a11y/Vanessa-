
import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    { q: "O programa é para quem não gosta de cozinhar?", a: "Sim! Incluímos guias de substituições e receitas de 5 minutos que não exigem nenhuma habilidade na cozinha." },
    { q: "E se eu não gostar?", a: "Você tem 7 dias de garantia total. Se achar que o conteúdo não é para você, devolvemos 100% do seu dinheiro sem perguntas." },
    { q: "Vou passar fome?", a: "De jeito nenhum. O RESET 14 foca em densidade nutricional. Você aprenderá a comer os alimentos certos que te deixam saciada por muito mais tempo." },
    { q: "O acesso é vitalício?", a: "Sim, comprando hoje você terá acesso ilimitado para ver e rever as lições sempre que precisar de um novo estímulo." }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-blue-900 text-center mb-12">Dúvidas Frequentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <button 
                onClick={() => setOpen(open === idx ? null : idx)}
                className="w-full text-left p-6 font-bold text-blue-900 flex justify-between items-center focus:outline-none"
              >
                {faq.q}
                <i className={`fas fa-chevron-${open === idx ? 'up' : 'down'} text-blue-400`}></i>
              </button>
              {open === idx && (
                <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
