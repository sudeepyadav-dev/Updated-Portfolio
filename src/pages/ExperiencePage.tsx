import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/common/SectionHeader';
import { ExperienceCards } from '../components/experience/ExperienceCards';
import { experienceTimeline } from '../data/experience';

export function ExperiencePage() {
  return (
    <PageWrapper
      title="Professional Experience"
      description="Project-driven backend engineering experience across Caerus Control Centre (C3 HRMS), Hotel Management System, and Healthcare Domain systems."
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Project & Domain History"
          title="Experience"
          description="Backend engineering work organized by real-world enterprise and domain projects—covering C3 HRMS, Hotel Management System, and Healthcare Domain applications."
        />

        <ExperienceCards items={experienceTimeline} />
      </div>
    </PageWrapper>
  );
}
