/**
 * Portfolio Profile, Skills, Experience & Education Data
 * ------------------------------------------------------
 * Update your personal info, social URLs, resume path, skills,
 * experience timeline, and coursework in this single file.
 */

/** Personal details, bio, highlights, and contact integration config */
export const profileData = {
  name: 'Aarav Nair',
  initials: 'AN',
  role: 'CS Undergrad | Full-Stack & Cloud/DevOps Enthusiast',
  roles: [
    'Full-Stack Developer',
    'Cloud & DevOps Enthusiast',
    'Distributed Systems Builder',
    'Open-Source Contributor',
  ],
  heroIntro:
    'Computer Science undergraduate crafting resilient full-stack applications, cloud-native APIs, and automated CI/CD workflows.',
  location: 'Bengaluru, India',
  email: 'aarav.nair.dev@example.com',
  githubUrl: 'https://github.com/aarav-nair-dev',
  linkedinUrl: 'https://www.linkedin.com/in/aarav-nair-cs',
  // Place your PDF in `public/resume.pdf` or replace with an external HTTPS link.
  resumeUrl: 'resume.pdf',
  avatarUrl: 'images/avatar.svg',
  avatarAlt: 'Illustrated developer portrait of Aarav Nair, Computer Science undergraduate',
  availability: 'Open to 2026 SWE & Cloud Internships / New Grad Roles',
  aboutParagraphs: [
    "I'm a final-year B.Tech. Computer Science & Engineering student passionate about building fast, dependable software from frontend interfaces down to containerized cloud infrastructure.",
    'Over the last three years, I have interned on high-throughput backend systems, reached the Smart India Hackathon national finals, and built open-source developer tools focused on observability and real-time collaboration.',
    'Outside coursework, I lead technical workshops for our campus ACM chapter and enjoy benchmarking database queries, automating deployments with GitHub Actions, and exploring applied AI tooling.',
  ],
  highlights: [
    {
      label: 'University',
      value: 'VIT Vellore',
      detail: 'B.Tech. Computer Science (9.14 CGPA)',
      icon: 'university',
    },
    {
      label: 'Graduation',
      value: 'Class of 2026',
      detail: 'Available May 2026 onward',
      icon: 'graduation',
    },
    {
      label: 'Focus Areas',
      value: 'Full-Stack & Cloud',
      detail: 'React, Go/Node.js, Kubernetes, AWS',
      icon: 'focus',
    },
    {
      label: 'Location',
      value: 'Bengaluru, India',
      detail: 'Open to remote & relocation',
      icon: 'location',
    },
  ],
  contact: {
    // 1. Formspree: Create a free form at https://formspree.io and paste its endpoint URL below.
    //    Example: 'https://formspree.io/f/xyzkabcd'
    formspreeEndpoint: '',
    // 2. EmailJS (optional alternative): Fill in your IDs from https://www.emailjs.com
    emailJs: {
      serviceId: '',
      templateId: '',
      publicKey: '',
    },
  },
};

