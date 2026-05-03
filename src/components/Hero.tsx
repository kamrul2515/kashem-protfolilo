"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

import Typewriter from 'typewriter-effect';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <main ref={containerRef} className="bg-transparent overflow-hidden" id="home">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row items-stretch">
        {/* Profile Image */}
        <motion.div 
          style={{ y, opacity }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-5/12 p-4"
        >
          <div className="relative h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              alt="MD. ABUL KASHEM"
              className="w-full h-full object-cover min-h-[350px] md:max-h-[600px]"
              src="https://i.ibb.co.com/k6VYm0wk/image.png"
            />
          </div>
        </motion.div>

        {/* Profile Text */}
        <motion.div 
          style={{ opacity }}
          className="w-full md:w-7/12 p-8 md:p-16 flex flex-col justify-center"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4"
          >
            Police Inspector
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-none font-headline"
          >
            MD. ABUL KASHEM
          </motion.h1>
          <div className="text-slate-400 text-lg md:text-xl leading-relaxed mb-8 max-w-xl min-h-[3.5rem] md:min-h-[3rem]">
            <Typewriter
              options={{
                strings: ['I identify honesty and integrity as the fundamental strengths of a law enforcement officer.'],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </div>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="h-1.5 bg-primary rounded-full shadow-lg shadow-primary/50 mb-10"
          ></motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex space-x-4"
          >
            <motion.a 
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/8801719513862"
              target="_blank"
              className="flex items-center space-x-3 bg-[#25D366]/10 border border-[#25D366]/20 px-6 py-3 rounded-2xl text-[#25D366] font-bold hover:bg-[#25D366]/20 transition-all shadow-lg shadow-[#25D366]/5"
            >
              <i className="fa-brands fa-whatsapp text-2xl"></i>
              <span>WhatsApp</span>
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.facebook.com/abul.kashem.223803"
              target="_blank"
              className="flex items-center space-x-3 bg-[#1877F2]/10 border border-[#1877F2]/20 px-6 py-3 rounded-2xl text-[#1877F2] font-bold hover:bg-[#1877F2]/20 transition-all shadow-lg shadow-[#1877F2]/5"
            >
              <i className="fa-brands fa-facebook text-2xl"></i>
              <span>Facebook</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </main>
  );
};

export default Hero;
