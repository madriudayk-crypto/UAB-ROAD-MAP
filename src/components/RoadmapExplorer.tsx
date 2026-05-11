import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ROADMAP_DATA } from '../constants';
import * as Icons from 'lucide-react';

export default function RoadmapExplorer() {
  const [activeSection, setActiveSection] = useState(ROADMAP_DATA[0].id);

  const currentSection = ROADMAP_DATA.find(s => s.id === activeSection)!;

  return (
    <section id="roadmap" className="py-24 px-6 bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-5xl font-black text-brand-text uppercase tracking-tighter mb-4">
            Evolution <span className="text-brand-accent">Roadmap</span>
          </h2>
          <p className="text-brand-sub text-base font-medium uppercase tracking-[0.2em]">Strategy and Execution phases</p>
        </motion.div>

        <div className="flex overflow-x-auto no-scrollbar gap-8 md:gap-12 mb-20 border-b border-brand-muted/20 pb-8 -mx-6 px-6 md:mx-0 md:px-0">
          {ROADMAP_DATA.map((section, idx) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`group flex flex-col items-start transition-all duration-500 text-left shrink-0 relative`}
              >
                <span className={`text-[10px] font-black mb-2 transition-colors tracking-widest ${isActive ? 'text-brand-accent' : 'text-brand-muted'}`}>
                  PHASE 0{idx + 1}
                </span>
                <span className={`text-xl font-black uppercase tracking-tighter transition-all ${isActive ? 'text-brand-text scale-105' : 'text-brand-muted group-hover:text-brand-text'}`}>
                  {section.title}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="activeTabUnderline" 
                    className="absolute bottom-[-32px] left-0 h-1 w-full bg-brand-accent" 
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
              >
                {currentSection.steps.map((step, idx) => (
                  <motion.div 
                    key={step.id} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`pt-10 border-t-2 border-brand-text/10 flex flex-col h-full group hover:border-brand-accent transition-colors duration-500`}
                  >
                    <span className={`text-4xl font-black leading-none mb-6 transition-colors duration-500 ${idx === 3 ? 'text-brand-accent group-hover:text-brand-text' : 'text-brand-text group-hover:text-brand-accent'}`}>
                      0{idx + 1}
                    </span>
                    <h3 className={`text-[10px] uppercase font-black tracking-[0.2em] mb-8 px-3 py-1 self-start inline-block transition-colors duration-500 ${idx === 3 ? 'bg-brand-accent text-white group-hover:bg-brand-text' : 'bg-brand-text text-white group-hover:bg-brand-accent'}`}>
                      {step.title}
                    </h3>
                    
                    <div className="flex-1">
                      <p className="text-sm font-bold text-brand-text mb-8 leading-relaxed">
                        {step.description}
                      </p>
                      
                      <div className="space-y-3 mb-10">
                        {step.skills.map(skill => (
                          <div key={skill} className="flex items-center gap-3 group/skill">
                            <motion.div 
                              whileHover={{ scale: 1.5 }}
                              className="w-1.5 h-1.5 bg-brand-accent" 
                             />
                            <span className="text-[10px] font-black uppercase tracking-widest text-brand-sub group-hover/skill:text-brand-accent transition-colors">{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button className="text-[10px] font-black uppercase tracking-widest text-brand-text hover:text-brand-accent flex items-center justify-between mt-auto border-t border-brand-muted/10 pt-6 group/btn">
                      Get Syllabus <Icons.ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                    </button>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
