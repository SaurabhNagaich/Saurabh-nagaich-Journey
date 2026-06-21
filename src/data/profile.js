// Single source of truth for every fact shown in the film.
// Sourced from Saurabh's resume + LinkedIn export. No compensation or
// personal/marital data is included anywhere in this public site.

export const profile = {
  name: 'Saurabh Nagaich',
  title: '.NET Developer · Backend Engineer · FinTech Specialist',
  location: 'Bhopal, Madhya Pradesh, India',
  email: 'saurabh.nagaich.in@gmail.com',
  phone: '+91-9696780704',
  linkedin: 'https://www.linkedin.com/in/saurabh-nagaich-38b9ab192/',
  github: 'https://github.com/SaurabhNagaich',
  resumePath: './resume/Saurabh_Nagaich_Resume.pdf',
  logline:
    'A .NET developer who spent four years learning how money moves safely through a wire — and is ready to architect the next system that carries it.',
  targetLocations: ['Indore', 'Lucknow', 'Delhi NCR / Noida', 'Ahmedabad', 'Surat', 'GIFT City'],
}

export const education = [
  {
    school: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya',
    shortName: 'RGPV',
    degree: 'B.E. — Electronics & Communication Engineering',
    period: '2019 — 2023',
    extra: 'Grade A+ · Chess & Programming Society',
  },
]

export const mba = {
  school: 'Shoolini University',
  shortName: 'SHOOLINI',
  degree: 'Online MBA — Data Science & Business Analytics',
  period: '2024 — 2026',
  status: 'In progress',
}

export const certifications = [
  { name: 'Microsoft Full-Stack Developer Professional Certificate', issuer: 'Microsoft · Coursera', date: 'Jan 2026' },
  { name: 'IBM RAG and Agentic AI Specialization', issuer: 'IBM · Coursera', date: '2026' },
  { name: 'Microsoft Azure AI Fundamentals — AI-900', issuer: 'Coursera', date: 'Nov 2025' },
  { name: 'Microsoft SQL Server Professional Certificate', issuer: 'Coursera', date: 'Dec 2025' },
  { name: 'FinTech Disruptive Innovation: Implications for Society', issuer: 'HKUST', date: 'Dec 2025' },
  { name: 'FinTech: Finance Industry Transformation', issuer: 'Coursera', date: '2025' },
]

export const roles = [
  {
    role: 'Intern',
    company: 'CoreCard Software Pvt. Ltd.',
    period: 'Feb 2022 — Jun 2023',
    bullets: [
      'Supported backend components in C# and .NET under senior developer guidance.',
      'Assisted with SQL Server queries, stored procedures and data validation.',
    ],
  },
  {
    role: 'Software Trainee',
    company: 'CoreCard Software Pvt. Ltd.',
    period: 'Jul 2023 — Jun 2024',
    bullets: [
      'Built STIP fallback modules to keep authorization running through network downtime.',
      'Wrote SQL Server stored procedures for advice matching and settlement reconciliation.',
    ],
  },
  {
    role: 'Associate Software Developer',
    company: 'CoreCard Software Pvt. Ltd.',
    period: 'Jul 2024 — Jun 2025',
    bullets: [
      'Built .NET Core microservices for archival-primary SQL Server communication — 35% less DB load.',
      'Added retry, timeout and circuit-breaker resiliency patterns for peak-traffic stability.',
      'Automated Swagger-based API docs and testing — 15% faster API testing.',
    ],
    badge: 'Annual Excellence Award · 2025',
  },
  {
    role: 'Software Developer',
    company: 'CoreCard Software Pvt. Ltd.',
    period: 'Jul 2025 — Present',
    bullets: [
      'Built .NET Core microservices with C#, Kafka, Docker/Kubernetes — 30% lower transaction latency.',
      'Led STIP, 3DS and EMV authorization modules — 25% fewer transaction failures.',
      'Optimized SQL Server stored procedures and indexing — 40% faster queries.',
      'Maintained 100% PCI DSS compliance across encryption/decryption services.',
    ],
    badge: 'Employee of the Month · Sept 2025',
  },
]

export const companyMeta = {
  name: 'CoreCard Software Pvt. Ltd.',
  sub: 'A Euronet Company',
  location: 'Bhopal, Madhya Pradesh',
}

