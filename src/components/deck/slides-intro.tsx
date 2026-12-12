import { motion } from 'framer-motion';
import Image from 'next/image';
import { profile } from '@/data/profile';
import { resume } from '@/data/resume';
import { latestUpdates, publicStats } from '@/data/updates';
import { Chip, Eyebrow, SlideTitle, stagger, rise } from './shared';

interface SlideProps {
  active: boolean;
  goTo: (index: number) => void;
}

export function CoverSlide({ goTo }: SlideProps) {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        <motion.p variants={rise} className="flex flex-wrap items-center gap-2">
          <Chip tone="bg-ink text-white border-ink">● Open to SOC Analyst roles</Chip>
          <Chip tone="bg-coral/15 border-coral/40 text-ink">B.Tech · Cyber Security</Chip>
          <Chip tone="bg-tealpop/10 border-tealpop/40 text-tealpop">Satna, Madhya Pradesh</Chip>
        </motion.p>

        <motion.h1 variants={rise} className="mt-6 font-display text-[13vw] font-black leading-[0.92] tracking-tight text-ink sm:text-7xl lg:text-[5.6rem]">
          Maharsh
          <br />
          <span className="italic text-coral">Kewat</span>
          <span className="text-tealpop">.</span>
        </motion.h1>

        <motion.p variants={rise} className="mt-5 max-w-xl text-lg font-medium leading-8 text-ink-soft">
          {profile.description}
        </motion.p>

        <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => goTo(3)}
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-coral"
          >
            Explore projects <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            onClick={() => goTo(2)}
            className="focus-ring inline-flex items-center gap-2 rounded-full border-2 border-ink/15 bg-white/70 px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:border-tealpop hover:text-tealpop"
          >
            What&apos;s new
          </button>
          <span className="hidden font-mono text-xs text-ink-soft sm:inline">use ← → keys or swipe →</span>
        </motion.div>

        <motion.dl variants={rise} className="mt-10 grid max-w-lg grid-cols-4 gap-3 text-center sm:text-left">
          {[
            [`${publicStats.githubRepos}`, 'GitHub repos'],
            [`${publicStats.certificationsAndBadges}`, 'Certs & badges'],
            [`${publicStats.virtualSimulations}`, 'Virtual simulations'],
            [`${publicStats.projectsFeatured}`, 'Featured projects'],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-ink/10 bg-white/70 px-2 py-3">
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-2xl font-black text-ink">{value}</dd>
              <dd className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-soft">{label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <motion.div variants={rise} className="relative mx-auto w-full max-w-sm lg:max-w-none">
        <div aria-hidden="true" className="absolute -inset-3 rounded-t-[10rem] rounded-b-[2rem] bg-goldpop/70 rotate-3" />
        <div aria-hidden="true" className="absolute -inset-3 rounded-t-[10rem] rounded-b-[2rem] border-2 border-ink -rotate-2 bg-coral/20" />
        <Image
          src={profile.profilePhoto}
          alt={`Profile photo of ${profile.name}`}
          width={640}
          height={760}
          priority
          className="relative aspect-[4/5] w-full rounded-t-[10rem] rounded-b-[2rem] border-2 border-ink object-cover object-top shadow-card"
        />
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-3 top-10 rounded-2xl border border-ink/10 bg-white px-4 py-3 shadow-card sm:-left-8"
        >
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-tealpop">Focus</p>
          <p className="text-sm font-bold text-ink">SOC · Forensics · Cloud IAM</p>
        </motion.div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-2 bottom-10 rounded-2xl border border-ink/10 bg-ink px-4 py-3 text-white shadow-card sm:-right-5"
        >
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-goldpop">Latest</p>
          <p className="text-sm font-bold">14 repos on GitHub ↗</p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function AboutSlide({ active }: { active: boolean }) {
  const facts = [
    { label: 'Degree', value: 'B.Tech CSE (Cyber Security)', sub: 'AKS University, Satna' },
    { label: 'Currently', value: 'Building SOC & forensics projects', sub: 'Labs, writeups & simulations' },
    { label: 'Community', value: 'Internshala Student Partner', sub: 'Campus ambassador role (LinkedIn)' },
    { label: 'Looking for', value: 'Security Analyst / SOC Analyst', sub: 'Entry-level opportunities' },
  ];
  return (
    <motion.div variants={stagger} initial="hidden" animate={active ? 'show' : 'hidden'} className="mx-auto w-full max-w-5xl">
      <Eyebrow no="02" accent="bg-tealpop">About · Career snapshot</Eyebrow>
      <SlideTitle>
        Student by day,
        <br />
        <span className="italic text-tealpop">defender</span> in the making.
      </SlideTitle>
      <motion.p variants={rise} className="mt-5 max-w-2xl text-base leading-8 text-ink-soft sm:text-lg">
        I&apos;m a {resume.education.degree} student at {resume.education.institution}. My work sits at the
        intersection of network security, incident response and AI-enabled defence — documented honestly as
        learning, training and project work.
      </motion.p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {facts.map((fact, i) => (
          <motion.div
            key={fact.label}
            variants={rise}
            whileHover={{ y: -4, rotate: i % 2 ? 0.4 : -0.4 }}
            className="rounded-3xl border border-ink/10 bg-white/85 p-5 shadow-card"
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-coral">{fact.label}</p>
            <p className="mt-2 text-lg font-bold leading-snug text-ink">{fact.value}</p>
            <p className="mt-1 text-sm text-ink-soft">{fact.sub}</p>
          </motion.div>
        ))}
      </div>
      <motion.div variants={rise} className="mt-6 flex flex-wrap gap-2">
        {resume.education.focusAreas.map((area, i) => (
          <Chip key={area} tone={i % 3 === 0 ? 'bg-coral/10 border-coral/30 text-ink' : i % 3 === 1 ? 'bg-tealpop/10 border-tealpop/30 text-ink' : 'bg-goldpop/15 border-goldpop/40 text-ink'}>
            {area}
          </Chip>
        ))}
      </motion.div>
    </motion.div>
  );
}

export function UpdatesSlide({ active }: { active: boolean }) {
  return (
    <motion.div variants={stagger} initial="hidden" animate={active ? 'show' : 'hidden'} className="mx-auto w-full max-w-5xl">
      <Eyebrow no="03" accent="bg-goldpop">Latest updates · From my public profiles</Eyebrow>
      <SlideTitle>
        Fresh from <span className="italic text-coral">GitHub</span> &amp; LinkedIn.
      </SlideTitle>
      <div className="relative mt-10 space-y-4 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-ink/15 sm:before:left-1/2">
        {latestUpdates.map((update, i) => (
          <motion.a
            key={update.title}
            variants={rise}
            href={update.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`focus-ring group relative block rounded-3xl border border-ink/10 bg-white/85 p-5 shadow-card transition hover:-translate-y-0.5 hover:border-ink/30 sm:w-[calc(50%-1.75rem)] ${i % 2 ? 'sm:ml-auto' : ''}`}
          >
            <span aria-hidden="true" className={`absolute top-7 h-3.5 w-3.5 rounded-full border-2 border-white shadow ${i % 2 ? 'bg-tealpop sm:-left-[2.35rem]' : 'bg-coral sm:-right-[2.35rem]'}`} />
            <p className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest">
              <span className="text-coral">{update.dateLabel}</span>
              <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] text-white">{update.source}</span>
            </p>
            <h3 className="mt-2 text-lg font-bold leading-snug text-ink group-hover:text-coral">{update.title} <span aria-hidden="true">↗</span></h3>
            <p className="mt-1.5 text-sm leading-6 text-ink-soft">{update.detail}</p>
          </motion.a>
        ))}
      </div>
      <motion.p variants={rise} className="mt-6 text-sm text-ink-soft">
        Live profiles:{' '}
        <a className="font-bold text-tealpop underline decoration-2 underline-offset-4 hover:text-coral" href={profile.github} target="_blank" rel="noreferrer">github.com/maharshkewat-india</a>
        {' · '}
        <a className="font-bold text-tealpop underline decoration-2 underline-offset-4 hover:text-coral" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn — Maharsh Kewat</a>
      </motion.p>
    </motion.div>
  );
}
