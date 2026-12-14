import { ProfileConfig } from '../types/portfolio';

/**
 * Central portfolio profile configuration.
 * Update personal metadata, availability, LinkedIn URL, or resume PDF path here.
 */
export const profileConfig: ProfileConfig = {
  name: 'Sudeep Yadav',
  title: 'Backend Engineer | Java & Microservices',
  headlineIntro:
    'I build scalable backend systems and enterprise applications using Java, Spring Boot, and Microservices. My focus is on designing reliable APIs, distributed systems, event-driven architectures, and maintainable backend solutions.',
  avatarUrl: `${import.meta.env.BASE_URL}images/sudeep-profile.jpg`,
  email: 'sudeepy451@gmail.com',
  location: 'Kolkata, India',
  // Engineering tenure from 2023 graduation through present (3+ years).
  experienceSummary: '3+ Years',
  careerFocus: [
    'Java Backend Development',
    'Spring Boot',
    'Microservices',
    'REST APIs',
    'Enterprise Application Development',
  ],
  githubUrl: 'https://github.com/sudeepyadav-dev',
  githubUsername: 'sudeepyadav-dev',
  // Set linkedinUrl to your full profile string (e.g. 'https://www.linkedin.com/in/your-handle') when ready.
  linkedinUrl: null,
  linkedinPlaceholderNote: 'LinkedIn profile URL is configurable in src/data/profile.ts',
  // Place a compiled PDF at public/resume.pdf and set '/resume.pdf' to enable direct PDF download,
  // or leave null to use the built-in printable Resume View (/resume).
  resumePdfPath: null,
  availability: {
    isAvailable: true,
    label: 'Open to Backend Engineering Opportunities',
    detail: 'Java · Spring Boot · Microservices · Distributed Systems',
  },
};
