import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, Star, MapPin, Sparkles, MessageSquare, Navigation } from 'lucide-react';

const foodItems = [
  {
    name: "Amritsari Kulcha",
    description: "Crisp, multilayered bread stuffed with spiced potatoes and cauliflower, served with spicy chole.",
    image: "/download.jpg",
    rating: "4.9",
    location: "Bhai Kulwant Singh Kulchian Wale",
    aiInsight: "Neural Analysis: Peak flavor intensity detected. I recommend visiting before 11:30 AM to avoid the morning rush and ensure maximum crispness."
  },
  {
    name: "Kesar Da Dhaba Dal",
    description: "Iconic slow-cooked Dal Makhani, simmering for 12+ hours with secret spices and pure ghee.",
    image: "/dal.jpg",
    rating: "4.8",
    location: "Kesar Da Dhaba",
    aiInsight: "Heritage Scan: This recipe hasn't changed in 100 years. My data suggests pairing it with their Laccha Paratha for the optimal texture profile."
  },
  {
    name: "Ahuja Milk Bhandar Lassi",
    description: "Thick, creamy, and served in large glasses with a heavy layer of malai (cream) on top.",
    image: "/las.jpg",
    rating: "4.9",
    location: "Hindu College Road",
    aiInsight: "Nutrition Sync: High caloric value detected, but essential for the full Amritsari experience. It acts as a perfect thermal regulator in the Punjab heat."
  },
  {
    name: "Makhan Fish Tikka",
    description: "Fresh river fish marinated in secret spices and fried to golden perfection.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800",
    rating: "4.7",
    location: "Majitha Road",
    aiInsight: "Freshness Verification: My real-time supply chain tracking confirms the highest quality river fish arrivals at this location daily at 5 PM."
  }
];

const FamousFood = () => {
  return (
    <section id="food" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Neural Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-accent/5 border border-brand-accent/10 mb-8"
            >
              <Sparkles className="w-4 h-4 text-brand-accent" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent">Personal AI Gastronomy Guide</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.05] mb-8"
            >
              Let Me Guide Your <br />
              <span className="text-brand-accent">Taste Discovery</span>
            </motion.h2>
            <div className="relative p-6 bg-gray-50 rounded-3xl border border-gray-100 mb-8">
               <div className="absolute -left-3 top-8 w-6 h-6 bg-gray-50 border-l border-t border-gray-100 rotate-[-45deg]" />
               <p className="text-gray-600 leading-relaxed italic">
                 "Hello! I've analyzed thousands of reviews and local data points to find the absolute best flavors in Amritsar for you. Beyond just a list, I'll tell you exactly when to go and what to expect."
               </p>
               <div className="mt-4 flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center">
                   <MessageSquare className="w-5 h-5 text-white" />
                 </div>
                 <span className="text-sm font-bold text-gray-900 tracking-tight">Your AI Travel Companion</span>
               </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
             <div className="space-y-4">
                <div className="h-48 bg-gray-100 rounded-[2rem] overflow-hidden">
                   <img src="/download.jpg" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                </div>
                <div className="h-64 bg-brand-accent/5 rounded-[2rem] border border-brand-accent/10 flex flex-col justify-center p-8">
                   <span className="text-3xl font-black text-brand-accent mb-2">98%</span>
                   <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Match Accuracy</p>
                </div>
             </div>
             <div className="space-y-4 pt-8">
                <div className="h-64 bg-gray-900 rounded-[2rem] flex flex-col justify-center p-8 shadow-2xl shadow-gray-950/20">
                   <span className="text-3xl font-black text-white mb-2">5.2k</span>
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Data Points Scanned</p>
                </div>
                <div className="h-48 bg-gray-100 rounded-[2rem] overflow-hidden">
                   <img src="/dal.jpg" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {foodItems.map((food, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 flex flex-col hover:shadow-2xl hover:shadow-brand-accent/10 transition-all duration-500"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-2/5 h-64 sm:h-auto overflow-hidden">
                  <img 
                    src={food.image} 
                    alt={food.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="sm:w-3/5 p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-brand-accent">
                      <Star className="w-4 h-4 fill-brand-accent" />
                      <span className="text-sm font-bold">{food.rating}</span>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-[10px] font-black uppercase tracking-widest">
                       Highly Recommended
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-brand-accent transition-colors">{food.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {food.description}
                  </p>
                  <div className="flex items-center gap-2 text-gray-400 mb-4">
                    <MapPin className="w-4 h-4 text-brand-accent" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{food.location}</span>
                  </div>
                </div>
              </div>
              
              {/* AI Insight Overlay/Footer */}
              <div className="p-6 bg-gray-50 border-t border-gray-100">
                 <div className="flex gap-4">
                    <div className="mt-1">
                       <Sparkles className="w-5 h-5 text-brand-accent" />
                    </div>
                    <div>
                       <p className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-1">Neural Insight</p>
                       <p className="text-sm text-gray-600 leading-relaxed italic">
                          {food.aiInsight}
                       </p>
                    </div>
                 </div>
                 <motion.button
                   whileHover={{ x: 5 }}
                   className="mt-6 flex items-center gap-2 text-brand-accent text-xs font-black uppercase tracking-[0.2em]"
                 >
                    Get Precise Location <Navigation className="w-3 h-3" />
                 </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FamousFood;
