
import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { BRAND } from '../constants';

export const Location: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row overflow-hidden rounded-[2.5rem] bg-slate-50 border border-slate-100 shadow-2xl shadow-slate-200/50">
          
          {/* Info Panel */}
          <div className="w-full md:w-1/3 p-10 flex flex-col justify-center bg-white relative z-10">
             <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-brand-blue mb-6">
               <MapPin size={32} />
             </div>
             
             <h2 className="text-3xl font-serif font-bold text-slate-800 mb-4">আমাদের অবস্থান</h2>
             
             <p className="text-slate-500 leading-relaxed mb-8">
               আমাদের সেন্টারে আপনাকে স্বাগতম। যেকোনো দ্বীনি প্রয়োজনে বা পরামর্শে আমাদের অফিসে আসুন।
             </p>
             
             <div className="space-y-2 mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
               <p className="font-bold text-slate-700 text-sm uppercase tracking-wide text-brand-blue">ঠিকানা</p>
               <p className="text-slate-700 text-lg font-medium leading-snug">{BRAND.contact.address}</p>
             </div>

             <a 
               href="https://maps.app.goo.gl/YGAZF5KYhsAz99M2A" 
               target="_blank" 
               rel="noreferrer"
               className="inline-flex items-center justify-center gap-2 w-full py-4 bg-brand-blue text-white rounded-xl font-bold hover:bg-blue-700 transition-all hover:scale-[1.02] shadow-lg shadow-blue-200 active:scale-95"
             >
               <Navigation size={20} />
               গুগল ম্যাপে দেখুন
             </a>
          </div>

          {/* Map Frame */}
          <div className="w-full md:w-2/3 min-h-[400px] bg-slate-200 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d228.04789326250992!2d90.39612768967652!3d23.86243130606068!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c53a35451ad7%3A0xcbcc375a8ad319c3!2sDS%20Islamic%20Center!5e0!3m2!1sen!2sbd!4v1763486727773!5m2!1sen!2sbd"
              width="100%" 
              height="100%" 
              style={{border:0, minHeight: '400px'}} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale-[0%] hover:grayscale-0 transition-all duration-500"
              title="DS Islamic Center Location"
            ></iframe>
            
            {/* Overlay Gradient for smooth blend on mobile */}
            <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-black/5 to-transparent pointer-events-none md:hidden" />
          </div>

        </div>
      </div>
    </section>
  );
};
