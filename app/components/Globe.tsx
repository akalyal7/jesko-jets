'use client';

import { motion } from 'framer-motion';

export default function Globe() {
  return (
    <section className="relative h-screen w-full bg-[#050505] overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40 scale-110"
      >
        <source src="/globe-loop.mp4" type="video/mp4" />
      </video>

      {/* Atmospheric Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
      
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="heading-giant mb-6"
        >
          Global Access.<br/>Limitless Reach.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-secondary tracking-[0.3em] uppercase text-xs md:text-sm max-w-xl"
        >
          A network without borders. An experience without compromise.
        </motion.p>
      </div>
    </section>
  );
}
