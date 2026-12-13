import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Cpu,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { BackendHeroVisual } from '../components/home/BackendHeroVisual';
import { Reveal } from '../components/common/Reveal';
import { profileConfig } from '../data/profile';
import { projectsData } from '../data/projects';
import { experienceTimeline } from '../data/experience';
import { skillCategories } from '../data/skills';

export function HomePage() {
  const featuredProjects = projectsData.slice(0, 3);

  return (
    <PageWrapper
      title="Home"
      description={`${profileConfig.name} — ${profileConfig.title}. Java, Spring Boot, Microservices, and Enterprise Backend Engineering.`}
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-600/15 via-violet-600/10 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-subtle bg-grid-48 [mask-image:linear-gradient(to_bottom,white,transparent_85%)]"
        />

        <div className="section-container relative pb-16 pt-4 sm:pb-24 sm:pt-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Content */}
            <div className="space-y-6 lg:col-span-7">
              {/* Availability & Location */}
              <div className="flex flex-wrap items-center gap-3">
                {profileConfig.availability.isAvailable && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    {profileConfig.availability.label}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-400">
                  <MapPin className="h-3 w-3 text-blue-400" aria-hidden="true" />
                  {profileConfig.location}
                </span>
              </div>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-500/40 to-violet-500/40 blur-md"
                  />
                  <div className="relative h-full w-full overflow-hidden rounded-full ring-2 ring-blue-400/35 shadow-xl shadow-black/50">
                    <img
                      src={profileConfig.avatarUrl}
                      alt={`${profileConfig.name} — ${profileConfig.title}`}
                      className="h-full w-full scale-[1.04] object-cover object-top"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
                    {profileConfig.experienceSummary} Experience · Enterprise Java
                  </p>
                  <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                    {profileConfig.name}
                  </h1>
                  <p className="font-display text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-slate-100 to-violet-400 sm:text-2xl">
                    {profileConfig.title}
                  </p>
                </div>
              </div>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[1.0625rem]">
                {profileConfig.headlineIntro}
              </p>

              {/* Career Focus Chips */}
              <div className="flex flex-wrap gap-2">
                {profileConfig.careerFocus.map((focus) => (
                  <span key={focus} className="pill-badge font-mono text-[11px]">
                    {focus}
                  </span>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-all hover:from-blue-500 hover:to-violet-500"
                >
                  Explore My Work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {profileConfig.resumePdfPath ? (
                  <a
                    href={profileConfig.resumePdfPath}
                    download
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-blue-400/50 hover:bg-white/[0.08]"
                  >
                    <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    Download Resume
                  </a>
                ) : (
                  <Link
                    to="/resume"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-blue-400/50 hover:bg-white/[0.08]"
                  >
                    <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    Download Resume
                  </Link>
                )}

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  Contact Me
                </Link>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-5 text-xs text-slate-400">
                <a
                  href={profileConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-300 transition-colors hover:text-white"
                >
                  <Github className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  github.com/{profileConfig.githubUsername}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>

                {profileConfig.linkedinUrl ? (
                  <a
                    href={profileConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-300 transition-colors hover:text-white"
                  >
                    <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    LinkedIn Profile
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to="/profiles"
                    className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-slate-200"
                    title={profileConfig.linkedinPlaceholderNote}
                  >
                    <Linkedin className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    LinkedIn: Configurable Placeholder
                  </Link>
                )}
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-5">
              <BackendHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Core Engineering Pillars */}
      <section className="section-container py-12">
        <Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            <Link
              to="/projects"
              className="surface-card surface-card-hover group rounded-xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <ArrowRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-blue-400" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold text-white">
                Enterprise Microservices
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Modular HR &amp; workflow systems across Authentication, Leave Management,
                Recruitment, and Worklist services.
              </p>
            </Link>

            <Link
              to="/architecture"
              className="surface-card surface-card-hover group rounded-xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-500/25 bg-violet-500/10 text-violet-400">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </span>
                <ArrowRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-violet-400" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold text-white">
                System Design &amp; Outbox
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Interactive diagrams covering API Gateway + JWT, Kafka event buses, and the
                Transactional Outbox Pattern.
              </p>
            </Link>

            <Link
              to="/experience"
              className="surface-card surface-card-hover group rounded-xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <ArrowRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-emerald-400" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold text-white">
                Multi-Domain Project Experience
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Hands-on backend delivery across {experienceTimeline.map((e) => e.projectTitle).join(', ')}.
              </p>
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Featured Projects Snapshot */}
      <section className="section-container py-12">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
                // Selected Systems
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                Featured Backend Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300"
            >
              View all {projectsData.length} projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="surface-card surface-card-hover flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <span className="font-mono text-[11px] text-violet-300">{project.category}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400 line-clamp-3">
                    {project.overview}
                  </p>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span key={tech} className="pill-badge font-mono text-[10.5px]">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400">
                    Inspect Architecture &amp; Contributions
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Stack Summary Strip */}
      <section className="section-container pt-8">
        <Reveal>
          <div className="surface-card rounded-xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Core Engineering Stack
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Organized across runtime, persistence, distributed messaging, and observability.
                </p>
              </div>
              <Link
                to="/skills"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300"
              >
                Explore full skill matrix
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skillCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-4"
                >
                  <p className="font-mono text-xs font-semibold text-blue-300">{cat.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {cat.items.map((item) => item.name).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </PageWrapper>
  );
}
