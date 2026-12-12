import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const githubUsername = 'maharshkewat-india';
const githubApi = 'https://api.github.com';
const updatesFile = fileURLToPath(new URL('../src/data/updates.ts', import.meta.url));
const maximumUpdates = 5;

async function getJson(url) {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'maharshkewat-india-portfolio-sync',
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub request failed (${response.status}) for ${url}`);
  }

  return response.json();
}

function escapeTemplateText(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r?\n/g, ' ')
    .trim();
}

function monthLabel(date) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(date);
}

function makeUpdate(repository) {
  const updatedAt = new Date(repository.pushed_at || repository.updated_at);
  const description = repository.description
    ? escapeTemplateText(repository.description)
    : 'Public repository updated on GitHub.';

  return `  {
    dateLabel: '${monthLabel(updatedAt)}',
    title: '${escapeTemplateText(repository.name)} — updated',
    detail: '${description}',
    source: 'GitHub',
    url: '${repository.html_url}',
  }`;
}

function createUpdatesFile(profile, repositories) {
  const updates = repositories.map(makeUpdate).join(',\n');
  const publicRepos = Number.isInteger(profile.public_repos) ? profile.public_repos : 0;
  const followers = Number.isInteger(profile.followers) ? profile.followers : 0;

  return `// This file is generated from the public GitHub API by scripts/sync-public-profile.mjs.
// It is refreshed automatically at the end of each month. Do not add manual GitHub updates here.

export interface PublicUpdate {
  dateLabel: string;
  title: string;
  detail: string;
  source: 'GitHub';
  url: string;
}

export const publicStats = {
  githubRepos: ${publicRepos},
  githubFollowers: ${followers},
  certificationsAndBadges: 17,
  virtualSimulations: 4,
  projectsFeatured: 7,
};

export const latestUpdates: PublicUpdate[] = [
${updates}
];
`;
}

async function main() {
  const [profile, repositories] = await Promise.all([
    getJson(`${githubApi}/users/${githubUsername}`),
    getJson(`${githubApi}/users/${githubUsername}/repos?per_page=100&sort=pushed&direction=desc`),
  ]);

  const recentRepositories = repositories
    .filter((repository) => !repository.fork && !repository.archived)
    .sort((left, right) => new Date(right.pushed_at || right.updated_at).getTime() - new Date(left.pushed_at || left.updated_at).getTime())
    .slice(0, maximumUpdates);

  if (recentRepositories.length === 0) {
    throw new Error('No public non-archived GitHub repositories were returned; existing portfolio data was left unchanged.');
  }

  await writeFile(updatesFile, createUpdatesFile(profile, recentRepositories), 'utf8');
  console.log(`Synced ${recentRepositories.length} public GitHub repositories for @${githubUsername}.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
