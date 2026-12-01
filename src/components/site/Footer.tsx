import Image from 'next/image';
import Link from 'next/link';
import { contactEmail, githubUrl, linkedinUrl } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          <Link href="/#home" className="wordmark"><Image src="/assets/figma/mark.svg" width={16} height={16} alt="" /> Mohd Harish</Link>
          <p>Computer science student · Greater Noida</p>
        </div>
        <nav aria-label="Social and contact links">
          <a href={githubUrl}>GitHub</a>
          <a href={linkedinUrl}>LinkedIn</a>
          <a href={`mailto:${contactEmail}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
