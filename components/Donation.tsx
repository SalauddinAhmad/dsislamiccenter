
import React from 'react';
import { motion } from 'framer-motion';
import { Copy, Building2, Smartphone, Wallet } from 'lucide-react';
import { BRAND } from '../constants';

export const Donation: React.FC = () => {
  return (
    <section id="donate" className="py-24 px-6 bg-slate-50/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-blue">দান করুন</h2>
            <p className="text-slate-500 mt-4 text-lg">আমাদের দাওয়াহ কার্যক্রমে সহযোগিতা করুন</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          
          {/* Bank Section - Spans 3 cols */}
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-white rounded-[2rem] shadow-2xl shadow-blue-100 overflow-hidden border border-blue-50"
          >
            <div className="bg-gradient-to-br from-brand-blue to-[#005f91] p-8 md:p-10 text-white relative overflow-hidden h-full flex flex-col justify-between">
               
               {/* Decorative Circles */}
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16" />
               <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-gold/20 rounded-full blur-3xl -ml-10 -mb-10" />

               <div>
                 <div className="flex items-start justify-between mb-10">
                     <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md border border-white/10">
                          <Building2 size={24} className="text-brand-gold" />
                        </div>
                        <span className="font-serif text-xl font-bold tracking-wide">ব্যাংক ট্রান্সফার</span>
                     </div>
                     <span className="text-white/40 font-mono text-xs">BD</span>
                 </div>

                 <div className="space-y-1 mb-8">
                     <p className="text-brand-gold text-xs font-bold uppercase tracking-widest">অ্যাকাউন্ট নম্বর</p>
                     <div className="flex items-center gap-3 group">
                        <span className="text-2xl md:text-4xl font-mono tracking-wider font-medium text-white group-hover:text-brand-sky transition-colors">
                          {BRAND.donation.bank.acNo}
                        </span>
                        <button 
                          onClick={() => navigator.clipboard.writeText(BRAND.donation.bank.acNo)}
                          className="p-2 bg-white/10 rounded-full hover:bg-brand-gold hover:text-brand-blue transition-all opacity-0 group-hover:opacity-100"
                          title="Copy"
                        >
                          <Copy size={16} />
                        </button>
                     </div>
                 </div>
               </div>

               <div className="border-t border-white/10 pt-6 mt-auto">
                   <div className="grid grid-cols-1 gap-4 text-sm text-white/80">
                       <div>
                          <span className="block text-white/40 text-xs uppercase mb-1">অ্যাকাউন্ট নাম</span>
                          <span className="font-medium text-lg">{BRAND.donation.bank.name}</span>
                       </div>
                       <div className="flex justify-between gap-4">
                          <div>
                            <span className="block text-white/40 text-xs uppercase mb-1">ব্যাংক</span>
                            {BRAND.donation.bank.bankName}
                          </div>
                          <div className="text-right">
                            <span className="block text-white/40 text-xs uppercase mb-1">শাখা</span>
                            {BRAND.donation.bank.branch}
                          </div>
                       </div>
                   </div>
               </div>
            </div>
          </motion.div>

          {/* Mobile Payment Section - Spans 2 cols */}
          <motion.div 
             initial={{ x: 30, opacity: 0 }}
             whileInView={{ x: 0, opacity: 1 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="lg:col-span-2 flex flex-col h-full"
          >
             <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/60 border border-slate-100 h-full">
                <div className="flex items-center gap-3 mb-8">
                   <div className="p-3 bg-orange-50 rounded-xl">
                      <Smartphone size={24} className="text-orange-500" />
                   </div>
                   <div>
                     <h4 className="font-bold text-slate-800">মোবাইল ব্যাংকিং</h4>
                     <p className="text-xs text-slate-400">পার্সোনাল নম্বর</p>
                   </div>
                </div>

                <div className="space-y-4">
                   {[
                      { name: 'বিকাশ', number: BRAND.donation.mobile.bkash, color: 'bg-[#E2136E]', text: 'text-[#E2136E]' },
                      { name: 'নগদ', number: BRAND.donation.mobile.nagad, color: 'bg-[#F6921E]', text: 'text-[#F6921E]' },
                      { name: 'রকেট', number: BRAND.donation.mobile.rocket, color: 'bg-[#8C3494]', text: 'text-[#8C3494]' }
                   ].map((method) => (
                       <div key={method.name} className="group relative bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-100 rounded-xl p-4 transition-all hover:shadow-lg cursor-pointer" onClick={() => navigator.clipboard.writeText(method.number)}>
                          <div className="flex justify-between items-center mb-1">
                              <span className={`font-bold text-sm ${method.text}`}>{method.name}</span>
                              <Copy size={14} className="text-slate-300 group-hover:text-brand-blue transition-colors" />
                          </div>
                          <div className="font-mono text-lg text-slate-700 font-medium tracking-wide">
                             {method.number}
                          </div>
                       </div>
                   ))}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                   <p className="text-xs text-slate-400 leading-relaxed">
                      উপরের নম্বরগুলোতে <span className="font-bold text-slate-600">Send Money</span> অপশন ব্যবহার করে আপনার অনুদান পাঠাতে পারেন।
                   </p>
                </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
