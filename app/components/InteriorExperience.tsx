'use client';

import { useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import { useImagePreloader } from '@/app/hooks/useImagePreloader';
import { useCanvasSequence } from '@/app/hooks/useCanvasSequence';
import { useScrollProgress } from '@/app/hooks/useScrollProgress';

const TOTAL_FRAMES = 120;

export default function InteriorExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const frameUrls = Array.from(
    { length: TOTAL_FRAMES },
    (_, i) => `/sequence-1/${String(i + 1).padStart(4, '0')}.jpg`
  );

  const { images } = useImagePreloader(frameUrls);
  const progress = useScrollProgress(containerRef);
  
  useCanvasSequence({ canvasRef, images, progress });

  const textOpacity = useTransform(progress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const textY = useTransform(progress, [0, 0.2, 0.8, 1], [50, 0, 0, -50]);

  return (
    <section id="experience" ref={containerRef} className="relative h-[400vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <canvas 
            ref={canvasRef}
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
        </div>

        {/* Ambient Light Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />

        <motion.div 
          style={{ opacity: textOpacity, y: textY }}
          className="absolute inset-0 flex flex-col items-start justify-center px-12 md:px-24 z-10"
        >
          <span className="text-secondary tracking-[0.5em] uppercase text-[10px] mb-4">The Interior</span>
          <h2 className="heading-giant mb-8 max-w-4xl">
            A Sanctuary<br/>In The Skies
          </h2>
          <div className="flex gap-12 border-l border-white/20 pl-8">
            <div>
              <div className="text-[24px] font-light mb-1">0.1dB</div>
              <div className="text-[10px] tracking-widest uppercase opacity-40">Ambient Noise</div>
            </div>
            <div>
              <div className="text-[24px] font-light mb-1">Adaptive</div>
              <div className="text-[10px] tracking-widest uppercase opacity-40">Bio-Lighting</div>
            </div>
          </div>
        </motion.div>
        
        {/* Technical Label */}
        <div className="absolute top-1/2 right-12 -translate-y-1/2 hidden lg:block">
          <div className="flex items-center gap-4 rotate-90 origin-right">
            <div className="w-12 h-[1px] bg-white/40" />
            <div className="text-[10px] tracking-[0.4em] uppercase opacity-40 whitespace-nowrap">
              Laminar Air Flow System : Active
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
