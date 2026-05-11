import { motion } from 'motion/react';
import { HUB_STATS } from '../constants';
import * as Icons from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-40 pb-24 px-6 overflow-hidden bg-brand-bg">
      <div className="max-w-7xl mx-auto flex flex-col">
        <header className="mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1.5 border border-brand-accent/30 text-brand-accent text-[10px] font-bold uppercase tracking-[0.3em] mb-8"
          >
            Engineering Digital Growth
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] font-bold tracking-tight uppercase text-brand-text mb-8"
          >
            Engineering <span className="text-brand-accent">Growth</span>,<br/>
            Skills & Solutions
          </motion.h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-base sm:text-lg md:text-xl text-brand-sub max-w-[500px] leading-relaxed font-medium"
            >
              Premium AI, EdTech, and Digital Transformation company building scalable technology solutions for the modern world.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-wrap gap-4 md:justify-end"
            >
              <a href="#join" className="bg-brand-text text-brand-bg px-10 py-5 font-bold uppercase text-[11px] tracking-widest hover:bg-brand-accent hover:text-white transition-all shadow-2xl text-center group">
                Start a Conversation <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a href="#services" className="border border-brand-text/10 px-10 py-5 font-bold uppercase text-[11px] tracking-widest hover:bg-brand-muted/10 transition-all text-center">
                Our Services
              </a>
            </motion.div>
          </div>
        </header>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 w-full border-t border-brand-muted/10 pt-16">
          {HUB_STATS.map((stat, idx) => {
            const IconComponent = (Icons as any)[stat.icon];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + (idx * 0.1), duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="flex flex-col group"
              >
                <p className="text-[11px] uppercase font-bold text-brand-muted mb-4 tracking-[0.2em]">{stat.label}</p>
                <div className="flex items-baseline gap-4">
                  <span className="text-5xl font-black text-brand-text group-hover:text-brand-accent transition-colors">{stat.value}</span>
                  <IconComponent className="w-5 h-5 text-brand-accent animate-pulse" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
