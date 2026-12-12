import { motion } from 'framer-motion';
import Link from 'next/link';
import { profile } from '@/data/profile';
import { resume } from '@/data/resume';
import { learningRecords } from '@/data/certifications';
import { cybersecurityLabs } from '@/data/labs';
import { Chip, Eyebrow, SlideTitle, stagger, rise } from './shared';

export function ExperienceSlide({ active }: { active: boolean }) {
  const certs = learningRecords.slice(0, 6);
  return (
    <motion.div variants={stagger} initial="hidden" animate={active ? 'show' : 'hidden'} className="mx-auto w-full max-w-6xl">
      <Eyebrow no="07" accent="bg-ink">Experience · Certifications · Labs</Eyebrow>
      <SlideTitle>
        Proof of <span className="italic text-ink">work</span>.
      </SlideTitle>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.h3 variants={rise} className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-tealpop">Virtual experience (Forage)</motion.h3>
          <div className="mt-4 space-y-3">
            {resume.experience.map((exp, i) => (
              <motion.div key={exp.company} variants={rise} whileHover={{ x: 6 }} className="flex gap-4 rounded-3xl border border-ink/10 bg-white/90 p-5 shadow-card">
                <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-base font-black text-white ${i % 3 === 0 ? 'bg-coral' : i % 3 === 1 ? 'bg-tealpop' : 'bg-goldpop text-ink'}`}>
                  {exp.company.slice(0, 1)}
                </span>
                <div className="min-w-0">
                  <p className="font-bold leading-snug text-ink">{exp.title}</p>
                  <p className="text-sm text-ink-soft">{exp.company} · {exp.type}</p>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-ink-soft">{exp.bullets[0]}</p>
                  {exp.certificateUrl && (
                    <a href={exp.certificateUrl} target="_blank" rel="noopener noreferrer" className="focus-ring mt-2 inline-block text-xs font-bold text-coral hover:text-ink">
                      View certificate ↗
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <motion.div variants={rise} className="rounded-3xl border border-ink/10 bg-ink p-6 text-white shadow-card">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-goldpop">Certifications &amp; badges</h3>
            <ul className="mt-4 space-y-2.5">
              {certs.map((cert) => (
                <li key={cert.title} className="flex items-start gap-2 text-sm leading-6">
                  <span aria-hidden="true" className="mt-1 text-goldpop">◆</span>
                  {cert.url ? (
                    <a href={cert.url} target="_blank" rel="noopener noreferrer" className="hover:text-goldpop focus-ring rounded">{cert.title} <span className="text-white/50">· {cert.provider}</span></a>
                  ) : (
                    <span>{cert.title} <span className="text-white/50">· {cert.provider}</span></span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-white/60">+ {learningRecords.length - certs.length} more — Microsoft, Google Cloud, IBM &amp; Skill India badges.</p>
          </motion.div>
          <motion.div variants={rise} className="rounded-3xl border border-ink/10 bg-white/90 p-6 shadow-card">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-coral">Cybersecurity labs</h3>
            <ul className="mt-3 space-y-2">
              {cybersecurityLabs.map((lab) => (
                <li key={lab.slug}>
                  <Link href={`/labs#${lab.slug}`} className="focus-ring group flex items-center justify-between rounded-xl bg-paper px-3 py-2.5 text-sm font-semibold text-ink hover:text-coral">
                    {lab.title}
                    <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export function ContactSlide({ active, goTo }: { active: boolean; goTo: (i: number) => void }) {
  return (
    <motion.div variants={stagger} initial="hidden" animate={active ? 'show' : 'hidden'} className="mx-auto w-full max-w-4xl text-center">
      <Eyebrow no="08" accent="bg-coral">Contact · Let&apos;s build secure things</Eyebrow>
      <SlideTitle className="mt-6">
        Let&apos;s talk <span className="italic text-coral">security</span>.
      </SlideTitle>
      <motion.p variants={rise} className="mx-auto mt-5 max-w-xl text-base leading-8 text-ink-soft sm:text-lg">
        I&apos;m looking for entry-level SOC Analyst / Security Analyst opportunities and collaborations.
        Drop a message — I usually reply fast.
      </motion.p>

      <motion.div variants={rise} className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-ink"
        >
          ✉ {profile.email}
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-tealpop"
        >
          LinkedIn ↗
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex items-center gap-2 rounded-full border-2 border-ink/15 bg-white/80 px-7 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:border-ink"
        >
          GitHub ↗
        </a>
        <a
          href={resume.pdfUrl}
          download={resume.pdfFileName}
          className="focus-ring inline-flex items-center gap-2 rounded-full border-2 border-dashed border-tealpop/50 bg-tealpop/10 px-7 py-3.5 text-sm font-bold text-tealpop transition hover:-translate-y-0.5 hover:border-tealpop"
        >
          ↓ Download résumé
        </a>
      </motion.div>

      <motion.div variants={rise} className="mt-10 flex flex-wrap items-center justify-center gap-2">
        <Chip>{resume.education.degree}</Chip>
        <Chip tone="bg-coral/10 border-coral/30 text-ink">{resume.education.institution}, {resume.education.location}</Chip>
        <Chip tone="bg-goldpop/15 border-goldpop/40 text-ink">Satna · India</Chip>
      </motion.div>

      <motion.div variants={rise} className="mt-10 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => goTo(0)}
          className="focus-ring group inline-flex items-center gap-2 text-sm font-bold text-ink-soft transition hover:text-coral"
        >
          <span aria-hidden="true" className="transition group-hover:-translate-y-0.5">↑</span> Back to start
        </button>
        <p className="text-xs text-ink-soft">© {new Date().getFullYear()} {profile.name} · Built with Next.js, Tailwind &amp; Framer Motion · <a className="font-semibold text-tealpop hover:text-coral" href={profile.instagram} target="_blank" rel="noreferrer">Instagram</a> · <a className="font-semibold text-tealpop hover:text-coral" href={profile.twitter} target="_blank" rel="noreferrer">X</a> · <a className="font-semibold text-tealpop hover:text-coral" href={`https://wa.me/91${profile.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></p>
      </motion.div>
    </motion.div>
  );
}
