'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { profile } from '@/data/profile';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { CoverSlide, AboutSlide, UpdatesSlide } from './slides-intro';
import { ProjectsSlide, FocusSlide, SkillsSlide } from './slides-work';
import { ExperienceSlide, ContactSlide } from './slides-end';

interface SlideDef {
  id: string;
  label: string;
  accent: string;
  blob: string;
  render: (props: { active: boolean; goTo: (i: number) => void }) => React.ReactNode;
}

const SLIDES: SlideDef[] = [
  { id: 'home', label: 'Home', accent: 'bg-coral', blob: 'bg-coral/25', render: (p) => <CoverSlide {...p} /> },
  { id: 'about', label: 'About', accent: 'bg-tealpop', blob: 'bg-tealpop/20', render: (p) => <AboutSlide active={p.active} /> },
  { id: 'updates', label: "What's New", accent: 'bg-goldpop', blob: 'bg-goldpop/30', render: (p) => <UpdatesSlide active={p.active} /> },
  { id: 'projects', label: 'Projects', accent: 'bg-coral', blob: 'bg-coral/25', render: (p) => <ProjectsSlide active={p.active} /> },
  { id: 'focus', label: 'Focus', accent: 'bg-tealpop', blob: 'bg-tealpop/20', render: (p) => <FocusSlide active={p.active} /> },
  { id: 'skills', label: 'Skills', accent: 'bg-goldpop', blob: 'bg-goldpop/30', render: (p) => <SkillsSlide active={p.active} /> },
  { id: 'experience', label: 'Experience', accent: 'bg-ink', blob: 'bg-ink/15', render: (p) => <ExperienceSlide active={p.active} /> },
  { id: 'contact', label: 'Contact', accent: 'bg-coral', blob: 'bg-coral/25', render: (p) => <ContactSlide {...p} /> },
];

