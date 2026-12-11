import { githubUrl } from './site';

export type Project = {
  slug: string;
  name: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  image: { src: string; alt: string; caption: string };
  screenshotViews: string[];
  architectureDiagram: string;
  architectureSource: string;
  architecture: { name: string; detail: string }[];
  features: string[];
  contributionNote: string;
  decisions: string[];
  validation: string[];
  limitations: string[];
  live: string;
  code: string;
  docs: string;
  demo?: string;
  androidRelease?: string;
  wearRelease?: string;
};

export const projects: Project[] = [
  {
    slug: 'horizon',
    name: 'Horizon AI Runtime',
    description: 'A TypeScript control plane and worker agent for coordinating inference on trusted, heterogeneous machines.',
    overview: 'Horizon is an experimental distributed-inference MVP. An installable worker agent reports machine resources and runtime state to an Express control plane, which manages worker and model metadata, deployments, marketplace requests, and inference APIs.',
    problem: 'Small teams can have capable computers spread across labs, offices, and personal workstations, but managing each machine and local model runtime independently makes shared inference operationally fragmented.',
    solution: 'Horizon introduces a centralized control plane and outbound-connected worker agent for explicitly managed hardware. Operators can register workers, inspect model metadata, create deployments against a selected worker, and run supported local inference.',
    technologies: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Drizzle ORM', 'WebSocket', 'Next.js', 'Ollama'],
    image: { src: '/assets/images/projects/horizon-preview.webp', alt: 'Horizon public landing page with an illustrated control-plane deployment path', caption: 'Public landing page. Product dashboard and worker-management captures are not yet available.' },
    screenshotViews: ['Dashboard', 'Worker management', 'Inference playground'],
    architectureDiagram: '/assets/architecture/horizon.svg',
    architectureSource: '/assets/architecture/horizon.mmd',
    architecture: [
      { name: 'Web application', detail: 'A Next.js dashboard and public pages call the control-plane API.' },
      { name: 'Control plane', detail: 'An Express and TypeScript modular monolith manages API routes, services, repositories, worker sessions, deployments, and inference requests.' },
      { name: 'Persistence', detail: 'PostgreSQL stores accounts, workers, models, deployments, and request metadata through Drizzle ORM and SQL migrations.' },
      { name: 'Worker agent', detail: 'A Node.js agent enrolls with the control plane, reports resources, maintains a WebSocket connection, and invokes a configured runtime such as Ollama on that machine.' },
      { name: 'Scheduling boundary', detail: 'A deterministic resource-matching endpoint exists separately; deployment creation still requires an explicitly selected worker.' },
    ],
    features: ['Worker enrollment, heartbeats, and hardware metadata', 'Model catalog and explicit worker deployment flows', 'WebSocket commands and worker status updates', 'Ollama non-streaming inference through a worker runtime adapter', 'Marketplace connection and provider-approved deployment requests', 'API-key authorized inference and request/usage records'],
    contributionNote: 'The repository lists Mohd Harish and Kapil Prajapati as contributors. Its public documentation does not assign individual ownership of features, so this page does not attribute specific components without confirmation.',
    decisions: ['Keep database access inside the control plane; workers communicate over HTTP and WebSocket.', 'Use runtime adapters for supported inference backends instead of coupling worker management to one runtime.', 'Treat resource scheduling as a separate capability while deployment creation remains explicitly targeted.', 'Expose MVP state and process-local behavior rather than implying durable distributed orchestration.'],
    validation: ['The repository README reports 123 automated tests: 80 control-plane tests and 43 worker-agent tests.', 'The web package has no test script according to the repository documentation.', 'No reproducible performance benchmark is published; no throughput or latency claim is made.'],
    limitations: ['The scheduler is not integrated into deployment creation.', 'Inference queue and worker connection state are process-local; there is no durable distributed queue or automatic failover.', 'GPU discovery and parts of deployment lifecycle and usage reporting are partial.', 'The Docker FastAPI adapter calls an existing endpoint; it does not orchestrate container lifecycle.', 'No model parallelism, verified compute accounting, or production-readiness guarantee is documented.'],
    live: 'https://horizonruntimeai.tech/',
    code: githubUrl + '/horizon-ai-runtime',
    docs: githubUrl + '/horizon-ai-runtime/blob/main/docs/README.md',
    demo: 'https://youtu.be/3YVfK_uPvJU',
  },
  {
    slug: 'threattrace',
    name: 'ThreatTrace',
    description: 'An evidence-first email investigation system combining deterministic analysis, provider intelligence, and optional ML assistance.',
    overview: 'ThreatTrace normalizes uploaded .eml files and provider-fetched Gmail or Outlook messages into a shared investigation pipeline. Findings retain their evidence and score contributions, while enrichment and model assistance add context rather than replacing deterministic signals.',
    problem: 'Suspicious email investigations often require analysts to jump between headers, sender authentication, URLs, attachments, reputation services, and inbox tools, with little visibility into how a risk assessment was reached.',
    solution: 'ThreatTrace brings message parsing, mail-route reconstruction, attachment inspection, optional reputation providers, and model-assisted context into one investigation workflow for a web application and browser extension.',
    technologies: ['TypeScript', 'Next.js', 'Express', 'MongoDB', 'Mongoose', 'Manifest V3', 'FastAPI', 'Transformers', 'ClamAV'],
    image: { src: '/assets/images/projects/threattrace-preview.webp', alt: 'ThreatTrace public landing page showing an example email investigation', caption: 'Public landing-page preview. Authenticated workspace and investigation screenshots are pending.' },
    screenshotViews: ['Investigation report', 'Mail-route analysis', 'Browser extension'],
    architectureDiagram: '/assets/architecture/threattrace.svg',
    architectureSource: '/assets/architecture/threattrace.mmd',
    architecture: [
      { name: 'Clients', detail: 'The Next.js web client and Manifest V3 extension submit messages through cookie-backed REST requests; analysis remains on the backend.' },
      { name: 'Normalization and analysis', detail: 'The Express API maps uploads and provider messages to one normalized email shape, parses headers and attachments, then applies deterministic findings and scoring.' },
      { name: 'Enrichment', detail: 'Configured DNS, RDAP, URL and reputation services, a separate FastAPI BERT service, and an authenticated ClamAV wrapper contribute optional evidence.' },
      { name: 'Persistence and alerts', detail: 'MongoDB stores email, analysis, investigation, and alert records. Unique indexes and database leases support idempotent inbox notification processing.' },
      { name: 'External providers', detail: 'Gmail and Microsoft Graph integrations fetch messages; optional VirusTotal, URLScan, AbuseIPDB, Gemini, and Resend integrations add context or notifications.' },
    ],
    features: ['Parse .eml uploads and connected Gmail or Outlook messages', 'Inspect SPF, DKIM, DMARC, sender identity, URLs, and Received-header routes', 'Check attachment signatures and static patterns, with optional VirusTotal hash lookup and ClamAV scanning', 'Combine deterministic findings with a pretrained BERT phishing signal and read-only evidence-scoped Gemini assistance', 'Monitor connected inboxes, create investigations and alerts, and send threshold-based reports', 'Initiate analysis from Gmail and Outlook using a Manifest V3 extension'],
    contributionNote: 'The repository lists Mohd Harish, Mohd Ayan, and Himanshu Chauhan as contributors but does not publish per-person feature ownership. The existing portfolio records a team-built Smart India Hackathon project; confirm individual responsibilities before naming them here.',
    decisions: ['Use one normalization and investigation pipeline for uploaded and provider-fetched messages.', 'Keep findings inspectable with evidence and score contributions; represent enrichment failures instead of treating them as clean results.', 'Keep provider credentials and database access on the backend.', 'Use unique indexes and processing leases for idempotency, while documenting that notification dispatch is still process-local rather than a durable queue.', 'Keep ClamAV behind an authenticated HTTP wrapper instead of exposing the daemon port.'],
    validation: ['Repository documentation identifies Vitest and Supertest for automated tests but does not publish a passing test count or benchmark.', 'The public homepage was reachable when checked; the README reports authenticated API requests from the Vercel origin blocked by CORS, so the complete deployed workspace flow is not verified end-to-end.', 'No public demonstration video is identified in the current repository README.'],
    limitations: ['Prototype remains in active development; authenticated production flows are not verified end-to-end.', 'Inbox webhook work is dispatched asynchronously in the current process; setImmediate is not a durable queue.', 'ML, ClamAV, OAuth, and reputation integrations require their own service, credential, and network configuration.', 'Third-party enrichment availability affects evidence coverage and is not equivalent to a clean result.', 'Model output is supporting signal, not a standalone security verdict.'],
    live: 'https://threattrace.me/',
    code: githubUrl + '/ThreatTrace',
    docs: githubUrl + '/ThreatTrace/blob/main/docs/README.md',
    demo: 'https://youtu.be/SmNgXueVuFM',
  },
  {
    slug: 'glycotwin',
    name: 'GlycoTwin',
    description: 'A patient-owned health-record and clinician workspace, with separate offline experiments on diabetes-related datasets.',
    overview: 'GlycoTwin connects a Kotlin Android patient app and a Next.js clinician workspace through a TypeScript API backed by PostgreSQL. Patients choose whether to share records with invited clinicians. Its Pima service and NHANES experiments are separate from the care workflow.',
    problem: 'Glucose readings and day-to-day health records can be disconnected from clinician follow-ups, while access to sensitive information needs to remain explicit and revocable.',
    solution: 'The platform combines patient-entered and optionally synced records with a clinician dashboard, a shared timeline, and consent-based invitations. Optional AI features are framed as assistance, not diagnosis or treatment.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Wear OS', 'TypeScript', 'Express 5', 'Next.js', 'PostgreSQL', 'Drizzle ORM', 'Health Connect', 'Python', 'FastAPI'],
    image: { src: '/assets/images/projects/glycotwin-preview.webp', alt: 'GlycoTwin public landing page preview of a shared health timeline', caption: 'Public landing page. Reviewed patient-app and Wear OS product captures are pending.' },
    screenshotViews: ['Android patient app', 'Clinician workspace', 'Wear OS companion'],
    architectureDiagram: '/assets/architecture/glycotwin.svg',
    architectureSource: '/assets/architecture/glycotwin.mmd',
    architecture: [
      { name: 'Patient apps', detail: 'A Kotlin/Jetpack Compose Android app records readings and health events; a Wear OS companion uses the Google Play Services Wearable Data Layer.' },
      { name: 'Clinician workspace', detail: 'A Next.js dashboard presents patient-shared records and care follow-up workflows.' },
      { name: 'API and database', detail: 'An Express 5 TypeScript API provides account, consent, record, and workspace capabilities backed by PostgreSQL and Drizzle ORM.' },
      { name: 'Optional services', detail: 'Health Connect imports and optional Gemini and private object-storage integrations are separate, user-controlled capabilities.' },
      { name: 'Research boundary', detail: 'The FastAPI Pima classifier and offline NHANES experiments are separate systems; NHANES is not exposed to the care workflow.' },
    ],
    features: ['Patient and doctor accounts with rotating refresh sessions and account security settings', 'Consent-based doctor invitations and revocation', 'Glucose history and descriptive analytics, medication and lifestyle tracking, shared timelines, care goals, and visit briefs', 'Opt-in Health Connect glucose import and separately controlled phone/watch sharing', 'Optional Gemini conversations, image review, clinician chat, and voice sessions', 'Optional private S3-compatible media storage with short-lived signed URLs', 'Documented Android phone and Wear OS tester releases built by separate manual workflows'],
    contributionNote: 'The repository lists Mohd Harish, Mohd Ayan, and Copilot as contributors but does not document individual ownership by feature. Confirm your specific app, API, or research contributions before publishing a personal responsibility list.',
    decisions: ['Use explicit, revocable invitations for clinician access to patient-owned records.', 'Keep health-record workflows and experimental classifiers as distinct systems.', 'Make Health Connect and phone/watch sharing opt-in and separately controlled.', 'Describe AI as optional assistance and not a diagnostic or treatment service.', 'Distribute mobile apps as tester builds with synthetic data rather than implying clinical release.'],
    validation: ['The public web experience and API /health endpoint responded successfully when checked.', 'Android phone beta 3 and Wear OS beta 1 releases are published on GitHub and identify themselves as tester builds using synthetic data.', 'The public README does not report a consolidated passing-test count or product performance benchmark.', 'The NHANES experiment reports an unweighted holdout ROC-AUC of 0.799 and average precision of 0.178 for the corrected-cohort Random Forest; detailed threshold results and caveats are in the Research section below.'],
    limitations: ['GlycoTwin is a software project, not a clinically validated medical device; do not use it to diagnose, screen, treat, or make medical decisions.', 'The Android and Wear OS APKs are tester builds and use synthetic data.', 'AI responses and experimental model outputs are not clinical advice.', 'NHANES results use a small holdout with 27 positive cases, are unweighted and not survey-design-aware, and do not predict future onset.', 'The standalone Pima experiment has no generated metrics file in the documented checkout; no Pima score is claimed here.'],
    live: 'https://glycotwin.me/',
    code: githubUrl + '/glycotwin',
    docs: githubUrl + '/glycotwin/blob/main/docs/README.md',
    androidRelease: githubUrl + '/glycotwin/releases/tag/android-phone-beta-3',
    wearRelease: githubUrl + '/glycotwin/releases/tag/android-watch-beta-1',
  },
];

