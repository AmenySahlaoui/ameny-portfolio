'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function IntroAnimation({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<'start' | 'globe' | 'tunisia' | 'transition' | 'terminal' | 'exit'>('start');

  const startSequence = () => {
    setStage('globe');
    setTimeout(() => setStage('tunisia'), 2500); // Wait for spin
    setTimeout(() => setStage('transition'), 4500);
    setTimeout(() => setStage('terminal'), 6500);
    setTimeout(() => {
      setStage('exit');
      setTimeout(onComplete, 1000);
    }, 12000);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center overflow-hidden"
    >
      {/* Background Stars/Ambience */}
      <div className="absolute inset-0 opacity-40">
        {[...Array(80)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: Math.random() }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 3 + Math.random() * 4, repeat: Infinity }}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 2 + 'px',
              height: Math.random() * 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
            }}
          />
        ))}
      </div>

      {/* The Pink Globe Emerging from Bottom */}
      <motion.div
        initial={{ y: '60%', scale: 1, opacity: 0 }}
        animate={{
          y: stage === 'start' ? '55%' : stage === 'tunisia' ? '0%' : stage === 'exit' ? '-100%' : (stage === 'terminal' ? '10%' : '55%'),
          scale: stage === 'tunisia' ? 4 : stage === 'terminal' ? 0.4 : 1.2,
          x: stage === 'terminal' ? '30%' : (stage === 'tunisia' ? '0%' : '0%'),
          opacity: 1
        }}
        transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          transformOrigin: stage === 'tunisia' ? '72% 41%' : 'center center'
        }}
        className="relative w-[600px] h-[600px] lg:w-[800px] lg:h-[800px] flex items-center justify-center"
      >
        <div className="absolute inset-0 bg-pink-accent/10 rounded-full blur-[120px] animate-pulse" />

        {/* Globe Container with Mask to hide checkered background */}
        <motion.div
          animate={{
            rotate: stage === 'start' ? 0 : 360,
          }}
          transition={{
            duration: 2.5,
            ease: "circOut"
          }}
          style={{
            maskImage: 'radial-gradient(circle, black 50%, transparent 69%)',
            WebkitMaskImage: 'radial-gradient(circle, black 50%, transparent 69%)',
          }}
          className="relative w-full h-full"
        >
          <Image
            src="/pink-globe.png"
            alt="World"
            fill
            className="object-contain"
            unoptimized
          />
        </motion.div>

        {/* Click to Explore - Only visible at start */}
        {stage === 'start' && (
          <motion.button
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: -150 }}
            whileHover={{ scale: 1.1 }}
            onClick={startSequence}
            className="absolute z-50 flex flex-col items-center gap-6 group left-1/2 -translate-x-1/2"
          >
            <div className="w-16 h-16 rounded-full border-2 border-white/20 flex items-center justify-center group-hover:border-pink-accent/50 transition-all relative">
              <div className="w-10 h-10 rounded-full bg-pink-accent/10 animate-ping absolute" />
              <div className="w-2 h-2 rounded-full bg-white group-hover:bg-pink-accent shadow-lg shadow-white/20 transition-all" />
            </div>
            <span className="text-white/80 text-[10px] font-black uppercase tracking-[0.6em] group-hover:text-white transition-colors">Click to Explore</span>
          </motion.button>
        )}

        {/* Tunisia Target Lock Selection Style */}
        {stage === 'tunisia' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute top-[41%] left-[72%] w-16 h-16 -translate-x-1/2 -translate-y-1/2 z-20"
          >
            {/* Corner Brackets */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-pink-accent" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-pink-accent" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-pink-accent" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-pink-accent" />

            {/* Center Dot */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-1 h-1 bg-pink-accent rounded-full animate-ping" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 30 }}
              className="absolute top-full left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/90 backdrop-blur-md text-pink-accent text-[9px] font-black px-4 py-1.5 rounded border border-pink-accent/20 uppercase tracking-widest shadow-2xl flex items-center gap-2"
            >
              LOCATING_TUNISIA...
            </motion.div>
          </motion.div>
        )}
      </motion.div>




      {/* Transition Text: Follow my world */}
      {stage === 'transition' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="absolute z-30 text-center px-8"
        >
          <h2 className="text-5xl lg:text-9xl font-extrabold text-white tracking-tighter uppercase italic flex flex-col">
            <span className="text-pink-accent">Follow my</span>
            <span>world.</span>
          </h2>
        </motion.div>
      )}

      {/* Computer Style Terminal Details */}
      {stage === 'terminal' && (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute left-[8%] lg:left-[12%] top-1/2 -translate-y-1/2 max-w-xl w-full font-mono text-[11px] lg:text-sm text-white/90 space-y-6 px-8 lg:px-0"
        >
          <div className="flex items-center gap-3 mb-10">
            <div className="w-3 h-3 rounded-full bg-pink-accent shadow-[0_0_10px_rgba(248,187,208,1)]" />
            <div className="w-3 h-3 rounded-full bg-white/20" />
            <div className="w-3 h-3 rounded-full bg-white/10" />
            <div className="ml-4 text-[10px] uppercase tracking-widest text-white/40">Ameny_OS Console</div>
          </div>
          <TypeWriter text="> user@ameny:~$ init portfolio --production --identity signature" delay={0} />
          <TypeWriter text="> Connecting to [Tunis/GMT+1]......" delay={800} />
          <TypeWriter text="> WARNING: creative mind detected." delay={2000} />
          <TypeWriter text="> Proceed? [Y/n] > Y_" delay={3500} />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, delay: 3.5 }}
            className="h-1 bg-white/10 rounded-full overflow-hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1/3 h-full bg-pink-accent"
            />
          </motion.div>
        </motion.div>
      )}

      {/* Soft Pink Ambient Glow */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-pink-soft/20 to-transparent -z-10" />
    </motion.div>
  );
}

function TypeWriter({ text, delay }: { text: string, delay: number }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i === text.length) clearInterval(interval);
      }, 30);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);

  return <div className="leading-relaxed tracking-wider shadow-sm">{displayed}</div>;
}

