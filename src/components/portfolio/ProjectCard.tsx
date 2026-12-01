import Image from 'next/image';
import type { Project } from '@/lib/portfolio';

export default function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className={featured ? 'project-card featured-project' : 'project-card'}>
      <div className="project-image">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={960}
          height={598}
          sizes="(max-width: 740px) 88vw, 540px"
        />
      </div>
      <div className="project-copy">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <p className="project-stack">{project.technologies.join(' · ')}</p>
        <div className="actions">
          <a className="outline-button" href={project.live} aria-label={`Live site for ${project.name}`}>Live</a>
          <a className="outline-button neutral" href={project.code} aria-label={`Source code for ${project.name}`}>Code</a>
          {project.demo && <a className="outline-button neutral" href={project.demo} aria-label={`Demo for ${project.name}`}>Demo</a>}
        </div>
      </div>
    </article>
  );
}
