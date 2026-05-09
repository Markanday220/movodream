import React from 'react';
import { motion } from 'framer-motion';

const locations = [
  {
    title: "Golden Temple",
    category: "Spiritual",
    image: "/Am.jpg",
    cols: "md:col-span-2"
  },
  {
    title: "Wagah Border",
    category: "Experience",
    image: "wagah.jpg",
    cols: "md:col-span-1"
  },
  {
    title: "Street Food",
    category: "Culinary",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1000",
    cols: "md:col-span-1"
  },
  {
    title: "Heritage Streets",
    category: "Culture",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000",
    cols: "md:col-span-2"
  }
];

const ExploreAmritsar = () => {
  return (
    <section id="explore" className="py-24 bg-[#f5f5f5]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4"
            >
              Curated Destinations
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-gray-500"
            >
              Experience handpicked locations optimized for the best visiting times by our AI.
            </motion.p>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-gray-900 font-medium border-b-2 border-brand-accent pb-1 hover:text-brand-accent transition-colors"
          >
            View Full Map
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {locations.map((loc, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`relative h-[300px] md:h-[400px] rounded-3xl overflow-hidden group cursor-pointer ${loc.cols}`}
            >
              <img
                src={loc.image}
                alt={loc.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-medium w-max mb-3 border border-white/30">
                  {loc.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">{loc.title}</h3>
                <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  Tap to view AI insights & best visiting times.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreAmritsar;
