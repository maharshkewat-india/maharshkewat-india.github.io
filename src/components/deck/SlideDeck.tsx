'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

import { SocialLinks } from '@/components/SocialLinks';
import { profile } from '@/data/profile';
import { CoverSlide, AboutSlide, UpdatesSlide } from './slides-intro';
import { ProjectsSlide, FocusSlide, SkillsSlide } from './slides-work';
import { ExperienceSlide, ContactSlide } from './slides-end';

interface SlideDef {
  id: string;
  label: string;
  accent: string;
  blob: string;
  render: (props: { active: boolean; goTo: (index: number) => void }) => React.ReactNode;
}

type ViewMode = 'scroll' | 'slides';

const SLIDES: SlideDef[] = [
  { id: 'home', label: 'Home', accent: 'bg-coral', blob: 'bg-coral/25', render: (props) => <CoverSlide {...props} /> },
  { id: 'about', label: 'About', accent: 'bg-tealpop', blob: 'bg-tealpop/20', render: (props) => <AboutSlide active={props.active} /> },
  { id: 'updates', label: "What's New", accent: 'bg-goldpop', blob: 'bg-goldpop/30', render: (props) => <UpdatesSlide active={props.active} /> },
  { id: 'projects', label: 'Projects', accent: 'bg-coral', blob: 'bg-coral/25', render: (props) => <ProjectsSlide active={props.active} /> },
  { id: 'focus', label: 'Focus', accent: 'bg-tealpop', blob: 'bg-tealpop/20', render: (props) => <FocusSlide active={props.active} /> },
  { id: 'skills', label: 'Skills', accent: 'bg-goldpop', blob: 'bg-goldpop/30', render: (props) => <SkillsSlide active={props.active} /> },
  { id: 'experience', label: 'Experience', accent: 'bg-ink', blob: 'bg-ink/15', render: (props) => <ExperienceSlide active={props.active} /> },
  { id: 'contact', label: 'Contact', accent: 'bg-coral', blob: 'bg-coral/25', render: (props) => <ContactSlide {...props} /> },
];

export default function SlideDeck() {
  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]);
  const [viewMode, setViewMode] = useState<ViewMode>('scroll');
  const reduceMotion = useReducedMotion();
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const goTo = useCallback((next: number) => {
    setIndex(([current]) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, next));
      return [clamped, clamped > current ? 1 : clamped < current ? -1 : 0];
    });
  }, []);

  const openSlide = useCallback((next: number) => {
    setViewMode('slides');
    goTo(next);
  }, [goTo]);

  const step = useCallback((delta: number) => {
    setIndex(([current]) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, current + delta));
      return clamped === current ? [current, 0] : [clamped, delta > 0 ? 1 : -1];
    });
  }, []);

  const returnToScroll = useCallback(() => {
    const targetId = `portfolio-section-${SLIDES[index].id}`;
    setViewMode('scroll');
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  }, [index, reduceMotion]);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('slide');
    if (!id) return;
    const found = SLIDES.findIndex((slide) => slide.id === id);
    if (found >= 0) {
      setIndex([found, 1]);
      setViewMode('slides');
    }
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (viewMode === 'slides') url.searchParams.set('slide', SLIDES[index].id);
    else url.searchParams.delete('slide');
    window.history.replaceState(null, '', url.toString());
  }, [index, viewMode]);

  useEffect(() => {
    if (viewMode !== 'slides') return;

    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) return;

      if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(event.key)) {
        event.preventDefault();
        step(1);
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key)) {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        goTo(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goTo(SLIDES.length - 1);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        returnToScroll();
      } else if (/^[1-8]$/.test(event.key)) {
        event.preventDefault();
        goTo(Number(event.key) - 1);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo, returnToScroll, step, viewMode]);

  const onTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    if (!touchStart.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
    touchStart.current = null;
  };

  if (viewMode === 'scroll') return <ScrollPortfolio index={index} onOpenSlide={openSlide} />;

  return (
    <SlidePortfolio
      index={index}
      direction={direction}
      reduceMotion={reduceMotion}
      onGoTo={goTo}
      onStep={step}
      onReturnToScroll={returnToScroll}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    />
  );
}

