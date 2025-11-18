import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { PROGRAMS } from '../constants';

export const Programs: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedProgram = PROGRAMS.find(p => p.id === selectedId);

  // Duplicate programs for seamless infinite loop animation
  const infinitePrograms = [...PROGRAMS, ...PROGRAMS, ...PROGRAMS];

  return (
    <section id="programs" className="py-16 overflow-hidden bg-brand-surface">
      <div className="px-6 mb-12 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue">আসন্ন ইভেন্টসমূহ</h2>
        <div className="w-20 h-1 bg-brand-gold mx-auto mt-4 rounded-full"></div>
      </div>
      
      {/* Continuous Sliding Container */}
      <div className="relative w-full">
        <motion.div 
          className="flex gap-8 px-6 w-max"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 35 // Slower duration to accommodate more items
          }}
        >
          {infinitePrograms.map((prog, i) => (
            <motion.div 
              key={`${prog.id}-${i}`}
              onClick={() => setSelectedId(prog.id)}
              whileHover={{ scale: 1.02 }}
              className="w-[320px] md:w-[450px] h-[300px] relative rounded-[2rem] overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-shadow shrink-0 bg-white group"
            >
              <img src={prog.image} alt={prog.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 text-left">
                <div className="flex items-center gap-2 text-brand-gold text-xs font-bold uppercase tracking-wider mb-2">
                  <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"/>
                  বিস্তারিত দেখুন
                </div>
                <h3 className="text-2xl font-bold text-white leading-tight mb-1">{prog.title}</h3>
                <p className="text-white/70 text-sm line-clamp-1">{prog.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Popup Modal */}
      <AnimatePresence>
        {selectedId && selectedProgram && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-brand-blue/60 backdrop-blur-md"
            />
            
            <motion.div 
              layoutId={`card-${selectedId}`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden z-[101] max-h-[90vh] flex flex-col"
            >
              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedId(null); }}
                className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full z-20 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="h-56 md:h-64 relative shrink-0">
                 <img src={selectedProgram.image} alt={selectedProgram.title} className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              
              <div className="p-8 md:p-10 bg-white text-left overflow-y-auto custom-scrollbar">
                 <h3 className="text-3xl font-serif font-bold text-brand-blue mb-2">{selectedProgram.title}</h3>
                 <p className="text-brand-gold font-bold text-lg mb-6">{selectedProgram.subtitle}</p>
                 
                 <div className="space-y-4 text-slate-600 leading-relaxed">
                    {/* whitespace-pre-line handles the newlines from constants.ts nicely */}
                    <div className="whitespace-pre-line">
                      {selectedProgram.description}
                    </div>
                    
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 mt-4">
                        <span className="font-bold text-brand-blue block text-xs uppercase tracking-wider">সময়সূচী</span>
                        <span className="text-lg font-medium">{selectedProgram.schedule}</span>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};