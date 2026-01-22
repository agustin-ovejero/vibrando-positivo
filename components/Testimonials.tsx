
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold serif mb-4">Lo que dicen nuestras vibras</h3>
          <p className="text-[#3d3d3d]/60 font-light">Testimonios de quienes ya han transformado su energía con nosotros.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="p-10 rounded-3xl bg-[#FAF9F6] border border-[#c5a98d]/5 hover:border-[#c5a98d]/20 transition-all duration-300">
              <div className="text-[#c5a98d] mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-xl">★</span>
                ))}
              </div>
              <p className="text-lg italic text-[#3d3d3d]/80 mb-8 font-light leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-[#c5a98d]/20 flex items-center justify-center text-[#c5a98d] font-bold">
                  {t.name[0]}
                </div>
                <div className="ml-4">
                  <p className="font-bold text-sm uppercase tracking-wider">{t.name}</p>
                  <p className="text-xs text-[#c5a98d] uppercase">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA Button */}
        <div className="mt-16 text-center">
          <a
            href="https://www.instagram.com/vibrandopositivook"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-[#c5a98d] text-white px-10 py-4 rounded-full font-bold tracking-widest uppercase text-sm hover:bg-[#8e735b] transition-all duration-300 shadow-xl shadow-[#c5a98d]/20 hover:shadow-2xl hover:-translate-y-1"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span>Síguenos en Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
