import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img 
            src="/logo.webp" 
            alt="Amritsar Travel Logo" 
            className="h-8 w-auto transition-all duration-300" 
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-bold transition-colors duration-300 text-gray-900">
          <a href="#planner" className="hover:text-brand-accent transition-colors">AI Planner</a>
          <a href="#explore" className="hover:text-brand-accent transition-colors">Explore</a>
          <a href="#features" className="hover:text-brand-accent transition-colors">Features</a>
          <a href="#dashboard" className="hover:text-brand-accent transition-colors">Dashboard</a>
          <button className={`px-6 py-2.5 rounded-full transition-all duration-300 shadow-lg ${isScrolled ? 'bg-brand-accent text-white hover:opacity-90 shadow-brand-accent/20' : 'bg-white text-black hover:bg-brand-accent hover:text-white shadow-white/10'}`}>
            Start Journey
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden transition-colors text-gray-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col gap-4 md:hidden border-t border-gray-100"
        >
          <a href="#planner" className="text-gray-900 font-bold py-2 border-b border-gray-50">AI Planner</a>
          <a href="#explore" className="text-gray-900 font-bold py-2 border-b border-gray-50">Explore</a>
          <a href="#features" className="text-gray-900 font-bold py-2 border-b border-gray-50">Features</a>
          <a href="#dashboard" className="text-gray-900 font-bold py-2 border-b border-gray-50">Dashboard</a>
          <button className="w-full bg-brand-accent text-white px-6 py-3 rounded-xl mt-4 font-medium">
            Start Journey
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
