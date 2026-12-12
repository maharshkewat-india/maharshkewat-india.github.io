import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};

export const rise = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Eyebrow({ no, children, accent = 'bg-coral' }: { no: string; children: ReactNode; accent?: string }) {
  return (
    <motion.p variants={rise} className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-ink-soft">
      <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${accent} text-[10px] text-white`}>{no}</span>
      {children}
    </motion.p>
  );
}

export function SlideTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.h2
      variants={rise}
      className={`mt-4 font-display text-4xl font-black leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl ${className}`}
    >
      {children}
    </motion.h2>
  );
}

export function Chip({ children, tone = 'bg-white border-ink/15 text-ink' }: { children: ReactNode; tone?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${tone}`}>{children}</span>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={rise}
      className={`rounded-3xl border border-ink/10 bg-white/85 p-5 shadow-card backdrop-blur sm:p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}
