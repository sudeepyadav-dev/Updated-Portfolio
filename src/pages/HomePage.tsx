import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { BackendHeroVisual } from '../components/home/BackendHeroVisual';
import { SkillsGrid } from '../components/skills/SkillsGrid';
import { ExperienceCards } from '../components/experience/ExperienceCards';
import { Reveal } from '../components/common/Reveal';
import { profileConfig } from '../data/profile';
import { projectsData } from '../data/projects';
import { experienceTimeline } from '../data/experience';
import { skillCategories } from '../data/skills';
import { architectureDiagrams } from '../data/architecture';
import { educationData } from '../data/education';

export function HomePage() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(projectsData[0]?.slug ?? null);

  return (
    <PageWrapper
      title="Home"
      description={`${profileConfig.name} — ${profileConfig.title}. Java, Spring Boot, Microservices, and Enterprise Backend Engineering.`}
    >
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#1c2d3f]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-subtle bg-grid-48 [mask-image:linear-gradient(to_bottom,white,transparent_85%)]"
        />

        <div className="section-container relative py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                {profileConfig.availability.isAvailable && (
                  <span className="section-eyebrow break-words leading-relaxed">
                    {profileConfig.availability.label}
                  </span>
                )}
              </div>

              {/* Portrait + Display Title */}
              <div className="flex items-center gap-3.5 sm:gap-5">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-[#4a9eff]/45 shadow-lg shadow-black/50 sm:h-24 sm:w-24">
                  <img
                    src={profileConfig.avatarUrl}
                    alt={`${profileConfig.name} — ${profileConfig.title}`}
                    className="h-full w-full scale-[1.04] object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[11px] text-[#7a9ab8] sm:text-xs">
                    <span>{profileConfig.name}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-[#5e7c96]">
                      <MapPin className="h-3 w-3 shrink-0 text-[#4a9eff]" aria-hidden="true" />
                      {profileConfig.location}
                    </span>
                  </p>
                  <h1 className="mt-1 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#e8f2ff] sm:text-5xl">
                    Backend{' '}
                    <span className="block text-[#4a9eff]">Java Engineer</span>
                  </h1>
                </div>
              </div>

              <p className="max-w-xl text-sm leading-[1.7] text-[#7a9ab8] sm:text-[15px] sm:leading-[1.75]">
                {profileConfig.headlineIntro}
              </p>

              {/* Monospace Tags */}
              <div className="flex flex-wrap gap-2">
                <span className="pill-badge">Java 8 / 17 / 21 · Spring Boot</span>
                <span className="pill-badge">Microservices · OpenFeign</span>
                <span className="pill-badge">Apache Kafka · Outbox</span>
                <span className="pill-badge">SQL Server · Redis · Docker</span>
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-[5px] bg-[#4a9eff] px-5 py-2.5 text-[13px] font-semibold text-[#05090d] transition-all hover:-translate-y-[1px] hover:opacity-90"
                >
                  Explore My Work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {profileConfig.resumePdfPath ? (
                  <a
                    href={profileConfig.resumePdfPath}
                    download
                    className="inline-flex items-center gap-2 rounded-[5px] border border-[#243648] px-4 py-2.5 text-[13px] font-semibold text-[#7ab3e0] transition-all hover:-translate-y-[1px] hover:border-[#4a9eff] hover:text-[#4a9eff]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </a>
                ) : (
                  <Link
                    to="/resume"
                    className="inline-flex items-center gap-2 rounded-[5px] border border-[#243648] px-4 py-2.5 text-[13px] font-semibold text-[#7ab3e0] transition-all hover:-translate-y-[1px] hover:border-[#4a9eff] hover:text-[#4a9eff]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </Link>
                )}

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-[5px] border border-[#1c2d3f] px-4 py-2.5 text-[13px] font-medium text-[#7a9ab8] transition-colors hover:border-[#4a9eff]/60 hover:text-[#e8f2ff]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contact Me
                </Link>
              </div>

              {/* Profiles Row */}
              <div className="flex flex-wrap items-center gap-5 pt-2 font-mono text-xs text-[#5e7c96]">
                <a
                  href={profileConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#7a9ab8] transition-colors hover:text-[#4a9eff]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  github.com/{profileConfig.githubUsername}
                  <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>

                {profileConfig.linkedinUrl ? (
                  <a
                    href={profileConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#7a9ab8] transition-colors hover:text-[#4a9eff]"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    LinkedIn
                    <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to="/profiles"
                    className="inline-flex items-center gap-1.5 text-[#5e7c96] transition-colors hover:text-[#b8cfe0]"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    LinkedIn (Configurable)
                  </Link>
                )}
              </div>
            </div>

            {/* Right Column — Crisp System Architecture Panel */}
            <div className="min-w-0 lg:col-span-6">
              <BackendHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERING FOCUS STRIP (Factual, zero fake metrics) */}
      <section className="border-b border-[#1c2d3f] bg-[#0f1520]">
        <div className="section-container grid sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-b border-[#1c2d3f] px-6 py-7 transition-colors hover:bg-[#141e2c] sm:border-r lg:border-b-0">
            <p className="font-display text-2xl font-bold text-[#4a9eff]">
              {profileConfig.experienceSummary}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#7a9ab8]">
              Java &amp; Spring Boot backend engineering (2023 – Present)
            </p>
          </div>
          <div className="border-b border-[#1c2d3f] px-6 py-7 transition-colors hover:bg-[#141e2c] lg:border-b-0 lg:border-r">
            <p className="font-display text-2xl font-bold text-[#4a9eff]">C3 HRMS</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#7a9ab8]">
              Multi-service enterprise platform across Auth, Leave, Recruitment &amp; Worklist
            </p>
          </div>
          <div className="border-b border-[#1c2d3f] px-6 py-7 transition-colors hover:bg-[#141e2c] sm:border-b-0 sm:border-r">
            <p className="font-display text-2xl font-bold text-[#4a9eff]">Outbox + Kafka</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#7a9ab8]">
              Atomic DB persistence &amp; reliable event-driven microservice sync
            </p>
          </div>
          <div className="px-6 py-7 transition-colors hover:bg-[#141e2c]">
            <p className="font-display text-2xl font-bold text-[#4a9eff]">3 Domains</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#7a9ab8]">
              Enterprise HRMS, Hospitality Booking &amp; Healthcare Operations
            </p>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="section-container py-16 sm:py-20">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-eyebrow">Project &amp; Domain History</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#e8f2ff] sm:text-4xl">
                Experience
              </h2>
            </div>
            <Link
              to="/experience"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#4a9eff] hover:text-[#e8f2ff]"
            >
              Full Experience Page
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <ExperienceCards items={experienceTimeline} compact />
      </section>

      {/* SKILLS SECTION (Devansh-inspired hover pills) */}
      <section id="skills" className="section-container pb-16 sm:pb-20">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-eyebrow">Technical Profile</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#e8f2ff] sm:text-4xl">
                Skills
              </h2>
              <p className="mt-2 text-sm text-[#7a9ab8]">
                Hover or focus any skill pill to inspect its backend engineering context.
              </p>
            </div>
            <Link
              to="/skills"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#4a9eff] hover:text-[#e8f2ff]"
            >
              Filter &amp; Search Stack
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <SkillsGrid categories={skillCategories} />
      </section>

      {/* FEATURED PROJECTS ACCORDION */}
      <section id="projects" className="section-container pb-16 sm:pb-20">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-eyebrow">Enterprise Case Studies</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#e8f2ff] sm:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#7a9ab8]">
                Click any project card to expand architecture and individual backend contributions,
                or open the full case study.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#4a9eff] hover:text-[#e8f2ff]"
            >
              View all {projectsData.length} projects
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="flex flex-col gap-3.5">
          {projectsData.map((project) => {
            const isOpen = expandedSlug === project.slug;
            return (
              <div
                key={project.id}
                className="surface-card surface-card-hover overflow-hidden rounded-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
                  <button
                    type="button"
                    onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                    aria-expanded={isOpen}
                    className="flex min-w-0 flex-1 flex-col items-start gap-1.5 text-left"
                  >
                    <span className="rounded border border-[#4a9eff]/25 bg-[#4a9eff]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#4a9eff]">
                      {project.category}
                    </span>
                    <span className="font-display text-base font-semibold text-[#e8f2ff] sm:text-lg">
                      {project.title}
                    </span>
                  </button>

                  <div className="flex items-center gap-2.5">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="rounded border border-[#243648] bg-[#141e2c] px-3 py-1.5 font-mono text-[11px] text-[#7ab3e0] transition-colors hover:border-[#4a9eff] hover:text-[#4a9eff]"
                    >
                      Case Study →
                    </Link>
                    <button
                      type="button"
                      onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                      aria-label={isOpen ? `Collapse ${project.title}` : `Expand ${project.title}`}
                      className="inline-flex items-center gap-1 rounded border border-[#1c2d3f] px-2.5 py-1.5 font-mono text-[11px] text-[#5e7c96] transition-colors hover:border-[#4a9eff]/40 hover:text-[#4a9eff]"
                    >
                      {isOpen ? (
                        <>
                          collapse
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          expand
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="space-y-4 border-t border-[#1c2d3f] px-5 py-5 sm:px-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="surface-card-nested rounded border-l-2 border-l-[#4a9eff] p-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4a9eff]">
                          Overview
                        </p>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#b8cfe0]">
                          {project.overview}
                        </p>
                      </div>
                      <div className="surface-card-nested rounded border-l-2 border-l-[#3ddc84] p-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#3ddc84]">
                          My Contribution
                        </p>
                        <ul className="mt-1.5 space-y-1.5 text-[13px] text-[#b8cfe0]">
                          {project.myContribution.map((c, idx) => (
                            <li key={idx} className="relative pl-3.5 leading-relaxed">
                              <span className="absolute left-0 text-[#3ddc84]">›</span>
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#1c2d3f] bg-[#0b0f14] px-2 py-0.5 font-mono text-[10.5px] text-[#5e7c96]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ARCHITECTURE & EDUCATION PREVIEW */}
      <section className="section-container pb-16 sm:pb-20">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Architecture Blueprints */}
          <div className="surface-card min-w-0 rounded-lg p-5 sm:p-6 lg:col-span-7">
            <div className="flex items-center justify-between gap-2 border-b border-[#1c2d3f] pb-4">
              <div>
                <p className="section-eyebrow">System Design</p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#e8f2ff]">
                  Architecture Blueprints
                </h2>
              </div>
              <Link
                to="/architecture"
                className="font-mono text-xs text-[#4a9eff] hover:text-[#e8f2ff]"
              >
                Open Diagrams →
              </Link>
            </div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {architectureDiagrams.map((diag, idx) => (
                <Link
                  key={diag.id}
                  to="/architecture"
                  className="surface-card-nested rounded p-3.5 transition-colors hover:border-[#4a9eff]/40"
                >
                  <span className="font-mono text-[10px] text-[#4a9eff]">0{idx + 1}</span>
                  <p className="mt-0.5 font-display text-sm font-semibold text-[#e8f2ff]">
                    {diag.title}
                  </p>
                  <p className="mt-1 text-xs text-[#5e7c96] line-clamp-1">{diag.subtitle}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Education Snapshot */}
          <div className="surface-card min-w-0 rounded-lg p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2 border-b border-[#1c2d3f] pb-4">
              <div>
                <p className="section-eyebrow">Academics</p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#e8f2ff]">Education</h2>
              </div>
              <Link
                to="/education"
                className="font-mono text-xs text-[#4a9eff] hover:text-[#e8f2ff]"
              >
                Details →
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {educationData.map((edu) => (
                <div key={edu.id} className="surface-card-nested rounded p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-[#e8f2ff]">
                      {edu.degree}
                    </p>
                    <span className="shrink-0 font-mono text-xs font-semibold text-[#3ddc84]">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#7a9ab8]">
                    {edu.institution} · {edu.periodOrYear}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OPEN TO OPPORTUNITIES BAND */}
      <section className="border-y border-[#1c2d3f] bg-[#0f1520]">
        <div className="section-container flex flex-col justify-between gap-6 py-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#e8f2ff]">
              {profileConfig.availability.label}
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[#7a9ab8]">
              Focused on Java Backend Development, Spring Boot, Microservices, REST APIs, and
              Enterprise Application Development.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {profileConfig.careerFocus.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#243648] bg-[#141e2c] px-3 py-1 font-mono text-[11px] text-[#7a9ab8]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-[5px] bg-[#4a9eff] px-5 py-2.5 text-[13px] font-semibold text-[#05090d] transition-opacity hover:opacity-90 lg:self-center"
          >
            Get in touch
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PageWrapper>
  );
}
