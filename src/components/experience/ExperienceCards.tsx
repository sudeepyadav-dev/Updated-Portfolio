import { Link } from 'react-router-dom';
import { ArrowRight, FolderGit2, Info } from 'lucide-react';
import { ExperienceItem } from '../../types/portfolio';
import { Reveal } from '../common/Reveal';

interface ExperienceCardsProps {
  items: ExperienceItem[];
  compact?: boolean;
}

export function ExperienceCards({ items, compact = false }: ExperienceCardsProps) {
  return (
    <div className="flex flex-col gap-6">
      {items.map((item, idx) => (
        <Reveal key={item.id} delay={idx * 0.05} className="min-w-0">
          <article className="surface-card surface-card-hover min-w-0 overflow-hidden rounded-lg">
            {/* Top Header Bar */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1c2d3f] px-6 py-5 sm:px-7">
              <div>
                <div className="flex items-center gap-2.5">
                  <FolderGit2 className="h-4 w-4 text-[#4a9eff]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-[#e8f2ff] sm:text-xl">
                    {item.projectTitle}
                  </h3>
                </div>
                <p className="mt-1 font-mono text-xs text-[#5e7c96]">
                  {item.role} · {item.domain}
                </p>
                {item.organization && (
                  <p className="mt-0.5 text-xs text-[#7a9ab8]">{item.organization}</p>
                )}
              </div>

              <span className="inline-flex items-center rounded-full border border-[#243648] bg-[#141e2c] px-3 py-1 font-mono text-[11px] text-[#7a9ab8]">
                {item.period}
              </span>
            </div>

            {/* Inner Nested Blocks */}
            <div className="space-y-4 p-5 sm:p-7">
              <p className="text-sm leading-relaxed text-[#b8cfe0]">{item.summary}</p>

              <div className={`grid gap-4 ${compact ? 'lg:grid-cols-2' : 'lg:grid-cols-2'}`}>
                <div className="surface-card-nested min-w-0 rounded-md p-4 sm:p-5">
                  <p className="mb-3 font-mono text-xs font-bold text-[#e8f2ff]">
                    ⚙ Backend Responsibilities
                  </p>
                  <ul className="space-y-2">
                    {(compact ? item.responsibilities.slice(0, 3) : item.responsibilities).map(
                      (resp, rIdx) => (
                        <li
                          key={rIdx}
                          className="relative pl-4 text-[13.5px] leading-relaxed text-[#b8cfe0]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-0 font-mono text-base leading-[1.35] text-[#2d6bcc]"
                          >
                            ›
                          </span>
                          {resp}
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="surface-card-nested min-w-0 rounded-md p-4 sm:p-5">
                  <p className="mb-3 font-mono text-xs font-bold text-[#3ddc84]">
                    ✓ Key Contributions
                  </p>
                  <ul className="space-y-2">
                    {item.contributions.map((contrib, cIdx) => (
                      <li
                        key={cIdx}
                        className="relative pl-4 text-[13.5px] leading-relaxed text-[#b8cfe0]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-0 font-mono text-base leading-[1.35] text-[#3ddc84]/75"
                        >
                          ›
                        </span>
                        {contrib}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Technologies & Case Study */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#1c2d3f] bg-[#0b0f14] px-2 py-0.5 font-mono text-[10.5px] text-[#7a9ab8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {item.projectSlug && (
                  <Link
                    to={`/projects/${item.projectSlug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#4a9eff] transition-colors hover:text-[#e8f2ff]"
                  >
                    Case Study
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>

              {!compact && item.configNote && (
                <p className="inline-flex items-center gap-1.5 pt-1 text-[11px] text-[#5e7c96]">
                  <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {item.configNote}
                </p>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
