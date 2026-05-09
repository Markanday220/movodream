import React from 'react';
import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <img src="/logo.webp" alt="Amritsar Travel Logo" className="h-8 w-auto" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              The next-generation AI travel assistant designed specifically for experiencing the soul of Amritsar.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#f5f5f5] flex items-center justify-center text-gray-600 hover:bg-brand-accent hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#f5f5f5] flex items-center justify-center text-gray-600 hover:bg-brand-accent hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#f5f5f5] flex items-center justify-center text-gray-600 hover:bg-brand-accent hover:text-white transition-colors">
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-accent transition-colors">AI Itinerary</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">AR Navigation</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Live Routing</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Food Discovery</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-accent transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <p className="text-sm text-gray-500">
              © 2026 Amritsar.ai. All rights reserved.
            </p>
            {/* Credit Section */}
            <div className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 border border-gray-200 bg-gray-50 shadow-sm hover:shadow-md hover:bg-gray-100 transition-all duration-300">
              <a
                href="https://fabulousmedia.in"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded p-0.5 opacity-90 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="FabulousMedia"
              >
                <img
                  src="/f.png"
                  alt="FabulousMedia"
                  className="h-4 w-auto"
                  loading="lazy"
                />
              </a>
              <div className="h-3 w-px bg-gray-300 transition-colors duration-300"></div>
              <a
                href="https://gocommercially.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded p-0.5 opacity-90 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="GoCommercially"
              >
                <img
                  src="https://play.fabulousmedia.in/sitecredit/images/gocommercially.svg"
                  alt="GoCommercially"
                  className="h-3 w-auto brightness-0"
                  loading="lazy"
                  width="80"
                  height="12"
                />
              </a>
            </div>
          </div>
          
          <p className="text-sm text-gray-500 flex items-center gap-1">
            Built with <span className="text-brand-accent">♥</span> for Amritsar
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
