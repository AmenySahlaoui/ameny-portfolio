'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Code, Cpu, Globe, Users } from 'lucide-react';

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const stagger = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.2 }
  };

  return (
    <div className="flex flex-col gap-32 pb-32 overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-8 pt-20 pb-32 lg:px-24 min-h-screen flex items-center">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-pink-accent/10 blur-[150px] -z-10 rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] bg-pink-soft/20 blur-[120px] -z-10 rounded-full" />

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-2.5 mb-12 text-[11px] font-bold tracking-[0.25em] uppercase border glass border-pink-accent/20 text-pink-accent rounded-full">
              <span className="w-2 h-2 rounded-full bg-pink-accent animate-pulse" />
              Étudiante en Licence d'Ingénierie des Systèmes Informatiques
            </div>

            <h1 className="text-7xl font-extrabold leading-[1.05] lg:text-[10rem] text-text-main tracking-tight mb-8">
              Ameny <br />
              <span className="text-pink-accent">Sahlaoui.</span>
            </h1>

            <p className="text-xl leading-relaxed lg:text-3xl text-text-muted max-w-xl font-light mb-16">
              Experte en développement <span className="text-text-main font-medium">IoT & Logiciel</span>, je conçois des solutions innovantes alliant performance technique et élégance visuelle.
            </p>

            <div className="flex flex-wrap items-center gap-8">
              <Link
                href="/presentation"
                className="group flex items-center gap-4 px-10 py-5 text-sm font-bold tracking-widest uppercase text-white shadow-2xl transition-all rounded-full bg-text-main hover:bg-pink-accent hover:pink-glow"
              >
                Mon Parcours
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </Link>

              <Link
                href="/contact"
                className="px-10 py-5 text-sm font-bold tracking-widest uppercase text-text-main border-2 border-pink-soft/80 hover:border-pink-accent rounded-full transition-all"
              >
                Me Contacter
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl skew-y-1 hover:skew-y-0 transition-transform duration-700 bg-white p-3">
              <div className="relative w-full h-full rounded-[3.5rem] overflow-hidden">
                <Image
                  src="/ameny.jpg"
                  alt="Ameny Sahlaoui"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <div className="absolute -z-10 top-10 right-[-20px] w-full h-full border-4 border-pink-soft/30 rounded-[4rem]" />

            {/* Context Floating Tag */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 glass p-8 rounded-[2.5rem] shadow-xl border border-pink-accent/20 z-20"
            >
              <div className="text-xl font-bold text-text-main">Étudiante en Licence d'Ingénierie des Systèmes Informatiques</div>
              <div className="text-xs font-bold text-pink-accent uppercase tracking-widest">Major de Promotion</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="px-8 lg:px-24 py-24 bg-pink-soft/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-16 items-start">
            <motion.div {...fadeInUp} className="lg:col-span-1">
              <span className="text-xs font-bold tracking-widest uppercase text-pink-accent mb-6 block">EXPERTISE</span>
              <h2 className="text-5xl font-bold text-text-main mb-8 leading-[1.1] tracking-tight">Compétences Clés.</h2>
              <p className="text-text-muted font-light leading-relaxed text-lg mb-10">
                Une approche multidisciplinaire couvrant l&apos;ensemble de la chaine de valeur technologique.
              </p>
              <Link href="/presentation" className="text-sm font-bold text-pink-accent uppercase tracking-widest border-b-2 border-pink-accent/20 hover:border-pink-accent pb-2 transition-all">
                Détails techniques
              </Link>
            </motion.div>

            <motion.div
              variants={stagger}
              {...stagger}
              className="lg:col-span-2 grid sm:grid-cols-2 gap-8"
            >
              {[
                { icon: Cpu, title: 'Systèmes Embarqués', desc: 'Conception VHDL, programmation Arduino et architecture IoT.' },
                { icon: Code, title: 'Développement Web', desc: 'Expertise Full-stack avec Django et architectures Next.js modernes.' },
                { icon: Globe, title: 'Gestion Cloud', desc: 'Déploiement et orchestration de solutions connectées.' },
                { icon: Users, title: 'Leadership', desc: 'VP Finance chez Enactus, gestion d&apos;équipes et de projets.' },
              ].map((skill, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="p-10 bg-white rounded-[3rem] border border-pink-soft/50 shadow-sm hover:shadow-xl hover:border-pink-accent/30 transition-all group"
                >
                  <div className="w-16 h-16 rounded-[1.5rem] bg-pink-soft/30 flex items-center justify-center text-pink-accent mb-8 group-hover:bg-pink-accent group-hover:text-white transition-all">
                    <skill.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-text-main mb-4">{skill.title}</h3>
                  <p className="text-text-muted font-light leading-relaxed">{skill.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Highlights (Resolving "Vide" issue) */}
      <section className="px-8 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="flex flex-col items-center mb-24 text-center">
            <span className="text-xs font-bold tracking-widest uppercase text-pink-accent mb-6 block">PARCOURS</span>
            <h2 className="text-5xl lg:text-7xl font-bold text-text-main tracking-tight">Expériences Marquantes.</h2>
          </motion.div>

          <div className="grid gap-10">
            {[
              { role: 'VP Finance & Future Présidente', org: 'Enactus ISIMA', date: '2024 — Présent', desc: 'Pilotage financier et leadership social pour des projets technologiques à impact.' },
              { role: 'Google Hackathon Participant', org: 'Cyber Security Challenge', date: 'Été 2026', desc: 'Immersion intensive en résolution de défis critiques sous pression.' },
              { role: 'Licence en Ingénierie ISI', org: 'ISIMA Mahdia', date: '2024 — 2026', desc: 'Spécialisation en IoT et systèmes embarqués avec mention excellence.' },
            ].map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-12 glass rounded-[3.5rem] border border-pink-soft/50 flex flex-col md:flex-row gap-12 items-start md:items-center group hover:border-pink-accent/40 transition-all"
              >
                <div className="text-sm font-black text-pink-accent uppercase tracking-[0.3em] whitespace-nowrap">{exp.date}</div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-text-main mb-2 tracking-tight group-hover:text-pink-accent transition-colors">{exp.role}</h3>
                  <div className="text-lg font-medium text-text-muted uppercase tracking-widest text-sm mb-6">{exp.org}</div>
                  <p className="text-text-muted font-light max-w-2xl text-lg">{exp.desc}</p>
                </div>
                <Link href="/presentation" className="p-5 bg-text-main text-white rounded-full hover:bg-pink-accent transition-all">
                  <ArrowRight size={20} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Block */}
      <section className="px-8 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-12 py-20 px-16 bg-text-main rounded-[4rem] text-white shadow-2xl"
        >
          {[
            { label: 'Projets Collaboratifs', value: '12+' },
            { label: 'Hackathons Gagnés', value: '03' },
            { label: 'Technologies Maîtrisées', value: '15+' },
            { label: 'Impact Social', value: 'VP' },
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-5xl font-extrabold mb-4 group-hover:text-pink-accent transition-colors leading-none">{stat.value}</div>
              <div className="text-[10px] font-bold text-grey-muted tracking-[0.25em] uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}

