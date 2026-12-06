/**
 * Portfolio Profile, Skills, Experience (Internships / Hackathons / Certifications) & Education Data
 * ---------------------------------------------------------------------------------------------------
 * Update your personal info, social links, resume path, skills,
 * sectioned experience entries, and academic details in this file.
 */

/** Personal details, bio, highlights, and contact integration config */
export const profileData = {
  name: 'Chintha Sai Charan',
  initials: 'CSC',
  role: 'Software Engineering | Backend Engineering | Distributed Systems',
  roles: [
    'Engineering Backend Systems with Java',
    'Designing Microservices with Spring Boot',
    'Algorithmic Problem Solving (200+ LeetCode)',
    'Building AI Applications with Spring AI',
    'Cloud Native & DevOps Engineering',
  ],
  heroIntro:
    'Engineering scalable backend systems, solving complex algorithmic problems, and building intelligent applications with Java, Spring Boot, Microservices, and Cloud-Native DevOps.',
  location: 'Andhra Pradesh, India (KLEF)',
  email: 'saicharan.chintha2889@gmail.com',
  githubUrl: 'https://github.com/SCChintha',
  linkedinUrl: 'https://www.linkedin.com/in/saicharanchintha2889/',
  leetcodeUrl: 'https://leetcode.com/',
  codechefUrl: 'https://www.codechef.com/',
  // Place your PDF in `public/resume.pdf` or replace with an external HTTPS link.
  resumeUrl: 'resume.pdf',
  avatarUrl: 'images/avatar.svg',
  avatarAlt: 'Illustrated developer portrait of Chintha Sai Charan, Computer Science undergraduate',
  availability: "B.Tech. CSE (2024–2028) • Open to Backend & Cloud SWE Internships",
  heroSpec: {
    degree: "B.Tech. CSE '28 (KLEF)",
    cgpa: '9.38 / 10',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    currentlyExploring: 'Spring AI, Microservices & RAG',
  },
  aboutParagraphs: [
    "I'm a Computer Science undergraduate at Koneru Lakshmaiah Education Foundation (KLEF), specializing in Cloud Native Application Engineering and DevOps with Honors in Embedded Systems & Edge Intelligence.",
    'My engineering focus spans backend application development, microservices architecture, algorithmic problem-solving in Java (200+ LeetCode solved, CodeChef 2-Star), and cloud infrastructure.',
    "I work primarily with Java and the Spring ecosystem — building clean, maintainable services with Spring Boot, Spring Data JPA, OpenFeign, and API Gateways — while exploring Spring AI, LLMs, Ollama, and RAG with PostgreSQL pgvector. Outside engineering, I enjoy graphic design, competitive badminton, fitness, and travel.",
  ],
  highlights: [
    {
      label: 'Institution',
      value: 'KLEF (K L University)',
      detail: 'B.Tech. CSE • 9.38 / 10 CGPA',
      icon: 'university',
    },
    {
      label: 'Academic Period',
      value: '2024 – 2028',
      detail: 'Cloud Native & DevOps Specialization',
      icon: 'graduation',
    },
    {
      label: 'Core Focus',
      value: 'Java & Spring Boot',
      detail: 'Microservices, Cloud & Spring AI',
      icon: 'focus',
    },
    {
      label: 'Problem Solving',
      value: '200+ LeetCode',
      detail: 'CodeChef 2-Star • DSA in Java',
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

/** Skills grouped into 5 clear categories */
export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming & query languages',
    skills: [
      { name: 'Java (Primary)', icon: 'coffee' },
      { name: 'C', icon: 'binary' },
      { name: 'Python', icon: 'cpu' },
      { name: 'JavaScript', icon: 'terminal' },
      { name: 'SQL', icon: 'database' },
      { name: 'HTML5 & CSS3', icon: 'layout' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & AI Engineering',
    subtitle: 'APIs, microservices, persistence & Spring AI',
    skills: [
      { name: 'Spring Boot', icon: 'server' },
      { name: 'Microservices & OpenFeign', icon: 'network' },
      { name: 'Spring Data JPA & Hibernate', icon: 'layers' },
      { name: 'Spring AI (RAG & LLMs)', icon: 'sparkles' },
      { name: 'RESTful APIs & Gateway', icon: 'globe' },
      { name: 'Node.js', icon: 'rocket' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern responsive web interfaces',
    skills: [
      { name: 'React', icon: 'atom' },
      { name: 'Vite', icon: 'zap' },
      { name: 'Tailwind CSS', icon: 'palette' },
      { name: 'HTML5', icon: 'code' },
      { name: 'CSS3', icon: 'layout' },
      { name: 'Responsive Design', icon: 'globe' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud / DevOps',
    subtitle: 'Cloud platforms, containers & CI/CD',
    skills: [
      { name: 'AWS (EC2)', icon: 'cloud' },
      { name: 'Microsoft Azure', icon: 'cloud' },
      { name: 'Docker', icon: 'box' },
      { name: 'Kubernetes', icon: 'boxes' },
      { name: 'GitHub Actions', icon: 'workflow' },
      { name: 'Linux', icon: 'terminal' },
    ],
  },
  {
    id: 'tools',
    title: 'Databases & Tools',
    subtitle: 'Data stores, vector search & dev workflow',
    skills: [
      { name: 'MySQL', icon: 'database' },
      { name: 'PostgreSQL & pgvector', icon: 'database' },
      { name: 'SQL Server', icon: 'server' },
      { name: 'Maven', icon: 'blocks' },
      { name: 'Postman', icon: 'send' },
      { name: 'Git & GitHub', icon: 'git' },
      { name: 'Ollama (Local LLMs)', icon: 'cpu' },
    ],
  },
];

/**
 * Section 1: Internships
 * Add completed or upcoming internship entries here.
 */
export const internships = [];

/**
 * Section 2: Hackathons
 * Hackathon participation, leadership, and team engineering entries.
 */
export const hackathons = [
  {
    id: 'sih-26101',
    title: 'Smart India Hackathon (SIH26101) — Internal Round',
    organization: 'K L University (KLEF)',
    role: 'Backend Developer (6-Member Team)',
    period: 'SIH26101',
    highlights: [
      'Engineered a backend-driven Skill Intelligence & Learning Platform handling learner profiles, skill tracking, and learning path workflows.',
      'Designed modular Spring Boot controllers and layered Controller–Service–Repository APIs backed by PostgreSQL / MySQL.',
    ],
  },
  {
    id: 'sih-25016',
    title: 'Smart India Hackathon (SIH25016) — Internal Round',
    organization: 'K L University • Problem Statement for Govt. of Punjab',
    role: 'Team Lead & Backend Developer',
    period: 'SIH25016',
    highlights: [
      'Led repository management and feature coordination for an Automated Student Attendance Monitoring & Analytics System.',
      'Built Java and Spring Boot REST endpoints with a normalized MySQL schema for student, course, and administrative analytics workflows.',
    ],
  },
  {
    id: 'constitution-hackathon',
    title: 'College Civic-Tech Hackathon — Indian Constitution App',
    organization: 'K L University (KLEF)',
    role: 'Full-Stack & Backend Developer',
    period: 'College Hackathon',
    highlights: [
      'Built an interactive educational web application presenting structured constitutional articles, fundamental rights, and duties.',
      'Integrated a responsive HTML5/CSS3 frontend with Spring Boot REST APIs and MySQL persistence.',
    ],
  },
];

/**
 * Section 3: Certifications & Achievements
 * Academic honors, certifications, and competitive programming milestones.
 */
export const certifications = [
  {
    id: 'leetcode-200',
    category: 'Competitive Coding',
    title: '200+ Algorithmic Problems Solved (Java)',
    issuer: 'LeetCode',
    period: 'Ongoing',
    highlights: [
      'Consistent DSA practice across Arrays, Strings, HashMaps, Trees, Heaps, Sliding Window, Two Pointers, Backtracking, and Dynamic Programming.',
    ],
    credentialUrl: 'https://leetcode.com/',
  },
  {
    id: 'codechef-2star',
    category: 'Competitive Coding',
    title: 'CodeChef 2-Star Competitive Programmer',
    issuer: 'CodeChef',
    period: 'Verified Rating',
    highlights: [
      'Evaluates constraints, edge cases, and time/space complexity optimization under timed contest environments.',
    ],
    credentialUrl: 'https://www.codechef.com/',
  },
  {
    id: 'klef-specialization',
    category: 'Academic Track',
    title: 'Cloud Native Application Engineering & DevOps Specialization',
    issuer: 'Koneru Lakshmaiah Education Foundation (KLEF)',
    period: '2024 – 2028',
    highlights: [
      'Pursuing B.Tech. CSE with 9.38 / 10 CGPA and Honors in Embedded Systems & Edge Intelligence.',
    ],
  },
];

/** Academic degrees and coursework */
export const educationList = [
  {
    degree: 'Bachelor of Technology (B.Tech.) — Computer Science and Engineering',
    institution: 'Koneru Lakshmaiah Education Foundation (KLEF / K L University)',
    location: 'Andhra Pradesh, India',
    period: '2024 – 2028',
    gpa: '9.38 / 10 CGPA',
    honors:
      'Specialization: Cloud Native Application Engineering & DevOps • Honors: Embedded Systems & Edge Intelligence',
    coursework: [
      'Data Structures & Algorithms (Java)',
      'Object-Oriented Programming',
      'Spring Boot & Microservices',
      'Database Management Systems (MySQL & PostgreSQL)',
      'Cloud Infrastructure (AWS & Azure)',
      'Docker & Kubernetes Orchestration',
      'CI/CD with GitHub Actions',
      'Generative AI, Spring AI & RAG (pgvector)',
    ],
  },
];
