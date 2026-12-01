import Image from 'next/image';
import Link from 'next/link';
import { contactEmail, githubUrl, linkedinUrl } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          <Link href="/#home" className="footer-name">Mohd Harish</Link>
          <p>Computer science student · Greater Noida</p>
        </div>
        <nav aria-label="Social and contact links">
          <a href={githubUrl}>GitHub</a>
          <a href={linkedinUrl}><Image src="/assets/figma/linkedin.svg" alt="" width={24} height={24} /> LinkedIn</a>
          <a href={`mailto:${contactEmail}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