export const projects = [
  {
    code: 'PRJ-01',
    name: 'CoreFINITY',
    tag: 'Authorization Engine',
    desc: 'A .NET Core engine routing high-volume ISO 8583 transactions with low-latency, high-availability processing.',
    tech: ['C#', 'SQL Server', 'Redis', 'Kubernetes'],
    impact: '+35% routing efficiency',
  },
  {
    code: 'PRJ-02',
    name: 'CoreCredit',
    tag: 'Web Platform',
    desc: 'An Angular (v10–v18) platform with JWT auth and role-based access control, built on reusable TypeScript components.',
    tech: ['Angular', 'TypeScript', 'JWT', 'RBAC'],
    impact: '10,000+ active users',
  },
  {
    code: 'PRJ-03',
    name: 'Gesture-Controlled Robot',
    tag: 'Robotics · Academic',
    desc: 'A robot that reads human body language to cut the need for text interfaces and GUIs — built with a teammate at Bansal Institute of Science & Technology.',
    tech: ['Robotics', 'Embedded Systems'],
    impact: 'Mar 2021 — Oct 2022',
  },
]

export const achievements = [
  {
    title: 'Robotics Coordinator',
    org: 'Bansal Group of Institutes (BGI)',
    date: 'Sep 2021 — Sep 2022',
    desc: 'Organized and ran the Robo Race event at Bansalotsav 2022 as Event Support Volunteer.',
  },
  {
    title: 'Runner-Up — Web Designing',
    org: 'Bansalotsav',
    date: '2022',
    desc: 'Placed second in the institute-wide web design competition.',
  },
  {
    title: 'Employee of the Month',
    org: 'CoreCard Software',
    date: 'Sept 2025',
    desc: 'Recognized for individual contribution and delivery as Software Developer.',
  },
  {
    title: 'Annual Excellence Award',
    org: 'CoreCard Software',
    date: '2025',
    desc: 'Company-wide recognition for unmatched dedication as Associate Software Developer.',
  },
  {
    title: 'Technical Jury Member',
    org: 'BGI Hackathon',
    date: 'May 2026',
    desc: 'Evaluated technical submissions as jury for the BGI Hackathon.',
  },
]

export const skillTowers = [
  { name: 'C# / .NET Core', pct: 94, group: 'core' },
  { name: 'SQL Server', pct: 92, group: 'core' },
  { name: 'ASP.NET Web API', pct: 88, group: 'core' },
  { name: 'Microservices / Kafka', pct: 85, group: 'core' },
  { name: 'ISO 8583 / STIP / 3DS / EMV', pct: 90, group: 'specialist' },
  { name: 'Docker / Kubernetes', pct: 78, group: 'specialist' },
  { name: 'Angular / TypeScript', pct: 75, group: 'specialist' },
  { name: 'Agentic AI / LLM', pct: 62, group: 'specialist' },
]

export const goals = [
  {
    n: '01',
    t: 'Senior backend role in payments',
    d: 'Architect large-scale authorization and settlement systems as a Senior .NET Developer / Backend Engineer.',
  },
  {
    n: '02',
    t: 'Finish the MBA, go deeper on applied AI',
    d: 'Complete the Data Science & Business Analytics MBA at Shoolini, and keep building with Agentic AI and LLM-integrated systems.',
  },
  {
    n: '03',
    t: 'More technical ownership',
    d: 'Take on greater technical leadership and mentorship within a FinTech engineering team.',
  },
]

// ---------------------------------------------------------------------------
// SCENE MANIFEST — drives the Director. Order carries real chronological
// information here, so numbered scene markers are earned, not decorative.
// duration is in milliseconds of autoplay time for that phase.
// ---------------------------------------------------------------------------
export const SCENES = [
  { id: 'intro', code: '00', label: 'OPENING TITLES', duration: 7000 },
  { id: 'student', code: '01', label: 'IDENTITY VALIDATED', duration: 11000 },
  { id: 'graduation', code: '02', label: 'DEGREE CONFERRED', duration: 8000 },
  { id: 'career', code: '03', label: 'AUTHORIZATION GRANTED', duration: 20000 },
  { id: 'projects', code: '04', label: 'TRANSACTIONS PROCESSED', duration: 16000 },
  { id: 'achievements', code: '05', label: 'AWARDS CEREMONY', duration: 18000 },
  { id: 'mba', code: '06', label: 'CONTINUING EDUCATION', duration: 9000 },
  { id: 'skills', code: '07', label: 'CAPACITY ASSESSED', duration: 14000 },
  { id: 'goals', code: '08', label: 'NEXT CYCLE QUEUED', duration: 10000 },
  { id: 'finale', code: '09', label: 'SETTLEMENT COMPLETE', duration: 999999 },
]

export const totalRuntimeMs = SCENES.reduce(
  (sum, s) => sum + (s.id === 'finale' ? 0 : s.duration),
  0
)