export default function SlideDeck() {
  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]);
  const reduceMotion = useReducedMotion();
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const goTo = useCallback((next: number) => {
    setIndex(([current]) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, next));
      return [clamped, clamped > current ? 1 : clamped < current ? -1 : 0];
    });
  }, []);

  const step = useCallback((delta: number) => {
    setIndex(([current]) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, current + delta));
      return clamped === current ? [current, 0] : [clamped, delta > 0 ? 1 : -1];
    });
  }, []);

  // Deep-link support: /?slide=projects (used by the navbar on sub-pages)
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('slide');
    if (id) {
      const found = SLIDES.findIndex((s) => s.id === id);
      if (found > 0) setIndex([found, 1]);
    }
  }, []);

  // Keep the URL shareable without reloading
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('slide', SLIDES[index].id);
    window.history.replaceState(null, '', url.toString());
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) return;
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); step(1); }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); step(-1); }
      else if (e.key === 'Home') goTo(0);
      else if (e.key === 'End') goTo(SLIDES.length - 1);
      else if (/^[1-8]$/.test(e.key)) goTo(Number(e.key) - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step, goTo]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
    touchStart.current = null;
  };

  const slide = SLIDES[index];
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="relative h-[100dvh] overflow-hidden bg-paper text-ink" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {/* dotted paper texture + animated colour blob per slide */}
      <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-60" />
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className={`absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl ${slide.blob}`}
        />
      </AnimatePresence>
      <div aria-hidden="true" className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-tealpop/15 blur-3xl" />

      {/* progress bar */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 z-[60] h-1 bg-ink/10">
        <motion.div
          className={`h-full ${slide.accent}`}
          animate={{ width: `${((index + 1) / SLIDES.length) * 100}%` }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: 'easeOut' }}
        />
      </div>

      {/* header */}
      <header className="absolute inset-x-0 top-1 z-50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
          <button type="button" onClick={() => goTo(0)} className="focus-ring flex shrink-0 items-center gap-2.5 rounded-full" aria-label="Go to cover slide">
            <Image src={profile.profilePhoto} alt="" width={40} height={40} className="h-10 w-10 rounded-full border-2 border-ink object-cover object-top" priority />
            <span className="text-left leading-tight">
              <span className="block font-display text-base font-black tracking-tight">Maharsh Kewat</span>
              <span className="hidden font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-ink-soft sm:block">Cybersecurity · SOC</span>
            </span>
          </button>

          <nav aria-label="Slides" className="hidden items-center gap-1 rounded-full border border-ink/10 bg-white/70 p-1.5 shadow-card backdrop-blur lg:flex">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === index ? 'true' : undefined}
                className={`focus-ring rounded-full px-3.5 py-2 text-xs font-bold transition ${i === index ? `${s.accent} ${s.id === 'skills' || s.id === 'updates' ? 'text-ink' : 'text-white'} shadow` : 'text-ink-soft hover:bg-ink/5 hover:text-ink'}`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white/80 text-ink transition hover:-translate-y-0.5 hover:bg-ink hover:text-white">
              <GitHubIcon className="h-5 w-5 fill-current" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white/80 text-ink transition hover:-translate-y-0.5 hover:bg-tealpop hover:text-white">
              <LinkedInIcon className="h-5 w-5 fill-current" />
            </a>
          </div>
        </div>

        {/* mobile / tablet slide pills */}
        <nav aria-label="Slides" className="mx-auto flex max-w-full gap-1.5 overflow-x-auto px-4 pb-1 lg:hidden">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === index ? 'true' : undefined}
              className={`focus-ring shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${i === index ? 'bg-ink text-white' : 'bg-white/70 text-ink-soft'}`}
            >
              {s.label}
            </button>
          ))}
        </nav>
      </header>

      {/* side dots (desktop) */}
      <div className="absolute right-5 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-2.5 xl:flex" role="tablist" aria-label="Slide navigation">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to ${s.label} slide`}
            onClick={() => goTo(i)}
            className={`focus-ring rounded-full transition-all ${i === index ? `h-8 w-2.5 ${s.accent}` : 'h-2.5 w-2.5 bg-ink/25 hover:bg-ink/60'}`}
          />
        ))}
      </div>

      {/* slides */}
      <main className="absolute inset-0 pt-28 lg:pt-20" aria-live="polite">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.section
            key={slide.id}
            role="tabpanel"
            aria-label={`${slide.label} slide, ${index + 1} of ${SLIDES.length}`}
            custom={direction}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction >= 0 ? 120 : -120, scale: 0.985 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction >= 0 ? -120 : 120, scale: 0.985 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="slide-scroll h-full overflow-y-auto overscroll-contain px-4 pb-28 pt-4 sm:px-8 lg:px-16"
          >
            {slide.render({ active: true, goTo })}
          </motion.section>
        </AnimatePresence>
      </main>

      {/* bottom controls */}
      <div className="absolute inset-x-0 bottom-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pb-5 sm:px-8">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={index === 0}
            aria-label="Previous slide"
            className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-white/85 text-lg shadow-card backdrop-blur transition enabled:hover:-translate-y-0.5 enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-35"
          >
            ←
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => goTo(i)}
                  className={`focus-ring h-2 rounded-full transition-all ${i === index ? `w-7 ${s.accent}` : 'w-2 bg-ink/25 hover:bg-ink/60'}`}
                  aria-label={`Go to ${s.label}`}
                />
              ))}
            </div>
            <p className="rounded-full border border-ink/10 bg-white/80 px-4 py-2 font-mono text-xs font-bold text-ink shadow-card backdrop-blur" aria-hidden="true">
              {pad(index + 1)} / {pad(SLIDES.length)} · {slide.label}
            </p>
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            disabled={index === SLIDES.length - 1}
            aria-label="Next slide"
            className={`focus-ring inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-bold shadow-card transition enabled:hover:-translate-y-0.5 disabled:opacity-35 ${slide.id === 'updates' || slide.id === 'skills' ? 'bg-goldpop text-ink hover:bg-ink hover:text-white' : 'bg-ink text-white hover:bg-coral'}`}
          >
            <span className="hidden sm:inline">{index === SLIDES.length - 1 ? 'Last slide' : `Next: ${SLIDES[index + 1]?.label}`}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
