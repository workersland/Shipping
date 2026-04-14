import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, Clock, Globe, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const announcements = [
  "Welcome to Prime Freight Cargos - Your Global Shipping Partner",
  "Prime Freight Cargos – New York Freight Forwarding",
  "Track your shipments in real-time with our advanced GPS system",
  "Get a free quote today for your next international shipment",
];

export default function TopBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % announcements.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-900 text-white py-2 px-4 sm:px-6 lg:px-8 border-b border-slate-800 hidden md:block">
      <div className="max-w-7xl mx-auto flex justify-between items-center text-xs font-medium">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Phone className="h-3 w-3 text-blue-500" />
            <span>+1 (913) 395-3709</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-3 w-3 text-blue-500" />
            <span>info@primefreightcargos.com</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3 text-blue-500" />
            <span>Mon - Sat: 8:00 - 18:00 (EST)</span>
          </div>
        </div>

        <div className="flex-grow flex justify-center overflow-hidden h-4 relative mx-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute whitespace-nowrap text-blue-400"
            >
              {announcements[index]}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 border-r border-slate-700 pr-4 mr-4">
            <a href="#" className="hover:text-blue-500 transition-colors"><Facebook className="h-3 w-3" /></a>
            <a href="#" className="hover:text-blue-500 transition-colors"><Twitter className="h-3 w-3" /></a>
            <a href="#" className="hover:text-blue-500 transition-colors"><Linkedin className="h-3 w-3" /></a>
            <a href="#" className="hover:text-blue-500 transition-colors"><Instagram className="h-3 w-3" /></a>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="h-3 w-3 text-blue-500" />
            <span>English (UK)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