export const research = {
  title: 'NHANES 2017–2018 experiments',
  description: 'A documented, offline feasibility study using CDC public-use NHANES modules. It is exploratory research, not a published paper, clinical validation, diagnostic system, or user-facing GlycoTwin feature.',
  cohort: 'The fasting-eligible primary cohort contains 1,823 adults who reported no prior diagnosis and had both HbA1c and fasting glucose observed. The fixed holdout contains 455 participants, including 27 positives.',
  target: 'The operational label marks either HbA1c >= 6.5% or fasting glucose >= 126 mg/dL as positive. It describes one cross-sectional survey collection, not confirmed diagnosis or future diabetes onset.',
  metrics: [
    { label: 'Holdout ROC-AUC', value: '0.799' },
    { label: 'Average precision', value: '0.178' },
    { label: 'Youden threshold 0.15', value: '70.4% sensitivity · 72.2% specificity · 13.8% precision' },
    { label: 'Sensitivity target threshold 0.05', value: '96.3% sensitivity · 29.7% specificity · 8.0% precision' },
  ],
  limitations: 'Only 27 positives are in the holdout; one case changes sensitivity by about 3.7 percentage points. Metrics are unweighted, ordinary CV and bootstrap estimates do not account for the NHANES survey design, and the cohort requires complete target labs plus fasting-weight eligibility. Thresholds were selected on training out-of-fold predictions, not the holdout. The research decision approves no classifier for screening or personal assessment.',
  report: githubUrl + '/glycotwin/blob/main/apps/ml-service/experiments/nhanes/FINAL_DECISION.md',
  methods: githubUrl + '/glycotwin/blob/main/apps/ml-service/experiments/nhanes/README.md',
};

