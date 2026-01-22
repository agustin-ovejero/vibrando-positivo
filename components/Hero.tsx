
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#c5a98d]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#8e735b]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-8">
            <h2 className="text-[#c5a98d] font-semibold tracking-[0.4em] uppercase text-sm animate-fade-in">
              Bienvenido a tu nueva frecuencia
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-[#3d3d3d] serif">
              Eleva tu energía, <br />
              <span className="italic text-[#c5a98d]">Vibra en Positivo</span>
            </h1>
            <p className="text-lg text-[#3d3d3d]/80 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Descubre el camino hacia una vida más plena y consciente. Herramientas de bienestar diseñadas para transformar tu presente y manifestar tu futuro.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#servicios"
                className="bg-[#c5a98d] text-white px-10 py-4 rounded-full font-medium tracking-wider hover:bg-[#8e735b] transition-all duration-300 shadow-lg shadow-[#c5a98d]/20 hover:shadow-xl"
              >
                Ver productos
              </a>
              <a
                href="#sobre-mi"
                className="border border-[#c5a98d] text-[#c5a98d] px-10 py-4 rounded-full font-medium tracking-wider hover:bg-[#c5a98d]/10 transition-all duration-300"
              >
                Conócenos
              </a>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#c5a98d] to-[#8e735b] rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/meditation/800/1000"
                alt="Mindfulness"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#8e735b]/40 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-sm font-light tracking-widest uppercase">Tu paz es prioridad</p>
                <p className="text-2xl font-serif">Conecta contigo mismo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
