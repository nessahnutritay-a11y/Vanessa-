
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Elementos de fundo para profundidade */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            {/* Título sem a tarja azul, apenas com marca d'água elegante */}
            <div className="relative mb-6">
              <span className="text-5xl md:text-8xl font-black text-blue-900/5 absolute -top-16 left-0 select-none hidden lg:block uppercase italic tracking-tighter">
                RESET 14
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-blue-900 leading-tight relative">
                Dê um <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">RESET</span> definitivo na sua alimentação.
              </h1>
            </div>

            <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl">
              Chega de promessas vazias. Aprenda como reprogramar seu metabolismo e entrar na dieta de vez com o método guiado pela Nutricionista Vanessa Schmidt.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://pay.kiwify.com.br/DFH6af5" 
                className="bg-blue-600 text-white text-center px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-xl shadow-blue-200 flex items-center justify-center gap-2 transform hover:-translate-y-1"
              >
                QUERO MEU RESET 14 <i className="fas fa-arrow-right"></i>
              </a>
              <a 
                href="#brinde" 
                className="bg-white text-blue-600 border-2 border-blue-600 text-center px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition transform hover:-translate-y-1"
              >
                RESGATAR MEU BRINDE
              </a>
            </div>
            
            <div className="mt-8 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} className="w-8 h-8 rounded-full border-2 border-white" src={`https://picsum.photos/100/100?random=${i + 35}`} alt="User" />
                ))}
              </div>
              <p>Mais de <span className="font-bold text-blue-900 text-base">2.500 mulheres</span> já transformaram suas vidas.</p>
            </div>
          </div>

          <div className="relative">
            {/* Foto da Vanessa - Apontando para o arquivo local 'vanessa.jpg' */}
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-[12px] border-white bg-blue-50 group">
              <img 
                src="vanessa.jpg" 
                alt="Nutricionista Vanessa Schmidt - RESET 14" 
                className="w-full object-cover aspect-[4/5] hover:scale-105 transition duration-700"
                onError={(e) => {
                  // Fallback para caso a foto ainda não tenha sido subida
                  e.currentTarget.src = "https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=800&h=1000";
                  e.currentTarget.title = "Renomeie sua foto para vanessa.jpg e suba para a pasta do projeto";
                }}
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 via-transparent to-transparent z-10"></div>
              
              {/* Branding RESET 14 sobre a foto conforme solicitado */}
              <div className="absolute bottom-8 left-8 text-white z-20">
                <p className="text-4xl font-black tracking-tighter italic uppercase leading-none mb-1">RESET <span className="text-blue-400">14</span></p>
                <p className="text-sm font-bold opacity-90 tracking-widest uppercase bg-blue-600/30 backdrop-blur-sm inline-block px-3 py-1 rounded-full border border-white/20">
                  Vanessa Schmidt
                </p>
              </div>
            </div>

            {/* Selo Flutuante de Duração */}
            <div className="absolute -top-6 -right-6 bg-white p-5 rounded-2xl shadow-2xl border border-blue-50 flex items-center gap-4 transform rotate-3 animate-bounce-slow z-30">
              <div className="bg-blue-600 p-3 rounded-xl shadow-lg shadow-blue-200">
                <i className="fas fa-calendar-check text-white text-xl"></i>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Duração</p>
                <p className="text-lg font-black text-blue-900">14 Dias</p>
              </div>
            </div>
            
            {/* Selo de Garantia Inferior */}
            <div className="absolute -bottom-6 -right-6 bg-green-500 text-white px-6 py-3 rounded-2xl shadow-xl font-bold text-sm transform -rotate-3 z-30 flex items-center gap-2">
              <i className="fas fa-shield-check"></i>
              RESULTADO GARANTIDO
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) rotate(3deg); }
          50% { transform: translateY(-10px) rotate(3deg); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s infinite ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default Hero;
