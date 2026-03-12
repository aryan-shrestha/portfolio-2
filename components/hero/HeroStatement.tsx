"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

export function HeroStatement() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Framer motion variants for the reveal effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: "120%" },
    visible: { 
      y: "0%", 
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as any } 
    },
  };

  const textLines = [
    "Crafting",
    "modern",
    "robust",
    "& scalable",
    "experiences."
  ];

  return (
    <div 
      ref={container}
      className="relative min-h-[100vh] flex items-center px-6 sm:px-12 pt-16 overflow-hidden"
    >
      {/* Background Hero Gradient */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[80%] bg-zinc-700/30 blur-[120px] rounded-full mix-blend-screen animate-float-ambient" />
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="max-w-7xl mx-auto w-full z-10 flex flex-col justify-center"
      >
        <div className="flex flex-col md:flex-row md:justify-between items-start gap-12 w-full pt-24 md:pt-0">
          
          {/* Main Headline */}
          <motion.h1 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-5xl sm:text-7xl md:text-[7vw] leading-[1.05] tracking-tighter font-semibold text-balance md:w-2/3"
          >
            {textLines.map((line, index) => (
              <div key={index} className="overflow-hidden py-1 capitalize tracking-wide">
                <motion.div variants={itemVariants} className="will-change-transform pb-1">
                  {line.toUpperCase()}
                </motion.div>
              </div>
            ))}
          </motion.h1>

          {/* Summarized Intro Top Right side-by-side */}
          <div className="hidden md:block md:w-1/3 flex md:justify-end md:self-center md:mt-2">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1.2 }}
              className="text-muted tracking-tight text-sm  leading-relaxed md:text-right"
            >
              A full-stack software engineer creating modern web applications with thoughtful architecture, strong technical foundations, and scalable system design.
            </motion.p>
          </div>
          
        </div>
      </motion.div>
      
      {/* Scroll Hint */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 right-6 sm:right-12 text-sm text-muted uppercase tracking-widest flex items-center gap-4"
      >
        Scroll to explore
        <div className="w-8 h-[1px] bg-muted/50"></div>
      </motion.div>
    </div>
  );
}
