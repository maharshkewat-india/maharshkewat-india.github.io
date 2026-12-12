import Head from 'next/head';

import Footer from '@/components/Footer';
import LabCaseStudy from '@/components/LabCaseStudy';
import Navbar from '@/components/Navbar';
import SectionHeading from '@/components/SectionHeading';
import { cybersecurityLabs } from '@/data/labs';
import { profile } from '@/data/profile';
import { resume } from '@/data/resume';

export default function LabsPage() {
  return (
    <>
      <Head>
        <title>{`Cybersecurity Labs | ${profile.name}`}</title>
        <meta name="description" content="Cybersecurity lab investigations by Maharsh Kewat." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`Cybersecurity Labs | ${profile.name}`} />
        <meta property="og:description" content="Cybersecurity lab investigations by Maharsh Kewat." />
        <meta property="og:url" content={`${resume.contact.portfolio}/labs`} />
        <meta property="og:site_name" content={`${profile.name} | Cybersecurity Portfolio`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={`Cybersecurity Labs | ${profile.name}`} />
        <meta name="twitter:description" content="Cybersecurity lab investigations by Maharsh Kewat." />
        <link rel="canonical" href={`${resume.contact.portfolio}/labs`} />
      </Head>
      <Navbar />
      <main className="bg-paper pt-16">
        <section className="relative overflow-x-clip section-py" aria-labelledby="labs-title">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Cybersecurity labs"
              title="Investigation notes and case studies."
              description="A growing record of practical SOC and incident investigation work."
              headingLevel="h1"
            />

            <nav className="mt-10 grid gap-4 sm:grid-cols-3" aria-label="Cybersecurity lab case studies">
              {cybersecurityLabs.map((lab) => (
                <a key={lab.slug} href={`#${lab.slug}`} className="focus-ring group relative overflow-hidden rounded-3xl border border-ink/10 bg-white/90 p-5 shadow-card transition hover:-translate-y-0.5 hover:border-ink/30">
                  <span className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] text-coral">{lab.category}</span>
                  <span className="mt-3 block text-lg font-bold leading-6 text-ink transition group-hover:text-coral">{lab.title}</span>
                  <span className="mt-4 inline-flex items-center text-xs font-bold text-tealpop">Open case study <span className="ml-1.5 transition group-hover:translate-x-1" aria-hidden="true">→</span></span>
                </a>
              ))}
            </nav>

            <div className="mt-16 space-y-12">
              {cybersecurityLabs.map((lab) => <LabCaseStudy key={lab.slug} lab={lab} />)}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
