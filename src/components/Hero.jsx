import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

const sliderData = [
  { src: "/Am.jpg", title: "Golden Temple", tag: "Spiritual" },
  { src: "/is.webp", title: "Old Market", tag: "Historical" },
  { src: "/wagah.jpg", title: "Wagah Border", tag: "Patriotic" }
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[90vh] min-h-[600px] bg-white flex items-center overflow-hidden pt-12">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50 hidden lg:block" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-accent/5 border border-brand-accent/10 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-accent">Amritsar AI • Personally Yours</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black text-gray-900 leading-[1.05] tracking-tight mb-6"
            >
              The Smarter Way <br />
              <span className="text-brand-accent italic">to Explore Amritsar</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base text-gray-600 leading-relaxed max-w-lg mb-8"
            >
              Stop following generic guides. Our AI architect crafts hyper-personalized journeys that take you deep into the heart of Punjab.
            </motion.p>

            {/* CTA Group */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-5"
            >
              <button className="w-full sm:w-auto px-8 py-4 bg-brand-accent text-white rounded-xl font-bold hover:shadow-xl hover:shadow-brand-accent/30 transition-all flex items-center justify-center gap-2 text-sm group">
                Start Your Journey <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-sm">
                      <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="user" />
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-gray-900">+2.5k Travellers</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visuals */}
          <div className="lg:col-span-5 relative h-[450px] hidden lg:block">
            <div className="absolute inset-0 rounded-[32px] overflow-hidden shadow-2xl border-4 border-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0"
                >
                  <img src={sliderData[currentIndex].src} className="w-full h-full object-cover" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 z-30">
                    <p className="text-[9px] font-bold uppercase tracking-widest mb-1 text-white/80">{sliderData[currentIndex].tag}</p>
                    <h3 className="text-2xl font-black text-white">{sliderData[currentIndex].title}</h3>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
