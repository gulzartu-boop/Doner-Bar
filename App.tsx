
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Cart from './components/Cart';
import GeminiAssistant from './components/GeminiAssistant';
import { MenuItem, CartItem, OrderDetails } from './types';
import { Language, translations } from './translations';
import { CheckCircle2 } from 'lucide-react';

export const WA_LINK = "https://wa.me/message/JN4UTULYFDWAP1";

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ru');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const t = translations[lang];

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleOrder = (details: OrderDetails) => {
    setOrderConfirmed(true);
    setCartItems([]);
    setIsCartOpen(false);
    setTimeout(() => setOrderConfirmed(false), 5000);
  };

  return (
    <div className="min-h-screen bg-stone-100 font-sans antialiased text-stone-900">
      <Navbar 
        cartCount={cartItems.reduce((sum, i) => sum + i.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
        lang={lang}
        setLang={setLang}
      />
      
      {/* Wrapper for responsiveness: max-w-4xl for a nice landing page feel on PC */}
      <main className="max-w-5xl mx-auto min-h-screen bg-stone-50 relative overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.05)]">
        <Hero lang={lang} />
        
        {/* Order Success Toast */}
        {orderConfirmed && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-green-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-10">
            <CheckCircle2 size={24} />
            <div>
              <p className="font-bold text-sm leading-tight">{t.success.title}</p>
              <p className="text-xs text-green-50/80">{t.success.subtitle}</p>
            </div>
          </div>
        )}

        <Menu onAddToCart={addToCart} lang={lang} />

        <footer className="py-20 px-6 text-center text-stone-300 border-t border-stone-100">
          <div className="flex justify-center gap-8 mb-4">
             <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">100% Meat</span>
             <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">Fast Delivery</span>
             <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">Fresh Food</span>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.4em]">© 2024 Doner Bar Mobile Experience</p>
        </footer>
      </main>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeItem}
        onOrder={handleOrder}
        lang={lang}
      />
      
      <GeminiAssistant lang={lang} />
    </div>
  );
};

export default App;
