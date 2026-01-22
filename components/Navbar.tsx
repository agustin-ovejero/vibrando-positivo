
import React, { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Sobre Mí', href: '#sobre-mi' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'IA Vibración', href: '#ia' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-[#FAF9F6]/80 backdrop-blur-md border-b border-[#c5a98d]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold tracking-widest text-[#8e735b] serif">VP</span>
            <span className="ml-2 text-xs uppercase tracking-[0.3em] font-medium hidden sm:block">Vibrando Positivo</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[#3d3d3d] hover:text-[#c5a98d] px-3 py-2 text-sm font-medium tracking-wider transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
              
              <button
                onClick={onCartClick}
                className="relative p-2 text-[#8e735b] hover:text-[#c5a98d] transition-colors"
                aria-label="Ver carrito"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-[#c5a98d] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              <a
                href="https://www.instagram.com/vibrandopositivook"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#c5a98d] text-white px-6 py-2 rounded-full text-sm font-medium tracking-wider hover:bg-[#8e735b] transition-all duration-300 transform hover:scale-105"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button
                onClick={onCartClick}
                className="relative p-2 text-[#8e735b]"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-[#c5a98d] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-[#8e735b] hover:text-[#c5a98d] focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-[#c5a98d]/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-[#3d3d3d] hover:bg-[#c5a98d]/10 px-3 py-4 text-base font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