/** Skills grouped into 5 categories */
export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming & query languages',
    skills: [
      { name: 'TypeScript', icon: 'code' },
      { name: 'JavaScript (ES2024)', icon: 'terminal' },
      { name: 'Python', icon: 'cpu' },
      { name: 'Go', icon: 'zap' },
      { name: 'Java', icon: 'coffee' },
      { name: 'C++', icon: 'binary' },
      { name: 'SQL', icon: 'database' },
      { name: 'Bash', icon: 'terminal' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Accessible, responsive user interfaces',
    skills: [
      { name: 'React', icon: 'atom' },
      { name: 'Next.js', icon: 'globe' },
      { name: 'Tailwind CSS', icon: 'palette' },
      { name: 'Vite', icon: 'zap' },
      { name: 'Framer Motion', icon: 'sparkles' },
      { name: 'HTML5 & CSS3', icon: 'layout' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, data stores & distributed services',
    skills: [
      { name: 'Node.js', icon: 'server' },
      { name: 'FastAPI', icon: 'rocket' },
      { name: 'Express / Fastify', icon: 'layers' },
      { name: 'PostgreSQL', icon: 'database' },
      { name: 'Redis', icon: 'gauge' },
      { name: 'REST & WebSockets', icon: 'network' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud / DevOps',
    subtitle: 'Containers, orchestration & CI/CD',
    skills: [
      { name: 'Docker', icon: 'box' },
      { name: 'Kubernetes', icon: 'boxes' },
      { name: 'AWS (EC2, S3, ECS)', icon: 'cloud' },
      { name: 'GitHub Actions', icon: 'workflow' },
      { name: 'Terraform', icon: 'blocks' },
      { name: 'Nginx', icon: 'shield' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Observability, testing & daily workflow',
    skills: [
      { name: 'Git & GitHub', icon: 'git' },
      { name: 'Linux', icon: 'terminal' },
      { name: 'Prometheus & Grafana', icon: 'activity' },
      { name: 'Postman', icon: 'send' },
      { name: 'VS Code', icon: 'code' },
      { name: 'Jest & Pytest', icon: 'check' },
    ],
  },
];

/** Internships, hackathons, certifications, and awards */
export const experiences = [
  {
    id: 'finstack-intern',
    type: 'Internship',
    title: 'Software Engineering Intern — Cloud & Backend',
    organization: 'FinStack Systems',
    location: 'Bengaluru, India',
    period: 'May 2026 – Jul 2026',
    highlights: [
      'Architected an idempotent webhook ingestion pipeline in Go and Redis, processing 250k+ daily events with zero duplicate ledger writes.',
      'Reduced Docker image sizes by 62% using multi-stage Alpine builds and automated staging rollouts via GitHub Actions.',
      'Instrumented OpenTelemetry spans across 4 payment microservices, uncovering an N+1 SQL query that cut p95 checkout latency by 38%.',
    ],
  },
  {
    id: 'sih-finalist',
    type: 'Hackathon',
    title: 'Smart India Hackathon — National Finalist (Top 5)',
    organization: 'Ministry of Education Innovation Cell',
    location: 'National Level (36-Hour Finals)',
    period: 'Dec 2025',
    highlights: [
      'Led a 6-member engineering team to build an offline-first telemetry & emergency routing web platform for rural transit grids.',
      'Selected among top 5 teams out of 450+ institutional entries for clean system architecture and live edge-failover demo.',
    ],
  },
  {
    id: 'campusorbit-intern',
    type: 'Internship',
    title: 'Full-Stack Developer Intern',
    organization: 'CampusOrbit EdTech',
    location: 'Remote',
    period: 'May 2025 – Jul 2025',
    highlights: [
      'Rebuilt the student analytics dashboard in React, TypeScript, and Tailwind CSS, lifting Lighthouse Performance score from 64 to 97.',
      'Implemented role-based JWT authentication and PostgreSQL materialized views powering course completion reports.',
    ],
  },
  {
    id: 'aws-ccp-cert',
    type: 'Certification',
    title: 'AWS Certified Cloud Practitioner (CLF-C02)',
    organization: 'Amazon Web Services',
    location: 'Credential Verified',
    period: 'Feb 2025',
    highlights: [
      'Validated foundational proficiency in AWS compute, IAM least-privilege security, VPC networking, and cloud cost optimization.',
    ],
    credentialUrl: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  },
  {
    id: 'acm-chapter-award',
    type: 'Award',
    title: 'Best Technical Project & ACM Chapter Lead',
    organization: 'VIT ACM Student Chapter',
    location: 'Vellore, India',
    period: '2024 – 2025',
    highlights: [
      'Mentored 120+ freshmen across 6 hands-on Git, Docker, and React bootcamps.',
      'Awarded 1st place at HackVortex 2024 among 90 teams for building an automated accessibility & contrast linter.',
    ],
  },
];

/** Academic degrees and coursework */
export const educationList = [
  {
    degree: 'Bachelor of Technology (B.Tech.) in Computer Science & Engineering',
    institution: 'Vellore Institute of Technology (VIT)',
    location: 'Vellore, Tamil Nadu, India',
    period: '2022 – 2026',
    gpa: '9.14 / 10.0 CGPA',
    honors: "Dean's Merit List (2023, 2024, 2025) • Technical Lead, ACM Student Chapter",
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Distributed Systems',
      'Cloud Computing & DevOps',
      'Object-Oriented Design',
      'Machine Learning Fundamentals',
    ],
  },
];
