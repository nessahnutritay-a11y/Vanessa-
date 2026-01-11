
import React from 'react';

const Testimonials: React.FC = () => {
  const results = [
    { name: "Mariana Silva", loss: "-4.5kg", text: "O RESET 14 mudou minha relação com a comida. Eu vivia cansada e agora tenho energia pra tudo!", img: "https://picsum.photos/200/200?random=30" },
    { name: "Cláudia Mendonça", loss: "-3.2kg", text: "As lições diárias são rápidas e muito fáceis de aplicar. Recomendo pra quem não quer sofrer.", img: "https://picsum.photos/200/200?random=31" },
    { name: "Renata Abreu", loss: "-5.0kg", text: "Finalmente entrei no jeans que estava guardado há 2 anos. O método da Vanessa é fenomenal.", img: "https://picsum.photos/200/200?random=32" },
  ];

  return (
    <section id="depoimentos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4 italic">"Os resultados falam por si só"</h2>
          <p className="text-slate-600 text-lg">Histórias reais de quem decidiu dar o RESET.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {results.map((res, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
              <div className="relative mb-6">
                <img src={res.img} className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover" alt={res.name} />
                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {res.loss}
                </div>
              </div>
              <div className="flex text-yellow-400 mb-4">
                {[1,2,3,4,5].map(s => <i key={s} className="fas fa-star text-xs"></i>)}
              </div>
              <p className="text-slate-700 italic mb-6">"{res.text}"</p>
              <h4 className="font-bold text-blue-900">{res.name}</h4>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center">
           <img src="https://picsum.photos/1200/400?random=40" className="rounded-3xl shadow-xl w-full max-w-4xl opacity-90" alt="Antes e Depois Placeholder" />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
