import { profile } from '@/data/profile';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { GitHubIcon, LinkedInIcon, InstagramIcon, FacebookIcon, WhatsAppIcon, XIcon } from './icons';

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  const platforms = [
    { name: 'GitHub', href: profile.github, icon: GitHubIcon },
    { name: 'LinkedIn', href: profile.linkedin, icon: LinkedInIcon },
    { name: 'Instagram', href: profile.instagram, icon: InstagramIcon },
    { name: 'X', href: profile.twitter, icon: XIcon },
    { name: 'Facebook', href: profile.facebook, icon: FacebookIcon },
    { name: 'WhatsApp', href: `https://wa.me/91${profile.whatsapp}`, icon: WhatsAppIcon },
  ].filter(p => p.href && p.href !== '#');

  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const socialMenuRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (socialMenuRef.current && !socialMenuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        moreButtonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!compact) {
    return (
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {platforms.map((platform) => (
          <a
            key={platform.name}
            href={platform.href}
            className="group inline-flex items-center gap-2 rounded-md text-ink-soft transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tealpop focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit Maharsh Kewat on ${platform.name}`}
          >
            <platform.icon className="h-6 w-6 fill-ink-soft transition group-hover:fill-coral" />
            <span className="text-sm font-medium">{platform.name}</span>
          </a>
        ))}
      </div>
    );
  }

  // Compact state: GitHub, LinkedIn, WhatsApp, More
  const visible = platforms.filter((p) => p.name === 'GitHub' || p.name === 'LinkedIn' || p.name === 'WhatsApp');
  return (
    <div
      ref={socialMenuRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="flex items-center gap-2">
        {visible.map((platform) => (
          <a
            key={platform.name}
            href={platform.href}
            className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white/80 text-ink-soft transition hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tealpop"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit Maharsh Kewat on ${platform.name}`}
          >
            <platform.icon className="h-4 w-4 fill-current" />
          </a>
        ))}

        <button
          type="button"
          ref={moreButtonRef}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Show more social links"
          aria-haspopup="true"
          aria-controls="social-more-popup"
          className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white/80 text-ink-soft transition hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tealpop"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
            <circle cx="5" cy="12" r="1.6" />
            <circle cx="12" cy="12" r="1.6" />
            <circle cx="19" cy="12" r="1.6" />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="social-more-popup"
            role="group"
            aria-label="More social links"
            initial={reduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-50 mt-2 grid w-[280px] grid-cols-3 gap-2 rounded-2xl border border-ink/10 bg-white p-3 shadow-card backdrop-blur-xl"
          >
            {platforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-col items-center gap-1.5 rounded-lg px-2 py-2.5 text-ink-soft transition hover:bg-coral/10 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tealpop"
                aria-label={`Visit Maharsh Kewat on ${platform.name}`}
              >
                <platform.icon className="h-4 w-4 fill-current" />
                <span className="text-[0.6rem] font-medium uppercase tracking-wider">{platform.name}</span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
