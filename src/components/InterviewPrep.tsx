import { motion } from 'motion/react';
import { INTERVIEW_TIPS, MOCK_QUESTIONS } from '../constants';
import * as Icons from 'lucide-react';

export default function InterviewPrep() {
  return (
    <section id="interview" className="py-24 px-6 bg-brand-bg border-t border-brand-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-[48px] sm:text-[64px] font-black text-brand-text leading-[0.9] tracking-tighter uppercase mb-6">
            The<br/><span className="text-brand-accent">Interview</span> Close
          </h2>
          <p className="text-brand-sub italic font-serif text-lg sm:text-xl max-w-xl">Strategies to navigate high-pressure behavioral and technical rounds.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          {INTERVIEW_TIPS.map((tip, idx) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col border-t border-brand-text pt-6"
            >
              <span className="text-[10px] font-black tracking-widest text-brand-accent uppercase mb-4">{tip.category} strategy</span>
              <p className="text-lg font-bold text-brand-text leading-tight mb-4">{tip.tip}</p>
              <Icons.ArrowUpRight className="w-5 h-5 text-brand-text mt-auto" />
            </motion.div>
          ))}
        </div>

        <div className="bg-brand-text p-10 md:p-16 text-brand-bg rounded-none relative overflow-hidden">
           <div className="absolute top-[-50px] right-[-50px] opacity-10 rotate-12">
              <Icons.Terminal className="w-[300px] h-[300px]" />
           </div>
           
           <div className="relative z-10">
              <h3 className="text-4xl font-black uppercase tracking-tighter mb-12">Critical Q&A Patterns</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                 {MOCK_QUESTIONS.map(item => (
                   <div key={item.id} className="border-l border-brand-bg/20 pl-8">
                      <div className="flex gap-2 mb-4">
                         {item.tags.map(tag => (
                           <span key={tag} className="text-[9px] font-black uppercase tracking-[0.2em] bg-brand-bg text-brand-text px-2 py-0.5">{tag}</span>
                         ))}
                      </div>
                      <h4 className="text-xl font-black mb-4 tracking-tight leading-tight uppercase">"{item.question}"</h4>
                      <p className="text-brand-bg/70 text-sm font-medium leading-relaxed">
                         {item.answer}
                      </p>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
