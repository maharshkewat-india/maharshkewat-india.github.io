import { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { ParsedUrlQuery } from 'querystring';

import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import SectionHeading from '@/components/SectionHeading';
import { projects, Project } from '@/data/projects';
import { profile } from '@/data/profile';
import { resume } from '@/data/resume';

interface IParams extends ParsedUrlQuery {
  slug: string;
}

interface ProjectPageProps {
  project: Project;
}

const ProjectPage: NextPage<ProjectPageProps> = ({ project }) => {
  if (!project) {
    return <div>Project not found.</div>;
  }

  return (
    <>
      <Head>
        <title>{`${project.title} | ${profile.name}`}</title>
        <meta name="description" content={project.description} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${project.title} | ${profile.name}`} />
        <meta property="og:description" content={project.description} />
        <meta property="og:url" content={`${resume.contact.portfolio}/projects/${project.slug}`} />
        <meta property="og:site_name" content={`${profile.name} | Cybersecurity Portfolio`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={`${project.title} | ${profile.name}`} />
        <meta name="twitter:description" content={project.description} />
        <link rel="canonical" href={`${resume.contact.portfolio}/projects/${project.slug}`} />
      </Head>
      <Navbar />
      <main className="bg-paper pt-24">
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link href="/?slide=projects" className="focus-ring mb-8 inline-block text-sm font-bold text-tealpop hover:text-coral">
              &larr; Back to All Projects
            </Link>

            <SectionHeading
              eyebrow={project.category}
              title={project.title}
              description={project.description}
              headingLevel="h1"
            />

            <div className="mt-12 rounded-3xl border border-ink/10 bg-white/90 p-6 shadow-card sm:p-8">
              <h3 className="font-mono text-sm font-bold uppercase tracking-[0.1em] text-tealpop">
                Key Features & Highlights
              </h3>
              <ul className="mt-5 list-disc space-y-3 pl-5 text-ink-soft marker:text-coral">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-3xl border border-ink/10 bg-white/90 p-6 shadow-card sm:p-8">
              <h3 className="font-mono text-sm font-bold uppercase tracking-[0.1em] text-tealpop">
                Technologies Used
              </h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-ink/15 bg-paper px-3 py-1.5 text-sm font-semibold text-ink">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-12 flex justify-center">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="focus-ring rounded-full bg-ink px-6 py-3 text-base font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-coral">
                View on GitHub ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = projects.map((project) => ({
    params: { slug: project.slug },
  }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<ProjectPageProps, IParams> = async (context) => {
  const { slug } = context.params!;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { notFound: true };
  return { props: { project } };
};

export default ProjectPage;