export const skillGroups = {
  Languages: ['TypeScript', 'Python', 'Java', 'C++', 'Swift', 'Kotlin'],
  'Backend & web': ['Node.js', 'Express', 'Next.js', 'REST APIs'],
  Databases: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase'],
  'Infrastructure & tools': ['Docker', 'Google Cloud', 'Git', 'Vercel'],
  'ML & security': ['scikit-learn', 'XGBoost', 'Transformers', 'ClamAV'],
};

export const experience = [
  { role: 'Web Development Mentor', organization: 'Galgotias Web Development Club', period: '2026–present', detail: 'Mentors students on API design, debugging full-stack applications, and deploying projects.' },
  { role: 'Full Stack Developer', organization: 'SkillYug', period: 'Aug–Oct 2025', detail: 'Worked on email and one-time password authentication, Next.js routes, and backend integrations.' },
  { role: 'Customer Service Executive Intern', organization: 'Tech Mahindra', period: 'Aug–Sep 2025' },
];

export const contributions = [
  { name: 'Spack #53264', status: 'Open pull request', detail: 'Adds output-format selection for dependency and dependent queries.', href: 'https://github.com/spack/spack/pull/53264' },
  { name: 'CodeYourFuture #1444', status: 'Merged pull request', detail: 'Replaces a curriculum diagram with editable Mermaid source.', href: 'https://github.com/CodeYourFuture/curriculum/pull/1444' },
];

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  institution: 'Galgotias University',
  period: 'Expected 2028',
  location: 'Greater Noida, India',
};

