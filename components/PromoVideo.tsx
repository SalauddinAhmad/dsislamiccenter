
import React from 'react';
import { Sparkles } from 'lucide-react';

export const PromoVideo: React.FC = () => {
  return (
    <section className="py-16 px-4 md:px-6 bg-gradient-to-b from-brand-surface to-white relative z-20">
      <div className="max-w-5xl mx-auto text-center">
         
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-gold/30 text-brand-gold text-xs font-bold uppercase tracking-widest mb-6 shadow-sm">
           <Sparkles size={14} />
           <span>ঘোষণা</span>
        </div>

        <h2 className="text-2xl md:text-4xl font-serif font-bold text-brand-blue mb-8 leading-tight">
          আসছে... দাওয়াতুস সুন্নাহ কনফারেন্স - ২৬
          <span className="block text-xl md:text-2xl text-brand-gold mt-3 font-sans">
            ১৭ জানুয়ারি, ২০২৬
          </span>
        </h2>

        <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl shadow-brand-blue/20 border-[8px] border-white bg-slate-900">
          <div className="relative pb-[56.25%] h-0">
            <iframe 
              src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1901711977085321%2F&show_text=false&width=560&t=0&autoplay=true" 
              title="Dawat Sunnah Conference Promo" 
              style={{border:'none', overflow:'hidden'}} 
              scrolling="no" 
              frameBorder="0" 
              allowFullScreen={true} 
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              className="absolute top-0 left-0 w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};