import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';
import { SocialLinks } from './SocialLinks';

const slideLinks = [
  { href: '/?slide=home', label: 'HOME' },
  { href: '/?slide=about', label: 'ABOUT' },
  { href: '/?slide=updates', label: "WHAT'S NEW" },
  { href: '/?slide=projects', label: 'PROJECTS' },
  { href: '/labs', label: 'LABS' },
  { href: '/?slide=skills', label: 'SKILLS' },
  { href: '/?slide=experience', label: 'EXPERIENCE' },
  { href: '/?slide=contact', label: 'CONTACT' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setOpen(false);
  }, [router.asPath]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <Link href="/?slide=home" className="focus-ring flex min-w-0 shrink-0 items-center gap-2.5 rounded-md" aria-label="Maharsh Kewat — home">
          <Image src={profile.profilePhoto} alt="" width={40} height={40} className="h-9 w-9 rounded-full border-2 border-ink object-cover object-top" priority />
          <span className="min-w-0">
            <span className="block truncate font-display text-sm font-black tracking-tight text-ink">MAHARSH KEWAT</span>
            <span className="hidden truncate font-mono text-[0.56rem] font-bold uppercase tracking-[0.16em] text-tealpop sm:block">Cybersecurity Portfolio</span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex">
          {slideLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`focus-ring whitespace-nowrap rounded-full text-[0.68rem] font-bold tracking-[0.08em] transition ${router.asPath === item.href ? 'text-coral' : 'text-ink-soft hover:text-ink'}`}
              aria-current={router.asPath === item.href ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden shrink-0 lg:block"><SocialLinks compact /></div>

        <button
          type="button"
          className="focus-ring relative z-50 ml-auto inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white/80 text-ink lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className="sr-only">Toggle menu</span>
          <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
            <motion.span className="h-px w-full bg-current" animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.18 }} />
            <motion.span className="h-px w-full bg-current" animate={open ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.18 }} />
            <motion.span className="h-px w-full bg-current" animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.18 }} />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-16 border-b border-ink/10 bg-paper px-4 pb-6 pt-3 shadow-card lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-1">
              {slideLinks.map((item) => (
                <Link key={item.href} href={item.href} className="focus-ring rounded-2xl px-3 py-3 text-sm font-bold tracking-[0.08em] text-ink transition hover:bg-coral/10">
                  {item.label}
                </Link>
              ))}
              <div className="mt-4 border-t border-ink/10 px-3 pt-5"><SocialLinks /></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
