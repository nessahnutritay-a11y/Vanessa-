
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
            <h2 className="text-3xl font-extrabold text-blue-900 mb-6 italic">A ciência por trás do seu novo corpo</h2>
            <div className="space-y-4 text-slate-700 text-lg leading-relaxed">
              <p>
                Sou a <span className="text-blue-600 font-bold">Vanessa Schmidt</span>, Nutricionista Clínica e Esportiva com uma trajetória de <span className="font-bold">10 anos</span> transformando a saúde e a autoestima de milhares de mulheres.
              </p>
              <p>
                Minha abordagem une a ciência rigorosa à prática do dia a dia. Sou <span className="font-semibold">pós-graduada em Endocrinologia</span> e atualmente dedico minhas pesquisas ao <span className="font-semibold">Mestrado na UFMG</span>, focando no que há de mais avançado em questões corporais e metabolismo.
              </p>
              <p>
                No **RESET 14**, eu trago toda essa bagagem acadêmica de forma simplificada. Meu objetivo é te dar as ferramentas para que você domine o seu metabolismo e não seja mais refém do efeito sanfona.
              </p>
              <p className="font-bold text-blue-900 border-l-4 border-blue-600 pl-4 italic">
                "Não é apenas sobre comer menos, é sobre sinalizar corretamente para o seu corpo que ele pode — e deve — queimar gordura."
              </p>
            </div>
            <div className="mt-8 flex gap-10">
               <div className="text-center">
                  <p className="text-3xl font-black text-blue-600">10 anos</p>
                  <p className="text-xs uppercase font-bold text-slate-500 tracking-widest">De Formada</p>
               </div>
               <div className="text-center">
                  <p className="text-3xl font-black text-blue-600">UFMG</p>
                  <p className="text-xs uppercase font-bold text-slate-500 tracking-widest">Mestrado</p>
               </div>
               <div className="text-center">
                  <p className="text-3xl font-black text-blue-600">5k+</p>
                  <p className="text-xs uppercase font-bold text-slate-500 tracking-widest">Vidas Impactadas</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
