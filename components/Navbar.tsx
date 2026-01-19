
import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Language } from '../translations';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  lang: Language;
  setLang: (l: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, lang, setLang }) => {
  return (
    <div className="fixed top-4 right-4 z-[50]">
      <div className="flex items-center gap-3">
        <div className="flex bg-white/20 backdrop-blur-md rounded-full p-1 border border-white/30">
          <button 
            onClick={() => setLang('kg')}
            className={`px-3 py-1 text-[10px] font-black rounded-full transition-all ${lang === 'kg' ? 'bg-white text-stone-900' : 'text-white/60'}`}
          >
            KG
          </button>
          <button 
            onClick={() => setLang('ru')}
            className={`px-3 py-1 text-[10px] font-black rounded-full transition-all ${lang === 'ru' ? 'bg-white text-stone-900' : 'text-white/60'}`}
          >
            RU
          </button>
        </div>
        
        <button 
          onClick={onOpenCart}
          className="relative p-3 bg-red-600 text-white rounded-full shadow-lg border-2 border-white/20 active:scale-90 transition-transform"
        >
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-yellow-400 text-stone-900 text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
