'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Award, Briefcase, GraduationCap, Laptop, Cpu } from 'lucide-react';

export default function Presentation() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  const skills = [
    { cat: 'Web & Mobile', items: ['Django (Python)', 'Node.js / Express', 'React.js / Next.js', 'Flutter (Mobile)'] },
    { cat: 'Systèmes Embarqués', items: ['FPGA (VHDL/Verilog)', 'Arduino / ESP32', 'STM32 / Raspberry Pi'] }
  ];

  const certs = [
    { title: 'Hackmingle 3.0', org: 'Google DSC ISI Mahdia', img: '/cert_hackmingle.jpg', type: 'Appréciation' },
    { title: 'Applied Machine Learning', org: 'AMLD Tunisia Edition', img: '/cert_amld.jpg', type: 'Participation' },
    { title: 'Membre Actif Enactus', org: 'Enactus Tunisia', img: '/cert_enactus.jpg', type: 'Engagement' },
    { title: 'Festival de la Créativité', org: 'Université de Monastir', img: '/cert_creativite.jpg', type: 'Participation' },
  ];

  const timeline = [
    {
      type: 'work',
      year: 'Oct 2024 — Présent',
      title: 'VP Finance & Présidente désignée',
      org: 'Enactus ISIMA',
      desc: 'Gestion budgétaire stratégique, coordination financière et leadership de projets à fort impact social. Préparation de la présidence pour le mandat 2025-2026.'
    },
    {
      type: 'work',
      year: 'Été 2026',
      title: 'Participante — Google Hackathon',
      org: 'Google Cyber Security',
      desc: 'Compétition intensive de cybersécurité. Résolution de vulnérabilités et défis cryptographiques en environnement contrôlé.'
    },
    {
      type: 'edu',
      year: '2024 — 2026',
      title: 'Licence en Ingénierie des Systèmes Informatiques',
      org: 'ISIMA Mahdia',
      desc: 'Spécialisation IoT et Systèmes Embarqués. Major de promotion avec focus sur l&apos;intégration matériel-logiciel.'
    },
    {
      type: 'work',
      year: 'Été 2025',
      title: 'Opérations Relationnelles',
      org: 'La Poste Tunisienne',
      desc: 'Optimisation des processus d&apos;accueil et traitement des flux transactionnels saisonniers.'
    },
    {
      type: 'edu',
      year: '2024',
      title: 'Baccalauréat Scientifique',
      org: 'Lycée Mourouj 1',
      desc: 'Diplôme obtenu avec mention très bien.'
    },
  ];

  const projects = [
    {
      title: 'Système de Gestion Académique',
      tag: 'Django / Postgres',
      features: ['Automatisation des bulletins', 'Calcul de moyennes pondérées', 'Sécurisation des accès'],
      year: '2026'
    },
    {
      title: 'E-Commerce Luxe Café',
      tag: 'Next.js / Tailwind',
      features: ['Architecture Server-Side Rendering', 'Animations CSS complexes', 'Tunnel de commande fluide'],
      year: '2026'
    }
  ];

  return (
    <div className="flex flex-col gap-32 pb-32">
      {/* Profile Intro */}
      <section className="px-8 lg:px-24 pt-20 grid lg:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl bg-white p-4">
            <Image src="/ameny.jpg" alt="Ameny Sahlaoui" fill className="object-cover rounded-[3.5rem]" priority />
          </div>
          <div className="absolute -bottom-6 -right-6 glass py-6 px-10 rounded-[2.5rem] shadow-xl border border-pink-accent/20">
            <div className="text-sm font-bold text-pink-accent uppercase tracking-widest mb-1">Status</div>
            <div className="text-xl font-bold text-text-main">Étudiante en Licence d'Ingénierie des Systèmes Informatiques</div>
          </div>
        </motion.div>

        <div>
          <motion.div {...fadeInUp}>
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-pink-accent mb-8 block">À PROPOS</span>
            <h2 className="text-6xl font-extrabold text-text-main mb-12 leading-tight tracking-tight">Fusionner Code <br /> & Électronique.</h2>
            <p className="text-text-muted leading-relaxed mb-10 text-xl font-light">
              Mon expertise se situe à la jonction du virtuel et du réel. Je transforme des concepts abstraits en solutions tangibles et intelligentes.
            </p>

            <div className="grid sm:grid-cols-2 gap-12 pt-12 border-t border-pink-soft/40">
              {skills.map((s, idx) => (
                <div key={idx} className="space-y-6">
                  <div className="flex items-center gap-4 text-pink-accent">
                    {idx === 0 ? <Laptop size={20} /> : <Cpu size={20} />}
                    <h4 className="text-xs font-black uppercase tracking-widest">{s.cat}</h4>
                  </div>
                  <div className="space-y-3">
                    {s.items.map(item => (
                      <div key={item} className="flex items-center gap-3 text-sm text-text-main font-medium group">
                        <div className="w-1.5 h-1.5 rounded-full bg-pink-accent group-hover:scale-150 transition-transform" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-8 lg:px-24 bg-grey-light/30 py-32 rounded-[5rem]">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="mb-24">
            <span className="text-xs font-bold tracking-widest uppercase text-pink-accent mb-6 block">RÉALISATIONS</span>
            <h2 className="text-5xl lg:text-7xl font-bold text-text-main tracking-tight">Projets Sélectionnés.</h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {projects.map((p, i) => (
              <motion.div
                key={i}
                {...fadeInUp}
                className="p-16 bg-white rounded-[4rem] border border-pink-soft/50 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group"
              >
                <div className="flex justify-between items-center mb-12">
                  <div className="px-6 py-2 rounded-full bg-pink-soft/50 text-[10px] font-bold text-pink-accent uppercase tracking-widest">{p.tag}</div>
                  <div className="text-sm font-bold text-text-muted">{p.year}</div>
                </div>
                <h3 className="text-4xl font-bold text-text-main mb-10 tracking-tight">{p.title}</h3>
                <div className="space-y-4 mb-10">
                  {p.features.map(f => (
                    <div key={f} className="flex items-center gap-4 text-text-muted font-light text-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-accent" />
                      {f}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Timeline */}
      <section className="px-8 lg:px-24 py-12">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeInUp} className="mb-24 text-center">
            <span className="text-xs font-bold tracking-widest uppercase text-pink-accent mb-6 block">HISTORIQUE</span>
            <h2 className="text-5xl lg:text-7xl font-bold text-text-main tracking-tight">Expériences & Études.</h2>
          </motion.div>

          <div className="space-y-12 relative before:absolute before:left-[24px] before:top-4 before:bottom-0 before:w-0.5 before:bg-pink-soft/50">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                {...fadeInUp}
                className="relative pl-24 group"
              >
                <div className="absolute left-0 top-0 w-12 h-12 rounded-2xl bg-white border border-pink-soft shadow-lg flex items-center justify-center z-10 group-hover:bg-pink-accent group-hover:text-white transition-all">
                  {item.type === 'work' ? <Briefcase size={20} /> : <GraduationCap size={20} />}
                </div>
                <div className="inline-block px-5 py-2 rounded-full bg-grey-light text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-6">
                  {item.year}
                </div>
                <h3 className="text-3xl font-bold text-text-main mb-3 tracking-tight">{item.title}</h3>
                <div className="text-sm font-black text-pink-accent uppercase tracking-widest mb-6">{item.org}</div>
                <p className="text-text-muted font-light leading-relaxed max-w-3xl text-lg">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="px-8 lg:px-24 pb-32">
        <motion.div {...fadeInUp} className="text-center mb-24">
          <span className="text-xs font-bold tracking-widest uppercase text-pink-accent mb-6 block">VALIDATIONS</span>
          <h2 className="text-5xl font-bold text-text-main tracking-tight italic">Certifications Technologiques.</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {certs.map((cert, i) => (
            <motion.div
              key={i}
              {...fadeInUp}
              className="bg-white rounded-[3rem] overflow-hidden border border-grey-muted group hover:border-pink-accent/40 shadow-sm transition-all"
            >
              <div className="relative aspect-[1.3] opacity-80 group-hover:opacity-100 transition-opacity">
                <Image src={cert.img} alt={cert.title} fill className="object-cover" />
              </div>
              <div className="p-10 text-center">
                <div className="text-xs font-black text-pink-accent uppercase tracking-widest mb-4 flex items-center justify-center gap-2">
                  <Award size={14} />
                  {cert.type}
                </div>
                <div className="text-lg font-bold text-text-main mb-1 leading-tight">{cert.title}</div>
                <div className="text-xs text-text-muted font-medium">{cert.org}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

