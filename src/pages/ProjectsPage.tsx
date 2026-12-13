import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronUp, Layers, ShieldCheck } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/common/SectionHeader';
import { Reveal } from '../components/common/Reveal';
import { projectsData } from '../data/projects';

export function ProjectsPage() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>('caerus-control-centre');

  const toggleExpand = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <PageWrapper
      title="Featured Projects"
      description="Enterprise backend systems including Caerus Control Centre (C3 HRMS), Leave Management, Authentication, Recruitment, and Worklist services."
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Enterprise Backend Systems"
          description="Deep-dive engineering case studies covering architecture, API contracts, individual backend contributions, and system challenges."
          action={
            <Link
              to="/architecture"
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-300 transition-colors hover:border-blue-400/60 hover:text-white"
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              View System Diagrams
            </Link>
          }
        />

        <div className="space-y-6">
          {projectsData.map((project, idx) => {
            const isExpanded = expandedSlug === project.slug;

            return (
              <Reveal key={project.id} delay={idx * 0.05}>
                <article className="surface-card surface-card-hover overflow-hidden rounded-xl">
                  <div className="p-6 sm:p-7">
                    {/* Card Header */}
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] text-violet-300">
                            {project.category}
                          </span>
                          {project.featured && (
                            <span className="rounded border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] text-blue-300">
                              FLAGSHIP
                            </span>
                          )}
                        </div>
                        <h2 className="font-display text-2xl font-bold text-white">
                          <Link
                            to={`/projects/${project.slug}`}
                            className="transition-colors hover:text-blue-300"
                          >
                            {project.title}
                          </Link>
                        </h2>
                        <p className="text-sm font-medium text-slate-400">{project.subtitle}</p>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleExpand(project.slug)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
                        >
                          {isExpanded ? (
                            <>
                              Hide Quick Summary
                              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                            </>
                          ) : (
                            <>
                              Quick Expand
                              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                            </>
                          )}
                        </button>

                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500"
                        >
                          Full Case Study
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    {/* Overview */}
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.overview}</p>

                    {/* Tech Stack */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="pill-badge font-mono text-[11px]">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Summary */}
                    {isExpanded && (
                      <div className="mt-6 space-y-5 border-t border-white/[0.08] pt-6">
                        {project.modules && (
                          <div>
                            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
                              Platform Modules ({project.modules.length})
                            </h3>
                            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                              {project.modules.map((mod) => (
                                <div
                                  key={mod.name}
                                  className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3.5"
                                >
                                  <p className="font-mono text-xs font-semibold text-white">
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

                        <div className="grid gap-5 md:grid-cols-2">
                          <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-4">
                            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                              Major System Features
                            </h3>
                            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                              {project.majorFeatures.map((feat, fIdx) => (
                                <li key={fIdx} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.04] p-4">
                            <h3 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              My Individual Contribution
                            </h3>
                            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                              {project.myContribution.map((item, cIdx) => (
                                <li key={cIdx} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </PageWrapper>
  );
}
