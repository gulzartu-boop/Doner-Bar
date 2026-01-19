
import React from 'react';
import { Language, translations } from '../translations';
import { WA_LINK } from '../App';

interface HeroProps {
  lang: Language;
}

const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = translations[lang].hero;

  return (
    <section className="relative pt-16 pb-12 overflow-hidden">
      {/* Background switched to Red to match the brand identity */}
      <div className="absolute inset-0 z-0 bg-[#D00000]">
        {/* Subtle texture for realism */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/pinstripe.png')]"></div>
        {/* Radial highlight to make it pop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-radial from-red-400/30 to-transparent blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        {/* Main Brand Title (White, Massive) */}
        <h1 className="text-7xl md:text-9xl font-black text-white mb-2 tracking-tighter drop-shadow-xl uppercase italic">
          {t.title}
        </h1>
        
        {/* Slogan (Yellow, Bold) */}
        <p className="text-yellow-200 text-xl md:text-2xl font-extrabold mb-12 uppercase tracking-tight drop-shadow-md">
          {t.subtitle}
        </p>
        
        <div className="flex flex-col w-full max-w-xs gap-4">
          <button className="w-full py-5 bg-white text-[#D00000] font-black rounded-3xl shadow-2xl active:scale-95 transition-all uppercase tracking-tighter text-xl hover:bg-stone-50">
            {t.orderNow}
          </button>
          <a 
            href={WA_LINK}
            className="w-full py-5 bg-yellow-400 text-stone-900 font-black rounded-3xl shadow-2xl active:scale-95 transition-all uppercase tracking-tighter text-xl flex items-center justify-center hover:bg-yellow-300"
          >
            {t.call}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
