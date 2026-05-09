import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Bot, Globe } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section className="py-12 bg-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-brand-accent rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-accent rounded-full blur-[120px] translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative bg-gray-900 rounded-[3rem] overflow-hidden shadow-[0_30px_80px_-15px_rgba(0,0,0,0.3)]"
        >
          {/* Hero Image Background with Cinematic Overlay */}
          <div className="absolute inset-0">
            <img 
              src="/gurudwara.jpg" 
              alt="Amritsar" 
              className="w-full h-full object-cover opacity-30 transition-transform duration-[10s] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900/90 to-brand-accent/20" />
            <div className="absolute inset-0 bg-grid-white/[0.03] bg-[size:30px_30px]" />
          </div>

          <div className="relative z-20 px-8 py-16 md:py-20 lg:px-20 flex flex-col items-center text-center">
            {/* AI Status Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-8 shadow-xl"
            >
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/90">AI Ready</span>
            </motion.div>
            
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-[0.95] max-w-4xl">
              Ready for your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-white to-brand-accent bg-[length:200%_auto]">Perfect Journey?</span>
            </h2>
            
            <p className="text-base md:text-lg text-white/50 mb-10 max-w-xl font-medium leading-relaxed">
              Our neural network is ready to curate your flawless Amritsar adventure in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto">
              <motion.button 
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative w-full sm:w-auto px-10 py-5 bg-brand-accent text-white rounded-full font-black uppercase tracking-widest text-xs shadow-xl shadow-brand-accent/20 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Generate Now <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </motion.button>

              <button className="w-full sm:w-auto px-10 py-5 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-full font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all">
                Sample Plan
              </button>
            </div>

            {/* Trust Badges - Tightened */}
            <div className="mt-12 pt-8 border-t border-white/5 w-full flex justify-center gap-8 md:gap-16 opacity-30">
              <div className="flex items-center gap-1.5">
                <Bot className="w-4 h-4" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Neural Logic</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Global Data</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
