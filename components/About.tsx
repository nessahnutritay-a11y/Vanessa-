
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-2/5">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600 rounded-3xl rotate-3"></div>
              <div className="relative rounded-3xl shadow-2xl z-10 w-full aspect-[3/4] bg-white overflow-hidden">
                <img 
                  src="vanessa.jpg" 
                  alt="Vanessa Schmidt" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                {/* Fallback Icon se a imagem não carregar */}
                <div className="absolute inset-0 flex items-center justify-center bg-blue-50 -z-10">
                   <i className="fas fa-user-nurse text-blue-200 text-[10rem]"></i>
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-3/5">
            <h2 className="text-3xl font-extrabold text-blue-900 mb-6">Olá, eu sou a Vanessa Schmidt</h2>
            <div className="space-y-4 text-slate-700 text-lg leading-relaxed">
              <p>
                Sou nutricionista clínica e especialista em emagrecimento feminino comportamental. Ao longo dos últimos anos, ajudei milhares de mulheres a recuperarem sua autoestima através de uma alimentação consciente e sem restrições malucas.
              </p>
              <p>
                Acredito que o emagrecimento começa na mente, mas é sustentado pelo conhecimento. Por isso criei o **RESET 14**, para ser a sua porta de entrada em um estilo de vida que você realmente consiga manter.
              </p>
              <p className="font-bold text-blue-900">
                Minha missão é mostrar que você pode sim ter o corpo que deseja, sem abrir mão do que você gosta de comer.
              </p>
            </div>
            <div className="mt-8 flex gap-6">
               <div className="text-center">
                  <p className="text-2xl font-black text-blue-600">5k+</p>
                  <p className="text-xs uppercase font-bold text-slate-500">Alunas</p>
               </div>
               <div className="text-center">
                  <p className="text-2xl font-black text-blue-600">8 anos</p>
                  <p className="text-xs uppercase font-bold text-slate-500">Experiência</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
