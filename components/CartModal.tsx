
import React from 'react';
import { CartItem } from '../types';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity }) => {
  if (!isOpen) return null;

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  // Simulating a price since it's not in the data, let's assume a base price for demo
  const subtotal = items.length * 2500; // Mock calculation

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl animate-slide-in-right">
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-[#c5a98d]/10 flex justify-between items-center bg-[#FAF9F6]">
            <h2 className="text-2xl font-bold serif text-[#3d3d3d]">Tu Carrito</h2>
            <button onClick={onClose} className="p-2 hover:bg-[#c5a98d]/10 rounded-full transition-colors">
              <svg className="w-6 h-6 text-[#8e735b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-40">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <p className="serif text-xl">Tu carrito está vacío</p>
                <button 
                  onClick={onClose}
                  className="text-sm uppercase tracking-widest font-bold text-[#c5a98d] underline decoration-[#c5a98d]/30"
                >
                  Seguir comprando
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex space-x-4 border-b border-[#c5a98d]/5 pb-6">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between">
                      <h3 className="font-bold text-[#3d3d3d] text-sm">{item.title}</h3>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-[#3d3d3d]/30 hover:text-red-400 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    <p className="text-xs text-[#c5a98d] uppercase tracking-wider">{item.category}</p>
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#c5a98d]/20 rounded-lg overflow-hidden">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="px-2 py-1 hover:bg-[#c5a98d]/10 text-[#8e735b]"
                        >-</button>
                        <span className="px-3 py-1 text-xs font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 hover:bg-[#c5a98d]/10 text-[#8e735b]"
                        >+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="p-6 bg-[#FAF9F6] border-t border-[#c5a98d]/20 space-y-4">
              <div className="flex justify-between items-center text-[#3d3d3d]">
                <span className="text-sm font-light">Subtotal ({totalItems} productos)</span>
                <span className="font-bold">Simulado</span>
              </div>
              <button 
                className="w-full bg-[#c5a98d] text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-[#8e735b] transition-all shadow-lg shadow-[#c5a98d]/20"
                onClick={() => alert('¡Gracias por tu interés! Esta es una demo.')}
              >
                Finalizar Compra
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartModal;
