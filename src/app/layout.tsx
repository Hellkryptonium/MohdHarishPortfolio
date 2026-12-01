import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { siteOrigin } from '@/lib/site';
import '../styles/globals.css';

const firaCode = localFont({ src: './fonts/fira-code.ttf', weight: '300 700', display: 'swap', variable: '--font-code' });
const spaceGrotesk = localFont({ src: './fonts/space-grotesk.ttf', weight: '300 700', display: 'swap', variable: '--font-display' });
const description = 'Mohd Harish is a computer science student in Greater Noida building AI infrastructure, email security tools, and applied machine learning projects.';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: 'Mohd Harish | Engineering Portfolio',
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', title: 'Mohd Harish | Engineering Portfolio', description, url: '/' },
  icons: { icon: '/assets/images/fav-icon.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${firaCode.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
