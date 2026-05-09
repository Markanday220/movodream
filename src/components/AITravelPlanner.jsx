import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const planners = [
  {
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    title: "AI Generation",
    desc: "Instant personalized itineraries based on your travel style."
  },
  {
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800",
    title: "Smart Budget",
    desc: "Real-time cost estimations and automated budget tracking."
  },
  {
    image: "/gurudwara.jpg",
    title: "Hidden Gems",
    desc: "Discover local spots beyond the typical tourist paths."
  },
  {
    image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=800",
    title: "Route Engine",
    desc: "Traffic-aware paths optimized for time and efficiency."
  },
  {
    image: "/sang.webp",
    title: "Food Match",
    desc: "Authentic food suggestions tailored to your palate."
  },
  {
    image: "/img.png",
    title: "Live Updates",
    desc: "Dynamic schedule adjustments based on live crowd data."
  }
];

const AITravelPlanner = () => {
  return (
    <section id="planner" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-accent/5 border border-brand-accent/10 mb-6"
          >
            <Sparkles className="w-4 h-4 text-brand-accent" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent">Neural Core Features</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4"
          >
            Intelligent Travel Design
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-500"
          >
            Our core AI engine works continuously to plan, optimize, and perfect your journey through Amritsar.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {planners.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-brand-accent/10 transition-all duration-500 flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0" />
                <div className="absolute top-4 left-4">
                  <div className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/20 shadow-sm">
                    <span className="text-[10px] font-black uppercase tracking-wider text-brand-accent">Feature {idx + 1}</span>
                  </div>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-brand-accent transition-colors">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm mb-6 flex-1">{item.desc}</p>
                <div className="flex items-center gap-2 text-xs font-bold text-brand-accent uppercase tracking-widest pt-4 border-t border-gray-50">
                  Explore Feature
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    →
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AITravelPlanner;
