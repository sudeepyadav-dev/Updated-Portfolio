import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/common/SectionHeader';
import { Reveal } from '../components/common/Reveal';
import { educationData } from '../data/education';

export function EducationPage() {
  return (
    <PageWrapper
      title="Education"
      description="Academic timeline including B.Tech in Electronics & Communication Engineering (ECE) at Dr. Ambedkar Institute of Technology."
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          description="Verified academic qualifications and engineering foundations."
        />

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-[1px] before:bg-gradient-to-b before:from-blue-500/60 before:via-violet-500/40 before:to-transparent md:before:left-6">
          {educationData.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.06}>
              <article className="relative pl-12 md:pl-16">
                <span
                  aria-hidden="true"
                  className="absolute left-[9px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-violet-400 bg-[#07080c] md:left-[17px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                </span>

                <div className="surface-card surface-card-hover rounded-xl p-6 sm:p-7">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-4 sm:flex-row sm:items-start">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-blue-400">
                        {idx === 0 ? (
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <BookOpen className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span className="font-mono text-xs uppercase tracking-wider">
                          {edu.periodOrYear}
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-white">{edu.degree}</h2>
                      <p className="text-sm font-medium text-slate-300">{edu.institution}</p>
                    </div>

                    <div className="inline-flex items-center gap-2 self-start rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2">
                      <Award className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <div className="text-left">
                        <p className="font-mono text-[10px] uppercase text-emerald-300/80">
                          {edu.scoreLabel}
                        </p>
                        <p className="font-mono text-sm font-bold text-white">{edu.scoreValue}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {edu.focusAreas.map((area) => (
                      <span key={area} className="pill-badge text-xs">
                        {area}
                      </span>
                    ))}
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
