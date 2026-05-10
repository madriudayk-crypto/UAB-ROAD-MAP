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
        <div className="flex overflow-x-auto no-scrollbar gap-6 md:gap-8 mb-12 border-b border-brand-muted/20 pb-8 -mx-6 px-6 md:mx-0 md:px-0">
          {ROADMAP_DATA.map((section, idx) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`group flex flex-col items-start transition-all duration-300 text-left shrink-0`}
              >
                <span className={`text-xs font-black mb-1 transition-colors ${isActive ? 'text-brand-accent' : 'text-brand-muted'}`}>
                  PHASE 0{idx + 1}
                </span>
                <span className={`text-xl font-black uppercase tracking-tighter ${isActive ? 'text-brand-text' : 'text-brand-muted group-hover:text-brand-text'}`}>
                  {section.title}
                </span>
                {isActive && <motion.div layoutId="activeTab" className="h-1 w-full bg-brand-accent mt-2" />}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              >
                {currentSection.steps.map((step, idx) => (
                  <div 
                    key={step.id} 
                    className={`pt-8 ${idx === 3 ? 'brutal-border-accent' : 'brutal-border'} flex flex-col h-full`}
                  >
                    <span className={`text-5xl font-black leading-none mb-4 ${idx === 3 ? 'text-brand-accent' : 'text-brand-text'}`}>
                      0{idx + 1}
                    </span>
                    <h3 className={`text-[10px] uppercase font-black tracking-[0.2em] mb-6 px-2 py-1 self-start inline-block ${idx === 3 ? 'bg-brand-accent text-white' : 'bg-brand-text text-white'}`}>
                      {step.title}
                    </h3>
                    
                    <div className="flex-1 px-1">
                      <p className="text-sm font-medium text-brand-text mb-6 leading-relaxed">
                        {step.description}
                      </p>
                      
                      <div className="space-y-2 mb-8">
                        {step.skills.map(skill => (
                          <div key={skill} className="flex items-center gap-2">
                            <div className="w-1 h-1 bg-brand-accent rounded-full" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-brand-sub">{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button className="text-[10px] font-black uppercase tracking-widest text-brand-text hover:text-brand-accent flex items-center gap-2 mt-auto border-t border-brand-muted/20 pt-4 group">
                      Get Syllabus <Icons.ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
