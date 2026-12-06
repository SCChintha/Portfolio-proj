/**
 * Projects Data File
 * ------------------
 * Edit or append project objects to the `projects` array below to showcase new work.
 * Categories supported by the filter bar: 'All' | 'Backend' | 'Web'
 * Thumbnails live inside `public/images/projects/` and are referenced relative to `public/`.
 */

export const PROJECT_CATEGORIES = ['All', 'Backend', 'Web'];

/**
 * Array of portfolio project objects rendered in the Projects section and modal.
 */
export const projects = [
  {
    id: 'skill-intelligence-platform-sih26101',
    title: 'Skill Intelligence & Learning Platform (SIH26101)',
    category: 'Backend',
    description:
      'Backend-driven skill intelligence and learning path platform engineered during the Smart India Hackathon internal round at K L University.',
    thumbnail: 'images/projects/sih26101.svg',
    thumbnailAlt:
      'Skill Intelligence & Learning Platform architecture showing Spring Boot REST APIs, layered services, and relational persistence',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'MySQL', 'REST APIs'],
    liveUrl: '',
    githubUrl: 'https://github.com/SCChintha',
    featured: true,
    details: {
      problem:
        'Learners and academic teams lacked a structured backend system capable of tracking individual competencies, mapping skill gaps, and orchestrating guided learning path workflows cleanly.',
      solution:
        'Built modular RESTful backend services using Java and Spring Boot following a clean Controller–Service–Repository architecture backed by structured relational storage.',
      features: [
        'User & Skill Management APIs handling learner profiles and competency tracking',
        'Structured learning path workflows and progress record endpoints',
        'Input validation and consistent error-handling across REST controllers',
        'Relational schema engineered for reliable queries across users and skills',
      ],
      architecture: [
        'REST Controller layer exposes typed endpoints for learner profiles and skill paths',
        'Service layer encapsulates business rules, validation, and learning progress updates',
        'Repository layer manages relational persistence in PostgreSQL / MySQL',
        'Developed collaboratively within a 6-member engineering team using Git workflows',
      ],
      outcome:
        'Delivered a modular, maintainable Spring Boot backend prototype presented in the Smart India Hackathon (SIH26101) internal round at K L University.',
    },
  },
  {
    id: 'attendance-monitoring-analytics-sih25016',
    title: 'Automated Student Attendance & Analytics System (SIH25016)',
    category: 'Backend',
    description:
      'Institutional attendance tracking and administrative analytics platform built for the Government of Punjab problem statement in SIH.',
    thumbnail: 'images/projects/sih25016.svg',
    thumbnailAlt:
      'Automated Student Attendance Monitoring & Analytics System showing ingestion APIs, MySQL schema, and analytics dashboard flow',
    tech: ['Java', 'Spring Boot', 'MySQL', 'REST APIs'],
    liveUrl: '',
    githubUrl: 'https://github.com/SCChintha',
    featured: true,
    details: {
      problem:
        'Large educational institutions needed a dependable way to automate student attendance ingestion and surface timely attendance analytics for administrators.',
      solution:
        'Led backend architecture and team coordination to build Spring Boot REST services and a normalized MySQL data model for attendance capture and reporting.',
      features: [
        'Automated attendance ingestion endpoints built with Java and Spring Boot',
        'Administrative analytics & monitoring REST APIs for course-level reporting',
        'Normalized MySQL schema storing student, course, and session attendance logs',
        'Coordinated Git branching, pull requests, and integration across the team',
      ],
      architecture: [
        'Spring Boot API layer validates incoming attendance batches and reporting queries',
        'Service layer aggregates attendance percentages and threshold alerts',
        'MySQL relational tables index student, course, and timestamp records cleanly',
        'Structured repository workflow coordinated as Team Lead & Backend Developer',
      ],
      outcome:
        'Selected for and presented at the Smart India Hackathon (SIH25016) internal round at K L University with end-to-end attendance ingestion and analytics reporting.',
    },
  },
  {
    id: 'indian-constitution-awareness-app',
    title: 'Indian Constitution Awareness Web Application',
    category: 'Web',
    description:
      'Interactive civic-tech educational platform presenting constitutional articles, fundamental rights, and duties built during a college hackathon.',
    thumbnail: 'images/projects/constitution.svg',
    thumbnailAlt:
      'Indian Constitution Awareness Web Application showing interactive constitutional articles UI connected to Spring Boot REST services',
    tech: ['Java', 'Spring Boot', 'MySQL', 'HTML5', 'CSS3', 'REST APIs'],
    liveUrl: '',
    githubUrl: 'https://github.com/SCChintha',
    featured: true,
    details: {
      problem:
        'Exploring constitutional articles, fundamental rights, and civic duties often feels dense when presented as static text documents rather than searchable interactive views.',
      solution:
        'Built a full-stack educational web application pairing a clean, responsive HTML5/CSS3 interface with Spring Boot REST APIs and MySQL content storage.',
      features: [
        'Interactive, responsive frontend organizing constitutional articles, rights, and duties',
        'Spring Boot REST API layer serving structured civic content and user interactions',
        'MySQL database integration for persistent educational content and records',
        'Rapid end-to-end hackathon prototyping and full-stack integration',
      ],
      architecture: [
        'Responsive HTML5 & CSS3 views present categorized constitutional sections',
        'RESTful Spring Boot backend serves filtered articles, rights, and quiz/interaction data',
        'MySQL database stores structured civic topics and platform interaction records',
        'Clean API contract connecting frontend navigation directly to backend persistence',
      ],
      outcome:
        'Shipped a working full-stack civic education platform within hackathon time constraints at K L University, demonstrating end-to-end Java backend and web integration.',
    },
  },
];
