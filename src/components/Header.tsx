import { Rocket } from 'lucide-react';
import { motion } from 'motion/react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-brand-muted/20 h-20 flex items-center px-6 md:px-12">
      <div className="flex items-center gap-3">
        <motion.div
           initial={{ rotate: -20 }}
           animate={{ rotate: 0 }}
           transition={{ duration: 0.5 }}
        >
          <Rocket className="w-8 h-8 text-brand-accent" />
        </motion.div>
        <span className="font-sans font-black text-xl md:text-2xl tracking-tighter text-brand-text uppercase">
          UAB TECH<span className="text-brand-accent ml-1 uppercase">innovations</span>
        </span>
      </div>
      
      <nav className="hidden md:flex gap-10 ml-auto">
        {['Roadmap', 'Interview', 'About'].map((item) => (
          <a 
            key={item}
            href={`#${item.toLowerCase()}`} 
            className="text-[10px] font-black tracking-[0.2em] uppercase text-brand-sub hover:text-brand-accent transition-colors"
          >
            {item}
          </a>
        ))}
      </nav>
      
      <div className="ml-10 hidden md:block">
        <button className="bg-brand-text text-brand-bg px-6 py-2 font-black uppercase text-[10px] tracking-widest hover:bg-brand-accent transition-colors">
          Join Hub
        </button>
      </div>
    </header>
  );
}
