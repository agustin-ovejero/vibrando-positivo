
import React, { useState } from 'react';
import { generateDailyAffirmation } from '../services/geminiService';

const QuoteGenerator: React.FC = () => {
  const [mood, setMood] = useState('');
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(false);

  const moods = [
    { label: 'Cansado/a', value: 'cansado' },
    { label: 'Ansioso/a', value: 'ansioso' },
    { label: 'Feliz', value: 'feliz' },
    { label: 'Buscando rumbo', value: 'desorientado' },
    { label: 'Agradecido/a', value: 'agradecido' },
  ];

  const handleGenerate = async (selectedMood: string) => {
    setMood(selectedMood);
    setLoading(true);
    const result = await generateDailyAffirmation(selectedMood);
    setQuote(result);
    setLoading(false);
  };

  return (
    <section id="ia" className="py-24 bg-[#FAF9F6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl border border-[#c5a98d]/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
             <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 12.5523 13.5693 13 13.017 13H11.017C10.4647 13 10.017 12.5523 10.017 12V9C10.017 7.34315 11.3601 6 13.017 6H19.017C20.6739 6 22.017 7.34315 22.017 9V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM2.017 21L2.017 18C2.017 16.8954 2.91243 16 4.017 16H7.017C7.56928 16 8.017 15.5523 8.017 15V9C8.017 8.44772 7.56928 8 7.017 8H3.017C2.46472 8 2.017 8.44772 2.017 9V12C2.017 12.5523 1.56928 13 1.017 13H-0.983C-1.53528 13 -2.017 12.5523 -2.017 12V9C-2.017 7.34315 -0.673858 6 0.983 6H7.017C8.67386 6 10.017 7.34315 10.017 9V15C10.017 18.3137 7.33014 21 4.017 21H2.017Z"/></svg>
          </div>
          
          <div className="relative z-10 text-center space-y-8">
            <h3 className="text-[#c5a98d] font-semibold tracking-widest uppercase text-xs">Vibración Personalizada con IA</h3>
            <h4 className="text-3xl md:text-4xl font-bold serif">¿Cómo te sientes hoy?</h4>
            <p className="text-[#3d3d3d]/60 font-light max-w-lg mx-auto">
              Selecciona tu estado de ánimo actual y deja que nuestra inteligencia espiritual te brinde una afirmación para elevar tu frecuencia.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {moods.map((m) => (
                <button
                  key={m.value}
                  onClick={() => handleGenerate(m.value)}
                  disabled={loading}
                  className={`px-6 py-2 rounded-full border border-[#c5a98d] transition-all duration-300 text-sm font-medium
                    ${mood === m.value ? 'bg-[#c5a98d] text-white' : 'text-[#c5a98d] hover:bg-[#c5a98d]/10'}
                    ${loading ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="mt-12 min-h-[120px] flex items-center justify-center">
              {loading ? (
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-[#c5a98d] rounded-full animate-bounce"></div>
                  <div className="w-3 h-3 bg-[#c5a98d] rounded-full animate-bounce delay-100"></div>
                  <div className="w-3 h-3 bg-[#c5a98d] rounded-full animate-bounce delay-200"></div>
                </div>
              ) : quote ? (
                <div className="space-y-4 animate-fade-in">
                  <p className="text-2xl md:text-3xl font-serif italic text-[#8e735b] leading-relaxed">
                    "{quote}"
                  </p>
                  <div className="w-20 h-px bg-[#c5a98d] mx-auto"></div>
                  <p className="text-xs uppercase tracking-widest text-[#c5a98d]">Afirmación del día</p>
                </div>
              ) : (
                <p className="text-[#3d3d3d]/30 italic">Tu mensaje aparecerá aquí...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteGenerator;
