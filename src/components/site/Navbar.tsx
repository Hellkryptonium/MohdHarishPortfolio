'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { resumeUrl } from '@/lib/site';

const links = [
  { href: '/#work', label: 'Work' },
  { href: '/#research', label: 'Research' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#open-source', label: 'Open source' },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const menu = useRef<HTMLDetailsElement>(null);

  return (
    <header className="site-header">
      <nav className="wrap top-nav" aria-label="Primary">
        <Link className="wordmark" href="/#home" aria-label="Mohd Harish home"><span aria-hidden="true">MH.</span></Link>
        <div className="nav-links">
          {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </div>
        <a className="nav-resume" href={resumeUrl} target="_blank" rel="noreferrer" aria-label="Résumé (PDF, opens in a new tab)">Résumé</a>
        <details className="mobile-nav" ref={menu} onKeyDown={event => {
          if (event.key === 'Escape' && menu.current?.open) {
            menu.current.open = false;
            menu.current.querySelector('summary')?.focus();
          }
        }}>
          <summary>Menu</summary>
          <div>{links.map(link => (
            <Link key={link.href} href={link.href} onClick={() => {
              if (menu.current) menu.current.open = false;
            }}>{link.label}</Link>
          ))}</div>
        </details>
      </nav>
    </header>
  );
}
