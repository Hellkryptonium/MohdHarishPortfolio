import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import { projectImages } from '@/lib/project-images';
import { siteOrigin } from '@/lib/site';
import '../styles/globals.css';

const firaCode = localFont({ src: './fonts/fira-code.ttf', weight: '300 700', display: 'swap', variable: '--font-code' });
const spaceGrotesk = localFont({ src: './fonts/space-grotesk.ttf', weight: '300 700', display: 'swap', variable: '--font-display' });
const description = 'Mohd Harish is a computer science student focused on software engineering, backend infrastructure, and applied machine learning systems.';
const socialImage = projectImages.horizon.image;

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: 'Mohd Harish | Software Engineering Portfolio', template: '%s | Mohd Harish' },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Mohd Harish',
    title: 'Mohd Harish | Software Engineering Portfolio',
    description,
    url: '/',
    images: [{ url: socialImage.src, width: socialImage.width, height: socialImage.height, alt: socialImage.alt }],
  },
  twitter: { card: 'summary_large_image', title: 'Mohd Harish | Software Engineering Portfolio', description, images: [socialImage.src] },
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
