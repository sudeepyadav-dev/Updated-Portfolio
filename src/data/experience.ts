import { ExperienceItem } from '../types/portfolio';

/**
 * Project-based backend engineering experience timeline.
 * Organization/company names are intentionally omitted for now and can be
 * populated via the optional `organization` field whenever ready.
 */
export const experienceTimeline: ExperienceItem[] = [
  {
    id: 'c3-hrms-experience',
    projectTitle: 'Caerus Control Centre (C3 HRMS)',
    domain: 'Enterprise HR & Workflow Microservices',
    period: 'Enterprise Microservices Project',
    role: 'Java Backend Engineer',
    isRoleConfigurable: true,
    projectSlug: 'caerus-control-centre',
    summary:
      'Engineered backend microservices for an enterprise Human Resource Management System covering leave policies, centralized authentication, recruitment pipelines, attendance, and unified approval worklists.',
    responsibilities: [
      'Built and maintained Spring Boot REST APIs across modular HR domain services including Leave Management, Authentication, Recruitment, and Worklist.',
      'Implemented JWT and LDAP authentication flows alongside role-based access enforcement at the API Gateway.',
      'Designed SQL Server relational schemas with Spring Data JPA/Hibernate, Redis caching, and Kafka event-driven communication.',
      'Implemented policy validation rules, holiday calendar checks, automatic leave rejection scheduling, and the Transactional Outbox Pattern.',
    ],
    contributions: [
      'Delivered backend service logic, REST endpoints, and event-driven integrations across core HRMS workflows.',
      'Ensured reliable state-and-event persistence without dual-write inconsistencies using transactional outbox records.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'Apache Kafka',
      'SQL Server',
      'Redis',
      'Docker',
    ],
    configNote:
      'Company/organization name is intentionally omitted and can be added later in src/data/experience.ts.',
  },
  {
    id: 'hotel-management-experience',
    projectTitle: 'Hotel Management System',
    domain: 'Hospitality, Room Inventory & Booking Backend',
    period: 'Backend Domain Project',
    role: 'Java Backend Developer',
    isRoleConfigurable: true,
    projectSlug: 'hotel-management-system',
    summary:
      'Developed backend services for hospitality operations including room inventory management, reservation workflows, guest check-in/check-out lifecycle, billing records, and availability queries.',
    responsibilities: [
      'Designed RESTful APIs in Java and Spring Boot for room availability lookup, booking creation, cancellations, and guest records.',
      'Modeled relational database tables for rooms, rate plans, reservations, invoices, and operational status transitions.',
      'Implemented transactional booking checks to prevent overlapping room reservations and keep inventory counts accurate.',
      'Added role-based access controls separating front-desk staff, managers, and guest-facing operations.',
    ],
    contributions: [
      'Implemented core reservation lifecycle APIs, validation rules, and relational persistence layers.',
      'Structured clean DTO contracts, exception handling, and Postman/Swagger API verification suites.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA',
      'PostgreSQL / MySQL',
      'REST APIs',
      'Swagger / OpenAPI',
    ],
    configNote:
      'Project-focused entry; organization/timeline details are configurable in src/data/experience.ts.',
  },
  {
    id: 'healthcare-domain-experience',
    projectTitle: 'Healthcare Domain System',
    domain: 'Healthcare Operations & Patient Workflow Backend',
    period: 'Healthcare Domain Project',
    role: 'Java Backend Developer',
    isRoleConfigurable: true,
    projectSlug: 'healthcare-domain-system',
    summary:
      'Worked on backend modules supporting healthcare domain workflows including patient registration, appointment scheduling, doctor availability, clinical record tracking, and secure role-based access.',
    responsibilities: [
      'Implemented Java and Spring Boot backend APIs for patient profiles, appointment slots, and clinical workflow states.',
      'Enforced strict role-based security boundaries for administrative staff, doctors, and authorized operational users.',
      'Built relational schemas and JPA queries for patient visits, scheduling rules, and audit-friendly status updates.',
      'Applied structured validation, global exception handling, and modular service layering for maintainable backend code.',
    ],
    contributions: [
      'Built backend API endpoints, domain validations, and persistence logic for healthcare scheduling and patient workflows.',
      'Maintained clean separation between controller contracts, business rules, and database entities.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Hibernate',
      'Spring Data JPA',
      'SQL / Relational DB',
      'JWT Authentication',
      'Maven',
    ],
    configNote:
      'Project-focused entry; organization/timeline details are configurable in src/data/experience.ts.',
  },
];
