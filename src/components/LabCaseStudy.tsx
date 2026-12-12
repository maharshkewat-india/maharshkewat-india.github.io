import type { ReactNode } from 'react';

import type { CybersecurityLab } from '@/data/labs';

interface DetailCardProps {
  title: string;
  children: ReactNode;
  id: string;
}

function DetailCard({ title, children, id }: DetailCardProps) {
  const headingId = `${id}-${title.toLowerCase().replaceAll(' ', '-')}`;

  return (
    <section className="rounded-3xl border border-ink/10 bg-white/90 p-5 shadow-card sm:p-6" aria-labelledby={headingId}>
      <h3 id={headingId} className="font-mono text-sm font-bold uppercase tracking-[0.1em] text-tealpop">
        {title}
      </h3>
      <div className="mt-4 leading-7 text-ink-soft">{children}</div>
    </section>
  );
}

export default function LabCaseStudy({ lab }: { lab: CybersecurityLab }) {
  return (
    <article id={lab.slug} className="scroll-mt-24 border-t border-ink/10 pt-12 first:border-t-0 first:pt-0">
      <div className="flex flex-col gap-4 border-b border-ink/10 pb-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-coral">{lab.category}</p>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">{lab.title}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-ink-soft">{lab.description}</p>
        </div>
        {lab.eventId && <span className="shrink-0 self-start rounded-full border border-tealpop/30 bg-tealpop/10 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-tealpop">Event {lab.eventId}</span>}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <DetailCard id={lab.slug} title="Objective">{lab.objective}</DetailCard>
        <DetailCard id={lab.slug} title="Environment">{lab.environment}</DetailCard>
        <DetailCard id={lab.slug} title="Tools Used">
          <ul className="space-y-2">
            {lab.toolsUsed.map((tool) => <li key={tool} className="flex gap-2"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />{tool}</li>)}
          </ul>
        </DetailCard>
        <DetailCard id={lab.slug} title="MITRE ATT&CK Mapping">{lab.mitreAttack}</DetailCard>
      </div>

      <div className="mt-4 grid gap-4">
        <DetailCard id={lab.slug} title="Investigation Process">{lab.investigationProcess}</DetailCard>
        <DetailCard id={lab.slug} title="Findings">{lab.findings}</DetailCard>
        <DetailCard id={lab.slug} title="Recommendations">{lab.recommendations}</DetailCard>
        <DetailCard id={lab.slug} title="Conclusion">{lab.conclusion}</DetailCard>
        <DetailCard id={lab.slug} title="Evidence / Screenshots">
          <div className="flex min-h-40 items-center justify-center rounded-2xl border border-dashed border-tealpop/40 bg-tealpop/5 px-6 text-center text-sm leading-6 text-ink-soft">
            Real investigation screenshots can be added here when available. No evidence is published yet.
          </div>
        </DetailCard>
      </div>

      <div className="mt-8 flex">
        <a href={lab.github} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex items-center rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-coral">
          GitHub Case Study <span className="ml-2" aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}
