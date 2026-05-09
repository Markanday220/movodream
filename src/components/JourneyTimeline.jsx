import React from 'react';
import { motion } from 'framer-motion';

const timelineData = [
  { time: "09:00 AM", title: "Arrival & Setup", desc: "Settle into your hotel. AI synchronizes your preferences." },
  { time: "11:00 AM", title: "Golden Temple Visit", desc: "Experience the spiritual heart with real-time crowd-free routing." },
  { time: "01:30 PM", title: "Authentic Food Stops", desc: "Taste the best Amritsari Kulcha, verified by local food experts." },
  { time: "03:30 PM", title: "Wagah Border Journey", desc: "Smart transit to secure the best seating for the ceremony." },
  { time: "06:30 PM", title: "Heritage Walk", desc: "AR-guided walk through the historic streets of the old city." },
  { time: "08:00 PM", title: "Evening Leisure", desc: "Personalized shopping and dining recommendations." },
];

const JourneyTimeline = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-gray-900"
          >
            Interactive Journey Timeline
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-500"
          >
            A smart, adaptive itinerary that breathes with your pace.
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gray-100 md:-translate-x-1/2 rounded-full" />
          
          <div className="space-y-12">
            {timelineData.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.1 }}
                className={`flex flex-col md:flex-row items-start md:items-center relative ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="hidden md:block w-1/2" />
                
                {/* Node */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-brand-accent border-4 border-white md:-translate-x-1/2 mt-1.5 md:mt-0 shadow-md z-10" />
                
                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="bg-[#fcfcfc] border border-gray-100 p-6 rounded-2xl hover:shadow-lg transition-shadow duration-300">
                    <span className="text-brand-accent font-bold text-sm mb-2 block">{item.time}</span>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneyTimeline;
