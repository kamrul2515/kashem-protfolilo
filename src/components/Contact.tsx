"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden" id="contact">
      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-surface/30 backdrop-blur-2xl rounded-[3rem] border border-white/5 p-8 md:p-16 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Side: Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 font-headline tracking-tight">
                Get in touch
              </h2>
              <p className="text-slate-400 text-lg mb-12 max-w-md leading-relaxed">
                For official inquiries, assistance, or reporting, please feel free to reach out. I am dedicated to serving and protecting our community.
              </p>
              
              <div className="space-y-8">
                {/* Email */}
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center mr-4 group-hover:border-primary/50 transition-colors">
                    <i className="fa-solid fa-envelope text-primary text-xl"></i>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-widest">Email Me</span>
                    <span className="text-white font-medium">contact@abulkashem.gov</span>
                  </div>
                </motion.div>
                
                {/* Phone */}
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center group cursor-pointer"
                  onClick={() => window.open('tel:01719513862')}
                >
                  <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center mr-4 group-hover:border-primary/50 transition-colors">
                    <i className="fa-solid fa-phone text-primary text-xl"></i>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-widest">Call Me</span>
                    <span className="text-white font-medium">01719513862</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            
            {/* Right Side: Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-neutral/40 p-8 rounded-[2rem] border border-white/5"
            >
              <form className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2 ml-1">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@company.com"
                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2 ml-1">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="How can I help you?"
                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  ></textarea>
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/25 transition-all"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
