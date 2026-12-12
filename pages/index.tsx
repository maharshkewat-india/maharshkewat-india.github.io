import Head from 'next/head';
import SlideDeck from '@/components/deck/SlideDeck';
import { profile } from '@/data/profile';
import { resume } from '@/data/resume';

export default function Home() {
  const siteUrl = resume.contact.portfolio;

  return (
    <>
      <Head>
        <title>{`${profile.name} | Cybersecurity Portfolio`}</title>
        <meta name="description" content={profile.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${profile.name} | Cybersecurity Portfolio`} />
        <meta property="og:description" content={profile.description} />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:site_name" content={`${profile.name} | Cybersecurity Portfolio`} />
        <meta property="og:image" content={`${siteUrl}${profile.profilePhoto}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${profile.name} | Cybersecurity Portfolio`} />
        <meta name="twitter:description" content={profile.description} />
        <meta name="twitter:image" content={`${siteUrl}${profile.profilePhoto}`} />
        <link rel="canonical" href={siteUrl} />
      </Head>
      <SlideDeck />
    </>
  );
}
