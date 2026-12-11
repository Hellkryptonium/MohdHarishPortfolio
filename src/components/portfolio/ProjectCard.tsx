import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/portfolio';

export default function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className={featured ? 'project-card featured-project' : 'project-card'}>
      <div className="project-image">
        <Link href={`/work/${project.slug}`}>
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={960}
            height={598}
            sizes="(max-width: 740px) 88vw, 540px"
          />
        </Link>
      </div>
      <div className="project-copy">
        <h3><Link href={`/work/${project.slug}`}>{project.name}</Link></h3>
        <p>{project.description}</p>
        <p className="project-stack">{project.technologies.join(' · ')}</p>
        <div className="actions">
          <a className="outline-button solid" href={project.live}>Live project</a>
          {project.demo
            ? <a className="outline-button neutral" href={project.demo}>Video demo</a>
            : project.androidRelease && <a className="outline-button neutral" href={project.androidRelease}>App download</a>}
          <a className="outline-button neutral" href={project.code}>GitHub</a>
          <Link className="text-link case-study-link" href={`/work/${project.slug}`}>
            Read case study
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
