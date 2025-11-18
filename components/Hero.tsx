
import React from 'react';
import { motion } from 'framer-motion';
import { IslamicPattern } from './IslamicPattern';
import { BRAND } from '../constants';

export const Hero: React.FC = () => {
  const scrollToDonate = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('donate');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-cloud-gradient">
      
      {/* Sky Blue & Gold Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-blue-300/30 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-brand-gold/20 rounded-full blur-[150px]" />
        <IslamicPattern className="opacity-[0.07]" />
      </div>

      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-block mb-8"
        >
           {/* Logo Image - Professionally Styled */}
           <div className="relative w-40 h-40 md:w-56 md:h-56 mx-auto bg-white rounded-[2.5rem] shadow-2xl shadow-blue-200/60 border-4 border-white ring-4 ring-brand-gold/20 overflow-hidden group">
              <img 
                src="https://scontent.fdac207-1.fna.fbcdn.net/v/t39.30808-6/376275057_260719013594983_1473019814011070363_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeFmbZwPW3s8KpeX6JO8mHsDD15wKzBvHPIPXnArMG8c8oucmmOzj_WSrDNaoLrlWVxqiUv5bFm1Ln2fRozO0uXe&_nc_ohc=JffHwKO26UkQ7kNvwG8DWVX&_nc_oc=Adlk8Z5M4PiUtl93kAdnyymavtdV0eEVjchAFNk4YSMxWa_emyRKIaMfgefsEb_g510&_nc_zt=23&_nc_ht=scontent.fdac207-1.fna&_nc_gid=Y_52kzV8YoNm_k_Isp1-fQ&oh=00_Afgzw3tJsriW1Dm7E_QK80sHV3wb-S8A15coKwNsaDZsaQ&oe=692286B9" 
                alt="DS Islamic Center Logo" 
                className="w-full h-full object-cover scale-110 transition-transform duration-700 group-hover:scale-125" 
              />
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
           </div>
        </motion.div>

        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-black tracking-tighter text-brand-blue drop-shadow-sm uppercase"
        >
          DS ISLAMIC CENTER
        </motion.h1>
        
        <motion.div
           initial={{ width: 0 }}
           animate={{ width: "150px" }}
           transition={{ delay: 0.5, duration: 1 }}
           className="h-1.5 bg-brand-gold mx-auto rounded-full my-6"
        />

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xl md:text-3xl text-slate-600 font-light font-serif tracking-wide"
        >
          {BRAND.slogan}
        </motion.p>

        <motion.div
           initial={{ y: 50, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.8 }}
           className="mt-12"
        >
            <button 
              onClick={scrollToDonate}
              className="inline-block px-10 py-4 bg-gradient-to-r from-brand-blue to-cyan-600 text-white rounded-full font-bold shadow-xl shadow-blue-300/50 hover:scale-105 transition-transform hover:shadow-2xl cursor-pointer"
            >
                দান করুন
            </button>
        </motion.div>
      </div>
    </section>
  );
};
