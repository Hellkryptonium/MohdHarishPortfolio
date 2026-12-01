import Image from 'next/image';
import ProjectCard from '@/components/portfolio/ProjectCard';
import { activities, commits, contributions, credentials, experience, leetCode, moreWork, projects, skillGroups } from '@/lib/portfolio';
import { contactEmail, githubUrl, linkedinUrl, resumeUrl } from '@/lib/site';

function SectionTitle({ title }: { title: string }) {
  return <h2 className="section-title"><span><span aria-hidden="true">#</span>{title}</span></h2>;
}

export default function HomePage() {
  return (
    <div className="wrap portfolio">
      <section id="home" className="hero">
        <div className="hero-copy">
          <h1>Mohd Harish builds <em>AI infrastructure</em> and <em>security tools</em>.</h1>
          <p>I’m a computer science student in Greater Noida. I work on distributed inference, suspicious email analysis, and applied machine learning.</p>
          <div className="actions">
            <a className="outline-button" href="#work">Explore projects</a>
            <a className="outline-button neutral" href={resumeUrl} target="_blank" rel="noreferrer">Open résumé<span className="sr-only"> (PDF, opens in a new tab)</span></a>
          </div>
        </div>
        <figure className="hero-portrait">
          <div className="portrait-stage">
            <Image className="hero-mark" src="/assets/figma/outline.svg" alt="" width={156} height={156} />
            <div className="portrait-crop">
              <Image src="/assets/images/placeholders/profile-placeholder.png" alt="A person looking across the water at sunset" fill sizes="(max-width: 740px) 85vw, 420px" priority />
            </div>
            <span className="dots hero-dots" aria-hidden="true" />
          </div>
          <figcaption><span aria-hidden="true" />Currently building <strong>Horizon AI Runtime</strong></figcaption>
        </figure>
      </section>

      <blockquote className="highlight">
        <Image src="/assets/figma/quote.svg" alt="" width={42} height={29} />
        <p>I build AI infrastructure, email security tools, and apps for problems I run into.</p>
        <Image src="/assets/figma/quote.svg" alt="" width={42} height={29} />
      </blockquote>

      <section id="work" className="portfolio-section">
        <SectionTitle title="projects" />
        <div className="project-grid">
          {projects.map(project => <ProjectCard key={project.name} project={project} />)}
        </div>
        <details className="more-work">
          <summary>More builds</summary>
          <ul>
            {moreWork.map(project => (
              <li key={project.name}>
                <strong>{project.href ? <a href={project.href}>{project.name}</a> : project.name}</strong>
                <span>{project.description}</span>
              </li>
            ))}
          </ul>
        </details>
      </section>

      <section id="skills" className="portfolio-section">
        <SectionTitle title="skills" />
        <div className="skills-layout">
          <div className="skill-decoration" aria-hidden="true">
            <span className="dots" /><span className="outline-square" />
            <Image src="/assets/figma/skills-mark.svg" alt="" width={114} height={114} />
            <span className="dots" /><span className="outline-square" />
          </div>
          <div className="skill-grid">
            {Object.entries(skillGroups).map(([name, skills]) => (
              <article className="skill-box" key={name}><h3>{name}</h3><p>{skills.join(' · ')}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="profiles" className="portfolio-section">
        <SectionTitle title="practice" />
        <div className="practice-grid">
          <article className="detail-panel">
            <h3>Competitive programming</h3>
            <div className="panel-copy">
              <a href={leetCode.url}>LeetCode @hell_233</a>
              <dl className="practice-stats">
                <div><dt>Problems solved</dt><dd>{leetCode.solved}</dd></div>
                <div><dt>Contest rating</dt><dd>{leetCode.rating.toLocaleString('en-IN')}</dd></div>
                <div><dt>Contests</dt><dd>{leetCode.contests}</dd></div>
              </dl>
              <p className="period">Snapshot · <time dateTime={leetCode.checkedOn}>1 Dec 2026</time></p>
              <a href={githubUrl + '/CodeForces'}>Codeforces solutions on GitHub</a>
            </div>
          </article>
          <article className="detail-panel">
            <h3>Recent GitHub commits</h3>
            <ul className="record-list">
              {commits.map(commit => (
                <li key={commit.href}>
                  <p className="period"><time dateTime={commit.date}>{commit.date}</time> · {commit.project}</p>
                  <a href={commit.href}>{commit.title}</a>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section id="about" className="portfolio-section">
        <SectionTitle title="about-me" />
        <div className="about-grid">
          <div className="about-copy">
            <p>I’m Harish, a B.Tech CSE student at Galgotias University, expecting to graduate in 2028. I like working on the parts of an app you don’t see at first, like how it chooses a machine to run on or why it flags an email.</p>
            <p>I also contribute to open source, including tools for scientific software and code examples for students.</p>
            <div className="profile-links">
              {contributions.map(contribution => <a key={contribution.name} href={contribution.href}>{contribution.name}</a>)}
            </div>
          </div>
          <aside id="experience" className="experience">
            <h3>Experience</h3>
            {experience.map(item => <div className="experience-item" key={item.role}>
              <p className="period">{item.period}</p><h4>{item.role}</h4><p>{item.organization}</p>
              {item.detail && <p>{item.detail}</p>}
            </div>)}
          </aside>
        </div>
      </section>

      <section id="activity" className="portfolio-section">
        <SectionTitle title="activity" />
        <div className="practice-grid">
          <article className="detail-panel">
            <h3>Volunteering and awards</h3>
            <ul className="record-list">
              {activities.map(item => (
                <li key={item.title}>
                  <p className="period">{item.label}</p>
                  <h4>{item.href ? <a href={item.href}>{item.title}</a> : item.title}</h4>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
          </article>
          <article className="detail-panel" id="credentials">
            <h3>Selected certificates</h3>
            <ul className="record-list">
              {credentials.map(item => (
                <li key={item.name}>
                  <h4>{item.href ? <a href={item.href}>{item.name}</a> : item.name}</h4>
                  <p>{item.issuer} · {item.date}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section id="contact" className="portfolio-section contact">
        <SectionTitle title="contacts" />
        <div className="contact-row">
          <p>Get in touch about a project, research collaboration, or engineering internship.</p>
          <div className="contact-box">
            <h3>Message me</h3>
            <a href={`mailto:${contactEmail}`}><Image src="/assets/figma/email.svg" alt="" width={32} height={32} /> Email</a>
            <a href={githubUrl}><Image src="/assets/figma/github.svg" alt="" width={32} height={32} /> GitHub</a>
            <a className="contact-text-link" href={linkedinUrl}>LinkedIn</a>
          </div>
        </div>
      </section>
    </div>
  );
}
