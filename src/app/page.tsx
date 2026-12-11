import Image from 'next/image';
import Link from 'next/link';
import ProjectCard from '@/components/portfolio/ProjectCard';
import { achievements, activities, codingProfiles, contributions, credentials, education, experience, leetCode, moreWork, projects, research, skillGroups } from '@/lib/portfolio';
import { contactEmail, githubUrl, linkedinUrl, resumeUrl, siteOrigin } from '@/lib/site';

function SectionTitle({ title }: { title: string }) {
  return <h2 className="section-title">{title}</h2>;
}

export default function HomePage() {
  const personData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Mohd Harish',
    url: siteOrigin,
    jobTitle: 'Computer Science and Engineering Student',
    email: `mailto:${contactEmail}`,
    sameAs: [githubUrl, linkedinUrl],
    alumniOf: { '@type': 'CollegeOrUniversity', name: education.institution },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personData).replace(/</g, '\\u003c') }} />
      <section id="home" className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Software engineering · backend infrastructure · ML systems</p>
            <h1>Mohd <span>Harish<span className="name-period">.</span></span></h1>
            <p className="hero-intro">I build backend systems and applied AI products, with a focus on infrastructure, security, and responsible ML.</p>
            <div className="actions">
              <a className="outline-button solid" href="#work">Selected work</a>
              <a className="outline-button" href={resumeUrl} target="_blank" rel="noreferrer">Résumé<span className="sr-only"> (PDF, opens in a new tab)</span></a>
            </div>
            <p className="hero-availability">Open to software engineering internship conversations</p>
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
            {projects.map((project, index) => <ProjectCard key={project.slug} project={project} featured={index === 0} />)}
          </div>
        </section>

        <section id="research" className="portfolio-section research-section">
          <SectionTitle title="Research" />
          <div className="research-summary">
            <div>
              <p className="eyebrow">GlycoTwin · NHANES 2017–2018</p>
              <h3>{research.title}</h3>
              <p>{research.description}</p>
              <p>{research.cohort}</p>
              <Link className="text-link" href="/work/glycotwin#research">Methods, thresholds, and limitations</Link>
            </div>
            <dl className="research-metrics">
              {research.metrics.slice(0, 2).map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}
            </dl>
          </div>
        </section>

        <section id="experience" className="portfolio-section">
          <SectionTitle title="Experience" />
          <div className="experience-list">
            {experience.map(item => <article className="experience-item" key={item.role}>
              <p className="period">{item.period}</p><h3>{item.role}</h3><p className="experience-org">{item.organization}</p>
              {item.detail && <p>{item.detail}</p>}
            </article>)}
          </div>
        </section>

        <section id="open-source" className="portfolio-section">
          <SectionTitle title="Open source" />
          <ul className="record-list open-source-list">
            {contributions.map(contribution => (
              <li key={contribution.href}>
                <p className="period">{contribution.status}</p>
                <h3><a href={contribution.href}>{contribution.name}</a></h3>
                <p>{contribution.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="education" className="portfolio-section">
          <SectionTitle title="Education &amp; competitive programming" />
          <div className="practice-grid">
            <article className="detail-panel">
              <h3>{education.degree}</h3>
              <div className="panel-copy">
                <p>{education.institution}</p>
                <p>{education.period} · {education.location}</p>
              </div>
            </article>
            <article className="detail-panel" id="profiles">
              <h3>Competitive programming</h3>
              <div className="panel-copy">
                <a href={leetCode.url}>LeetCode @hell_233</a>
                <dl className="practice-stats">
                  <div><dt>Problems solved</dt><dd>{leetCode.solved}</dd></div>
                  <div><dt>Contest rating</dt><dd>{leetCode.rating.toLocaleString('en-IN')}</dd></div>
                  <div><dt>Contests</dt><dd>{leetCode.contests}</dd></div>
                </dl>
                <p className="period">Profile checked · <time dateTime={leetCode.checkedOn}>11 Dec 2026</time></p>
              </div>
              <ul className="record-list coding-profiles">
                {codingProfiles.map(profile => <li key={profile.href}><a href={profile.href}>{profile.name} @{profile.handle}</a></li>)}
              </ul>
            </article>
          </div>
        </section>

        <section id="achievements" className="portfolio-section">
          <SectionTitle title="Achievements" />
          <ul className="record-list achievement-list">
            {achievements.map(item => <li key={item.title}>
              <p className="period">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </li>)}
          </ul>
        </section>

        <section id="skills" className="portfolio-section">
          <SectionTitle title="Skills" />
          <div className="skill-grid">
            {Object.entries(skillGroups).map(([name, skills]) => <article className="skill-box" key={name}><h3>{name}</h3><p>{skills.join(' · ')}</p></article>)}
          </div>
        </section>

        <section id="additional" className="portfolio-section">
          <SectionTitle title="Additional activities &amp; projects" />
          <div className="practice-grid">
            <article className="detail-panel">
              <h3>Additional projects</h3>
              <ul className="record-list">
                {moreWork.map(project => <li key={project.name}>
                  <h4>{project.href ? <a href={project.href}>{project.name}</a> : project.name}</h4>
                  <p>{project.description}</p>
                  {'specHref' in project && project.specHref && <a className="text-link" href={project.specHref}>Backend POC specification</a>}
                </li>)}
              </ul>
            </article>
            <article className="detail-panel">
              <h3>Activities & selected credentials</h3>
              <ul className="record-list">
                {activities.map(item => <li key={item.title}>
                  <p className="period">{item.label}</p>
                  <h4>{item.href ? <a href={item.href}>{item.title}</a> : item.title}</h4>
                  <p>{item.detail}</p>
                </li>)}
                {credentials.map(item => <li key={item.name}>
                  <h4>{item.href ? <a href={item.href}>{item.name}</a> : item.name}</h4>
                  <p>{item.issuer} · {item.date}</p>
                </li>)}
              </ul>
            </article>
          </div>
        </section>

        <section id="contact" className="portfolio-section contact">
          <SectionTitle title="Contact" />
          <div className="contact-row">
            <p>Get in touch about engineering internships, infrastructure, or applied ML.</p>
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
