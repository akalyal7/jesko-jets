'use client';

import { motion } from 'framer-motion';

interface SectionIntroProps {
  title: string;
  subtitle?: string;
  description?: string;
}

export default function SectionIntro({ title, subtitle, description }: SectionIntroProps) {
  return (
    <section className="relative min-h-[50vh] flex flex-col items-center justify-center py-40 px-8 bg-[#050505]">
      <div className="max-w-4xl w-full text-center">
        {subtitle && (
          <motion.span 
            initial={{ opacity: 0, letterSpacing: '1em' }}
            whileInView={{ opacity: 0.5, letterSpacing: '0.5em' }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="block text-[8px] md:text-[10px] uppercase mb-8 font-light"
          >
            {subtitle}
          </motion.span>
        )}
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-7xl font-light uppercase tracking-tighter mb-12"
        >
          {title}
        </motion.h2>

        {description && (
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-secondary text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
