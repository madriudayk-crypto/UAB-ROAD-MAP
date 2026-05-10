import { motion } from 'motion/react';
import { HUB_STATS } from '../constants';
import * as Icons from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 px-6 overflow-hidden bg-brand-bg">
      <div className="max-w-7xl mx-auto flex flex-col">
        <div className="absolute top-40 right-10 hidden lg:block text-right">
          <p className="text-[10px] tracking-[0.2em] uppercase font-bold text-brand-muted">Resource Code</p>
          <p className="text-xs font-mono text-brand-sub">UAB-TECH-INNOVATIONS-2024</p>
        </div>

        <header className="mb-20">
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[56px] sm:text-[80px] md:text-[110px] lg:text-[140px] leading-[0.85] md:leading-[0.8] font-black tracking-tighter uppercase text-brand-text mb-4"
          >
            UAB TECH<br/>
            <span className="text-brand-accent">INNOVATIONS</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg sm:text-xl md:text-3xl font-serif italic text-brand-sub max-w-[700px] leading-tight"
          >
            A comprehensive technical roadmap designed to bridge the gap between academic theory and industry requirements.
          </motion.p>
        </header>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 w-full border-t border-brand-muted/20 pt-12">
          {HUB_STATS.map((stat, idx) => {
            const IconComponent = (Icons as any)[stat.icon];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (idx * 0.1) }}
                className="flex flex-col"
              >
                <p className="text-[10px] uppercase font-bold text-brand-muted mb-2 tracking-widest">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black text-brand-text">{stat.value}</span>
                  <IconComponent className="w-4 h-4 text-brand-accent" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
