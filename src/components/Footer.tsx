import Link from 'next/link';
import { profile } from '@/data/profile';
import { SocialLinks } from './SocialLinks';

const links = [
  { href: '/?slide=home', label: 'HOME' },
  { href: '/?slide=about', label: 'ABOUT' },
  { href: '/?slide=updates', label: "WHAT'S NEW" },
  { href: '/?slide=projects', label: 'PROJECTS' },
  { href: '/labs', label: 'LABS' },
  { href: '/?slide=skills', label: 'SKILLS' },
  { href: '/?slide=experience', label: 'EXPERIENCE' },
  { href: '/?slide=contact', label: 'CONTACT' },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr] lg:px-8">
        <div>
          <p className="font-display text-base font-black tracking-tight text-ink">{profile.name.toUpperCase()}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-ink-soft">
            Cybersecurity Student &amp; SOC Analyst Candidate.<br />
            Passionate about Network Security, Incident Response, IAM, and Cloud Security.
          </p>
          <div className="mt-5"><SocialLinks /></div>
        </div>
        <nav className="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-4 md:grid-cols-2" aria-label="Footer navigation">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="focus-ring text-xs font-bold tracking-[0.12em] text-ink-soft transition hover:text-coral">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-ink/10 px-4 py-5 text-center text-xs text-ink-soft">
        © {new Date().getFullYear()} Maharsh Kewat. Built as a learning portfolio.
      </div>
    </footer>
  );
}
