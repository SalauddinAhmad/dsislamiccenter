import React from 'react';
import { BRAND } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-8">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center text-white font-bold text-xs">
                DS
            </div>
            <p className="text-sm text-slate-500 font-medium">
                © {new Date().getFullYear()} {BRAND.name} — সর্বস্বত্ব সংরক্ষিত
            </p>
        </div>
        
        <div className="flex items-center gap-6">
            {BRAND.socials.slice(0,3).map(social => (
                <a 
                    key={social.name} 
                    href={social.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-slate-400 hover:text-brand-blue transition-colors"
                    aria-label={social.name}
                >
                    <social.icon size={18} />
                </a>
            ))}
        </div>
      </div>
    </footer>
  );
};