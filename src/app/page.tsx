import Image from 'next/image';
import Link from 'next/link';
import ProjectCard from '@/components/portfolio/ProjectCard';
import ExternalLink from '@/components/site/ExternalLink';
import { getGitHubActivity } from '@/lib/live';
import { achievements, activities, codingProfiles, codingProfilesCheckedOn, contributions, credentials, credlyProfileUrl, education, experience, moreWork, projects, research, skillGroups } from '@/lib/portfolio';
import { contactEmail, githubUrl, linkedinUrl, resumeUrl, siteOrigin } from '@/lib/site';

const activityDate = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' });

function SectionTitle({ title }: { title: string }) {
  return <h2 className="section-title">{title}</h2>;
}

export default async function HomePage() {
  const githubActivity = await getGitHubActivity();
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
            <ExternalLink className="text-link" href={githubUrl}>View GitHub</ExternalLink>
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

        <section id="activity" className="portfolio-section">
          <SectionTitle title="Developer activity" />
          <div className="practice-grid">
            <article className="detail-panel" id="profiles">
              <h3>Competitive programming</h3>
              <ul className="record-list coding-profiles">
                {codingProfiles.map(profile => (
                  <li key={profile.href}>
                    <h4><ExternalLink href={profile.href}>{profile.name} @{profile.handle}</ExternalLink></h4>
                    <dl className="practice-stats">
                      {profile.stats.map(({ label, value }) => (
                        <div key={label}><dt>{label}</dt><dd>{value.toLocaleString('en-IN')}</dd></div>
                      ))}
                    </dl>
                  </li>
                ))}
              </ul>
              <p className="panel-copy period">Profiles checked · <time dateTime={codingProfilesCheckedOn}>{activityDate.format(new Date(codingProfilesCheckedOn))}</time></p>
            </article>
            <article className="detail-panel" id="open-source">
              <h3>Recent GitHub activity</h3>
              <ul className="record-list github-activity">
                {githubActivity.map(event => (
                  <li key={event.href}>
                    <p className="period">{event.action} · <time dateTime={event.date}>{activityDate.format(new Date(event.date))}</time></p>
                    <h4><ExternalLink href={event.href}>{event.repository}</ExternalLink></h4>
                  </li>
                ))}
              </ul>
              <h3>Selected open-source contributions</h3>
              <ul className="record-list">
                {contributions.map(contribution => (
                  <li key={contribution.href}>
                    <p className="period">{contribution.status}</p>
                    <h4><ExternalLink href={contribution.href}>{contribution.name}</ExternalLink></h4>
                    <p>{contribution.detail}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section id="education" className="portfolio-section">
          <SectionTitle title="Education" />
          <article className="detail-panel education-panel">
            <h3>{education.degree}</h3>
            <div className="panel-copy">
              <p>{education.institution}</p>
              <p>{education.period} · {education.location}</p>
              <p>Expected graduation <time dateTime="2028-07">{education.expectedGraduation}</time></p>
              <dl className="practice-stats education-stats">
                <div><dt>Cumulative CGPA</dt><dd>{education.cgpa}/10</dd></div>
                <div><dt>Latest semester SGPA</dt><dd>{education.semesterSgpa.at(-1)}/10</dd></div>
              </dl>
              <dl className="semester-grades" aria-label="Semester-wise SGPA out of 10">
                {education.semesterSgpa.map((grade, index) => (
                  <div key={index}><dt>Semester {index + 1}</dt><dd>{grade}</dd></div>
                ))}
              </dl>
            </div>
          </article>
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
                  <h4>{project.href ? <ExternalLink href={project.href}>{project.name}</ExternalLink> : project.name}</h4>
                  <p>{project.description}</p>
                  {'specHref' in project && project.specHref && <ExternalLink className="text-link" href={project.specHref}>Backend POC specification</ExternalLink>}
                </li>)}
              </ul>
            </article>
            <article className="detail-panel" id="credentials">
              <h3>Activities & selected credentials</h3>
              <ul className="record-list">
                {activities.map(item => <li key={item.title}>
                  <p className="period">{item.label}</p>
                  <h4>{item.href ? <ExternalLink href={item.href}>{item.title}</ExternalLink> : item.title}</h4>
                  <p>{item.detail}</p>
                </li>)}
                <li><h4><ExternalLink href={credlyProfileUrl}>View badge wallet on Credly</ExternalLink></h4></li>
                {credentials.map(item => <li key={item.name}>
                  <h4>{item.href ? <ExternalLink href={item.href}>{item.name}</ExternalLink> : item.name}</h4>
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
              <ExternalLink href={githubUrl}><Image src="/assets/figma/github.svg" alt="" width={32} height={32} /> GitHub</ExternalLink>
              <ExternalLink href={linkedinUrl}><Image src="/assets/figma/linkedin.svg" alt="" width={32} height={32} /> LinkedIn</ExternalLink>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
