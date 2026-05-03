"use client";

import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden" id="about">
      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4"
          >
            About Me
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-5xl font-extrabold text-white mb-12 font-headline"
          >
            Dedicated to Service
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="bg-surface/50 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl relative group hover:border-primary/20 transition-all duration-500"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-primary shadow-[0_0_20px_rgba(37,99,235,0.4)]"></div>
            <p className="text-slate-300 text-lg md:text-2xl leading-relaxed font-medium italic">
              "My name is MD. Abul Kashem. Serving as a Police Inspector, I believe that honesty and integrity are the core strengths of a law enforcement officer. My primary goal is to protect the rights of the general public and uphold justice in society."
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-12 h-1.5 bg-primary rounded-full shadow-lg shadow-primary/30"
          ></motion.div>
        </div>
      </div>
      
      {/* Decorative element */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.1, 0.05]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10"
      ></motion.div>
    </section>
  );
};

export default About;
