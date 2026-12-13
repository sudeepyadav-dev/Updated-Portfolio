import { ArrowLeft, Info, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { profileConfig } from '../data/profile';
import { experienceTimeline } from '../data/experience';
import { educationData } from '../data/education';
import { skillCategories } from '../data/skills';
import { projectsData } from '../data/projects';

export function ResumePage() {
  return (
    <PageWrapper
      title="Resume"
      description={`Printable engineering resume for ${profileConfig.name} — ${profileConfig.title}.`}
    >
      <div className="section-container">
        <div className="no-print mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 self-start rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print / Save as PDF
          </button>
        </div>

        <div className="no-print mb-6 flex items-start gap-2.5 rounded-lg border border-blue-500/25 bg-blue-500/10 p-4 text-xs text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
          <p>
            To serve a pre-compiled static PDF on "Download Resume", place your file at{' '}
            <code className="text-blue-300">public/resume.pdf</code> and set{' '}
            <code className="text-blue-300">resumePdfPath: '/resume.pdf'</code> in{' '}
            <code className="text-slate-100">src/data/profile.ts</code>. Until then, you can
            print or save this structured resume directly as a PDF.
          </p>
        </div>

        {/* Printable Sheet */}
        <article className="surface-card rounded-xl p-7 sm:p-10 print:border-0 print:bg-white print:p-0 print:text-black">
          <header className="border-b border-white/10 pb-5 print:border-slate-300">
            <h1 className="font-display text-3xl font-bold text-white print:text-black">
              {profileConfig.name}
            </h1>
            <p className="mt-1 text-base font-medium text-blue-400 print:text-slate-700">
              {profileConfig.title}
            </p>
            <p className="mt-2 font-mono text-xs text-slate-400 print:text-slate-600">
              {profileConfig.location} · {profileConfig.email} · {profileConfig.githubUrl}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 print:text-slate-800">
              {profileConfig.headlineIntro}
            </p>
          </header>

          <section className="mt-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400 print:text-slate-800">
              Technical Skills
            </h2>
            <div className="mt-3 space-y-1.5 text-xs text-slate-300 print:text-slate-800">
              {skillCategories.map((cat) => (
                <p key={cat.id}>
                  <strong className="text-white print:text-black">{cat.title}: </strong>
                  {cat.items.map((i) => i.name).join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400 print:text-slate-800">
              Professional Experience
            </h2>
            <div className="mt-3 space-y-4">
              {experienceTimeline.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white print:text-black">
                      {exp.projectTitle} — {exp.role}
                    </h3>
                    <span className="font-mono text-xs text-slate-400 print:text-slate-600">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-300 print:text-slate-800">
                    {exp.responsibilities.slice(0, 3).map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400 print:text-slate-800">
              Key Enterprise Projects
            </h2>
            <div className="mt-3 space-y-3">
              {projectsData.slice(0, 3).map((proj) => (
                <div key={proj.id}>
                  <h3 className="text-sm font-semibold text-white print:text-black">
                    {proj.title}{' '}
                    <span className="font-mono text-[11px] font-normal text-slate-400 print:text-slate-600">
                      ({proj.techStack.slice(0, 5).join(', ')})
                    </span>
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300 print:text-slate-800">
                    {proj.overview}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400 print:text-slate-800">
              Education
            </h2>
            <div className="mt-3 space-y-2 text-xs text-slate-300 print:text-slate-800">
              {educationData.map((edu) => (
                <div key={edu.id} className="flex flex-wrap justify-between gap-2">
                  <span>
                    <strong className="text-white print:text-black">{edu.degree}</strong> —{' '}
                    {edu.institution} ({edu.periodOrYear})
                  </span>
                  <span className="font-mono">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </PageWrapper>
  );
}
