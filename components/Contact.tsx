
import React from 'react';
import { BRAND } from '../constants';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="pt-20 pb-10 px-6 bg-white/30">
      <div className="max-w-5xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-blue leading-relaxed">
            আমাদের সাথে যেভাবে যুক্ত হতে পারেন
          </h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto mt-4 rounded-full opacity-50"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
           {BRAND.socials.map((social, idx) => (
             <a 
               key={social.name}
               href={social.url} 
               target="_blank" 
               rel="noreferrer"
               className={`
                 group relative h-36 rounded-3xl flex flex-col items-center justify-center text-white overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1
                 ${social.color}
               `}
             >
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10 flex flex-col items-center">
                   <div className="p-3 bg-white/20 rounded-full mb-2 backdrop-blur-sm border border-white/20 group-hover:scale-110 transition-transform">
                      <social.icon size={28} />
                   </div>
                   <span className="font-bold text-sm tracking-wide text-center px-2">{social.name}</span>
                </div>
             </a>
           ))}
        </div>
      </div>
    </section>
  );
};