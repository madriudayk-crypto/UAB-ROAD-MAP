import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Contact() {
  const mailLink = `mailto:${CONTACT_INFO.email}`;
  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi, I'm interested in joining UAB Tech Innovations!`;

  const channels = [
    {
      name: 'WhatsApp',
      icon: Icons.MessageSquare,
      link: whatsappLink,
      color: 'hover:bg-green-600',
      label: 'Chat Instantly'
    },
    {
      name: 'LinkedIn',
      icon: Icons.Linkedin,
      link: CONTACT_INFO.linkedin,
      color: 'hover:bg-blue-700',
      label: 'Professional Connect'
    },
    {
      name: 'Mail',
      icon: Icons.Mail,
      link: mailLink,
      color: 'hover:bg-brand-accent',
      label: 'Direct Inquiry'
    }
  ];

  return (
    <section id="join" className="py-24 px-6 bg-brand-text text-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight mb-8">
              Ready to <span className="text-brand-accent">Join</span> the Innovation?
            </h2>
            <p className="text-brand-bg/60 text-lg mb-12 max-w-lg leading-relaxed font-medium">
              Wheather you're a student looking for mentorship or a business seeking tech solutions, we're one click away. Choose your preferred channel to start the conversation.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-brand-bg/5 border border-brand-bg/10 flex items-center justify-center">
                  <Icons.CheckCircle2 className="text-brand-accent w-6 h-6" />
                </div>
                <p className="text-sm font-bold uppercase tracking-widest">Instant Response on WhatsApp</p>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-brand-bg/5 border border-brand-bg/10 flex items-center justify-center">
                  <Icons.CheckCircle2 className="text-brand-accent w-6 h-6" />
                </div>
                <p className="text-sm font-bold uppercase tracking-widest">Professional Networking on LinkedIn</p>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-brand-bg/5 border border-brand-bg/10 flex items-center justify-center">
                  <Icons.CheckCircle2 className="text-brand-accent w-6 h-6" />
                </div>
                <p className="text-sm font-bold uppercase tracking-widest">Detailed Queries via Email</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-6">
            {channels.map((channel, idx) => (
              <motion.a
                key={channel.name}
                href={channel.link}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`flex items-center justify-between p-8 border border-brand-bg/10 bg-brand-bg/5 transition-all group ${channel.color} hover:text-white`}
              >
                <div className="flex items-center gap-6">
                  <channel.icon className="w-8 h-8 text-brand-accent group-hover:text-white transition-colors" />
                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-tight">{channel.name}</h3>
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100">{channel.label}</p>
                  </div>
                </div>
                <Icons.ArrowUpRight className="w-6 h-6 opacity-20 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
