import { Link } from 'react-router-dom';
import { ArrowRight, Bug, Database, Lock, Server, Workflow } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/common/SectionHeader';
import { Reveal } from '../components/common/Reveal';
import { aboutContent } from '../data/about';
import { profileConfig } from '../data/profile';

const pillarIcons = [Server, Workflow, Lock, Database];

export function AboutPage() {
  return (
    <PageWrapper
      title="About Me"
      description="Engineering background, backend philosophy, REST API design, microservices, security, and distributed debugging."
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="About Me"
          title="Backend Engineering Philosophy"
          description={aboutContent.lead}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Narrative */}
          <Reveal className="space-y-5 lg:col-span-7">
            <div className="surface-card space-y-5 rounded-xl p-6 sm:p-8">
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-sm leading-7 text-slate-300 sm:text-base">
                  {paragraph}
                </p>
              ))}

              <div className="rounded-lg border border-blue-500/20 bg-blue-500/[0.05] p-4">
                <div className="flex items-start gap-3">
                  <Bug className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-sm font-semibold text-white">
                      Problem-Solving &amp; Debugging Approach
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      When diagnosing backend issues, I trace from edge gateway filters and HTTP
                      status contracts down through JPA SQL queries, transaction boundaries, and
                      Kafka consumer offsets—fixing root causes rather than masking symptoms.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Quick Engineering Profile Card */}
          <Reveal delay={0.08} className="space-y-5 lg:col-span-5">
            <div className="surface-card rounded-xl p-6 sm:p-7">
              <div className="flex items-center gap-4 border-b border-white/[0.07] pb-5">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-blue-400/35">
                  <img
                    src={profileConfig.avatarUrl}
                    alt={`${profileConfig.name} profile portrait`}
                    className="h-full w-full scale-[1.04] object-cover object-top"
                  />
                </div>
                <div>
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-300">
                    Engineer Snapshot
                  </h2>
                  <p className="mt-0.5 font-display text-lg font-bold text-white">
                    {profileConfig.name}
                  </p>
                  <p className="text-xs text-slate-400">{profileConfig.title}</p>
                </div>
              </div>
              <dl className="mt-2 divide-y divide-white/[0.07] text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-400">Name</dt>
                  <dd className="font-medium text-white">{profileConfig.name}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-400">Primary Role</dt>
                  <dd className="text-right font-medium text-slate-200">{profileConfig.title}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-400">Location</dt>
                  <dd className="font-medium text-slate-200">{profileConfig.location}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-400">Timeline</dt>
                  <dd className="font-medium text-slate-200">{profileConfig.experienceSummary}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-400">Education</dt>
                  <dd className="text-right font-medium text-slate-200">
                    B.Tech ECE (2023)
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/experience"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600/90 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  Experience Timeline
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/architecture"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/25"
                >
                  Architecture Showcase
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Core Focus Pillars */}
        <Reveal delay={0.12} className="mt-12">
          <h2 className="mb-6 font-display text-2xl font-bold text-white">
            Core Engineering Capabilities
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {aboutContent.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index % pillarIcons.length];
              return (
                <div key={pillar.title} className="surface-card surface-card-hover rounded-xl p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {pillar.highlights.map((item) => (
                      <span key={item} className="pill-badge font-mono text-[11px]">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </PageWrapper>
  );
}
