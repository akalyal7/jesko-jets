'use client';

import { motion } from 'framer-motion';

const FLEET = [
  {
    model: "Jesko I",
    type: "Ultra Long Range",
    range: "7,700 nm",
    speed: "Mach 0.925",
    capacity: "19 Guests"
  },
  {
    model: "Jesko II",
    type: "Business Avant-Garde",
    range: "6,500 nm",
    speed: "Mach 0.90",
    capacity: "14 Guests"
  },
  {
    model: "Jesko Neo",
    type: "Light Jet Elite",
    range: "3,200 nm",
    speed: "Mach 0.85",
    capacity: "8 Guests"
  }
];

export default function FleetShowcase() {
  return (
    <section id="fleet" className="relative py-32 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div>
            <span className="text-secondary tracking-[0.5em] uppercase text-[10px] mb-4 block">The Fleet</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
              Engineering<br/>Superlatives.
            </h2>
          </div>
          <p className="text-secondary max-w-sm text-sm leading-relaxed tracking-wide">
            Our curated selection of airframes represents the zenith of performance and comfort, tailored for those who value time as their ultimate currency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {FLEET.map((jet, index) => (
            <motion.div 
              key={jet.model}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-[#050505] p-12 hover:bg-[#0a0a0a] transition-colors group cursor-crosshair"
            >
              <div className="text-[10px] tracking-[0.3em] uppercase opacity-30 mb-8">{jet.type}</div>
              <h3 className="text-4xl font-bold mb-12 group-hover:tracking-widest transition-all duration-700 uppercase">{jet.model}</h3>
              
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-[10px] uppercase opacity-40">Max Range</span>
                  <span className="font-mono text-xs">{jet.range}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-[10px] uppercase opacity-40">Top Speed</span>
                  <span className="font-mono text-xs">{jet.speed}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase opacity-40">Configuration</span>
                  <span className="font-mono text-xs">{jet.capacity}</span>
                </div>
              </div>

              <div className="mt-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <button className="text-[10px] tracking-[0.3em] uppercase underline underline-offset-8">
                  View Specifications
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