export const leetCode = {
  url: 'https://leetcode.com/u/hell_233/',
  solved: 602,
  rating: 1781,
  contests: 26,
  checkedOn: '2026-12-11',
};

export const codingProfiles = [
  { name: 'Codolio', handle: 'hellkenick', href: 'https://codolio.com/profile/hellkenick' },
  { name: 'Codeforces', handle: 'Harish999', href: 'https://codeforces.com/profile/Harish999' },
];

export const achievements = [
  { title: 'Smart India Hackathon university qualifier', label: 'Sep 2026', detail: 'Built ThreatTrace for a university qualifier.' },
  { title: 'IEEE WIE HackEarth', label: 'Team selected', detail: 'Team selection with GlycoTwin, a machine-learning research prototype.' },
  { title: 'Siemens student selection', label: 'Recognition', detail: 'Selected for a Siemens student recognition at Galgotias University.' },
];

export const moreWork = [
  { name: 'PulsePay', description: 'Flutter wallet demo. Its README describes simulated biometric/PIN authentication; no public release is listed.', href: githubUrl + '/PulsePay' },
  { name: 'BestBasket', description: 'SwiftUI grocery prototype with a separate backend-first specification. That README explicitly says the backend is planned, not implemented.', href: githubUrl + '/BestBasket', specHref: githubUrl + '/BestBasket_POC' },
  { name: 'GeoLocApp', description: 'Android geofence-alarm project; its README presents the architecture as a feature plan with suggested components.', href: githubUrl + '/GeoLocApp' },
  { name: 'Campusly', description: 'In development; no public launch verified.', href: undefined },
];

