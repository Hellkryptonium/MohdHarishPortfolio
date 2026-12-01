import { githubUrl } from './site';

export type Project = {
  name: string;
  description: string;
  technologies: string[];
  image: { src: string; alt: string };
  live: string;
  code: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: 'Horizon AI Runtime',
    featured: true,
    description: 'A control plane that uses worker availability, RAM, and VRAM to recommend where an inference job should run.',
    technologies: ['TypeScript', 'Node.js', 'PostgreSQL'],
    image: { src: '/assets/images/projects/horizon-preview.webp', alt: 'Horizon’s public site introducing its distributed AI compute runtime' },
    live: 'https://horizonruntimeai.tech/',
    code: githubUrl + '/horizon-ai-runtime',
    demo: 'https://youtu.be/3YVfK_uPvJU',
  },
  {
    name: 'ThreatTrace',
    description: 'An email investigation tool combining message parsing, phishing signals, and attachment scans.',
    technologies: ['Next.js', 'BERT', 'ClamAV'],
    image: { src: '/assets/images/projects/threattrace-preview.webp', alt: 'ThreatTrace’s public site showing an example email investigation' },
    live: 'https://threattrace.me/',
    code: githubUrl + '/ThreatTrace',
    demo: 'https://youtu.be/SmNgXueVuFM',
  },
  {
    name: 'GlycoTwin',
    description: 'A research prototype comparing diabetes risk models and threshold trade-offs on cross-sectional NHANES data.',
    technologies: ['Python', 'scikit-learn', 'XGBoost'],
    image: { src: '/assets/images/projects/glycotwin-preview.webp', alt: 'GlycoTwin’s public homepage presenting the diabetes research project' },
    live: 'https://glycotwin.me/',
    code: githubUrl + '/glycotwin',
  },
];

export const skillGroups = {
  Languages: ['TypeScript', 'Python', 'Java', 'C++', 'Swift'],
  'Backend & web': ['Next.js', 'Node.js', 'Express', 'REST APIs'],
  Databases: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase'],
  'Cloud & tools': ['Docker', 'Google Cloud', 'Git', 'Vercel'],
  'ML & security': ['scikit-learn', 'XGBoost', 'BERT', 'ClamAV'],
};

export const experience = [
  { role: 'Web Development Mentor', organization: 'Galgotias Web Development Club', period: '2026–present', detail: 'I help students design APIs, debug full-stack apps, and ship their first deployments.' },
  { role: 'Full Stack Developer', organization: 'SkillYug', period: 'Aug–Oct 2025', detail: 'I built email and one-time password authentication and worked on Next.js routes and backend integrations.' },
  { role: 'Customer Service Executive Intern', organization: 'Tech Mahindra', period: 'Aug–Sep 2025' },
];

export const moreWork = [
  { name: 'PulsePay', description: 'Flutter digital wallet', href: githubUrl + '/pulsepay' },
  { name: 'BestBasket', description: 'iOS grocery prototype using mock data', href: githubUrl + '/BestBasket' },
  { name: 'GeoLocApp', description: 'Native Android app for geofence alarms', href: githubUrl + '/GeoLocApp' },
  { name: 'Campusly', description: 'In development' },
];

export const contributions = [
  { name: 'Spack #53264', status: 'Open pull request', detail: 'Added output format selection for dependency and dependent queries.', href: 'https://github.com/spack/spack/pull/53264' },
  { name: 'CodeYourFuture #1444', status: 'Merged pull request', detail: 'Replaced a curriculum diagram with editable Mermaid source.', href: 'https://github.com/CodeYourFuture/curriculum/pull/1444' },
];

export const leetCode = {
  url: 'https://leetcode.com/u/hell_233/',
  solved: 599,
  rating: 1749,
  contests: 25,
  checkedOn: '2026-12-01',
};

export const codingProfiles = [
  { name: 'Codolio', handle: 'hellkenick', href: 'https://codolio.com/profile/hellkenick' },
  { name: 'Codeforces', handle: 'hellrkyptonium', href: 'https://codeforces.com/profile/hellrkyptonium' },
];

export const commits = [
  { project: 'GlycoTwin', title: 'Fixed a watch beta crash on startup', date: '2026-11-21', href: githubUrl + '/glycotwin/commit/939a66946914e558d3998131c07335ff3a979d05' },
  { project: 'BestBasket', title: 'Added prototype features', date: '2026-11-04', href: githubUrl + '/BestBasket/commit/d634e2b6b4b82c949801eed8c7c8acff722f93ff' },
  { project: 'Horizon AI Runtime', title: 'Fixed the worker agent', date: '2026-10-15', href: githubUrl + '/horizon-ai-runtime/commit/47fdabf68242bf0c5d12ab3310c6d4acaa47d933' },
];

export const hackathons = [
  { title: 'Smart India Hackathon university qualifier', label: 'Sep 2026 · Built', detail: 'I led a six-person team and built ThreatTrace in a 36-hour hackathon. We finished in the university’s top 16.', href: 'https://youtu.be/SmNgXueVuFM' },
  { title: 'IEEE WIE HackEarth', label: 'Team selected', detail: 'Our team was selected with GlycoTwin, a machine learning research prototype.' },
];

export const activities = [
  { title: 'Ōta TOKYO Delhi', label: 'Nov 2026 · Volunteered', detail: 'I helped run stage AV, met cosplayers, and saw the concerts from backstage.', href: 'https://otatokyo.jp/' },
  { title: 'Siemens selection', label: 'Recognition', detail: 'Siemens selected me as one of 10 students from Galgotias University.' },
  { title: 'Bitcoin India Tour 2.0', label: 'Apr 2025 · Award', detail: 'First place in the quiz hosted by TechnoJam at Galgotias University.' },
  { title: 'Money Matters', label: 'Apr 2025 · Award', detail: 'My team won the three-round finance quiz hosted by Galgotias University’s FinFluence club.' },
];

export const credentials = [
  { name: 'MERN Stack Certificate of Completion', issuer: 'Apna College', date: 'Jul 2026' },
  { name: 'GitHub Foundations', issuer: 'GitHub', date: 'Jun 2025', href: 'https://www.credly.com/badges/8dcafaa2-3583-4ca0-a069-ff8c4b36edc5/public_url' },
  { name: 'Automation Developer Associate Training', issuer: 'UiPath Academy', date: 'Mar 2025' },
  { name: 'AWS Academy Cloud Architecting', issuer: 'AWS Academy', date: 'Dec 2024' },
  { name: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy', date: 'Dec 2024' },
  { name: 'Android Developer Virtual Internship', issuer: 'AICTE', date: 'Dec 2024' },
];
