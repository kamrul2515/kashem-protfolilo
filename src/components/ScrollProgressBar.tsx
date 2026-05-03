"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollProgressBar = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (barRef.current) {
      gsap.to(barRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      });
    }
  }, []);

  return (
    <div 
      ref={barRef}
      className="fixed top-0 left-0 w-full h-1 bg-primary z-[100] origin-left scale-x-0 shadow-[0_0_10px_rgba(37,99,235,0.8)]"
    />
  );
};

export default ScrollProgressBar;
