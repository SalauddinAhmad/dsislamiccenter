
import React, { useState } from 'react';
import { Menu, X, Home, Calendar, Heart, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: 'হোম', href: '#home' },
    { icon: Phone, label: 'যোগাযোগ', href: '#contact' },
    { icon: Calendar, label: 'ইভেন্ট', href: '#programs' },
    { icon: Heart, label: 'দান', href: '#donate' },
  ];

  const handleScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      }, 300); // Small delay to allow menu close animation
    }
  };

  return (
    <>
      {/* Minimal Floating Menu Trigger - No Header Bar */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={() => setIsOpen(true)}
        className="fixed top-6 right-6 z-50 w-14 h-14 bg-brand-brown text-brand-gold rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
      >
        <Menu size={24} />
      </motion.button>

      {/* Full Screen Gradient Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[60] bg-gradient-to-br from-brand-blue via-[#005f91] to-brand-gold flex flex-col items-center justify-center"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 w-14 h-14 bg-white/10 rounded-full text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="grid gap-8 text-center">
              {menuItems.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleScroll(e, item.href)}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group flex items-center gap-4 text-4xl md:text-6xl font-serif font-bold text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  <span className="text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0 duration-300">
                    <item.icon size={40} />
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
