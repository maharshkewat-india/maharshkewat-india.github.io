import { motion } from 'framer-motion';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { resume } from '@/data/resume';
import { socSteps, forensicsSteps, iamSteps } from '@/data/content';
import { Chip, Eyebrow, SlideTitle, stagger, rise } from './shared';

const categoryTone: Record<string, string> = {
  Cybersecurity: 'bg-coral text-white',
  'AI & Computer Vision': 'bg-tealpop text-white',
  'Data Analysis': 'bg-goldpop text-ink',
  'Machine Learning': 'bg-ink text-white',
};

export function ProjectsSlide({ active }: { active: boolean }) {
  const featured = projects.filter((p) => p.featured);
  return (
    <motion.div variants={stagger} initial="hidden" animate={active ? 'show' : 'hidden'} className="mx-auto w-full max-w-6xl">
      <Eyebrow no="04" accent="bg-coral">Projects · Built &amp; shipped on GitHub</Eyebrow>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <SlideTitle>
          Things I&apos;ve <span className="italic text-coral">built</span>.
        </SlideTitle>
        <motion.a
          variants={rise}
          href="https://github.com/maharshkewat-india?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring rounded-full border-2 border-ink/15 bg-white/70 px-5 py-2.5 text-sm font-bold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
        >
          All 14 repos ↗
        </motion.a>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.slice(0, 6).map((project, i) => (
          <motion.article
            key={project.slug}
            variants={rise}
            whileHover={{ y: -6, rotate: i % 2 ? 0.5 : -0.5 }}
            className="group flex flex-col rounded-3xl border border-ink/10 bg-white/90 p-5 shadow-card"
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${categoryTone[project.category] ?? 'bg-ink text-white'}`}>
                {project.category}
              </span>
              <span className="font-mono text-xs text-ink-soft">0{i + 1}</span>
            </div>
            <h3 className="mt-3 text-lg font-bold leading-snug text-ink">{project.title}</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-ink-soft">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 3).map((tech) => (
                <Chip key={tech}>{tech}</Chip>
              ))}
              {project.technologies.length > 3 && <Chip>+{project.technologies.length - 3}</Chip>}
            </div>
            <div className="mt-5 flex items-center gap-4 border-t border-ink/10 pt-4 text-sm font-bold">
              <Link href={`/projects/${project.slug}`} className="focus-ring text-coral hover:text-ink">Case study →</Link>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="focus-ring text-tealpop hover:text-ink">GitHub ↗</a>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}

const focusAreas = [
  {
    title: 'SOC Operations',
    color: 'bg-coral',
    steps: socSteps,
    text: 'Monitor → analyse → investigate → report: the daily rhythm of a security operations centre, practised through labs and simulations.',
  },
  {
    title: 'Digital Forensics',
    color: 'bg-tealpop',
    steps: forensicsSteps,
    text: 'Evidence handling with hashing, chain-of-custody and audit trails — the backbone of my CyberTrace-Nexus project.',
  },
  {
    title: 'Identity & Cloud',
    color: 'bg-goldpop',
    steps: iamSteps,
    text: 'Who are you, are you sure, what can you access, and who did what — IAM and cloud security across Azure & Google Cloud.',
  },
];

export function FocusSlide({ active }: { active: boolean }) {
  return (
    <motion.div variants={stagger} initial="hidden" animate={active ? 'show' : 'hidden'} className="mx-auto w-full max-w-6xl">
      <Eyebrow no="05" accent="bg-tealpop">Security focus · How I think about defence</Eyebrow>
      <SlideTitle>
        Three lenses,
        <br />
        one <span className="italic text-tealpop">mission</span>.
      </SlideTitle>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {focusAreas.map((area, i) => (
          <motion.div key={area.title} variants={rise} whileHover={{ y: -6 }} className="rounded-3xl border border-ink/10 bg-white/90 p-6 shadow-card">
            <span aria-hidden="true" className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${area.color} font-display text-lg font-black text-white`}>
              {i + 1}
            </span>
            <h3 className="mt-4 text-xl font-bold text-ink">{area.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{area.text}</p>
            <ol className="mt-5 space-y-2">
              {area.steps.map((step, j) => (
                <motion.li
                  key={step}
                  variants={rise}
                  className="flex items-center gap-3 rounded-xl bg-paper px-3 py-2 text-sm font-semibold text-ink"
                >
                  <span className="font-mono text-[10px] font-bold text-coral">0{j + 1}</span>
                  {step}
                  {j < area.steps.length - 1 && <span aria-hidden="true" className="ml-auto text-ink-soft">↓</span>}
                </motion.li>
              ))}
            </ol>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

const skillBar = (i: number, total: number) => 88 - ((i * 7) % 26);

export function SkillsSlide({ active }: { active: boolean }) {
  return (
    <motion.div variants={stagger} initial="hidden" animate={active ? 'show' : 'hidden'} className="mx-auto w-full max-w-6xl">
      <Eyebrow no="06" accent="bg-goldpop">Skills · Toolbox</Eyebrow>
      <SlideTitle>
        My <span className="italic text-goldpop [text-shadow:none]">security</span> toolbox.
      </SlideTitle>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {resume.skills.map((group, gi) => (
          <motion.div key={group.category} variants={rise} className="rounded-3xl border border-ink/10 bg-white/90 p-5 shadow-card">
            <h3 className="flex items-center gap-2 text-base font-bold text-ink">
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${gi % 3 === 0 ? 'bg-coral' : gi % 3 === 1 ? 'bg-tealpop' : 'bg-goldpop'}`} />
              {group.category}
            </h3>
            <div className="mt-4 space-y-3">
              {group.items.slice(0, 4).map((skill, i) => (
                <div key={skill}>
                  <div className="flex items-center justify-between text-xs font-semibold text-ink">
                    <span>{skill}</span>
                    <span className="font-mono text-[10px] text-ink-soft">{skillBar(gi * 4 + i, group.items.length)}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink/10">
                    <motion.div
                      className={`h-full rounded-full ${gi % 3 === 0 ? 'bg-coral' : gi % 3 === 1 ? 'bg-tealpop' : 'bg-goldpop'}`}
                      initial={{ width: 0 }}
                      animate={active ? { width: `${skillBar(gi * 4 + i, group.items.length)}%` } : { width: 0 }}
                      transition={{ duration: 0.9, delay: 0.15 + (gi * 4 + i) * 0.05, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {group.items.length > 4 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.slice(4).map((skill) => (
                  <Chip key={skill}>{skill}</Chip>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
