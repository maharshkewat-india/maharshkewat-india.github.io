// Latest public activity, sourced from GitHub (api.github.com/users/maharshkewat-india)
// and the certifications/badges already recorded in src/data/certifications.ts.
// Verified 12 Dec 2026. Dates below are the repos' last-push dates from the GitHub API.

export interface PublicUpdate {
  dateLabel: string;
  title: string;
  detail: string;
  source: 'GitHub' | 'LinkedIn' | 'Google Cloud' | 'Microsoft Learn';
  url: string;
}

export const publicStats = {
  githubRepos: 14,
  githubFollowers: 6,
  certificationsAndBadges: 17,
  virtualSimulations: 4,
  projectsFeatured: 7,
};

export const latestUpdates: PublicUpdate[] = [
  {
    dateLabel: 'Dec 2026',
    title: 'Cybersecurity Projects — updated',
    detail:
      'Curated collection of technical projects and hands-on experiments refreshed on GitHub this month.',
    source: 'GitHub',
    url: 'https://github.com/maharshkewat-india/cybersecurity-projects',
  },
  {
    dateLabel: 'Nov 2026',
    title: 'N-ONE surveillance platform — new push',
    detail:
      'AI surveillance & threat-tracking platform (Python, Streamlit, OpenCV, DeepFace) updated with multi-mode operation.',
    source: 'GitHub',
    url: 'https://github.com/maharshkewat-india/N-ONE',
  },
  {
    dateLabel: 'Sep 2026',
    title: 'Cybersecurity Labs & CyberTrace-Nexus',
    detail:
      'Hands-on lab writeups repo published, alongside CyberTrace-Nexus — AI-assisted incident reconstruction with chain-of-custody.',
    source: 'GitHub',
    url: 'https://github.com/maharshkewat-india/cybersecurity-labs',
  },
  {
    dateLabel: '2026',
    title: 'Trust and Security with Google Cloud — earned',
    detail:
      'New Google Cloud skill badge covering cloud security, IAM, data protection and security frameworks.',
    source: 'Google Cloud',
    url: 'https://www.skills.google/public_profiles/31ce1316-fd0f-41c3-9ba7-82ccd8f17237/badges/25273161',
  },
  {
    dateLabel: '2026',
    title: 'Active on LinkedIn — SOC & cloud security',
    detail:
      'Sharing progress in network security, incident response and cloud IAM while seeking entry-level Security Analyst / SOC Analyst roles.',
    source: 'LinkedIn',
    url: 'https://www.linkedin.com/in/maharsh-kewat01/',
  },
];
