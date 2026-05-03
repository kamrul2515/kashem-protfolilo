"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="nav-bg text-white sticky top-0 z-50 shadow-lg border-b border-white/5"
    >
      <div className="max-w-[1440px] mx-auto px-4">
        <div className="flex justify-between items-center h-14 md:h-16 relative">
          {/* Center Logo */}
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="absolute left-1/2 -translate-x-1/2 top-0 mt-[-4px] z-50"
          >
            <div className="bg-surface rounded-full p-0.5 border-2 border-primary/20 shadow-primary/20 shadow-xl">
              <div className="bg-primary rounded-full w-14 h-14 flex items-center justify-center border border-white/10">
                <i className="fa-solid fa-scale-balanced text-white text-2xl"></i>
              </div>
            </div>
          </motion.div>

          {/* Mobile Layout */}
          <div className="flex justify-between w-full md:hidden">
            <div className="flex space-x-4 text-[11px] uppercase font-bold tracking-tight">
              <a className="hover:text-primary transition-colors" href="#home">Home</a>
              <a className="hover:text-primary transition-colors" href="#about">About</a>
            </div>
            <div className="flex space-x-4 text-[11px] uppercase font-bold tracking-tight">
              <a className="hover:text-primary transition-colors" href="#experience">Exp</a>
              <a className="hover:text-primary transition-colors" href="#contact">Contact</a>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 text-sm font-bold uppercase tracking-wider w-1/3 justify-end pr-20">
            <a className="hover:text-primary transition-colors" href="#home">Home</a>
            <a className="hover:text-primary transition-colors" href="#about">About</a>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-bold uppercase tracking-wider w-1/3 justify-start pl-20">
            <a className="hover:text-primary transition-colors" href="#experience">Experience</a>
            <a className="hover:text-primary transition-colors" href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
