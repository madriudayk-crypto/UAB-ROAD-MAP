import { Rocket } from 'lucide-react';
import { motion } from 'motion/react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-bg border-b border-brand-text/10 shadow-sm h-20 flex items-center px-6 md:px-12">
      <div className="flex items-center gap-3">
        <motion.div
           initial={{ rotate: -20 }}
           animate={{ rotate: 0 }}
           transition={{ duration: 0.5 }}
        >
          <Rocket className="w-8 h-8 text-brand-accent" />
        </motion.div>
        <span className="font-sans font-bold text-lg md:text-xl tracking-tight text-brand-text uppercase">
          UAB TECH<span className="text-brand-accent ml-1 uppercase">innovations</span>
        </span>
      </div>
      
      <nav className="hidden md:flex gap-8 ml-auto">
        {['Services', 'Roadmap', 'Portfolio', 'Interview', 'Team', 'Join'].map((item) => (
          <a 
            key={item}
            href={`#${item.toLowerCase()}`} 
            className="text-[11px] font-bold tracking-wider uppercase text-brand-sub hover:text-brand-accent transition-colors"
          >
            {item}
          </a>
        ))}
      </nav>
      
      <div className="ml-8 hidden md:block">
        <a href="#join" className="bg-brand-text text-brand-bg px-5 py-2 font-bold uppercase text-[11px] tracking-wider hover:bg-brand-accent transition-colors">
          Join Hub
        </a>
      </div>
    </header>
  );
}
