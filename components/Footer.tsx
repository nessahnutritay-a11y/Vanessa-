
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div className="mb-8">
           <span className="text-white font-black text-3xl tracking-tighter italic">RESET <span className="text-blue-400">14</span></span>
        </div>
        <p className="text-blue-300/60 text-sm text-center mb-6">
          © 2024 Projeto RESET 14 por Vanessa Schmidt. Todos os direitos reservados.
          <br />
          Este produto não substitui o parecer médico profissional.
        </p>
        <div className="flex gap-6 mb-8">
          <a href="#" className="hover:text-blue-400 transition text-xl"><i className="fab fa-instagram"></i></a>
          <a href="#" className="hover:text-blue-400 transition text-xl"><i className="fab fa-whatsapp"></i></a>
          <a href="#" className="hover:text-blue-400 transition text-xl"><i className="fab fa-facebook"></i></a>
        </div>
        <div className="text-[10px] text-blue-300/30 text-center uppercase tracking-widest">
          TRANSFORME SUA SAÚDE HOJE MESMO
        </div>
      </div>
    </footer>
  );
};

export default Footer;
