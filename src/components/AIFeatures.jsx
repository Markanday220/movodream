import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Activity, Eye, Sliders, Sparkles } from 'lucide-react';

const features = [
  {
    title: "Real-time Crowd Updates",
    desc: "Our AI analyzes live data to reroute you away from heavy crowds at the Golden Temple or local markets, ensuring a peaceful experience.",
    image: "/smart.jpg",
    icon: <Zap className="w-6 h-6" />,
    color: "brand-accent"
  },
  {
    title: "AR Previews",
    desc: "Preview historical sites like Jallianwala Bagh through augmented reality before you even arrive, enriching your historical context.",
    image: "/img.png",
    icon: <Eye className="w-6 h-6" />,
    color: "purple-500"
  },
  {
    title: "Dynamic Journey Timelines",
    desc: "Your itinerary adjusts automatically if you spend more time at a location, seamlessly recalculating the rest of your day.",
    image: "/j.png",
    icon: <Activity className="w-6 h-6" />,
    color: "blue-500"
  },
  {
    title: "Hyper-Personalization",
    desc: "Tell the AI what you love—food, history, or spirituality—and watch it craft a pixel-perfect journey matching your exact vibe.",
    image: "/p.png",
    icon: <Sliders className="w-6 h-6" />,
    color: "green-500"
  }
];

const AIFeatures = () => {
  return (
    <section id="features" className="py-16 bg-[#fafafa] text-gray-900 overflow-hidden relative">
      {/* Soft Background Accents */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[150px] -mr-96 -mt-96 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-accent/5 border border-brand-accent/10 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent">Next-Gen Technology</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-6 tracking-tighter leading-[0.9] text-gray-900"
          >
            Futuristic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-pink-500">Travel Engine</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto"
          >
            Leveraging neural networks to predict crowds, optimize routes, and personalize your journey in absolute real-time.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative h-[320px] rounded-[2rem] overflow-hidden border border-gray-100 hover:border-brand-accent/20 transition-all duration-500 bg-white shadow-none"
            >
              {/* Image Background with Overlays */}
              <div className="absolute inset-0">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className={`w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-5 group-hover:bg-brand-accent group-hover:border-brand-accent transition-all duration-500`}>
                  <div className={`text-white`}>
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-black mb-2 tracking-tight text-white">
                  {feature.title}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                  {feature.desc}
                </p>

                {/* Visual Accent */}
                <div className={`absolute bottom-0 left-0 h-1 bg-brand-accent w-0 group-hover:w-full transition-all duration-700`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIFeatures;
