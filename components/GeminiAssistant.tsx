
import { Bot, Send, Sparkles, X, Image as ImageIcon } from 'lucide-react';
import React, { useState } from 'react';
import { generateFoodImage, getFoodRecommendation } from '../services/geminiService';
import { Language, translations } from '../translations';

interface AssistantProps {
  lang: Language;
}

const GeminiAssistant: React.FC<AssistantProps> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [genImage, setGenImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const t = translations[lang].assistant;

  const handleSuggest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse(null);
    setGenImage(null);

    // Check if user wants a photo
    const wantsImage = input.toLowerCase().includes('фото') || 
                       input.toLowerCase().includes('сгенерируй') || 
                       input.toLowerCase().includes('покажи') ||
                       input.toLowerCase().includes('сүрөт');

    if (wantsImage) {
      const img = await generateFoodImage(input);
      if (img) {
        setGenImage(img);
        setResponse(lang === 'kg' ? "Мына сиздин идеалдуу бургериңиз! 🍔✨" : "Вот ваш идеальный бургер, созданный AI! 🍔✨");
      } else {
        const result = await getFoodRecommendation(input, lang);
        setResponse(result.text);
      }
    } else {
      const result = await getFoodRecommendation(input, lang);
      setResponse(result.text);
    }
    
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-red-100 w-[360px] overflow-hidden flex flex-col animate-in slide-in-from-bottom-5 duration-300">
          <div className="bg-[#D00000] p-6 flex justify-between items-center">
            <div className="flex items-center gap-3 text-white">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                <Bot size={24} />
              </div>
              <span className="font-black uppercase tracking-tighter text-lg">{t.title}</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <div className="p-6 h-96 overflow-y-auto bg-stone-50 space-y-4">
            {genImage && (
              <div className="rounded-3xl overflow-hidden border-4 border-white shadow-xl animate-in zoom-in-95 duration-500">
                <img src={genImage} alt="AI Generated Food" className="w-full aspect-square object-cover" />
              </div>
            )}

            {response ? (
              <div className="bg-white p-5 rounded-3xl border border-stone-100 text-sm leading-relaxed shadow-sm animate-in fade-in slide-in-from-bottom-2">
                <p className="font-medium text-stone-800">{response}</p>
              </div>
            ) : loading ? (
              <div className="flex flex-col items-center justify-center h-full text-stone-400 gap-3">
                <div className="animate-spin text-red-500"><Sparkles size={32} /></div>
                <p className="font-black text-xs uppercase tracking-widest">{t.loading}</p>
              </div>
            ) : (
              <div className="text-center text-stone-500 py-10 px-4">
                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Bot size={40} className="text-red-500" />
                </div>
                <p className="text-sm font-bold text-stone-800 mb-2 uppercase tracking-tight">{t.welcome}</p>
                <p className="text-xs italic text-stone-400">{t.example}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                   <button 
                    onClick={() => setInput(lang === 'kg' ? "Чизбургердин фотосун көрсөт" : "Покажи фото чизбургера")}
                    className="px-4 py-2 bg-white border border-stone-200 rounded-full text-[10px] font-black uppercase text-stone-500 hover:border-red-500 hover:text-red-500 transition-all"
                   >
                     <ImageIcon size={10} className="inline mr-1" /> {lang === 'kg' ? 'Фото' : 'Генерация фото'}
                   </button>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSuggest} className="p-6 border-t border-stone-100 bg-white">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                className="w-full pl-6 pr-14 py-4 bg-stone-100 border-none rounded-2xl text-sm font-medium focus:ring-4 focus:ring-red-500/10 outline-none placeholder:text-stone-400"
              />
              <button 
                type="submit"
                disabled={loading}
                className="absolute right-2 top-2 p-2.5 bg-[#D00000] text-white rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-500/30 disabled:opacity-50 active:scale-90"
              >
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-[#D00000] text-white p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center gap-3 group ring-8 ring-red-500/10"
        >
          <Sparkles className="animate-pulse" />
          <span className="font-black hidden group-hover:block pr-2 uppercase tracking-tighter">AI {lang === 'kg' ? 'КЕҢЕШ' : 'ШЕФ'}</span>
        </button>
      )}
    </div>
  );
};

export default GeminiAssistant;
