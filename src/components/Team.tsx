import { motion } from 'motion/react';
import { TEAM_MEMBERS } from '../constants';

export default function Team() {
  return (
    <section id="team" className="py-24 px-6 bg-brand-bg border-t border-brand-muted/10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl sm:text-5xl font-bold text-brand-text uppercase tracking-tight mb-6">
            Expert <span className="text-brand-accent">Faculty</span> & Trainers
          </h2>
          <p className="text-brand-sub text-base sm:text-lg max-w-lg leading-relaxed font-medium">
            Leading industry professionals dedicated to bridging the gap between theory and industry excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-brand-muted/10">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-brand-bg relative p-12 border border-brand-muted/10 group overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-brand-muted/10 group-hover:bg-brand-accent transition-colors duration-500" />
              
              <span className="text-[10px] font-black tracking-[0.3em] text-brand-accent uppercase mb-8 block">Mentorship 0{idx + 1}</span>
              <h3 className="text-2xl font-black text-brand-text uppercase tracking-tighter mb-2 group-hover:text-brand-accent transition-colors">
                {member.name}
              </h3>
              <p className="text-[10px] font-black text-brand-sub uppercase tracking-widest mb-8 py-1 px-2 border border-brand-muted/20 inline-block">
                {member.role}
              </p>
              
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 + 0.3 }}
                className="bg-brand-muted/5 p-6 border-l-4 border-brand-accent"
              >
                <p className="text-[11px] font-bold text-brand-sub uppercase tracking-widest leading-loose">
                   {member.specialization}
                </p>
              </motion.div>
              
              <div className="absolute bottom-[-20px] right-[-20px] opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                 <span className="text-9xl font-black italic">{idx + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
