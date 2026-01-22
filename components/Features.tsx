
import React, { useState, useMemo, useEffect } from 'react';
import { SERVICES } from '../constants';
import { Service } from '../types';

interface ProductCardProps {
  product: Service;
  onAddToCart: (product: Service, quantity: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
  };

  const handleBuyNow = () => {
    onAddToCart(product, quantity);
    alert(`Producto "${product.title}" listo para comprar. ¡Visita el carrito!`);
  };

  return (
    <div 
      className="group bg-[#FAF9F6]/30 rounded-3xl p-4 border border-transparent hover:border-[#c5a98d]/20 hover:bg-white transition-all duration-500 animate-fade-in"
    >
      <div className="relative h-72 rounded-2xl overflow-hidden mb-6 shadow-sm">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-[#8e735b] text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full shadow-sm">
            {product.category}
          </span>
        </div>
      </div>

      <div className="px-2 space-y-3">
        <h4 className="text-xl font-bold serif text-[#3d3d3d] group-hover:text-[#c5a98d] transition-colors">
          {product.title}
        </h4>
        <p className="text-[#3d3d3d]/70 text-sm leading-relaxed font-light line-clamp-2 min-h-[2.5rem]">
          {product.description}
        </p>

        <div className="pt-4 space-y-4">
          {/* Selector de Stock / Cantidad */}
          <div className="flex items-center justify-between bg-white rounded-xl p-2 border border-[#c5a98d]/10">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#c5a98d] ml-2">Stock</span>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-[#c5a98d]/30 text-[#8e735b] hover:bg-[#c5a98d] hover:text-white transition-all"
              >
                -
              </button>
              <span className="text-sm font-bold text-[#3d3d3d] w-4 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-[#c5a98d]/30 text-[#8e735b] hover:bg-[#c5a98d] hover:text-white transition-all"
              >
                +
              </button>
            </div>
          </div>

          {/* Botones de Acción */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center space-x-2 border border-[#c5a98d] text-[#c5a98d] py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#c5a98d]/10 transition-all active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>Carrito</span>
            </button>
            <button
              onClick={handleBuyNow}
              className="bg-[#c5a98d] text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#8e735b] transition-all shadow-lg shadow-[#c5a98d]/20 active:scale-95"
            >
              Comprar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface FeaturesProps {
  onAddToCart: (product: Service, quantity: number) => void;
}

const Features: React.FC<FeaturesProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [showAll, setShowAll] = useState(false);

  // Reset showAll when category changes
  useEffect(() => {
    setShowAll(false);
  }, [activeCategory]);

  const categories = useMemo(() => {
    const customOrder = ['Todos', 'Textiles', 'Velas de soja', 'Jabones', 'Souvenirs'];
    const existingCats = new Set(SERVICES.map(s => s.category));
    return customOrder.filter(cat => cat === 'Todos' || existingCats.has(cat));
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Todos') return SERVICES;
    return SERVICES.filter(s => s.category === activeCategory);
  }, [activeCategory]);

  const displayedProducts = useMemo(() => {
    if (showAll) return filteredProducts;
    return filteredProducts.slice(0, 6);
  }, [filteredProducts, showAll]);

  const hasMore = filteredProducts.length > 6;

  return (
    <section id="servicios" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-[#c5a98d] font-semibold tracking-widest uppercase text-sm">Lo que ofrecemos</h2>
          <h3 className="text-4xl md:text-5xl font-bold serif">Nuestros Productos</h3>
          <p className="text-[#3d3d3d]/60 max-w-2xl mx-auto font-light">
            Selecciona la cantidad y lleva la mejor energía a tu hogar con solo un click.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-2 rounded-full border transition-all duration-300 text-sm font-medium tracking-wide
                ${activeCategory === cat 
                  ? 'bg-[#c5a98d] border-[#c5a98d] text-white shadow-lg shadow-[#c5a98d]/30' 
                  : 'border-[#c5a98d]/30 text-[#8e735b] hover:border-[#c5a98d] hover:bg-[#c5a98d]/5'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>

        {/* Ver más Button */}
        {hasMore && (
          <div className="mt-16 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center space-x-2 border-2 border-[#c5a98d] text-[#c5a98d] px-12 py-4 rounded-full font-bold tracking-widest uppercase text-sm hover:bg-[#c5a98d] hover:text-white transition-all duration-300 group"
            >
              <span>{showAll ? 'Ver menos' : 'Ver más productos'}</span>
              <svg 
                className={`w-5 h-5 transition-transform duration-300 ${showAll ? 'rotate-180' : 'group-hover:translate-y-1'}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[#3d3d3d]/40 italic">No se encontraron productos en esta categoría.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Features;
