import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ScreenshotFigure from '@/components/portfolio/ScreenshotFigure';
import ExternalLink from '@/components/site/ExternalLink';
import { projects, research } from '@/lib/portfolio';
import { siteOrigin } from '@/lib/site';

type ProjectPageProps = { params: Promise<{ slug: string }> };

function getProject(slug: string) {
  return projects.find(project => project.slug === slug);
}

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: 'article',
      title: `${project.name} · Project case study`,
      description: project.description,
      url: `/work/${project.slug}`,
      images: [{ url: project.image.src, width: project.image.width, height: project.image.height, alt: project.image.alt }],
    },
    twitter: { card: 'summary_large_image', images: [project.image.src] },
  };
}

function ProjectLinks({ project }: { project: (typeof projects)[number] }) {
  return (
    <nav className="case-links" aria-label={`${project.name} project links`}>
      <ExternalLink className="outline-button solid" href={project.live}>Live project</ExternalLink>
      {project.demo && <ExternalLink className="outline-button" href={project.demo}>Video demo</ExternalLink>}
      <ExternalLink className="outline-button" href={project.code}>GitHub</ExternalLink>
      <ExternalLink className="outline-button" href={project.docs}>Documentation</ExternalLink>
      {project.androidRelease && <ExternalLink className="outline-button" href={project.androidRelease}>Android beta release</ExternalLink>}
      {project.wearRelease && <ExternalLink className="outline-button" href={project.wearRelease}>Wear OS beta release</ExternalLink>}
    </nav>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.description,
    url: `${siteOrigin}/work/${project.slug}`,
    contributor: { '@type': 'Person', name: 'Mohd Harish', url: siteOrigin },
    codeRepository: project.code,
  };

  return (
    <div className="wrap portfolio case-study">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <p className="case-back"><Link href="/#work">← Selected work</Link></p>
      <header className="case-header">
        <p className="eyebrow">Project case study</p>
        <h1>{project.name}</h1>
        <p className="case-lede">{project.description}</p>
        <ProjectLinks project={project} />
      </header>

      <ScreenshotFigure screenshot={project.image} cover />

      <section className="case-section" id="overview">
        <h2>Overview</h2>
        <p className="case-prose">{project.overview}</p>
      </section>

      <section className="case-section case-two-column" id="problem-solution">
        <article><h2>Problem</h2><p>{project.problem}</p></article>
        <article><h2>Proposed solution</h2><p>{project.solution}</p></article>
      </section>

      <section className="case-section" id="architecture">
        <div className="section-heading-row">
          <h2>System architecture</h2>
          <a className="text-link" href={project.architectureSource}>Editable Mermaid source</a>
        </div>
        <figure className="architecture-figure">
          <Image src={project.architectureDiagram} alt={`${project.name} system architecture diagram`} width={1200} height={560} sizes="(max-width: 760px) 100vw, 1100px" />
          <figcaption>Architecture reflects documented components and boundaries; it does not imply unimplemented automation.</figcaption>
        </figure>
        <div className="architecture-list">
          {project.architecture.map(component => <article key={component.name}>
            <h3>{component.name}</h3><p>{component.detail}</p>
          </article>)}
        </div>
      </section>

      <section className="case-section" id="features">
        <h2>Main features</h2>
        <ul className="case-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
      </section>

      <section className="case-section" id="contributions">
        <h2>{project.role}</h2>
        <p className="case-prose">{project.engineeringWork}</p>
        <p className="case-prose project-credits">{project.credits}</p>
      </section>

      <section className="case-section case-two-column" id="engineering-decisions">
        <article>
          <h2>Engineering decisions</h2>
          <ul className="case-list">{project.decisions.map(decision => <li key={decision}>{decision}</li>)}</ul>
        </article>
        <article>
          <h2>Testing &amp; benchmarks</h2>
          <ul className="case-list">{project.validation.map(item => <li key={item}>{item}</li>)}</ul>
        </article>
      </section>

      {project.slug === 'glycotwin' && <section className="case-section research-detail" id="research">
        <p className="eyebrow">Experimental research · not a paper</p>
        <h2>{research.title}</h2>
        <p>{research.description}</p>
        <p>{research.cohort}</p>
        <p>{research.target}</p>
        <div className="metric-grid">
          {research.metrics.map(metric => <article key={metric.label}><p>{metric.label}</p><strong>{metric.value}</strong></article>)}
        </div>
        <h3>Interpretation and limitations</h3>
        <p>{research.limitations}</p>
        <div className="actions">
          <ExternalLink className="text-link" href={research.report}>Final research decision</ExternalLink>
          <ExternalLink className="text-link" href={research.methods}>Experiment methods</ExternalLink>
        </div>
      </section>}

      <section className="case-section" id="screenshots">
        <h2>Product screenshots</h2>
        <div className="screenshot-grid">
          {project.screenshots.map(screenshot => <ScreenshotFigure screenshot={screenshot} key={screenshot.src} />)}
          {project.missingScreenshot && <div className="screenshot-placeholder">
            <span>{project.missingScreenshot}</span><strong>Screenshot unavailable</strong>
          </div>}
        </div>
      </section>

      <section className="case-section" id="limitations">
        <h2>Known limitations</h2>
        <ul className="case-list">{project.limitations.map(limitation => <li key={limitation}>{limitation}</li>)}</ul>
      </section>

      <footer className="case-footer">
        <h2>Explore the project</h2>
        <ProjectLinks project={project} />
      </footer>
    </div>
  );
}