export const activities = [
  { title: 'Ōta TOKYO Delhi', label: 'Nov 2026 · Volunteering', detail: 'Volunteered with event production and stage AV.', href: 'https://otatokyo.jp/' },
  { title: 'Bitcoin India Tour 2.0', label: 'Apr 2025 · First place', detail: 'Won the TechnoJam quiz at Galgotias University.' },
  { title: 'Money Matters', label: 'Apr 2025 · Team winner', detail: 'Won a three-round finance quiz hosted by FinFluence at Galgotias University.' },
];

export const credentials = [
  { name: 'MERN Stack Certificate of Completion', issuer: 'Apna College', date: 'Jul 2026' },
  { name: 'GitHub Foundations', issuer: 'GitHub', date: 'Jun 2025', href: 'https://www.credly.com/badges/8dcafaa2-3583-4ca0-a069-ff8c4b36edc5/public_url' },
  { name: 'Automation Developer Associate Training', issuer: 'UiPath Academy', date: 'Mar 2025' },
  { name: 'AWS Academy Cloud Architecting', issuer: 'AWS Academy', date: 'Dec 2024' },
  { name: 'AWS Academy Cloud Foundations', issuer: 'AWS Academy', date: 'Dec 2024' },
  { name: 'Android Developer Virtual Internship', issuer: 'AICTE', date: 'Dec 2024' },
];
