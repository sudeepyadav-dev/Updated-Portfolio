export interface AvailabilityConfig {
  isAvailable: boolean;
  label: string;
  detail: string;
}

export interface ProfileConfig {
  name: string;
  title: string;
  headlineIntro: string;
  avatarUrl: string;
  email: string;
  location: string;
  experienceSummary: string;
  careerFocus: string[];
  githubUrl: string;
  githubUsername: string;
  linkedinUrl: string | null; // null renders a clearly marked configurable placeholder
  linkedinPlaceholderNote: string;
  resumePdfPath: string | null; // Optional static PDF path in /public; falls back to printable resume page
  availability: AvailabilityConfig;
}

export interface SkillItem {
  name: string;
  context: string; // Factual engineering context instead of fabricated percentages
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'Code2' | 'Server' | 'Workflow' | 'Database' | 'Cloud' | 'Activity';
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  projectTitle: string;
  domain: string;
  organization?: string; // Optional configurable organization/company field for future updates
  period: string;
  role: string;
  isRoleConfigurable?: boolean;
  projectSlug?: string;
  summary: string;
  responsibilities: string[];
  contributions: string[];
  technologies: string[];
  configNote?: string;
}

export interface ProjectModule {
  name: string;
  responsibility: string;
}

export interface ApiEndpointSpec {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'EVENT';
  path: string;
  purpose: string;
}

export interface ProjectItem {
  slug: string;
  id: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  overview: string;
  businessProblem: string;
  solution: string;
  architectureSummary: string;
  architectureFlow: string[];
  techStack: string[];
  modules?: ProjectModule[];
  majorFeatures: string[];
  myContribution: string[];
  ownershipBoundaryNote: string;
  apiAndIntegrations: ApiEndpointSpec[];
  engineeringChallenges: string[];
  keyLearnings: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  x: number; // SVG viewBox 0..900
  y: number; // SVG viewBox 0..420
  width: number;
  height: number;
  tone: 'blue' | 'violet' | 'slate' | 'emerald' | 'amber';
  responsibility: string;
  tech: string[];
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label: string;
  dashed?: boolean;
  bidirectional?: boolean;
}

export interface ArchitectureDiagramSpec {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  dataFlowSteps: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  periodOrYear: string;
  scoreLabel: string;
  scoreValue: string;
  focusAreas: string[];
}
