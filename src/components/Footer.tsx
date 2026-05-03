"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="bg-neutral py-12 px-6 border-t border-white/5 relative z-10"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
        <div className="mb-6 md:mb-0 font-medium text-slate-400">
          Copyright © {new Date().getFullYear()} <span className="text-white">MD. Abul Kashem</span>
        </div>
        <div className="flex items-center justify-center mb-6 md:mb-0">
          <motion.div 
            whileHover={{ rotate: 15 }}
            className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center border border-white/5 shadow-xl"
          >
            <i className="fa-solid fa-address-book text-2xl text-primary"></i>
          </motion.div>
        </div>
        <div className="flex space-x-6 font-bold items-center">
          <a className="text-slate-400 hover:text-primary transition-all duration-300" href="#home">Home</a>
          <a className="text-slate-400 hover:text-primary transition-all duration-300" href="#experience">Experience</a>
          <a className="text-[#1877F2] text-xl hover:scale-110 transition-all" href="https://www.facebook.com/abul.kashem.223803" target="_blank">
            <i className="fa-brands fa-facebook"></i>
          </a>
          <a className="text-[#25D366] text-xl hover:scale-110 transition-all" href="https://wa.me/8801719513862" target="_blank">
            <i className="fa-brands fa-whatsapp"></i>
          </a>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
