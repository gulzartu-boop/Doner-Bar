
import React, { useState } from 'react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../constants';
import { Language, translations } from '../translations';
import { Star } from 'lucide-react';

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
  lang: Language;
}

const Menu: React.FC<MenuProps> = ({ onAddToCart, lang }) => {
  const [activeCategory, setActiveCategory] = useState<string>('Burgers');
  const t = translations[lang].menu;
  
  const categories = ['HotDogs', 'Burgers', 'Snacks', 'Drinks'];

  const filteredItems = MENU_ITEMS.filter(item => 
    item.category === activeCategory
  );

  return (
    <section id="menu" className="pb-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Horizontal Category Tabs */}
        <div className="bg-white/90 backdrop-blur-xl sticky top-0 z-30 mb-8 -mx-4 px-4 py-4 shadow-sm border-b border-stone-100 overflow-hidden">
          <div className="flex overflow-x-auto no-scrollbar gap-2 max-w-7xl mx-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-8 py-3 rounded-2xl font-black text-xs transition-all uppercase tracking-widest ${
                  activeCategory === cat 
                    ? 'bg-[#D00000] text-white shadow-lg shadow-red-500/30 ring-2 ring-red-500/10' 
                    : 'bg-stone-100 text-stone-400 hover:bg-stone-200'
                }`}
              >
                {(t.categories as any)[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="bg-white rounded-[2.5rem] overflow-hidden flex flex-col shadow-sm border border-stone-50 hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="relative h-72 overflow-hidden bg-stone-100">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {item.isPopular && (
                  <div className="absolute top-6 left-6 bg-yellow-400 text-stone-900 font-black px-4 py-1.5 rounded-full text-[10px] flex items-center gap-1.5 shadow-xl">
                    <Star size={12} fill="currentColor" /> POPULAR
                  </div>
                )}
                {/* Visual style for ingredients list mirroring the photo's text alignment */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                   <p className="text-white text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                     {item.description}
                   </p>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-1">
                <div className="mb-6">
                  <h3 className="text-2xl font-black text-stone-900 leading-none uppercase tracking-tighter mb-3">{item.name}</h3>
                  <div className="mt-2">
                    <p className="text-stone-400 text-sm font-medium leading-relaxed italic opacity-80">
                      {item.description}
                    </p>
                  </div>
                </div>
                
                <div className="mt-auto flex items-center justify-between pt-6 border-t border-stone-50">
                  <div className="flex flex-col">
                    <span className="text-3xl font-black text-stone-900 leading-none">
                      {item.price} <span className="text-lg text-[#D00000]">с</span>
                    </span>
                  </div>
                  <button 
                    onClick={() => onAddToCart(item)}
                    className="px-8 py-4 bg-[#D00000] text-white font-black rounded-2xl text-sm shadow-xl shadow-red-500/20 active:scale-90 hover:bg-red-700 transition-all uppercase tracking-tighter"
                  >
                    {t.order}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
