import { motion } from 'motion/react';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 px-6 bg-brand-bg border-t border-brand-muted/10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-center justify-between mb-24 gap-8"
        >
          <h2 className="text-3xl sm:text-5xl font-bold text-brand-text uppercase tracking-tight leading-none">
            Our Portfolio <span className="text-brand-accent">Speaks</span><br/>For Itself
          </h2>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="self-start md:self-center border-2 border-brand-text px-8 py-3 text-[11px] font-black uppercase tracking-widest hover:bg-brand-text hover:text-brand-bg transition-all"
          >
            View All Projects
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] bg-brand-muted/10 mb-8 relative overflow-hidden border border-brand-muted/10 group-hover:border-brand-accent transition-colors duration-500">
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-zinc-900">
                    <span className="text-9xl font-black text-white/5 select-none">{idx + 1}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-brand-accent opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
                <div className="absolute top-8 right-8 w-12 h-12 bg-white text-black flex items-center justify-center translate-y-[-20px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
              
              <div className="flex items-start justify-between">
                <div className="max-w-md">
                  <span className="text-[10px] font-bold tracking-[0.3em] text-brand-accent uppercase mb-4 block">Case Study 0{idx + 1}</span>
                  <h3 className="text-2xl font-black text-brand-text uppercase tracking-tight group-hover:text-brand-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <div className="w-12 h-1 bg-brand-accent/20 group-hover:w-full group-hover:bg-brand-accent transition-all duration-700 my-4" />
                  <p className="text-brand-sub text-sm leading-relaxed font-medium">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
