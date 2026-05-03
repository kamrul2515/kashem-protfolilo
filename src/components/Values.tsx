"use client";

import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

const Values = () => {
  return (
    <section className="values-bg py-24 text-white relative overflow-hidden">
      <div className="values-content max-w-[1440px] mx-auto px-6 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-20 tracking-tight font-headline"
        >
          Core Values
        </motion.h2>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
        >
          {/* Integrity */}
          <motion.div variants={itemVariants} className="flex flex-col items-center group">
            <div className="mb-8 w-24 h-24 flex items-center justify-center bg-primary/10 rounded-2xl border border-primary/20 group-hover:bg-primary/20 transition-all duration-300 transform group-hover:-translate-y-2">
              <i className="fa-solid fa-hand-holding-heart text-4xl text-primary"></i>
            </div>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight font-headline mb-2">Integrity</h3>
            <p className="text-slate-400 text-sm">Upholding the highest moral standards.</p>
          </motion.div>
          {/* Justice */}
          <motion.div variants={itemVariants} className="flex flex-col items-center group">
            <div className="mb-8 w-24 h-24 flex items-center justify-center bg-secondary/10 rounded-2xl border border-secondary/20 group-hover:bg-secondary/20 transition-all duration-300 transform group-hover:-translate-y-2">
              <i className="fa-solid fa-scale-balanced text-4xl text-secondary"></i>
            </div>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight font-headline mb-2">Justice</h3>
            <p className="text-slate-400 text-sm">Ensuring fairness for every citizen.</p>
          </motion.div>
          {/* Protection */}
          <motion.div variants={itemVariants} className="flex flex-col items-center group">
            <div className="mb-8 w-24 h-24 flex items-center justify-center bg-tertiary/10 rounded-2xl border border-tertiary/20 group-hover:bg-tertiary/20 transition-all duration-300 transform group-hover:-translate-y-2">
              <i className="fa-solid fa-shield-halved text-4xl text-tertiary"></i>
            </div>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight font-headline mb-2">Protection</h3>
            <p className="text-slate-400 text-sm">Safeguarding the community 24/7.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Values;
