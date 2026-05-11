import { motion } from 'motion/react';
import { INTERVIEW_TIPS, MOCK_QUESTIONS } from '../constants';
import * as Icons from 'lucide-react';

export default function InterviewPrep() {
  return (
    <section id="interview" className="py-24 px-6 bg-white border-t border-brand-muted/20">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl sm:text-5xl font-bold text-brand-text leading-tight tracking-tight uppercase mb-6">
            The<br/><span className="text-brand-accent italic font-serif normal-case">Interview</span> Close
          </h2>
          <p className="text-brand-sub text-base sm:text-lg max-w-xl font-medium">Strategies to navigate high-pressure behavioral and technical rounds with industry standards.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          {INTERVIEW_TIPS.map((tip, idx) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="flex flex-col border-t-2 border-brand-text pt-6 group"
            >
              <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase mb-4">{tip.category} strategy</span>
              <p className="text-lg font-bold text-brand-text leading-tight mb-4 group-hover:text-brand-accent transition-colors">{tip.tip}</p>
              <Icons.ArrowUpRight className="w-5 h-5 text-brand-text mt-auto group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#0A0A0A] p-10 md:p-20 text-brand-bg rounded-none relative overflow-hidden"
        >
           <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-[-50px] right-[-50px] opacity-[0.03] pointer-events-none"
           >
              <Icons.Shield className="w-[400px] h-[400px]" />
           </motion.div>
           
           <div className="relative z-10">
              <span className="text-brand-accent font-bold text-[10px] tracking-[0.2em] uppercase mb-4 block">Confidential Training</span>
              <h3 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-16 max-w-xl">Critical Q&A Patterns</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                 {MOCK_QUESTIONS.map((item, idx) => (
                   <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="border-l border-brand-bg/10 pl-10 group"
                   >
                       <div className="flex gap-3 mb-6">
                          {item.tags.map(tag => (
                            <span key={tag} className="text-[9px] font-bold uppercase tracking-widest border border-brand-bg/20 text-brand-bg/40 px-3 py-1 group-hover:border-brand-accent group-hover:text-brand-accent transition-colors">{tag}</span>
                          ))}
                       </div>
                       <h4 className="text-xl font-bold mb-6 tracking-tight leading-tight uppercase group-hover:text-brand-accent transition-colors">"{item.question}"</h4>
                       <p className="text-brand-bg/40 text-sm font-medium leading-relaxed group-hover:text-brand-bg/80 transition-colors">
                          {item.answer}
                       </p>
                   </motion.div>
                 ))}
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
