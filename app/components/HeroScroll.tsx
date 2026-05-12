'use client';

import { useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import { useScrollProgress } from '@/app/hooks/useScrollProgress';

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(containerRef);
  
  const textOpacity = useTransform(progress, [0, 0.1, 0.4, 0.5], [0, 1, 1, 0]);
  const textScale = useTransform(progress, [0, 0.5], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Sky Animation Background */}
        <motion.video
          autoPlay
          muted
          loop
          playsInline
          animate={{ 
            scale: [1, 1.05, 1],
            opacity: [0.4, 0.6, 0.4] 
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </motion.video>

        {/* Futuristic Aurora Glow */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              opacity: [0.1, 0.2, 0.1],
              scale: [1, 1.2, 1],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-1/4 -right-1/4 w-[80vw] h-[80vw] bg-blue-500/10 rounded-full blur-[120px]"
          />
          <motion.div 
            animate={{ 
              opacity: [0.05, 0.15, 0.05],
              scale: [1, 1.3, 1],
              rotate: [0, -8, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-1/4 -left-1/4 w-[100vw] h-[100vw] bg-white/5 rounded-full blur-[150px]"
          />
        </div>

        <motion.div 
          style={{ opacity: textOpacity, scale: textScale }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20"
        >
          <h1 className="heading-giant mb-4">
            Private Aviation<br/>Reimagined
          </h1>
          <p className="text-secondary tracking-[0.3em] uppercase text-xs md:text-sm max-w-xl">
            Engineered for visionaries. Crafted for those beyond first class.
          </p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <div className="text-[8px] tracking-[0.4em] uppercase opacity-40">Scroll</div>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

