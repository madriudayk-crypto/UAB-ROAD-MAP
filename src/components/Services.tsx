import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-brand-bg border-t border-brand-muted/10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-end"
        >
          <div>
            <h2 className="text-3xl sm:text-5xl font-bold text-brand-text uppercase tracking-tight mb-6">
              Premium <span className="text-brand-accent">Solutions</span><br/>Built for Growth
            </h2>
            <p className="text-brand-sub text-base sm:text-lg max-w-md leading-relaxed font-medium">
              We engineer scalable digital systems, AI-powered tools, and educational ecosystems designed for long-term scalability.
            </p>
          </div>
          <div className="flex md:justify-end">
            <div className="text-right">
              <p className="text-[9px] font-bold tracking-[0.2em] text-brand-accent uppercase mb-2">Service Excellence</p>
              <p className="text-2xl font-bold text-brand-text uppercase leading-none">08 Core Capabilities</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-muted/20 border border-brand-muted/20">
          {SERVICES.map((service, idx) => {
            const IconComponent = (Icons as any)[service.icon] || Icons.Zap;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                whileHover={{ backgroundColor: "rgba(255, 77, 0, 0.02)" }}
                className="bg-brand-bg p-8 hover:bg-brand-muted/5 transition-all group h-full flex flex-col relative overflow-hidden"
              >
                <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-8 group-hover:bg-brand-accent transition-colors duration-500">
                  <IconComponent className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </div>
                <h3 className="text-xl font-bold text-brand-text uppercase tracking-tight mb-4 group-hover:text-brand-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-brand-sub leading-relaxed font-medium mb-8">
                  {service.description}
                </p>
                <div className="mt-auto">
                  <div className="h-0.5 w-8 bg-brand-text group-hover:w-full group-hover:bg-brand-accent transition-all duration-700" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
