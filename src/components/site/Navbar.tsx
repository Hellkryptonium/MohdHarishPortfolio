import Image from 'next/image';
import Link from 'next/link';
import { githubUrl, resumeUrl } from '@/lib/site';

const links = [
  { href: '/#home', label: 'home' },
  { href: '/#work', label: 'projects' },
  { href: '/#activity', label: 'activity' },
  { href: '/#about', label: 'about' },
  { href: '/#contact', label: 'contact' },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <aside className="social-rail" aria-label="GitHub profile">
        <a href={githubUrl} aria-label="GitHub"><Image src="/assets/figma/github.svg" alt="" width={32} height={32} /></a>
      </aside>
      <nav className="wrap top-nav" aria-label="Primary">
        <Link className="wordmark" href="/#home">
          <Image src="/assets/figma/mark.svg" width={16} height={16} alt="" /> Mohd Harish
        </Link>
        <div className="nav-links">
          {links.map(link => (
            <Link key={link.href} href={link.href}><span aria-hidden="true">#</span>{link.label}</Link>
          ))}
        </div>
        <a className="outline-button resume-nav" href={resumeUrl} target="_blank" rel="noreferrer" aria-label="Résumé (PDF, opens in a new tab)">Resume</a>
      </nav>
    </header>
  );
}
