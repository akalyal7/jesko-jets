'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Magnetic from './Magnetic';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference"
    >
      <Link href="/" className="text-white text-xl font-black tracking-widest">
        JESKO JETS
      </Link>
      
      <div className="hidden md:flex gap-12 text-[10px] tracking-[0.3em] font-light text-white/70">
        <Magnetic>
          <Link href="#fleet" className="hover:text-white transition-colors uppercase p-2">Fleet</Link>
        </Magnetic>
        <Magnetic>
          <Link href="#experience" className="hover:text-white transition-colors uppercase p-2">Experience</Link>
        </Magnetic>
        <Magnetic>
          <Link href="#" className="hover:text-white transition-colors uppercase p-2">Network</Link>
        </Magnetic>
        <Magnetic>
          <Link href="#contact" className="hover:text-white transition-colors uppercase p-2">Contact</Link>
        </Magnetic>
      </div>

      <Magnetic>
        <button className="text-[10px] tracking-[0.3em] uppercase border border-white/20 px-6 py-2 hover:bg-white hover:text-black transition-all duration-500">
          Book Now
        </button>
      </Magnetic>
    </motion.nav>
  );
}
