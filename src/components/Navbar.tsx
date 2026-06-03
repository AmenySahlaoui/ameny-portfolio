'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  
  const navLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Présentation', href: '/presentation' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 lg:p-8 pointer-events-none">
      <div className="flex items-center justify-between w-full max-w-7xl px-8 py-4 glass rounded-full shadow-2xl border border-white/40 pointer-events-auto">
        <Link href="/" className="group">
          <div className="text-xl font-black tracking-tighter text-text-main flex items-center gap-1 group-hover:scale-105 transition-transform">
            Ameny<span className="text-pink-accent group-hover:italic transition-all">Sahlaoui</span>
          </div>
        </Link>
        
        <div className="flex items-center gap-2 lg:gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className="relative px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] group transition-all"
              >
                <span className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-text-main' : 'text-text-main/80'}`}>
                  {link.name}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="nav-active"
                    className="absolute inset-0 bg-pink-accent/20 rounded-full -z-0"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-pink-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
