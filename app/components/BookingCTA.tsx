'use client';

import { motion } from 'framer-motion';

export default function BookingCTA() {
  return (
    <section id="contact" className="relative h-[80vh] flex items-center justify-center bg-[#050505] overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent rotate-[-15deg]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent rotate-[15deg]" />
      </div>

      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-secondary tracking-[0.6em] uppercase text-[10px] mb-8 block">Ready for Departure</span>
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-12">
            Your Sanctuary<br/>Awaits.
          </h2>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button className="px-12 py-5 bg-white text-black text-[10px] tracking-[0.4em] uppercase font-bold hover:bg-transparent hover:text-white border border-white transition-all duration-500">
              Inquire Now
            </button>
            <button className="px-12 py-5 border border-white/20 text-white text-[10px] tracking-[0.4em] uppercase hover:bg-white/5 transition-all duration-500">
              Download Brochure
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.5em] uppercase opacity-20">
        Jesko Jets © 2026
      </div>
    </section>
  );
}
