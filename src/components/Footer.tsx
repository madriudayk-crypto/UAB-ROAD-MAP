import * as Icons from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Footer() {
  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi%20UAB%20TECH%20INNOVATIONS,%20I'd%20like%20to%20know%20more%20about%20your%20programs.`;
  const mailLink = `mailto:${CONTACT_INFO.email}`;

  return (
    <footer id="contact" className="bg-brand-text py-20 px-6 text-brand-bg">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Icons.Rocket className="w-8 h-8 text-brand-accent" />
              <span className="font-sans font-bold text-lg sm:text-xl tracking-tight uppercase">
                UAB TECH<span className="text-brand-accent ml-1 uppercase">innovations</span>
              </span>
            </div>
            <p className="text-brand-bg/50 text-sm leading-relaxed max-w-sm font-medium">
              A premier tech evolution and digital transformation center dedicated to empowering startups and students with the systems needed to lead in the digital era.
            </p>
          </div>

          <div>
             <h4 className="text-[9px] font-bold uppercase tracking-widest text-brand-accent mb-8">Navigation</h4>
             <ul className="space-y-4">
                {['Services', 'Roadmap', 'Portfolio', 'Interview', 'Team', 'Join'].map(link => (
                   <li key={link}>
                     <a href={`#${link.toLowerCase()}`} className="text-brand-bg hover:text-brand-accent transition-colors text-base font-bold uppercase tracking-tight">
                       {link}
                     </a>
                   </li>
                ))}
             </ul>
          </div>

          <div>
             <h4 className="text-[9px] font-bold uppercase tracking-widest text-brand-accent mb-8">Direct Channel</h4>
             <div className="space-y-6">
                <a href={mailLink} className="flex items-center gap-4 border-b border-brand-bg/10 pb-4 group">
                   <Icons.Mail className="w-4 h-4 text-brand-accent group-hover:scale-110 transition-transform" />
                   <span className="text-xs font-bold uppercase tracking-widest lowercase group-hover:text-brand-accent transition-colors">{CONTACT_INFO.email}</span>
                </a>
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-4 border-b border-brand-bg/10 pb-4 group">
                   <Icons.MessageSquare className="w-4 h-4 text-brand-accent group-hover:scale-110 transition-transform" />
                   <span className="text-xs font-bold tracking-widest group-hover:text-brand-accent transition-colors">WhatsApp: {CONTACT_INFO.phone}</span>
                </a>
                <a href={CONTACT_INFO.mapsLink} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                   <Icons.MapPin className="w-4 h-4 text-brand-accent group-hover:scale-110 transition-transform" />
                   <span className="text-xs font-bold tracking-widest uppercase group-hover:text-brand-accent transition-colors">{CONTACT_INFO.location}</span>
                </a>
             </div>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-bg/10 flex flex-col md:flex-row items-center justify-between gap-10">
           <div className="flex flex-col gap-1">
              <p className="text-[9px] font-bold uppercase tracking-widest text-brand-bg/30">© 2026 UAB TECH INNOVATIONS.</p>
              <p className="text-[9px] font-bold uppercase tracking-widest text-brand-accent">Cracking the interview code.</p>
           </div>
           
           <div className="flex gap-6">
              <a href={CONTACT_INFO.youtube} target="_blank" rel="noreferrer" className="w-10 h-10 border border-brand-bg/20 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all cursor-pointer">
                 <Icons.Youtube className="w-4 h-4" />
              </a>
              <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 border border-brand-bg/20 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all cursor-pointer">
                 <Icons.Linkedin className="w-4 h-4" />
              </a>
              <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="w-10 h-10 border border-brand-bg/20 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all cursor-pointer">
                 <Icons.Github className="w-4 h-4" />
              </a>
           </div>
        </div>
      </div>
    </footer>
  );
}
