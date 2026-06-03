'use client';

import { Github, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const socials = [
    { icon: Github, href: 'https://github.com/AmenySahlaoui', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/ameny-sahlaoui-2282b0325/', label: 'LinkedIn' },
  ];

  return (
    <footer className="py-16 text-center border-t border-pink-soft/20 bg-grey-light/50">
      <div className="flex justify-center gap-6 mb-8">
        {socials.map((social, i) => (
          <a 
            key={i}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white border border-pink-soft/30 rounded-full text-text-muted hover:text-pink-accent hover:border-pink-accent/50 hover:scale-110 shadow-sm gentle-transition"
            aria-label={social.label}
          >
            <social.icon size={20} />
          </a>
        ))}
      </div>
      <p className="text-sm text-text-muted">
        © {new Date().getFullYear()} Ameny Sahlaoui <span className="mx-2 text-pink-accent">•</span> Tous droits réservés
      </p>
    </footer>
  );
}
