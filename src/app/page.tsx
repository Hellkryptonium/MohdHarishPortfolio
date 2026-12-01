import Image from 'next/image';
import ProjectCard from '@/components/portfolio/ProjectCard';
import { activities, codingProfiles, commits, contributions, credentials, experience, hackathons, leetCode, moreWork, projects, skillGroups } from '@/lib/portfolio';
import { contactEmail, githubUrl, linkedinUrl, resumeUrl } from '@/lib/site';

function SectionTitle({ title }: { title: string }) {
  return <h2 className="section-title">{title}</h2>;
}

export default function HomePage() {
  return (
    <>
      <section id="home" className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">CSE student · Greater Noida</p>
            <h1>Mohd <span>Harish<span className="name-period">.</span></span></h1>
            <p className="hero-intro">I build AI infrastructure, agentic tools, and apps I’d use myself.</p>
            <div className="actions">
              <a className="outline-button solid" href="#work">Selected work</a>
              <a className="outline-button" href={resumeUrl} target="_blank" rel="noreferrer">Résumé<span className="sr-only"> (PDF, opens in a new tab)</span></a>
            </div>
          </div>
          <div className="hero-geometry" aria-hidden="true"><span /><span /><span /></div>
        </div>
      </section>

      <div className="wrap portfolio">
        <section id="work" className="portfolio-section selected-work">
          <div className="section-heading-row">
            <SectionTitle title="Selected work" />
            <a className="text-link" href={githubUrl}>View GitHub</a>
          </div>
          <div className="project-grid">
            {projects.map(project => <ProjectCard key={project.name} project={project} featured={project.featured} />)}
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

        <section id="profiles" className="portfolio-section">
          <SectionTitle title="Practice" />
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
              </div>
              <ul className="record-list coding-profiles">
                {codingProfiles.map(profile => (
                  <li key={profile.href}><a href={profile.href}>{profile.name} @{profile.handle}</a></li>
                ))}
              </ul>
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
          <SectionTitle title="About me" />
          <div className="about-grid">
            <div className="about-copy">
              <p>I’m Harish, a B.Tech CSE student at Galgotias University, expecting to graduate in 2028. I like working on the parts of an app you don’t see at first, like how it chooses a machine to run on or why it flags an email.</p>
              <p>I also contribute to open source, including tools for scientific software and code examples for students.</p>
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

        <div className="portfolio-section practice-grid paired-sections">
          <section id="hackathons">
            <SectionTitle title="Hackathons" />
            <ul className="detail-panel record-list">
              {hackathons.map(item => (
                <li key={item.title}>
                  <p className="period">{item.label}</p>
                  <h3>{item.href ? <a href={item.href}>{item.title}</a> : item.title}</h3>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
          </section>
          <section id="open-source">
            <SectionTitle title="Open source" />
            <ul className="detail-panel record-list">
              {contributions.map(contribution => (
                <li key={contribution.href}>
                  <p className="period">{contribution.status}</p>
                  <h3><a href={contribution.href}>{contribution.name}</a></h3>
                  <p>{contribution.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section id="activity" className="portfolio-section">
          <SectionTitle title="Activity" />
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

        <section id="skills" className="portfolio-section">
          <SectionTitle title="Skills" />
          <div className="skill-grid">
            {Object.entries(skillGroups).map(([name, skills]) => (
              <article className="skill-box" key={name}><h3>{name}</h3><p>{skills.join(' · ')}</p></article>
            ))}
          </div>
        </section>

        <section id="contact" className="portfolio-section contact">
          <SectionTitle title="Contact" />
          <div className="contact-row">
            <p>Get in touch about a project, research collaboration, or engineering internship.</p>
            <div className="contact-box">
              <a href={`mailto:${contactEmail}`}><Image src="/assets/figma/email.svg" alt="" width={32} height={32} /> Email</a>
              <a href={githubUrl}><Image src="/assets/figma/github.svg" alt="" width={32} height={32} /> GitHub</a>
              <a href={linkedinUrl}><Image src="/assets/figma/linkedin.svg" alt="" width={32} height={32} /> LinkedIn</a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
