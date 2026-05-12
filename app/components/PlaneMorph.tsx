'use client';

import { useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import { useImagePreloader } from '@/app/hooks/useImagePreloader';
import { useCanvasSequence } from '@/app/hooks/useCanvasSequence';
import { useScrollProgress } from '@/app/hooks/useScrollProgress';

const TOTAL_FRAMES = 120;

export default function PlaneMorph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const frameUrls = Array.from(
    { length: TOTAL_FRAMES },
    (_, i) => `/sequence-2/${String(i + 1).padStart(4, '0')}.jpg`
  );

  const { images } = useImagePreloader(frameUrls);
  const progress = useScrollProgress(containerRef);
  
  useCanvasSequence({ canvasRef, images, progress });

  const textOpacity = useTransform(progress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const blurValue = useTransform(progress, [0, 0.1, 0.9, 1], [20, 0, 0, 20]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div 
          style={{ filter: `blur(${blurValue}px)` }}
          className="absolute inset-0"
        >
          <canvas 
            ref={canvasRef}
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
        </motion.div>

        <motion.div 
          style={{ opacity: textOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10"
        >
          <h2 className="heading-giant mb-6">
            The Future<br/>Of Flight
          </h2>
          <p className="text-secondary tracking-[0.3em] uppercase text-xs md:text-sm max-w-2xl leading-relaxed">
            Every contour engineered for silence, speed, and absolute presence.
          </p>
        </motion.div>
        
        {/* Engineering Overlay Detail */}
        <div className="absolute bottom-20 left-20 hidden lg:block">
          <div className="text-[10px] tracking-[0.4em] uppercase opacity-30 mb-2">Structure</div>
          <div className="w-40 h-[1px] bg-white/20 mb-4" />
          <div className="text-[10px] tracking-[0.2em] font-mono opacity-20">
            RADIAL COMPRESSION: 4.2%<br/>
            THERMAL BYPASS: ACTIVE<br/>
            FLOW STATE: LAMINAR
          </div>
        </div>
      </div>
    </section>
  );
}
