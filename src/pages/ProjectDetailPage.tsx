import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  GitBranch,
  Lightbulb,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Reveal } from '../components/common/Reveal';
import { projectsData } from '../data/projects';

const methodColorMap: Record<string, string> = {
  GET: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  POST: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  PATCH: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  PUT: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  DELETE: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
  EVENT: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
};

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projectsData[projectIndex] : undefined;

  if (!project) {
    return (
      <PageWrapper title="Project Not Found">
        <div className="section-container py-16 text-center">
          <p className="font-mono text-xs text-blue-400">404 // PROJECT_NOT_FOUND</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white">
            Project case study not found
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            The requested project slug does not match an available enterprise system.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>
        </div>
      </PageWrapper>
    );
  }

  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  return (
    <PageWrapper title={project.title} description={project.overview}>
      <div className="section-container">
        <Link
          to="/projects"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All Featured Projects
        </Link>

        {/* Hero Card */}
        <div className="surface-card rounded-xl p-6 sm:p-8">
          <span className="rounded border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-xs text-violet-300">
            {project.category}
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-2 text-base text-slate-400">{project.subtitle}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span key={tech} className="pill-badge font-mono text-xs">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {/* 1. Overview */}
          <Reveal>
            <section className="surface-card rounded-xl p-6 sm:p-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                01 // Project Overview
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                {project.overview}
              </p>
            </section>
          </Reveal>

          {/* 2 & 3. Business Problem + Solution */}
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              <section className="surface-card rounded-xl p-6 sm:p-7">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                  02 // Business Problem
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">{project.businessProblem}</p>
              </section>

              <section className="surface-card rounded-xl p-6 sm:p-7">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  03 // Engineering Solution
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">{project.solution}</p>
              </section>
            </div>
          </Reveal>

          {/* 4. Architecture & Modules */}
          <Reveal>
            <section className="surface-card rounded-xl p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  04 // Architecture &amp; Request Flow
                </h2>
                <Link
                  to="/architecture"
                  className="text-xs font-medium text-blue-400 hover:text-blue-300"
                >
                  Open Interactive Diagrams →
                </Link>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {project.architectureSummary}
              </p>

              <div className="mt-4 space-y-2 rounded-lg border border-white/[0.08] bg-[#080a10] p-4 font-mono text-xs text-slate-300">
                {project.architectureFlow.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <span className="text-blue-400">[{idx + 1}]</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              {project.modules && (
                <div className="mt-6">
                  <h3 className="font-display text-sm font-semibold text-white">
                    Platform Modules
                  </h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {project.modules.map((mod) => (
                      <div
                        key={mod.name}
                        className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3.5"
                      >
                        <p className="font-mono text-xs font-semibold text-violet-300">
                          {mod.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {mod.responsibility}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </Reveal>

          {/* 5 & 6. Major Features vs My Contribution (Explicit Ownership Separation) */}
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-2">
              <section className="surface-card rounded-xl p-6 sm:p-7">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-violet-300">
                  <GitBranch className="h-4 w-4" aria-hidden="true" />
                  05 // Overall System Features
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.majorFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="surface-card rounded-xl border-emerald-500/20 p-6 sm:p-7">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  06 // My Individual Contribution
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.myContribution.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-lg border border-white/[0.08] bg-white/[0.02] p-3 text-xs leading-relaxed text-slate-400">
                  {project.ownershipBoundaryNote}
                </p>
              </section>
            </div>
          </Reveal>

          {/* 7. API & Integration Details */}
          <Reveal>
            <section className="surface-card rounded-xl p-6 sm:p-7">
              <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                <Terminal className="h-4 w-4" aria-hidden="true" />
                07 // Representative APIs &amp; Event Contracts
              </h2>
              <div className="mt-4 divide-y divide-white/[0.07] rounded-lg border border-white/[0.08] bg-[#080a10]">
                {project.apiAndIntegrations.map((api, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                          methodColorMap[api.method] ?? 'border-white/10 text-slate-300'
                        }`}
                      >
                        {api.method}
                      </span>
                      <code className="break-all font-mono text-xs text-slate-100 sm:text-sm">
                        {api.path}
                      </code>
                    </div>
                    <p className="text-xs text-slate-400 sm:text-right">{api.purpose}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 8 & 9. Engineering Challenges + Key Learnings */}
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              <section className="surface-card rounded-xl p-6 sm:p-7">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  08 // Engineering Challenges
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  {project.engineeringChallenges.map((challenge, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="surface-card rounded-xl p-6 sm:p-7">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  09 // Key Engineering Learnings
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  {project.keyLearnings.map((learning, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <span>{learning}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </Reveal>
        </div>

        {/* Next Project Footer Nav */}
        <div className="mt-10 flex items-center justify-between border-t border-white/[0.08] pt-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Projects
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
          >
            Next: {nextProject.title}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
