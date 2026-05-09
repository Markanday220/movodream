import React from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';

const VisualShowcase = () => {
  return (
    <section className="relative h-[80vh] min-h-[700px] flex items-center justify-center overflow-hidden bg-gray-950">
      {/* Background with Professional Zoom Animation */}
      <motion.div 
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 bg-[url('/Am.jpg')] bg-cover bg-center"
      />
      
      {/* Refined Gradient Overlays - Darker at bottom for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent" />
      {/* Warm Golden Glow to match the Temple */}
      <div className="absolute inset-0 bg-amber-500/5 mix-blend-overlay" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center">
            {/* Minimalist Gold Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 backdrop-blur-md border border-amber-500/20 mb-10"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-200/80">Neural Journey Experience</span>
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight leading-[1.1]">
              Cinematic <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">Amritsar</span>
            </h2>
            
            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-xl mx-auto font-medium leading-relaxed">
              Experience Punjab through a lens crafted for your unique travel soul.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <motion.button 
                whileHover={{ y: -5, scale: 1.02 }}
                className="px-10 py-4 bg-amber-500 text-gray-950 rounded-full font-black uppercase tracking-widest text-xs shadow-2xl shadow-amber-500/20 transition-all hover:bg-amber-400"
              >
                Start Your Journey
              </motion.button>

              <button className="flex items-center gap-3 text-white font-bold uppercase tracking-[0.2em] text-[10px] group">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-amber-400 transition-colors">
                  <Play className="w-4 h-4 fill-white group-hover:fill-amber-400 group-hover:text-amber-400 transition-all" />
                </div>
                <span className="group-hover:text-amber-400 transition-colors">Watch Film</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Technical Markers */}
      <div className="absolute bottom-10 left-10 hidden md:block">
        <div className="flex items-center gap-3 text-white/20">
          <div className="w-8 h-[1px] bg-white/20" />
          <span className="text-[9px] font-bold uppercase tracking-widest">Premium 4K Vision</span>
        </div>
      </div>
      <div className="absolute bottom-10 right-10 hidden md:block">
        <div className="flex items-center gap-3 text-white/20">
          <span className="text-[9px] font-bold uppercase tracking-widest text-amber-500/40">AI Color Grade</span>
          <div className="w-8 h-[1px] bg-white/20" />
        </div>
      </div>
    </section>
  );
};

export default VisualShowcase;
