'use client';

import { motion } from 'framer-motion';

export default function Backdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      <motion.div 
        animate={{ 
          x: [0, 80, 0], 
          y: [0, 40, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-pink-soft/60 blur-[150px]" 
      />
      <motion.div 
        animate={{ 
          x: [0, -60, 0], 
          y: [0, 80, 0],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] rounded-full bg-pink-soft/50 blur-[180px]" 
      />
      <motion.div 
        animate={{ 
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] left-[50%] w-[40%] h-[40%] rounded-full bg-pink-accent/20 blur-[120px]" 
      />
    </div>
  );
}
