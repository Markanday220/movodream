import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation2, Clock, Coffee, CheckCircle2 } from 'lucide-react';

const TravelDashboard = () => {
  return (
    <section id="dashboard" className="py-24 bg-[#f5f5f5]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-gray-900"
          >
            Your Command Center
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-500"
          >
            Experience full control with our smart travel dashboard, providing live updates and predictive routing.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[2.5rem] p-4 md:p-8 shadow-2xl border border-gray-100 max-w-5xl mx-auto"
        >
          <div className="flex flex-col lg:flex-row gap-6">
            
            {/* Left Sidebar - Live Updates */}
            <div className="w-full lg:w-1/3 space-y-4">
              <div className="bg-[#fcfcfc] rounded-3xl p-6 border border-gray-50">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-gray-900">Live Status</h3>
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-accent"></span>
                  </span>
                </div>
                
                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">Golden Temple Entry</p>
                      <p className="text-xs text-gray-500">Wait time: ~15 mins</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
                      <Coffee className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">Kesar Da Dhaba</p>
                      <p className="text-xs text-gray-500">Peak hours. Book table now.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-brand-accent rounded-3xl p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/20 blur-3xl rounded-full" />
                <h3 className="font-bold mb-2">AI Suggestion</h3>
                <p className="text-sm text-gray-400 mb-4">Shift your Wagah Border visit to 3:00 PM for premium seating.</p>
                <button className="w-full py-2 bg-brand-accent hover:opacity-80 transition-opacity rounded-full text-sm font-bold text-white flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Apply Changes
                </button>
              </div>
            </div>

            {/* Right Map/Route Area */}
            <div className="w-full lg:w-2/3 bg-[#fcfcfc] rounded-3xl border border-gray-50 overflow-hidden relative min-h-[400px]">
              <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center grayscale" />
              
              <div className="absolute inset-0 p-6 flex flex-col">
                <div className="glass rounded-full px-4 py-2 inline-flex items-center gap-2 self-start mb-auto">
                  <Navigation2 className="w-4 h-4 text-brand-accent" />
                  <span className="text-sm font-bold text-gray-900">Smart Route Active</span>
                </div>

                <div className="mt-auto space-y-3">
                  <div className="glass p-4 rounded-2xl flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-accent text-white flex items-center justify-center font-bold">1</div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900 text-sm">Partition Museum</p>
                      <p className="text-xs text-gray-500">10:00 AM • 2 hours</p>
                    </div>
                    <MapPin className="text-gray-400 w-5 h-5" />
                  </div>
                  
                  <div className="glass !bg-brand-accent/10 !border-brand-accent/20 p-4 rounded-2xl flex items-center gap-4 relative">
                    <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-8 bg-brand-accent rounded-r-full" />
                    <div className="w-10 h-10 rounded-full bg-brand-accent text-white flex items-center justify-center font-bold">2</div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900 text-sm">Bharawan Da Dhaba</p>
                      <p className="text-xs text-brand-accent font-medium">Next Stop • 5 mins away</p>
                    </div>
                    <Navigation2 className="text-brand-accent w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TravelDashboard;
