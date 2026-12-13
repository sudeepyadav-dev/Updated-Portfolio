import { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    slug: 'caerus-control-centre',
    id: 'c3-hrms',
    title: 'Caerus Control Centre (C3 HRMS)',
    subtitle: 'Enterprise Human Resource Management System & Multi-Service Platform',
    category: 'Enterprise Microservices Platform',
    featured: true,
    overview:
      'Caerus Control Centre (C3 HRMS) is an enterprise-grade Human Resource Management System engineered to unify employee lifecycle operations, attendance tracking, leave workflows, recruitment pipelines, centralized authentication, and internal organizational worklists across modular backend services.',
    businessProblem:
      'Growing organizations often struggle with fragmented HR tools where employee records, leave approvals, attendance logs, and recruitment stages live in disconnected systems, causing inconsistent permissions, manual approvals, and synchronization delays.',
    solution:
      'Designed as a microservice-oriented enterprise platform powered by Spring Boot services, SQL Server persistence, Redis caching, Kafka event-driven communication, Dockerized deployment, and an Angular frontend client communicating through secured APIs.',
    architectureSummary:
      'Multi-service backend architecture with centralized edge authentication, domain-isolated Spring Boot microservices, SQL Server relational storage, Redis caching for fast lookups, and Apache Kafka for asynchronous cross-service domain events.',
    architectureFlow: [
      'Angular UI Client -> API Gateway & Auth Validation',
      'API Gateway -> Domain Microservices (Employee, Leave, Attendance, Recruitment, Worklist)',
      'Services -> SQL Server (Transactional Data) + Redis (Cache / Token Metadata)',
      'Domain Events -> Apache Kafka -> Event Service & Downstream Consumers',
    ],
    techStack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'SQL Server',
      'Apache Kafka',
      'Redis',
      'Docker',
      'Angular',
    ],
    modules: [
      {
        name: 'Authentication Service',
        responsibility: 'Centralized JWT & LDAP login, RBAC claims, and service-to-service token issuance.',
      },
      {
        name: 'Employee Service',
        responsibility: 'Core employee directory, reporting hierarchy, profile metadata, and org structure.',
      },
      {
        name: 'Leave Management Service',
        responsibility: 'Leave applications, multi-level approval workflow, policy validation, and balance tracking.',
      },
      {
        name: 'Attendance Service',
        responsibility: 'Daily check-in/out logs, shift status tracking, and regularization workflows.',
      },
      {
        name: 'Recruitment Management',
        responsibility: 'Job requisitions, candidate tracking, interview scheduling, assessments, and offers.',
      },
      {
        name: 'Worklist Service',
        responsibility: 'Unified actionable task inbox aggregating pending approvals across HR workflows.',
      },
      {
        name: 'Event Service',
        responsibility: 'Consumes and dispatches domain events for notifications and cross-module state sync.',
      },
    ],
    majorFeatures: [
      'Centralized identity, role-based access control (RBAC), and gateway-enforced security.',
      'Modular domain separation across Employee, Leave, Attendance, Recruitment, Worklist, and Event services.',
      'Event-driven state propagation via Apache Kafka so services remain decoupled.',
      'Containerized service packaging with Docker for consistent environment parity.',
    ],
    myContribution: [
      'Worked on backend microservice modules in Java and Spring Boot, focusing on business logic, REST API endpoints, and database persistence.',
      'Contributed to cross-service data flows across Leave Management, Authentication, Recruitment, and Worklist components.',
      'Implemented DTO validations, JPA entity relationships, transactional boundaries, and Kafka integration patterns.',
    ],
    ownershipBoundaryNote:
      'C3 HRMS is a multi-module enterprise platform built collaboratively. Module scope above represents the full platform architecture, while "My Contribution" highlights backend areas directly worked on (editable in src/data/projects.ts).',
    apiAndIntegrations: [
      { method: 'POST', path: '/api/auth/login', purpose: 'Authenticates user credentials (LDAP/local) and issues signed JWT.' },
      { method: 'GET', path: '/api/employees/{id}', purpose: 'Retrieves employee hierarchy and department metadata for downstream services.' },
      { method: 'POST', path: '/api/leaves/apply', purpose: 'Submits leave request, triggers validation, and emits workflow task event.' },
      { method: 'EVENT', path: 'kafka://hr.domain.events', purpose: 'Propagates leave, recruitment, and worklist lifecycle events asynchronously.' },
    ],
    engineeringChallenges: [
      'Maintaining data consistency between relational database updates and Kafka event publication across service boundaries.',
      'Ensuring downstream services receive verified user/role context without duplicating authentication logic.',
      'Structuring clean API contracts across seven interconnected modules while keeping deployments independent.',
    ],
    keyLearnings: [
      'Clear bounded contexts prevent tightly coupled monoliths disguised as microservices.',
      'Consistent error envelopes and OpenAPI contracts drastically reduce frontend-backend integration friction.',
      'Idempotent event consumers and outbox persistence are essential when multiple services react to HR state changes.',
    ],
  },
  {
    slug: 'leave-management-service',
    id: 'leave-service',
    title: 'Leave Management Service',
    subtitle: 'Policy-Driven Leave Workflow, Automated Scheduler & Outbox Event Service',
    category: 'Core Domain Microservice',
    featured: true,
    overview:
      'A dedicated Spring Boot microservice handling the complete employee leave lifecycle—from balance calculation and policy rule validation to manager approval routing, holiday calendar synchronization, scheduled auto-rejection, and reliable event publishing.',
    businessProblem:
      'Manual leave tracking causes balance discrepancies, overlapping leave conflicts, missed manager approvals, and missed event notifications when a database commit succeeds but a message broker publish fails.',
    solution:
      'Implemented a transactional Spring Boot service enforcing leave policies at submission time, integrating holiday calendars, running scheduled expiration checks for stale requests, and persisting domain events via the Transactional Outbox Pattern before publishing to Kafka.',
    architectureSummary:
      'Layered Spring Boot service with REST controllers, domain policy validators, JPA/SQL Server transactions writing both leave state and outbox records atomically, and a scheduled outbox relay publishing to Kafka.',
    architectureFlow: [
      'Employee Request -> REST Controller & DTO Validation',
      'Policy Validator (Balance + Holiday Calendar + Overlap Check)',
      'Single DB Transaction -> Leave Table + Outbox Event Table',
      'Outbox Relay / Scheduler -> Apache Kafka -> Notification & Worklist Consumers',
    ],
    techStack: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'SQL Server',
      'Apache Kafka',
      'Transactional Outbox Pattern',
      'Spring Scheduler',
      'OpenFeign',
    ],
    majorFeatures: [
      'Leave application, cancellation, and manager approval/rejection workflow.',
      'Real-time leave balance management with accrual and deduction tracking.',
      'Configurable leave policy validation (notice periods, max consecutive days, overlapping dates).',
      'Holiday calendar integration to exclude non-working days from leave day deductions.',
      'Automatic leave rejection scheduler for unapproved requests past policy deadlines.',
      'Kafka event publishing backed by the Transactional Outbox Pattern.',
    ],
    myContribution: [
      'Implemented leave policy validation rules, balance calculation logic, and holiday calendar exclusion checks.',
      'Built REST APIs for leave submission, approval actions, and balance queries using Spring Data JPA.',
      'Implemented the automatic leave rejection scheduler and Transactional Outbox event persistence for Kafka.',
    ],
    ownershipBoundaryNote:
      'Core service capabilities reflect the Leave Management Service design; individual backend contributions focus on policy logic, scheduler, APIs, and outbox-backed event publishing.',
    apiAndIntegrations: [
      { method: 'POST', path: '/api/v1/leaves', purpose: 'Validates policy rules, deducts/reserves balance, and creates leave request.' },
      { method: 'PATCH', path: '/api/v1/leaves/{id}/decision', purpose: 'Processes manager approval or rejection and records outbox event.' },
      { method: 'GET', path: '/api/v1/leaves/balances/{employeeId}', purpose: 'Returns current leave quotas by leave type.' },
      { method: 'EVENT', path: 'kafka://leave.status.changed', purpose: 'Notifies Worklist and Notification services of leave status transitions.' },
    ],
    engineeringChallenges: [
      'Avoiding dual-write inconsistency where SQL Server commits a leave approval but Kafka is temporarily unreachable.',
      'Accurately computing working leave days across regional holiday calendars and weekend rules.',
      'Ensuring scheduled auto-rejection jobs execute idempotently without double-crediting leave balances.',
    ],
    keyLearnings: [
      'The Transactional Outbox Pattern eliminates dual-write race conditions without requiring distributed 2PC transactions.',
      'Keeping policy rules explicit and unit-tested avoids brittle conditional sprawl as HR policies evolve.',
    ],
  },
  {
    slug: 'authentication-service',
    id: 'auth-service',
    title: 'Authentication Service',
    subtitle: 'Centralized Identity, JWT + LDAP Integration & Gateway Security',
    category: 'Security & Identity Service',
    featured: true,
    overview:
      'Centralized authentication and authorization service built with Spring Security to secure user logins and inter-service communication across the microservices ecosystem via JWT, LDAP directory integration, and API Gateway verification.',
    businessProblem:
      'Enterprise applications with multiple independent backend services cannot duplicate user credential verification or manage inconsistent session states across every microservice.',
    solution:
      'Built a stateless JWT-based Authentication Service integrated with enterprise LDAP authentication, fine-grained role-based authorization, service-to-service token issuance, and centralized enforcement at the API Gateway.',
    architectureSummary:
      'API Gateway intercepts incoming traffic, validates JWT signatures/claims, and routes requests with propagated security context; the Authentication Service handles credential verification against LDAP/DB and issues signed tokens.',
    architectureFlow: [
      'Client Credentials -> API Gateway -> Authentication Service',
      'Authentication Service -> LDAP Directory / User Store Verification',
      'Signed JWT (User Roles + Claims) -> Returned to Client',
      'Subsequent Requests -> Gateway JWT Filter -> Downstream Microservices',
    ],
    techStack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'LDAP',
      'Spring Cloud Gateway',
      'Redis',
      'SQL Server',
    ],
    majorFeatures: [
      'Stateless JWT-based authentication with signed claims and expiration controls.',
      'Enterprise LDAP authentication integration for corporate directory credentials.',
      'Role-based authorization (RBAC) enforced at gateway and method levels.',
      'Service-to-service token generation for trusted internal microservice communication.',
      'Spring Security filter chain integration and API Gateway authentication.',
    ],
    myContribution: [
      'Worked on Spring Security configuration, JWT token generation/validation utilities, and role extraction logic.',
      'Integrated LDAP authentication checks and API Gateway security filter propagation.',
      'Implemented service-to-service token handling so internal Feign clients authenticate securely.',
    ],
    ownershipBoundaryNote:
      'Security policies and directory infrastructure are organization-wide; contributions focus on Spring Security filters, JWT lifecycle, LDAP integration, and gateway auth flows.',
    apiAndIntegrations: [
      { method: 'POST', path: '/api/v1/auth/token', purpose: 'Validates user via LDAP/store and returns signed JWT access token.' },
      { method: 'POST', path: '/api/v1/auth/service-token', purpose: 'Issues scoped internal token for authorized service-to-service calls.' },
      { method: 'GET', path: '/api/v1/auth/verify', purpose: 'Validates active token claims and role mappings when queried.' },
    ],
    engineeringChallenges: [
      'Handling both interactive user tokens and internal service-to-service authentication cleanly without bypassing RBAC.',
      'Mapping external LDAP directory groups into standardized application roles consistently.',
    ],
    keyLearnings: [
      'Centralizing token verification at the API Gateway while keeping lightweight claim parsing in services balances performance and defense-in-depth.',
      'Clear separation between authentication (who you are) and authorization (what role permits) simplifies microservice security audits.',
    ],
  },
  {
    slug: 'recruitment-management',
    id: 'recruitment-service',
    title: 'Recruitment Management',
    subtitle: 'End-to-End Hiring Pipeline, Assessments, Documents & Onboarding Backend',
    category: 'Enterprise Workflow Service',
    featured: false,
    overview:
      'Backend service powering the full hiring lifecycle—from job requisition publishing and candidate tracking to interview scheduling, assessment evaluation, document verification, offer issuance, and onboarding handoff.',
    businessProblem:
      'Hiring teams rely on spreadsheets and email threads across HR, interviewers, and candidates, making stage tracking, document storage, and onboarding handoff error-prone.',
    solution:
      'Structured a stateful candidate pipeline in Spring Boot with well-defined stage transitions, document metadata persistence, interview/assessment tracking, and onboarding integration hooks into the Employee Service.',
    architectureSummary:
      'Domain-driven Spring Boot service managing hiring requisitions, candidate state machines, S3/object document references, and downstream onboarding triggers.',
    architectureFlow: [
      'Job Posting -> Candidate Application Submission',
      'Screening & Assessments -> Interview Scheduling',
      'Document Verification -> Offer Generation & Acceptance',
      'Hired Candidate -> Onboarding Integration (Employee Service)',
    ],
    techStack: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'SQL Server',
      'AWS S3',
      'REST APIs',
      'Apache Kafka',
      'Swagger / OpenAPI',
    ],
    majorFeatures: [
      'Job posting management with requisition status and hiring manager assignment.',
      'Candidate profile management and multi-stage application workflow.',
      'Interview scheduling and structured interviewer feedback tracking.',
      'Candidate assessment tracking and evaluation status updates.',
      'Document management for resumes, IDs, and offer artifacts.',
      'Offer management and automated onboarding integration upon offer acceptance.',
    ],
    myContribution: [
      'Developed backend REST APIs and service-layer workflows for candidate lifecycle stages, interviews, and document handling.',
      'Designed relational entities and JPA queries for job requisitions, applications, and assessment statuses.',
      'Implemented integration triggers to pass hired candidate data toward onboarding workflows.',
    ],
    ownershipBoundaryNote:
      'Recruitment Management spans UI and backend teams; listed contributions reflect backend API, schema, and workflow engineering.',
    apiAndIntegrations: [
      { method: 'POST', path: '/api/v1/jobs', purpose: 'Creates and publishes an open job requisition.' },
      { method: 'POST', path: '/api/v1/candidates/{id}/interviews', purpose: 'Schedules interview rounds and assigns panel members.' },
      { method: 'PATCH', path: '/api/v1/applications/{id}/stage', purpose: 'Transitions candidate stage with validation rules.' },
      { method: 'POST', path: '/api/v1/offers/{id}/onboard', purpose: 'Initiates onboarding integration into core HR employee records.' },
    ],
    engineeringChallenges: [
      'Enforcing valid candidate state transitions so applications cannot skip mandatory assessment or approval stages.',
      'Managing document metadata reliably alongside external file storage.',
    ],
    keyLearnings: [
      'Modeling hiring stages as an explicit state machine prevents illegal workflow transitions.',
      'Separating binary document storage from relational metadata keeps database backups fast and predictable.',
    ],
  },
  {
    slug: 'worklist-service',
    id: 'worklist-service',
    title: 'Worklist Service',
    subtitle: 'Unified Actionable Task & Workflow Aggregation Backend',
    category: 'Workflow & Orchestration Service',
    featured: false,
    overview:
      'Backend service designed to centralize pending approvals, actionable tasks, and workflow items generated across multiple enterprise HR modules into a single prioritized worklist.',
    businessProblem:
      'Managers and HR operators had to visit separate screens for leave approvals, attendance regularizations, and recruitment sign-offs, slowing down operational turnaround.',
    solution:
      'Created a dedicated Worklist Service that ingests workflow events/API triggers from domain services, maintains task ownership and status, and exposes unified query/action APIs.',
    architectureSummary:
      'Spring Boot microservice integrating both synchronous REST calls (OpenFeign) and asynchronous event streams to synchronize task lifecycle states.',
    architectureFlow: [
      'Domain Services (Leave / Attendance / Recruitment) -> Task Created Event / API',
      'Worklist Service -> Persists Assigned Task & Priority Metadata',
      'Approver Action -> Worklist API -> Delegates / Synchronizes Outcome',
    ],
    techStack: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'OpenFeign',
      'Apache Kafka',
      'SQL Server',
      'REST APIs',
    ],
    majorFeatures: [
      'Centralized task and worklist item management across enterprise modules.',
      'Workflow-related task routing, assignment, and status synchronization.',
      'Inter-service API integration via declarative REST clients and domain events.',
      'Clean backend business logic for task filtering, pagination, and completion tracking.',
    ],
    myContribution: [
      'Built core backend task entity modeling, filtering/pagination endpoints, and workflow status handlers.',
      'Implemented backend integration logic linking domain workflow actions with worklist item lifecycle updates.',
    ],
    ownershipBoundaryNote:
      'Reflects backend task-management service implementation and integration logic within the C3 platform.',
    apiAndIntegrations: [
      { method: 'GET', path: '/api/v1/worklist/tasks', purpose: 'Returns paginated pending/completed tasks for the authenticated assignee.' },
      { method: 'POST', path: '/api/v1/worklist/tasks', purpose: 'Registers a new workflow task from an upstream domain service.' },
      { method: 'PATCH', path: '/api/v1/worklist/tasks/{id}/complete', purpose: 'Marks task resolved and propagates status update.' },
    ],
    engineeringChallenges: [
      'Keeping worklist task statuses synchronized when an action is taken either from the unified worklist or directly inside a source module.',
      'Supporting flexible filtering across heterogeneous task types without complex dynamic SQL bugs.',
    ],
    keyLearnings: [
      'JPA Specifications provide clean, type-safe dynamic filtering for multi-criteria inbox endpoints.',
      'Idempotent task state updates protect against duplicate events or concurrent approver clicks.',
    ],
  },
  {
    slug: 'hotel-management-system',
    id: 'hotel-management',
    title: 'Hotel Management System',
    subtitle: 'Hospitality Inventory, Reservations, Check-In/Out & Billing Backend',
    category: 'Hospitality Domain Backend',
    featured: false,
    overview:
      'A Java and Spring Boot backend system engineered to manage hotel room inventory, guest bookings, check-in/check-out workflows, tariff calculations, and role-based hospitality operations.',
    businessProblem:
      'Manual reservation logs and fragmented room status tracking lead to double-bookings, inconsistent room availability, and billing delays during guest check-in and check-out.',
    solution:
      'Built a modular RESTful backend with transactional room-allocation checks, relational schema design for rooms/bookings/invoices, and role-based access control for staff and management.',
    architectureSummary:
      'Layered Spring Boot REST service with Spring Security RBAC, transactional JPA persistence for room inventory locking, and OpenAPI-documented endpoints.',
    architectureFlow: [
      'Staff / Guest Request -> Spring Security JWT & RBAC Filter',
      'Booking Controller -> Availability & Overlap Validator',
      'Transactional Reservation Service -> SQL Persistence (Rooms, Bookings, Invoices)',
    ],
    techStack: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA',
      'PostgreSQL / MySQL',
      'REST APIs',
      'Swagger / OpenAPI',
    ],
    majorFeatures: [
      'Room catalog, category, and real-time availability management.',
      'Reservation creation, modification, cancellation, and overlap prevention.',
      'Guest check-in and check-out lifecycle state transitions.',
      'Invoice and tariff calculation tied to stay duration and room rates.',
      'Role-based authorization for front-desk staff and hotel administrators.',
    ],
    myContribution: [
      'Designed relational entities and Spring Data JPA repositories for rooms, guests, bookings, and billing.',
      'Implemented REST APIs with DTO validation, overlap checks, and global exception handling.',
      'Configured Spring Security roles and verified API contracts via Swagger and Postman.',
    ],
    ownershipBoundaryNote:
      'Scope reflects backend service architecture and API implementation; organization/company details are configurable.',
    apiAndIntegrations: [
      { method: 'GET', path: '/api/v1/rooms/available', purpose: 'Queries available rooms by date range and room category.' },
      { method: 'POST', path: '/api/v1/bookings', purpose: 'Creates a validated reservation and locks inventory for the stay window.' },
      { method: 'PATCH', path: '/api/v1/bookings/{id}/check-in', purpose: 'Transitions confirmed booking to checked-in status.' },
      { method: 'POST', path: '/api/v1/bookings/{id}/invoice', purpose: 'Generates stay billing summary upon check-out.' },
    ],
    engineeringChallenges: [
      'Preventing concurrent booking requests from reserving the same room for overlapping date ranges.',
      'Maintaining clean state transitions across reserved, checked-in, checked-out, and cancelled states.',
    ],
    keyLearnings: [
      'Enforcing transactional boundaries and explicit date-overlap queries at the database layer prevents race-condition double-bookings.',
      'Clear domain enums and state-transition guards keep booking workflows predictable.',
    ],
  },
  {
    slug: 'healthcare-domain-system',
    id: 'healthcare-domain',
    title: 'Healthcare Domain System',
    subtitle: 'Patient Registration, Appointment Scheduling & Clinical Workflow Backend',
    category: 'Healthcare Domain Backend',
    featured: false,
    overview:
      'Backend service architecture designed for healthcare domain workflows—handling patient onboarding, doctor schedule management, appointment booking, visit status tracking, and role-restricted access.',
    businessProblem:
      'Healthcare operations require accurate appointment slot coordination, reliable patient-visit records, and strict separation of access permissions across administrative staff and clinical roles.',
    solution:
      'Implemented a Spring Boot backend with structured relational modeling, slot-conflict validation, JWT-secured role-based endpoints, and clean service boundaries.',
    architectureSummary:
      'Spring Boot REST API layer backed by Spring Security RBAC, JPA/Hibernate persistence, and standardized validation/error-handling pipelines.',
    architectureFlow: [
      'Portal Request -> JWT Authentication & Role Authorization',
      'Scheduling & Patient Service -> Slot Conflict & Domain Validation',
      'Spring Data JPA -> Relational Database (Patients, Doctors, Appointments)',
    ],
    techStack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'Hibernate',
      'Spring Data JPA',
      'SQL / Relational DB',
      'Maven',
    ],
    majorFeatures: [
      'Patient registration and demographic/visit record management.',
      'Doctor schedule configuration and appointment slot availability checks.',
      'Appointment booking, rescheduling, and visit completion workflows.',
      'Role-based authorization protecting sensitive clinical and administrative endpoints.',
    ],
    myContribution: [
      'Developed Java/Spring Boot REST controllers, service validations, and Hibernate entity mappings.',
      'Implemented appointment slot validation and role-based endpoint security with Spring Security and JWT.',
      'Structured global exception responses and tested endpoints across booking and patient flows.',
    ],
    ownershipBoundaryNote:
      'Scope reflects backend domain workflows and API engineering; organization/company details are configurable.',
    apiAndIntegrations: [
      { method: 'POST', path: '/api/v1/patients', purpose: 'Registers a new patient record with validated profile fields.' },
      { method: 'GET', path: '/api/v1/doctors/{id}/slots', purpose: 'Fetches available consultation slots for a given date.' },
      { method: 'POST', path: '/api/v1/appointments', purpose: 'Books an appointment after checking doctor and time-slot conflicts.' },
      { method: 'PATCH', path: '/api/v1/appointments/{id}/status', purpose: 'Updates visit lifecycle state (scheduled, completed, cancelled).' },
    ],
    engineeringChallenges: [
      'Preventing appointment double-booking for a doctor within overlapping consultation windows.',
      'Enforcing consistent role-based authorization rules across administrative and clinical API endpoints.',
    ],
    keyLearnings: [
      'Explicit role-permission matrices alongside method-level Spring Security reduce authorization bugs.',
      'Normalized relational constraints paired with service-layer validation ensure trustworthy scheduling data.',
    ],
  },
];
