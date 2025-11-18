
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, ArrowRight } from 'lucide-react';
import { BRAND } from '../constants';

export const About: React.FC = () => {
  const items = [
    { 
      icon: Users, 
      label: "কমিউনিটি", 
      title: "আমাদের কমিউনিটিতে যোগ দিন",
      sub: "ফেসবুক গ্রুপ",
      btn: "জয়েন করুন",
      color: "bg-brand-blue", 
      lightColor: "bg-blue-50",
      link: BRAND.contact.communityGroup,
      target: "_self" 
    },
    { 
      icon: Heart, 
      label: "ভলেন্টিয়ার", 
      title: "স্বেচ্ছাসেবী হিসেবে কাজ করুন",
      sub: "গুগল ফর্ম",
      btn: "আবেদন করুন",
      color: "bg-brand-gold", 
      lightColor: "bg-yellow-50",
      link: BRAND.contact.volunteerForm,
      target: "_blank" 
    },
  ];

  return (
    <section className="py-24 px-6 bg-white relative">
      <div className="max-w-6xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {items.map((item, i) => (
            <motion.a
              href={item.link}
              target={item.target}
              rel="noreferrer"
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex flex-col md:flex-row items-center md:items-stretch p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 bg-white group hover:border-brand-blue/20 transition-all"
            >
              {/* Icon Box */}
              <div className={`w-20 h-20 ${item.lightColor} rounded-2xl flex items-center justify-center mb-6 md:mb-0 md:mr-8 shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon size={32} className={item.color === 'bg-brand-blue' ? 'text-brand-blue' : 'text-brand-gold'} />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between text-center md:text-left w-full">
                <div>
                  <span className={`text-xs font-bold tracking-widest uppercase mb-2 block ${item.color === 'bg-brand-blue' ? 'text-brand-blue' : 'text-brand-gold'}`}>
                    {item.label}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-slate-500 mb-6">{item.sub}</p>
                </div>
                
                <div className="flex items-center justify-center md:justify-start gap-2 text-sm font-bold text-slate-700 group-hover:translate-x-2 transition-transform">
                   {item.btn} <ArrowRight size={16} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