function PortfolioHeader({ activeIndex, mode, onSelect, onReturnToScroll }: {
  activeIndex: number;
  mode: ViewMode;
  onSelect: (index: number) => void;
  onReturnToScroll?: () => void;
}) {
  return (
    <header className={mode === 'slides' ? 'absolute inset-x-0 top-1 z-50' : 'sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-xl'}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <button type="button" onClick={() => onSelect(0)} className="focus-ring flex shrink-0 items-center gap-2.5 rounded-full" aria-label="Go to home">
          <Image src={profile.profilePhoto} alt="" width={40} height={40} className="h-10 w-10 rounded-full border-2 border-ink object-cover object-top" priority />
          <span className="hidden text-left leading-tight sm:block">
            <span className="block font-display text-base font-black tracking-tight">Maharsh Kewat</span>
            <span className="hidden font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-ink-soft sm:block">Cybersecurity · SOC</span>
          </span>
        </button>

        <nav aria-label="Portfolio sections" className="hidden items-center gap-1 rounded-full border border-ink/10 bg-white/70 p-1.5 shadow-card backdrop-blur lg:flex">
          {SLIDES.map((slide, itemIndex) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelect(itemIndex)}
              aria-current={itemIndex === activeIndex ? 'true' : undefined}
              className={`focus-ring rounded-full px-3.5 py-2 text-xs font-bold transition ${itemIndex === activeIndex ? `${slide.accent} ${slide.id === 'skills' || slide.id === 'updates' ? 'text-ink' : 'text-white'} shadow` : 'text-ink-soft hover:bg-ink/5 hover:text-ink'}`}
            >
              {slide.label}
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {mode === 'slides' ? (
            <button type="button" onClick={onReturnToScroll} className="focus-ring hidden rounded-full border border-ink/15 bg-white/85 px-3 py-2 text-xs font-bold text-ink transition hover:bg-ink hover:text-white sm:inline-flex">
              Scroll view
            </button>
          ) : (
            <button type="button" onClick={() => onSelect(activeIndex)} className="focus-ring hidden rounded-full border border-ink/15 bg-white/85 px-3 py-2 text-xs font-bold text-ink transition hover:bg-ink hover:text-white sm:inline-flex">
              Slide view
            </button>
          )}
          <SocialLinks compact />
        </div>
      </div>

      <nav aria-label="Portfolio sections" className="mx-auto flex max-w-full gap-1.5 overflow-x-auto px-4 pb-2 lg:hidden">
        {SLIDES.map((slide, itemIndex) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => onSelect(itemIndex)}
            aria-current={itemIndex === activeIndex ? 'true' : undefined}
            className={`focus-ring shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${itemIndex === activeIndex ? 'bg-ink text-white' : 'bg-white/70 text-ink-soft'}`}
          >
            {slide.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

function ScrollPortfolio({ index, onOpenSlide }: { index: number; onOpenSlide: (index: number) => void }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <PortfolioHeader activeIndex={index} mode="scroll" onSelect={onOpenSlide} />
      <main>
        {SLIDES.map((slide, slideIndex) => (
          <section
            key={slide.id}
            id={`portfolio-section-${slide.id}`}
            aria-label={slide.label}
            className="relative min-h-[100dvh] scroll-mt-20 overflow-hidden border-b border-ink/10 px-4 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid opacity-50" />
            <div aria-hidden="true" className={`pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl ${slide.blob}`} />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-tealpop/10 blur-3xl" />
            <div className="relative mx-auto max-w-7xl">
              <div className="mb-8 flex justify-end">
                <button type="button" onClick={() => onOpenSlide(slideIndex)} className="focus-ring rounded-full border border-ink/15 bg-white/85 px-4 py-2 text-xs font-bold text-ink shadow-card transition hover:-translate-y-0.5 hover:bg-ink hover:text-white">
                  Open {slide.label} as slide
                </button>
              </div>
              {slide.render({ active: true, goTo: onOpenSlide })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

function SlidePortfolio({ index, direction, reduceMotion, onGoTo, onStep, onReturnToScroll, onTouchStart, onTouchEnd }: {
  index: number;
  direction: number;
  reduceMotion: boolean | null;
  onGoTo: (index: number) => void;
  onStep: (delta: number) => void;
  onReturnToScroll: () => void;
  onTouchStart: (event: React.TouchEvent) => void;
  onTouchEnd: (event: React.TouchEvent) => void;
}) {
  const slide = SLIDES[index];
  const pad = (value: number) => String(value).padStart(2, '0');

  return (
    <div className="relative h-[100dvh] overflow-hidden bg-paper text-ink" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-60" />
      <AnimatePresence mode="wait">
        <motion.div key={slide.id} aria-hidden="true" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.7, ease: 'easeOut' }} className={`absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl ${slide.blob}`} />
      </AnimatePresence>
      <div aria-hidden="true" className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-tealpop/15 blur-3xl" />

      <div aria-hidden="true" className="absolute inset-x-0 top-0 z-[60] h-1 bg-ink/10">
        <motion.div className={`h-full ${slide.accent}`} animate={{ width: `${((index + 1) / SLIDES.length) * 100}%` }} transition={{ duration: reduceMotion ? 0 : 0.5, ease: 'easeOut' }} />
      </div>

      <PortfolioHeader activeIndex={index} mode="slides" onSelect={onGoTo} onReturnToScroll={onReturnToScroll} />

      <div className="absolute right-5 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-2.5 xl:flex" role="tablist" aria-label="Slide navigation">
        {SLIDES.map((item, itemIndex) => (
          <button key={item.id} type="button" role="tab" aria-selected={itemIndex === index} aria-label={`Go to ${item.label} slide`} onClick={() => onGoTo(itemIndex)} className={`focus-ring rounded-full transition-all ${itemIndex === index ? `h-8 w-2.5 ${item.accent}` : 'h-2.5 w-2.5 bg-ink/25 hover:bg-ink/60'}`} />
        ))}
      </div>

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
            {slide.render({ active: true, goTo: onGoTo })}
          </motion.section>
        </AnimatePresence>
      </main>

      <div className="absolute inset-x-0 bottom-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pb-5 sm:px-8">
          <button type="button" onClick={() => onStep(-1)} disabled={index === 0} aria-label="Previous slide" className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-white/85 text-lg shadow-card backdrop-blur transition enabled:hover:-translate-y-0.5 enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-35">
            ←
          </button>
          <p className="rounded-full border border-ink/10 bg-white/80 px-4 py-2 font-mono text-xs font-bold text-ink shadow-card backdrop-blur" aria-hidden="true">
            {pad(index + 1)} / {pad(SLIDES.length)} · {slide.label}
          </p>
          <button type="button" onClick={() => onStep(1)} disabled={index === SLIDES.length - 1} aria-label="Next slide" className={`focus-ring inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-bold shadow-card transition enabled:hover:-translate-y-0.5 disabled:opacity-35 ${slide.id === 'updates' || slide.id === 'skills' ? 'bg-goldpop text-ink hover:bg-ink hover:text-white' : 'bg-ink text-white hover:bg-coral'}`}>
            <span className="hidden sm:inline">{index === SLIDES.length - 1 ? 'Last slide' : `Next: ${SLIDES[index + 1]?.label}`}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
