
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contacto" className="py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-[#c5a98d]/10">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 md:p-20 bg-[#c5a98d] text-white flex flex-col justify-between space-y-12">
              <div>
                <h3 className="text-4xl md:text-5xl font-bold serif mb-8 leading-tight">¿Lista para vibrar <br />en alto?</h3>
                <p className="text-white/80 font-light text-lg leading-relaxed">
                  Estamos aquí para acompañarte en tu proceso. Escríbenos y comencemos a trabajar en tu mejor versión hoy mismo.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  </div>
                  <span>hola@vibrandopositivo.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  </div>
                  <span>Feria ocean - La salada : Pasillo 3 puesto 28</span>
                </div>
              </div>
            </div>

            <div className="p-12 md:p-20 bg-white">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-widest font-bold text-[#c5a98d] ml-1">Nombre completo</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white border border-[#c5a98d]/20 rounded-2xl px-6 py-4 text-[#3d3d3d] focus:outline-none focus:border-[#c5a98d] focus:ring-4 focus:ring-[#c5a98d]/5 transition-all placeholder:text-[#3d3d3d]/30"
                    placeholder="Escribe tu nombre..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-widest font-bold text-[#c5a98d] ml-1">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-white border border-[#c5a98d]/20 rounded-2xl px-6 py-4 text-[#3d3d3d] focus:outline-none focus:border-[#c5a98d] focus:ring-4 focus:ring-[#c5a98d]/5 transition-all placeholder:text-[#3d3d3d]/30"
                    placeholder="tu@email.com"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-widest font-bold text-[#c5a98d] ml-1">Mensaje</label>
                  <textarea
                    rows={4}
                    required
                    className="w-full bg-white border border-[#c5a98d]/20 rounded-2xl px-6 py-4 text-[#3d3d3d] focus:outline-none focus:border-[#c5a98d] focus:ring-4 focus:ring-[#c5a98d]/5 transition-all placeholder:text-[#3d3d3d]/30 resize-none"
                    placeholder="¿En qué podemos ayudarte?"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={status !== 'idle'}
                  className={`w-full py-5 rounded-full font-bold tracking-widest uppercase text-sm transition-all duration-300 shadow-lg
                    ${status === 'success' ? 'bg-green-500 text-white shadow-green-200' : 'bg-[#3d3d3d] text-white hover:bg-[#8e735b] shadow-gray-200'}
                  `}
                >
                  {status === 'idle' && 'Enviar mensaje'}
                  {status === 'sending' && 'Enviando...'}
                  {status === 'success' && '¡Mensaje enviado!'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
