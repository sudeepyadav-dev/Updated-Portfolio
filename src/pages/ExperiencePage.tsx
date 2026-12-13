import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FolderGit2, Info, Layers, Tag } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/common/SectionHeader';
import { Reveal } from '../components/common/Reveal';
import { experienceTimeline } from '../data/experience';

export function ExperiencePage() {
  return (
    <PageWrapper
      title="Professional Experience"
      description="Project-driven backend engineering experience across Caerus Control Centre (C3 HRMS), Hotel Management System, and Healthcare Domain systems."
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Experience"
          title="Project &amp; Domain Experience"
          description="Backend engineering work organized by real-world enterprise and domain projects—covering C3 HRMS, Hotel Management System, and Healthcare Domain applications."
        />

        <div className="relative space-y-8 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-[1px] before:bg-gradient-to-b before:from-blue-500/60 before:via-violet-500/40 before:to-transparent md:before:left-6">
          {experienceTimeline.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article className="relative pl-12 md:pl-16">
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className="absolute left-[9px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-blue-400 bg-[#07080c] md:left-[17px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                </span>

                <div className="surface-card surface-card-hover rounded-xl p-6 sm:p-7">
                  {/* Top Header */}
                  <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] pb-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <FolderGit2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
                        <h2 className="font-display text-xl font-bold text-white">
                          {item.projectTitle}
                        </h2>
                      </div>
                      <p className="mt-1 text-sm font-medium text-violet-300">{item.role}</p>
                      {item.organization && (
                        <p className="mt-0.5 text-xs text-slate-400">{item.organization}</p>
                      )}
                    </div>

                    <div className="flex flex-col items-start gap-1.5 text-xs text-slate-400 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 font-mono text-blue-200">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Tag className="h-3 w-3" aria-hidden="true" />
                        {item.domain}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.summary}</p>

                  <div className="mt-5 grid gap-6 lg:grid-cols-2">
                    {/* Responsibilities */}
                    <div>
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Backend Responsibilities
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {item.responsibilities.map((resp, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400/80"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Key Contributions */}
                    <div>
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Key Contributions
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {item.contributions.map((contrib, cIdx) => (
                          <li
                            key={cIdx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/80"
                              aria-hidden="true"
                            />
                            <span>{contrib}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Technologies & Case Study Link */}
                  <div className="mt-6 border-t border-white/[0.07] pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.technologies.map((tech) => (
                          <span key={tech} className="pill-badge font-mono text-[11px]">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {item.projectSlug && (
                        <Link
                          to={`/projects/${item.projectSlug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300"
                        >
                          View Case Study
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>

                    {item.configNote && (
                      <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                        <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {item.configNote}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
