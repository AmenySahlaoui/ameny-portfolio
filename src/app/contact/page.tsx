'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Send, MapPin } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const contactLinks = [
    { icon: Mail, label: 'Email', value: 'sahlaouiameny@gmail.com', href: 'mailto:sahlaouiameny@gmail.com' },
    { icon: Phone, label: 'Téléphone', value: '+216 25 325 439', href: 'tel:+21625325439' },
    { icon: MapPin, label: 'Localisation', value: 'Mahdia / Tunis, Tunisie', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', value: 'Ameny Sahlaoui', href: 'https://www.linkedin.com/in/ameny-sahlaoui-2282b0325/' },
    { icon: Github, label: 'GitHub', value: 'AmenySahlaoui', href: 'https://github.com/AmenySahlaoui' },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="px-8 lg:px-24 py-24 min-h-screen flex flex-col lg:flex-row items-center gap-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-pink-soft/5 -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1"
      >
        <span className="text-xs font-black tracking-[0.3em] uppercase text-pink-accent mb-8 block">DISPONIBILITÉ</span>
        <h2 className="text-7xl font-extrabold text-text-main mb-12 leading-[1.1] tracking-tight">Construisons le <br /> <span className="text-pink-accent italic">Futur.</span></h2>
        <p className="text-xl text-text-muted mb-16 max-w-md font-light leading-relaxed">
          Je suis ouverte aux propositions de projets, aux opportunités de carrière et aux échanges techniques passionnants.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 max-w-md">
          {contactLinks.map((link, i) => (
            <motion.a 
              key={i}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              whileHover={{ x: 10, backgroundColor: 'rgba(248, 187, 208, 0.05)' }}
              className="p-6 glass rounded-[1.5rem] flex items-center gap-6 border border-pink-soft/30 hover:border-pink-accent/40 shadow-sm gentle-transition"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-soft/40 flex items-center justify-center text-pink-accent shadow-inner">
                <link.icon size={20} />
              </div>
              <div>
                <div className="text-[10px] font-black text-pink-accent uppercase tracking-[0.2em] mb-1">{link.label}</div>
                <div className="text-sm font-bold text-text-main">{link.value}</div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1 w-full max-w-xl"
      >
        <div className="p-12 bg-white rounded-[4rem] shadow-2xl shadow-pink-soft/20 border border-pink-soft/30 relative">
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-pink-accent rounded-full -z-10 blur-2xl opacity-20" />
          
          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-4">Nom de la structure / Nom</label>
              <input 
                type="text" 
                required
                className="w-full p-5 rounded-[1.5rem] bg-grey-light border border-transparent focus:border-pink-accent/50 focus:bg-white outline-none gentle-transition placeholder:text-text-muted/40"
                placeholder="Votre nom"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-4">Email professionnel</label>
              <input 
                type="email" 
                required
                className="w-full p-5 rounded-[1.5rem] bg-grey-light border border-transparent focus:border-pink-accent/50 focus:bg-white outline-none gentle-transition placeholder:text-text-muted/40"
                placeholder="votre@exemple.com"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-4">Détails du projet / Message</label>
              <textarea 
                required
                rows={5}
                className="w-full p-5 rounded-[1.5rem] bg-grey-light border border-transparent focus:border-pink-accent/50 focus:bg-white outline-none gentle-transition resize-none placeholder:text-text-muted/40"
                placeholder="Décrivez votre besoin..."
              />
            </div>
            
            <button 
              type="submit"
              disabled={sent}
              className={`w-full py-6 rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-sm transition-all flex items-center justify-center gap-3 ${
                sent 
                ? 'bg-green-50 text-green-600' 
                : 'bg-text-main text-white hover:bg-pink-accent hover:pink-glow shadow-xl'
              }`}
            >
              {sent ? (
                'Message envoyé ✓'
              ) : (
                <>
                  Envoyer <Send size={16} />
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

