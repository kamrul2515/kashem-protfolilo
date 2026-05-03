"use client";

import React from 'react';
import { motion } from 'framer-motion';

const districts = [
  { name: 'Rangpur', role: 'OC Rangpur Kotwali', period: '2018-2020' },
  { name: 'Rajshahi', role: 'OC Rajshahi Kotwali', period: '2018-2020' },
  { name: 'Shantahar', role: 'OC Shantahar Kotwali', period: '2018-2021' },
  { name: 'Lalmonir Hat', role: 'OC Lalmonir Kotwali', period: '2018-2022' },
  { name: 'Parbotipur', role: 'OC Parbotipur Kotwali', period: '2018-2021' },
  { name: 'Saidpur', role: 'OC Saidpur Kotwali', period: '2018-2021' },
  { name: 'Panchagarh', role: 'OC Panchagarh Kotwali', period: '2018-2021' },
  { name: 'Tangail', role: 'OC Tangail Kotwali', period: '2018-2022' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Timeline = () => {
  return (
    <section className="service-timeline-bg py-24 px-6 relative overflow-hidden" id="experience">
      <div className="timeline-content max-w-[1440px] mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-extrabold text-white text-center mb-16 tracking-tight font-headline"
        >
          Service Timeline
        </motion.h2>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6" 
          id="districts"
        >
          {districts.map((district, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-surface/40 backdrop-blur-md rounded-2xl p-6 text-center border border-white/5 hover:border-primary/50 hover:bg-surface/60 transition-all duration-300 flex flex-col items-center group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <i className="fa-solid fa-location-dot text-primary text-xl transition-transform group-hover:scale-110"></i>
              </div>
              <h3 className="font-bold text-white uppercase text-sm md:text-base mb-2 tracking-tight font-headline">
                {district.name}
              </h3>
              <p className="text-[11px] leading-snug text-slate-400 font-medium tracking-wide">
                {district.role}
                <span className="block mt-1 text-primary/80 font-bold">{district.period}</span>
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
