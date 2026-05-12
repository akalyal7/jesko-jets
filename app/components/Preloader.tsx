'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ y: '-100%', transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[10000] bg-[#050505] flex flex-col items-center justify-center"
        >
          <div className="relative overflow-hidden mb-8">
            <motion.h1 
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-black tracking-[1em] mr-[-1em]"
            >
              JESKO
            </motion.h1>
          </div>
          
          <div className="w-64 h-[1px] bg-white/10 relative">
            <motion.div 
              style={{ width: `${progress}%` }}
              className="absolute inset-0 bg-white"
            />
          </div>
          
          <div className="mt-4 text-[10px] tracking-[0.5em] uppercase opacity-40">
            Initialising Flight Systems {Math.round(progress)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
